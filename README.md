# China Ready

China Ready helps a curious, budget-conscious Western remote worker take a first month in China with a clear plan, a reliable starting point, and enough practical knowledge to adapt confidently. It focuses on current, foreigner-specific friction rather than generic tourism content.

## Product purpose and target user

The target user is a Western remote worker or temporary nomad who wants a genuinely new experience in China but needs a comfortable launch point: clear preparation, a manageable arrival, a workable place to stay, and practical guidance for the first month.

The product thesis is that China will not become Thailand, Bali, or Japan for Western nomads. China Ready does not try to Westernize China or remove cultural friction. It makes the unfamiliar understandable enough for a first leap.

## The first-month journey

The experience is organized around six stages: **Before you go → Arrive → Stabilize → Function → Explore → Go deeper**. The product should help someone prepare legally and practically, get through the first day, establish housing/connectivity/payment routines, work reliably, and then decide how far they want to adapt and explore.

## What China Ready is not

It is not a general China travel guide, Nomad List clone, city-ranking database, accommodation marketplace, culture encyclopedia, or attempt to make China feel like Southeast Asia. It does not promise universal convenience or settled answers where the evidence is incomplete.

Housing is already implemented as an evidence-backed module covering registration, property confirmation, remote-work suitability, and first-night backup planning.

## Evidence policy

Official Chinese government or immigration sources are preferred for visa and entry rules. Official transport/payment providers may support operational instructions. Reputable secondary sources can provide context but cannot override official rules. Every time-sensitive fact must record source title and URL, publisher, source type, date checked, effective date where available, confidence, geographic scope, nationality/passport scope, a short evidence note, limitations, and a review date.

China Ready distinguishes `verified` facts, `reported` observations, `disputed` claims, and `unknown` questions. A general rule is never treated as applying to every passport nationality. A source is not described as current unless its date and applicability are clear. Unknown or placeholder content is shown as “Needs verification.”

## Role of the evidence system

Every time-sensitive claim is linked to a dated source record with scope, confidence, limitations, and notes. The system separates verified facts, reported observations, disputed claims, and unknown questions. This is how the product can reduce fear without replacing uncertainty with marketing.

## Initial scope

The current app contains the first-month positioning layer plus evidence-backed Entry and Visa, Payments, Connectivity, Transport and Arrival, and Housing modules. It also includes six city records, nine friction categories, runtime freshness, and an internal Research Report. Remote-work legality remains unresolved.

## Deliberately not built yet

There are no accounts, backend, payments, booking flows, live APIs, scraped content, or recommendation engine. The app also does not make legal, immigration, healthcare, or safety guarantees.

## Staged future scope

1. Refine the first-month information architecture and readiness assessment.
2. Continue targeted research only where it improves first-month confidence.
3. Add scenario guidance after the evidence model is stable.
4. Consider carefully selected APIs later, without replacing human verification.

## Run and deploy

Requires Node.js 18+. Install dependencies with `npm install`, run locally with `npm run dev`, and create a production build with `npm run build`. The generated `dist/` directory can be deployed to any static host that supports Vite output (for example Netlify, Vercel static hosting, or Cloudflare Pages). No deployment has been configured or changed in this phase.

## Structure

`src/data` holds facts and placeholders; `src/models` documents the data contracts; `src/App.jsx` is presentation; `src/styles.css` contains the responsive visual layer.
