document.addEventListener('DOMContentLoaded', () => {
    const state = {
        problems: [],
        currentIndex: 0,
        activeFilter: null // { grade, domain, unit }
    };

    // Elements
    const els = {
        loading: document.getElementById('loading'),
        error: document.getElementById('error'),
        card: document.getElementById('problemCard'),
        prevBtn: document.getElementById('prevBtn'),
        nextBtn: document.getElementById('nextBtn'),
        pageIndicator: document.getElementById('pageIndicator'),

        // TOC
        tocBtn: document.getElementById('tocBtn'),
        tocContainer: document.getElementById('tocContainer'),
        tocList: document.getElementById('tocList'),
        closeTocBtn: document.getElementById('closeTocBtn'),

        // Meta
        metaGrade: document.getElementById('metaGrade'),
        metaDomain: document.getElementById('metaDomain'),
        metaId: document.getElementById('metaId'),

        // Content
        statement: document.getElementById('problemStatement'),
        assets: document.getElementById('assetsContainer'),
        tags: document.getElementById('tagsList'),

        // Interaction
        toggleAnswerBtn: document.getElementById('toggleAnswerBtn'),
        answerSection: document.getElementById('answerSection'),
        answerContent: document.getElementById('answerContent'),
        solutionContent: document.getElementById('solutionContent'),

        // Footer Meta
        metaDifficulty: document.getElementById('metaDifficulty'),
        metaSource: document.getElementById('metaSource'),
        metaLicense: document.getElementById('metaLicense')
    };

    // Load Data
    try {
        if (window.problemData && Array.isArray(window.problemData)) {
            state.problems = window.problemData;
            // Filter out problems that don't match active filter if one was set (not implemented yet)
            initViewer();
            renderTOC();
        } else {
            throw new Error('No data found. Ensure data.js is loaded.');
        }
    } catch (err) {
        els.loading.classList.add('hidden');
        els.error.textContent = err.message;
        els.error.classList.remove('hidden');
    }

    function initViewer() {
        els.loading.classList.add('hidden');
        els.card.classList.remove('hidden');
        renderProblem(state.currentIndex);
        updateControls();
    }

    function renderProblem(index) {
        const problem = state.problems[index];
        if (!problem) return;

        // Reset view
        els.answerSection.classList.add('hidden');
        els.toggleAnswerBtn.textContent = 'Show Answer & Solution';

        // Meta
        els.metaGrade.textContent = problem.grade || '-';
        els.metaDomain.textContent = problem.domain || '-';
        els.metaId.textContent = `#${problem.id}`;

        // Content
        els.statement.innerHTML = problem.statement;

        // Assets
        els.assets.innerHTML = '';
        if (problem.assets && problem.assets.length > 0) {
            problem.assets.forEach(asset => {
                const assetDiv = document.createElement('div');
                assetDiv.className = 'asset-item';

                if (asset.kind === 'svg') {
                    // Inject raw SVG for full support of defs/patterns
                    assetDiv.innerHTML = asset.content;
                } else if (asset.kind === 'image') {
                    const img = document.createElement('img');
                    img.src = asset.content;
                    img.alt = asset.alt_text || 'Problem Asset';
                    assetDiv.appendChild(img);
                }
                els.assets.appendChild(assetDiv);
            });
        }

        // Tags
        els.tags.innerHTML = '';
        if (problem.tags) {
            problem.tags.forEach(tag => {
                const span = document.createElement('span');
                span.className = 'tag';
                span.textContent = tag;
                els.tags.appendChild(span);
            });
        }

        // Solution
        els.answerContent.innerHTML = problem.answer ? problem.answer.replace(/\n/g, '<br>') : '';
        els.solutionContent.innerHTML = problem.solution ? problem.solution.replace(/\n/g, '<br>') : '';

        // Footer
        els.metaDifficulty.textContent = '★'.repeat(problem.difficulty) + '☆'.repeat(5 - problem.difficulty);
        els.metaSource.textContent = problem.source || '-';
        els.metaLicense.textContent = problem.license || '-';

        // Render Math
        if (window.renderMathInElement) {
            renderMathInElement(document.body, {
                delimiters: [
                    { left: "$$", right: "$$", display: true },
                    { left: "$", right: "$", display: false }
                ]
            });
        }
    }

    function updateControls() {
        els.pageIndicator.textContent = `${state.currentIndex + 1} / ${state.problems.length}`;
        els.prevBtn.disabled = state.currentIndex === 0;
        els.nextBtn.disabled = state.currentIndex === state.problems.length - 1;
    }

    function renderTOC() {
        // window.curriculumCategories is obsolete now? 
        // We build hierarchy from actual data to support subunits dynamically.
        // We still need grade order though.

        const hierarchy = {};

        // Build Hierarchy
        window.problemData.forEach(p => {
            if (!hierarchy[p.grade]) hierarchy[p.grade] = {};
            if (!hierarchy[p.grade][p.domain]) hierarchy[p.grade][p.domain] = {};
            if (!hierarchy[p.grade][p.domain][p.unit]) {
                hierarchy[p.grade][p.domain][p.unit] = { count: 0, subunits: {} };
            }

            const unitObj = hierarchy[p.grade][p.domain][p.unit];
            unitObj.count++;

            const sub = p.subunit || '__none__';
            if (!unitObj.subunits[sub]) unitObj.subunits[sub] = 0;
            unitObj.subunits[sub]++;
        });

        let html = '';

        // Add "Show All" button
        html += `<div class="toc-unit-item toc-show-all" style="text-align:center; background:#e2e8f0; font-weight:bold; margin-bottom:1rem;">
                    <span>Show All Problems</span>
                 </div>`;

        // Sort grades if needed
        ['中1', '中2', '中3'].forEach(grade => {
            if (!hierarchy[grade]) return;

            html += `<div class="toc-grade-group">
                        <div class="toc-grade-header">${grade}</div>`;

            Object.keys(hierarchy[grade]).forEach(domain => {
                html += `<div class="toc-domain-group">
                            <div class="toc-domain-header">${domain}</div>`;

                Object.keys(hierarchy[grade][domain]).forEach(unit => {
                    const unitInfo = hierarchy[grade][domain][unit];
                    const hasSubunits = Object.keys(unitInfo.subunits).length > 1 || (Object.keys(unitInfo.subunits).length === 1 && Object.keys(unitInfo.subunits)[0] !== '__none__');

                    // Unit Header (clickable via data-action)
                    const unitAction = `data-action="filter" data-grade="${grade}" data-domain="${domain}" data-unit="${unit}"`;

                    html += `<div class="toc-unit-group">`;

                    // Always render unit header
                    // If has subunits, it filters by "All in Unit"
                    html += `<div class="toc-unit-header" ${unitAction}>
                                <span>${unit}</span>
                                <span class="toc-count">(${unitInfo.count})</span>
                             </div>`;

                    if (hasSubunits) {
                        // Subunits
                        Object.keys(unitInfo.subunits).forEach(sub => {
                            if (sub === '__none__') return;
                            html += `<div class="toc-subunit-item" data-action="filter" data-grade="${grade}" data-domain="${domain}" data-unit="${unit}" data-subunit="${sub}">
                                        <span>${sub}</span>
                                        <span class="toc-unit-count">${unitInfo.subunits[sub]}</span>
                                      </div>`;
                        });
                    }

                    html += `</div>`; // end unit group
                });

                html += `</div>`; // end domain
            });

            html += `</div>`; // end grade
        });

        els.tocList.innerHTML = html;

        // Add click handlers
        els.tocList.querySelectorAll('[data-action="filter"]').forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const grade = item.dataset.grade;
                const domain = item.dataset.domain;
                const unit = item.dataset.unit;
                const subunit = item.dataset.subunit;

                filterProblems(grade, domain, unit, subunit);
                els.tocContainer.classList.add('hidden');
            });
        });

        // Show All handler
        const showAllBtn = els.tocList.querySelector('.toc-show-all');
        if (showAllBtn) {
            showAllBtn.addEventListener('click', () => {
                state.problems = window.problemData;
                state.activeFilter = null;
                state.currentIndex = 0;
                renderProblem(0);
                updateControls();
                els.pageIndicator.textContent = `${state.currentIndex + 1} / ${state.problems.length}`;
                els.tocContainer.classList.add('hidden');
            });
        }
    }

    function filterProblems(grade, domain, unit, subunit) {
        const filtered = window.problemData.filter(p => {
            const matchGradeAndUnit = p.grade === grade && p.unit === unit;
            if (!matchGradeAndUnit) return false;

            // Allow records with missing domain to keep category browsing resilient.
            if (p.domain && p.domain !== domain) return false;

            if (subunit) return p.subunit === subunit;
            return true;
        });

        if (filtered.length > 0) {
            state.problems = filtered;
            state.currentIndex = 0;
            state.activeFilter = { grade, domain, unit, subunit };

            renderProblem(0);
            updateControls();

            // Update page indicator to show active filter
            const filterText = subunit ? `${unit} > ${subunit}` : unit;
            els.pageIndicator.textContent = `${state.currentIndex + 1} / ${state.problems.length} (${filterText})`;

        } else {
            alert('No problems found for this category.');
        }
    }

    // Event Listeners
    els.prevBtn.addEventListener('click', () => {
        if (state.currentIndex > 0) {
            state.currentIndex--;
            renderProblem(state.currentIndex);
            updateControls();
        }
    });

    els.nextBtn.addEventListener('click', () => {
        if (state.currentIndex < state.problems.length - 1) {
            state.currentIndex++;
            renderProblem(state.currentIndex);
            updateControls();
        }
    });

    els.toggleAnswerBtn.addEventListener('click', () => {
        const isHidden = els.answerSection.classList.contains('hidden');
        if (isHidden) {
            els.answerSection.classList.remove('hidden');
            els.toggleAnswerBtn.textContent = 'Hide Answer';
        } else {
            els.answerSection.classList.add('hidden');
            els.toggleAnswerBtn.textContent = 'Show Answer & Solution';
        }
    });

    els.tocBtn.addEventListener('click', () => {
        els.tocContainer.classList.remove('hidden');
    });

    els.closeTocBtn.addEventListener('click', () => {
        els.tocContainer.classList.add('hidden');
    });

    // Clicking outside TOC closes it
    els.tocContainer.addEventListener('click', (e) => {
        if (e.target === els.tocContainer) {
            els.tocContainer.classList.add('hidden');
        }
    });
});
