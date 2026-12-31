# First-Month Readiness Assessment

## 1. Promise and boundaries

The future assessment helps a Western remote worker understand what kind of first-month China experience they want, which practical friction they can tolerate, what preparation they need, and whether they are ready to plan now or should research further.

It does not determine legal entry eligibility, visa eligibility, remote-work legality, medical suitability, financial affordability, or the safety of a specific itinerary. Results are informational planning guidance, not legal, immigration, medical, or financial advice. Entry and visa questions continue to link to the evidence-backed module and official sources.

## 2. Question design rules

- Keep the first version to approximately 12–15 questions and allow an explicit “not sure” answer.
- Do not lead users toward China or imply that everyone is ready.
- Separate preferences from hard constraints and readiness signals.
- Mark answers that require later evidence lookup rather than pretending the assessment can answer them alone.
- Ask for passport nationality only at a broad level needed for research routing; do not collect passport numbers, dates of birth, addresses, employer data, or payment credentials.
- Avoid sensitive personal information and explain why any future question is needed.
- Surface friction as a planning variable, not a character judgment.

## 3. Question inventory

| ID | Question | Answer type/options | Purpose | Signal | Journey | Evidence lookup | Limitations |
|---|---|---|---|---|---|---|---|
| `passport_scope` | Which passport will you normally travel on? | Single choice: US, UK, Australia, other, multiple/dual, not sure | Route entry research | Constraint | Before you go | Yes | Not a visa decision; other nationalities remain routed to research. |
| `travel_window` | When are you considering your first month? | Month/season/undecided | Identifies time-sensitive research | Preference | Before you go | Yes | Does not predict weather, prices, or availability. |
| `stay_length` | How long would you like to stay? | 1–2 weeks, about 1 month, 2–3 months, flexible | Anchors the first-month format | Constraint | Before you go | Yes | Does not calculate permitted stay. |
| `monthly_budget` | What accommodation-and-daily-life budget feels realistic? | Range: lower, moderate, flexible, unsure | Finds preparation needs without quoting a price | Constraint | Stabilize | Later | No national cost estimate is implied. |
| `work_requirement` | What must work for your job? | None, async work, video calls, high reliability, sensitive work | Identifies connectivity/housing friction | Constraint | Function | Yes | Does not guarantee network access or legal work status. |
| `timezone_need` | How closely must you overlap with your team? | None, a few hours, most workday, fixed schedule | Identifies routine and location needs | Constraint | Function | No | Does not recommend a city yet. |
| `china_experience` | How much prior China experience do you have? | First visit, short visit, lived/studied there, currently familiar | Calibrates orientation | Readiness signal | Arrive | No | Self-reported confidence may be inaccurate. |
| `language_ability` | How comfortable are you operating in Mandarin? | None, basic phrases, conversational, fluent | Identifies translation and support needs | Readiness signal | Arrive | No | Does not measure literacy or dialect familiarity. |
| `travel_companion` | Will you travel alone? | Solo, with partner/friend, group, undecided | Identifies support and fallback needs | Constraint | Arrive | No | Does not assess relationship or safeguarding needs. |
| `ambiguity_tolerance` | How do you respond when systems are unfamiliar or inconvenient? | Low, medium, high, unsure | Identifies adaptation load | Readiness signal | Stabilize | No | Not a psychological or clinical assessment. |
| `experience_priority` | What do you most want from the month? | Comfort, novelty, culture, food, technology, nature, mixed | Defines the desired first-month shape | Preference | Explore | Later | Preferences do not imply a destination recommendation. |
| `entry_understanding` | Have you checked your passport, purpose, route, and intended length against current official guidance? | Yes, partly, no, not sure | Finds the first preparation gap | Readiness signal | Before you go | Yes | Assessment cannot determine eligibility. |
| `payment_setup` | Are you willing to prepare mobile payment and carry a cash/card backup? | Yes, partly, no, not sure | Identifies payment preparation | Readiness signal | Before you go | Yes | Does not guarantee merchant acceptance. |
| `connectivity_backup` | Are you willing to arrange a primary connection and a backup? | Yes, partly, no, not sure | Identifies work continuity risk | Readiness signal | Before you go | Yes | Does not promise access to any service. |
| `housing_confirmation` | Do you already have accommodation that confirms foreign-guest acceptance and registration? | Confirmed, partly confirmed, not yet, unsure | Identifies arrival risk | Constraint | Stabilize | Yes | Does not validate a property or contract. |
| `adaptation_willingness` | Are you willing to use Chinese-first apps and adapt routines rather than expect Western defaults? | Yes, partly, no, unsure | Tests fit with the product thesis | Readiness signal | Function | No | Not a value judgment; a mismatch may simply mean prepare more. |
| `health_emergency_prep` | Have you considered insurance, medication, emergency contacts, and translation support? | Yes, partly, no, not sure | Identifies safety preparation | Readiness signal | Before you go | Yes | Not medical advice and not a care-access determination. |

Initial version target: 17 questions, with the product team free to reduce this to a 12-question core flow after usability review. The core flow should prioritize passport scope, stay length, work requirement, language, solo travel, ambiguity tolerance, entry understanding, payment setup, connectivity backup, housing confirmation, adaptation willingness, and emergency preparation.

## 4. Future result structure

```text
assessmentResult {
  readinessState: ReadyToPlan | PrepareFirst | HighFrictionFirstTrip | ResearchBeforeDeciding
  topFrictionAreas: [frictionId]
  preparationPriorities: [preparationActionId]
  suggestedExperienceType: comfort-first | balanced-launch | adaptation-forward | undecided
  unresolvedQuestions: [questionId or evidenceQuery]
  evidenceLinks: [sourceId or factId]
  nextAction: actionId
}
```

Possible states:

- **Ready to plan** — core preparation is understood and no major unanswered constraint is blocking planning.
- **Promising, but prepare first** — the month is plausible, but entry, housing, payment, connectivity, or emergency preparation needs work.
- **High-friction first trip** — several hard constraints conflict with the current plan; a shorter, more supported launch may be needed.
- **Needs more research before deciding** — key facts or personal constraints are too unresolved to produce responsible guidance.

These states are not legal, medical, immigration, financial, or safety determinations.

## 5. Journey mapping

| Journey step | Assessment questions | Future output |
|---|---|---|
| Before you go | `passport_scope`, `travel_window`, `stay_length`, `entry_understanding`, `payment_setup`, `connectivity_backup`, `health_emergency_prep` | Evidence checks and preparation priorities |
| Arrive | `language_ability`, `travel_companion`, `housing_confirmation` | Arrival support needs and first-night backup |
| Stabilize | `monthly_budget`, `housing_confirmation`, `ambiguity_tolerance` | Launch-point requirements |
| Function | `work_requirement`, `timezone_need`, `payment_setup`, `connectivity_backup`, `adaptation_willingness` | Work and daily-routine risks |
| Explore | `experience_priority`, `china_experience`, `ambiguity_tolerance` | Desired balance of comfort and novelty |
| Go deeper | `stay_length`, `china_experience`, `adaptation_willingness`, unresolved questions | Whether to consider a longer or more independent chapter |

## 6. Outside the first version

- City recommendation algorithm
- Live visa eligibility checker
- Legal remote-work determination
- Exact cost calculation
- Live accommodation availability
- Live transport routing
- Personalized medical or legal advice
- Automated scoring that disguises uncertainty as precision
- Account creation, saved profiles, or sensitive personal-data collection

## 7. Future data-model proposal

- `questionDefinition`: stable ID, text, answer type, options, signal type, journey step, evidence lookup flag, limitations.
- `answerValue`: stable option ID, label, normalized value, optional scope.
- `assessmentResponse`: assessment ID, question ID, answer value, timestamp, optional evidence-routing metadata.
- `resultState`: state ID, label, explanation, confidence, blocking conditions.
- `preparationAction`: stable ID, title, priority, journey step, linked friction IDs.
- `evidenceReference`: fact IDs and source IDs used to support or qualify an output.

The future implementation should calculate transparent preparation priorities, not a single opaque “China score.”
