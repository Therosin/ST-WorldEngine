# AGENTS.md

This repository is a Deno-based SillyTavern extension workspace. Keep changes focused, minimal, and grounded in the actual SillyTavern extension API exposed through the local type definitions.

## Working Rules

- Use `task lint -y`, `task test -y`, `task build -y`, and `task push -y` from [Taskfile.yml](/i:/AIDATA/SillyTavern-Extensions/ST-WorldEngine/Taskfile.yml:1) for normal project workflow.
- Prefer `task ...` over ad hoc build/check/push commands.
- When runtime verification is needed, `task push` first so the running SillyTavern instance sees the latest extension files.
- After pushing, use the Playwright skill to verify behavior in the running SillyTavern instance.
- If SillyTavern is not running, ask the user to start it before attempting runtime verification.
- The SillyTavern base URL should come from `.env` via `ST_BASE_URL`. Keep `.env.example` updated if required settings change.

## Plans Folder

- `./plans/*.md` are long-lived plans. These are commit-friendly and should stay strict, minimal, and focused on durable goals/design decisions.
- `./plans/*.plan.md` are local scratchpads for contributors/agents. These are gitignored and should be treated as ephemeral planning and working notes.
- Do not promote scratchpad churn into long-lived plans unless it reflects an actual stable design decision.

## Types And API Grounding

- Treat `./types` as the source of truth for the SillyTavern extension API available to this repo.
- Do not modify files under `./types` unless it is absolutely necessary.
- If `./types` must change, keep the change minimal and justified by an actual API mismatch or missing affordance.
- Prefer adapting project code to the existing type contract before changing the type definitions.

## Runtime Verification

- Runtime/UI checks should be done against the real SillyTavern instance, not assumed from static code inspection alone.
- Use the URL configured in `.env` when connecting browser automation to SillyTavern.
- For local logic changes, prefer fast static checks first, then runtime verification only when behavior actually depends on SillyTavern integration or browser UI.

## Testing Guidance

- Use Deno tests where possible, and prefer them for pure logic.
- Deno tests are only appropriate for code that does not need a browser runtime and does not import SillyTavern-specific APIs.
- Important core logic should be designed to be testable in isolation.
- Keep core parsing, validation, graph, and state logic modular so it can be tested independently from the SillyTavern integration layer.
- SillyTavern-facing code should stay as a thin adapter around testable core modules whenever practical.
- Favor separation of concerns: browser/runtime glue should call into reusable logic, not contain the logic itself.
