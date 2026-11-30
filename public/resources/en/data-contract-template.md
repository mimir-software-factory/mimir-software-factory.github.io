# Data contract template

A short agreement between the team that produces a dataset and the teams that consume it.

## Dataset
- Name:
- Owner (team and person):
- Consumers:
- Refresh cadence and expected latency:

## Schema and semantics
- Columns, types and nullability:
- Primary key and grain:
- Units and timezone:
- Definitions for ambiguous fields:

## Quality rules
- Freshness: data is no older than ...
- Volume: row count within ... of the trailing average
- Uniqueness: key is unique
- Completeness: required fields populated at ...

## Change management
- Breaking changes announced ... days ahead
- Deprecation window: ... days
- Migration path:
- Contact for incidents:

## Escalation
- Severity 1 (data missing or wrong): contact and response time
- Severity 2 (degraded): contact and response time

Mímir Software Factory · mimir-software-factory.github.io
