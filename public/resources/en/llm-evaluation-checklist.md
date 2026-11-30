# LLM evaluation checklist

An evaluation set is the difference between a demo and a system. Build it before tuning.

## 1. Test set design
- [ ] Cases come from real user requests, not invented examples
- [ ] Hard cases are included on purpose
- [ ] Each case has a clear expected outcome or rubric
- [ ] The set covers every supported language and input type

## 2. Scoring
- [ ] Scoring is defined before the first run
- [ ] Binary checks are used where possible
- [ ] Human review is used for subjective quality
- [ ] Scores are stored with the prompt and model version

## 3. Regression
- [ ] Every change is compared against the previous version
- [ ] A regression blocks release, not just warns
- [ ] Cost and latency are tracked beside quality

## 4. Release gate
- [ ] The quality threshold is agreed with the business owner
- [ ] A rollback path exists
- [ ] A sample of production outputs is reviewed weekly
- [ ] Drift in inputs or outputs triggers a re-run

## Red flags
- A single happy-path demo used as evidence
- No stored baseline
- Quality judged only by the person who wrote the prompt
- No cost ceiling

Mímir Software Factory · mimir-software-factory.github.io
