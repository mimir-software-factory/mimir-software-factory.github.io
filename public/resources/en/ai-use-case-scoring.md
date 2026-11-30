# AI use case scoring template

Rank candidates before you build. Score each criterion from 1 (weak) to 5 (strong),
then multiply by the weight. Keep the notes; the notes are the useful part.

| Criterion | Weight | What good looks like |
| --- | --- | --- |
| Business value | 30% | A measurable cost, revenue or risk outcome |
| Data readiness | 20% | The data exists, is accessible and is fresh enough |
| Feasibility | 20% | The team can build and operate it in one quarter |
| Time to evidence | 15% | A useful result is visible in weeks, not years |
| Risk and reversibility | 15% | Failure is contained and the decision can be reversed |

## Scoring sheet

| Use case | Value | Data | Feasibility | Evidence | Risk | Weighted score | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Example: invoice exception triage | 4 | 3 | 3 | 4 | 4 | 3.6 | Owner: finance ops |
|  |  |  |  |  |  |  |  |
|  |  |  |  |  |  |  |  |

## Decision rules
- Build the highest score only if data readiness is at least 3.
- If two use cases tie, choose the one with the faster time to evidence.
- If risk is 1 or 2, require a human in the loop before any automation.
- Re-score after every quarter. Priorities move.

Mímir Software Factory · mimir-software-factory.github.io
