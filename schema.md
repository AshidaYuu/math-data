# Math Problem Data Schema

## Problem Object

Represents a single math problem.

```json
{
  "id": "string (unique identifier)",
  "grade": "string (e.g., 'G1', 'G2', 'HS1')",
  "domain": "string (e.g., 'Geometry', 'Algebra', 'Calculus')",
  "unit": "string (e.g., 'Quadratic Functions', 'Vectors')",
  "format": "string ('choice' | 'numeric' | 'expression' | 'free' | 'construction')",
  "statement": "string (The text of the problem)",
  "assets": [
    "Asset Object (see below)"
  ],
  "answer": "string (The correct answer)",
  "solution": "string (Detailed explanation)",
  "tags": [
    "string"
  ],
  "difficulty": 1, // integer 1-5
  "source": "string",
  "license": "string"
}
```

## Asset Object

Represents an image, graph, or other visual aid associated with a problem.

```json
{
  "asset_id": "string (unique within the problem context)",
  "kind": "string ('image' | 'svg' | 'graphData' | 'geometryData')",
  "content": "string (URL or raw data string/JSON)",
  "alt_text": "string (Description for accessibility)"
}
```

## Example

```json
{
  "id": "prob_001",
  "grade": "HS1",
  "domain": "Functions",
  "unit": "Quadratic Functions",
  "format": "numeric",
  "statement": "Find the maximum value of the function f(x) = -x^2 + 4x + 1.",
  "assets": [],
  "answer": "5",
  "solution": "Complete the square: f(x) = -(x-2)^2 + 5. The vertex is at (2, 5).",
  "tags": ["quadratic", "maximization", "vertex"],
  "difficulty": 2,
  "source": "Textbook A",
  "license": "CC-BY-NC"
}
```
