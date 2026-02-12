document.addEventListener('DOMContentLoaded', () => {
    const state = {
        problems: [],
        currentIndex: 0
    };

    // Elements
    const els = {
        loading: document.getElementById('loading'),
        error: document.getElementById('error'),
        card: document.getElementById('problemCard'),
        prevBtn: document.getElementById('prevBtn'),
        nextBtn: document.getElementById('nextBtn'),
        pageIndicator: document.getElementById('pageIndicator'),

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
            initViewer();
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

        // Reset view
        els.answerSection.classList.add('hidden');
        els.toggleAnswerBtn.textContent = 'Show Answer & Solution';

        // Meta
        els.metaGrade.textContent = problem.grade || '-';
        els.metaDomain.textContent = problem.domain || '-';
        els.metaId.textContent = `#${problem.id}`;

        // Content
        els.statement.textContent = problem.statement;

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
        els.answerContent.textContent = problem.answer;
        els.solutionContent.textContent = problem.solution;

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
});
