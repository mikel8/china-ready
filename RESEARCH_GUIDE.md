# Researcher guide

## Add a source

Add one record to `src/data/sources.js`. Include the stable ID, URL, publisher, source type, date checked, effective/review dates when known, confidence, status, nationality and geographic scope, limitations, and a short evidence note. Prefer official Chinese immigration/government sources for entry rules.

## Add a fact

Add one normalized record to `src/data/research.js`. Use a stable ID, narrow statement, explicit passport/geographic/intent scope, source IDs, status, confidence, effective date, review date, checked date, limitations, and notes. Link every verified fact to at least one authoritative source.

## Evidence decisions

Use `verified` only when the cited evidence directly supports the scoped statement. Use `reported` for a credible observation that is not an official rule, `disputed` when credible sources conflict, and `unknown` when the evidence is insufficient. Record limitations instead of silently broadening a source.

When sources conflict, keep both source records, narrow the fact to what is supported, mark it `disputed` when needed, and explain the conflict in notes. Set a near review date for changing rules. A review reminder is not the same as invalid evidence.

Remote-work legality must remain unresolved unless an authoritative source directly addresses the specific activity, passport, visa/entry basis, and location. Do not turn an unresolved fact into a recommendation.
