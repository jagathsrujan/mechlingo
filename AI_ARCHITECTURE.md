# MechLingo AI Architecture

## Objective

AI personalizes Mechanical Engineering learning without becoming an unreviewed source of curriculum or exposing provider credentials. The mobile app uses stable, capability-based contracts; a Supabase Edge Function selects the configured provider and model behind that boundary.

```mermaid
sequenceDiagram
  participant M as Expo mobile app
  participant E as Supabase Edge Function
  participant D as Supabase data + Storage
  participant P as AI provider
  M->>E: authenticated capability request
  E->>D: verify user, source access, quota
  E->>P: schema-constrained provider request
  P-->>E: structured result
  E->>E: validate, sanitize, persist provenance
  E->>D: save generation record / approved output
  E-->>M: typed, safe response
```

## Client contracts

The mobile service layer exposes capabilities, not provider SDKs or provider model names:

| Capability | Input | Validated result |
| --- | --- | --- |
| `explainConcept` | concept id, learner level, optional approved syllabus references | concise explanation, key terms, examples, source references, AI label |
| `generatePractice` | concept id, target difficulty, quantity, approved source references | question objects matching the question schema |
| `parseSyllabus` | private document id | extraction status, outline, topic mapping, safe parse diagnostics |
| `analyzeSnapshot` | private snapshot id | identified mechanism candidates, confidence, linked concepts, explanation, follow-up question brief |
| `requestVisualBrief` | concept id, learning intent, approved explanation | accessible asset brief and generation-job status |

The client calls an authenticated Edge Function endpoint for each capability. It never imports OpenRouter, sees a provider API key, or chooses a raw external model.

## Edge Function pipeline

1. Verify the Supabase JWT and resolve the requesting learner.
2. Validate input with a capability-specific schema; reject unrecognized fields and oversized requests.
3. Load only data the learner may access: a published concept, their own syllabus segments, or their own snapshot.
4. Enforce per-user capability quota and idempotency using request hashes.
5. Build a versioned system prompt and a source-bound user payload.
6. Resolve the configured provider/model and issue a structured-output request.
7. Validate the response against the same server-owned schema, sanitize unsafe display content, and retry a bounded number of times on transient/provider-format errors.
8. Write `ai_generation_records` with provider, model, prompt version, source references, status, and a redacted failure code where applicable.
9. Return a typed response marked as AI-generated; publication into curated content requires a privileged review flow.

Edge Functions are the appropriate server boundary for small AI orchestration tasks and secret handling. Provider credentials are stored as Supabase secrets, not Expo variables or database rows.

## Provider adapter and configuration

Each Edge Function uses a provider-neutral interface such as `generateStructured(capability, messages, schema, options)`. Provider implementations convert that request to the external API and return a normalized response. The initial implementation is `OpenRouterProvider`; a future provider is added by implementing the same adapter, not by changing mobile features.

| Environment variable | Purpose | Location |
| --- | --- | --- |
| `AI_PROVIDER` | Active provider identifier, initially `openrouter` | Edge Function secret/local function env |
| `OPENROUTER_API_KEY` | OpenRouter credential | Edge Function secret only |
| `AI_MODEL_EXPLANATION` | Model for explanations | Edge Function secret/local function env |
| `AI_MODEL_PRACTICE` | Model for practice generation | Edge Function secret/local function env |
| `AI_MODEL_VISION` | Vision-capable model for snapshots | Edge Function secret/local function env |
| `AI_MODEL_IMAGE` | Image-capable provider/model when enabled | Edge Function secret/local function env |

Development uses an OpenRouter free-tier model selected through these variables. Production promotion changes provider/model configuration and quotas without shipping a new mobile client. A model must support the required structured-output and modality parameters before it is selected for a capability.

## Prompt and output policy

Every prompt has a versioned system instruction that states:

- Role: a precise, encouraging Mechanical Engineering teaching assistant.
- Scope: answer only from the requested published concept and supplied learner-owned source excerpts; identify uncertainty rather than invent citations or formulas.
- Audience: selected year/branch and target difficulty.
- Format: return only the requested JSON Schema, with no markdown wrapper or extra fields.
- Safety: do not provide dangerous procedural advice, sensitive-data requests, or ungrounded claims.
- Pedagogy: prefer clear units, assumptions, worked reasoning where requested, and concept checks rather than answer-only output.

Schemas are capability-specific. For example, generated practice requires question type, prompt, choices when applicable, canonical answer, explanation, concept linkage, difficulty, and source references. The Edge Function uses strict JSON Schema validation and rejects unknown properties. OpenRouter structured outputs are used only with compatible models and strict provider parameters.

## Safety, privacy, and quality controls

- **Ownership:** syllabus and snapshot data are loaded only after an RLS-equivalent server ownership check; original files remain in private Storage.
- **Minimization:** prompts receive only necessary excerpts and image data, never an entire learner profile by default.
- **Provenance:** generated content stores prompt version, provider/model, source references, status, and timestamps in `ai_generation_records`.
- **Labeling:** responses and generated assets carry an AI-generated marker and a report action.
- **Validation:** schemas, content length limits, allowed question types, and concept-ID checks run before persistence or display.
- **Failure behavior:** return a friendly retryable error for provider outages; never silently substitute fabricated content. Record a redacted failure code for operations.
- **Cost/rate controls:** quotas and request hashes prevent accidental repeat generation; provider calls are metered per learner and capability.
- **Human gate:** AI output may be private learner content, but only privileged review can publish it into the shared curated course catalog.

## Image assets

Image generation is a job-based server capability. The Edge Function creates an `ai_generation_records` entry, sends a constrained visual brief to the configured image provider, stores the result in a private or published Supabase Storage path, then writes `generated_assets` with asset kind, prompt version, alt text, provenance, and status. No image provider secret reaches the mobile app.

## Test strategy for the AI layer

- Unit-test each capability schema, prompt builder, provider adapter, retry policy, and error normalization.
- Contract-test canned valid/invalid OpenRouter structured outputs.
- Integration-test authenticated ownership, quota enforcement, provenance persistence, and deletion of private sources.
- Evaluate a reviewed Mechanical Engineering sample set for factuality, unit handling, question validity, and syllabus grounding before widening access.
