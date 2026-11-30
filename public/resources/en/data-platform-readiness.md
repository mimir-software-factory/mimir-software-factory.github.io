# Data platform readiness checklist

Twelve questions that predict whether a lakehouse or warehouse survives its first year.
Answer each with yes, no or unknown. Unknown is a finding.

## Ownership and funding
1. Is there one named owner for the platform, not a committee?
2. Is funding committed for operation, not only for the build?
3. Is there a documented definition of the platform's users?

## Modelling and semantics
4. Are the core business entities defined once, in one place?
5. Are there agreed keys and grain for the main facts?
6. Is there a rule for how new sources are added?

## Quality and operations
7. Do pipelines fail loudly, with an owner notified?
8. Are there tests for freshness, volume and schema drift?
9. Is there a runbook for the three most likely failures?

## Cost and change
10. Is there a cost model per workload or team?
11. Can a source be deprecated without breaking consumers?
12. Are architecture decisions written down, with the trade-offs?

## Score
- 10 to 12 yes: the platform can grow with the team.
- 6 to 9 yes: fix the gaps before adding workloads.
- 0 to 5 yes: start with a smaller scope and an owner.

Mímir Software Factory · mimir-software-factory.github.io
