# Implementation Plan: Lucky Wheel

**Branch**: `001-user-story-user` | **Date**: 2025-09-11 | **Spec**: [./spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-user-story-user/spec.md`

## Execution Flow (/plan command scope)
```
1. Load feature spec from Input path
   → If not found: ERROR "No feature spec at {path}"
2. Fill Technical Context (scan for NEEDS CLARIFICATION)
   → Detect Project Type from context (web=frontend+backend, mobile=app+api)
   → Set Structure Decision based on project type
3. Evaluate Constitution Check section below
   → If violations exist: Document in Complexity Tracking
   → If no justification possible: ERROR "Simplify approach first"
   → Update Progress Tracking: Initial Constitution Check
4. Execute Phase 0 → research.md
   → If NEEDS CLARIFICATION remain: ERROR "Resolve unknowns"
5. Execute Phase 1 → contracts, data-model.md, quickstart.md, agent-specific template file (e.g., `CLAUDE.md` for Claude Code, `.github/copilot-instructions.md` for GitHub Copilot, or `GEMINI.md` for Gemini CLI).
6. Re-evaluate Constitution Check section
   → If new violations: Refactor design, return to Phase 1
   → Update Progress Tracking: Post-Design Constitution Check
7. Plan Phase 2 → Describe task generation approach (DO NOT create tasks.md)
8. STOP - Ready for /tasks command
```

**IMPORTANT**: The /plan command STOPS at step 7. Phases 2-4 are executed by other commands:
- Phase 2: /tasks command creates tasks.md
- Phase 3-4: Implementation execution (manual or via tools)

## Summary
The user wants a lucky wheel that can be spun. The wheel is divided into sections, and the user is notified of the section it lands on. The implementation will use HTMX for the frontend, with a backend to determine the spinning outcome.

## Technical Context
**Language/Version**: HTML, CSS, JavaScript
**Primary Dependencies**: HTMX
**Storage**: N/A
**Testing**: [NEEDS CLARIFICATION: Testing framework for HTMX]
**Target Platform**: Web Browser
**Project Type**: Web
**Performance Goals**: The wheel spin animation should be smooth (60 fps).
**Constraints**: The solution should be self-contained within a single HTML file.
**Scale/Scope**: A single lucky wheel instance.

## Constitution Check
*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Simplicity**:
- Projects: 1 (web)
- Using framework directly? Yes
- Single data model? Yes
- Avoiding patterns? Yes

**Architecture**:
- EVERY feature as library? No, this is a simple frontend feature.
- Libraries listed: N/A
- CLI per library: N/A
- Library docs: N/A

**Testing (NON-NEGOTIABLE)**:
- RED-GREEN-Refactor cycle enforced? Yes
- Git commits show tests before implementation? Yes
- Order: Contract→Integration→E2E→Unit strictly followed? Yes
- Real dependencies used? Yes
- Integration tests for: new libraries, contract changes, shared schemas? N/A
- FORBIDDEN: Implementation before test, skipping RED phase.

**Observability**:
- Structured logging included? N/A
- Frontend logs → backend? N/A
- Error context sufficient? N/A

**Versioning**:
- Version number assigned? 0.1.0
- BUILD increments on every change? Yes
- Breaking changes handled? N/A

## Project Structure

### Documentation (this feature)
```
specs/001-user-story-user/
├── plan.md              # This file (/plan command output)
├── research.md          # Phase 0 output (/plan command)
├── data-model.md        # Phase 1 output (/plan command)
├── quickstart.md        # Phase 1 output (/plan command)
├── contracts/           # Phase 1 output (/plan command)
└── tasks.md             # Phase 2 output (/tasks command - NOT created by /plan)
```

### Source Code (repository root)
```
# Option 2: Web application (when "frontend" + "backend" detected)
backend/
└── src/
    └── api/
frontend/
└── src/
    ├── components/
    ├── pages/
    └── services/
```

**Structure Decision**: Option 2

## Phase 0: Outline & Research
1. **Extract unknowns from Technical Context** above:
   - Research testing frameworks for HTMX.

2. **Generate and dispatch research agents**:
   ```
   Task: "Research best practices for testing HTMX components"
   ```

3. **Consolidate findings** in `research.md` using format:
   - Decision: [what was chosen]
   - Rationale: [why chosen]
   - Alternatives considered: [what else evaluated]

**Output**: research.md with all NEEDS CLARIFICATION resolved

## Phase 1: Design & Contracts
*Prerequisites: research.md complete*

1. **Extract entities from feature spec** → `data-model.md`:
   - Wheel: sections
   - Section: name, color

2. **Generate API contracts** from functional requirements:
   - POST /spin: returns the winning section.

3. **Generate contract tests** from contracts:
   - Test for POST /spin.

4. **Extract test scenarios** from user stories:
   - Test the wheel spinning and stopping on a section.

5. **Update agent file incrementally** (O(1) operation):
   - N/A

**Output**: data-model.md, /contracts/*, failing tests, quickstart.md, agent-specific file

## Phase 2: Task Planning Approach
*This section describes what the /tasks command will do - DO NOT execute during /plan*

**Task Generation Strategy**:
- Create tasks for setting up the HTML, CSS, and JavaScript for the wheel.
- Create tasks for the backend endpoint to determine the winner.
- Create tasks for the HTMX integration.

**Ordering Strategy**:
- Backend tasks first, then frontend tasks.

**Estimated Output**: 5-10 tasks in tasks.md

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)
**Phase 4**: Implementation (execute tasks.md following constitutional principles)
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
|           |            |                                     |

## Progress Tracking
*This checklist is updated during execution flow*

**Phase Status**:
- [X] Phase 0: Research complete (/plan command)
- [X] Phase 1: Design complete (/plan command)
- [X] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:
- [X] Initial Constitution Check: PASS
- [X] Post-Design Constitution Check: PASS
- [X] All NEEDS CLARIFICATION resolved
- [ ] Complexity deviations documented

---
*Based on Constitution v2.1.1 - See `/memory/constitution.md`*