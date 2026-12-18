---
name: elec-power-dev
description: >-
  Project runbook and engineering standards for the Power Electronics Web Learning
  Portal (Elec_Power, Course 30105-2019, Units 1-7). Use this skill when editing
  any Unit HTML/JS simulator, updating Google Apps Script (Master_Code.gs / Code.gs),
  adding quizzes or data loggers, running local preview servers, or validating
  syntax before delivery.
---

# Power Electronics Portal (`Elec_Power`) Development Skill

## 1. Architecture & Core Constraints

- **100% Static Client-Side**: All pages (`index.html`, `manual.html`, `Unit1/index.html`–`Unit7/index.html`) must run directly via static HTTP hosting (GitHub Pages & local server) with Vanilla JS, HTML5 Canvas, CSS (Dark Glassmorphism), and CDN assets only.
- **Relative Paths**: Always use relative links (`./Unit1/`, `../`, `Code.gs`) so GitHub Pages subpath hosting (`https://<user>.github.io/elec-power/`) works without breaking.
- **Git / GitHub Rule (Strict)**: Never run `git push` to any remote (`allarm2553` or `origin`) unless the user explicitly instructs or approves it. Always summarize local changes first.

## 2. Local Server Workflow

- **Start local server (preferred)**:
  ```bash
  python3 -m http.server 8000
  ```
  URLs: `http://localhost:8000/` and `http://localhost:8000/Unit1/`–`Unit7/`.
- **Alternative unified Node server** (supports lowercase aliases `/unit1/`..`/unit7/`):
  ```bash
  node server.js
  ```
  Default port: `8082` (`http://localhost:8082/`).

## 3. Mandatory Feature Standards (Units 1–7)

When modifying or creating any learning unit, preserve all of the following contracts:

1. **Teacher Management Lock**:
   - Teacher settings buttons (`สำหรับครูผู้สอน`) must prompt for password `1234` before opening the modal.
   - Support `?gas=<WebAppURL>` query parameter auto-binding and sync across `localStorage` keys (`power_unit{N}_gas_url` and `elec_power_master_gas_url`).
2. **Quiz & Assessment Flow**:
   - Limit quiz checking to **2 attempts** (`unit{N}_quiz_check_count`); lock answers on attempt 2 and enforce submission.
   - Always send `quizScore` (and `result` in Unit 1) as a **pure numeric value** (`Number(quizScore)`), never formatted text like `"4 / 5"`.
3. **Unit-Isolated Anti-Duplicate**:
   - Client-side key per unit: `submitted_student_ids_unit1` through `submitted_student_ids_unit7`.
   - Live check on `student-id` input (`oninput`) to show duplicate warning and disable submit button without blocking other units.
4. **Experiment Data Logger UX**:
   - Display recorded experiment points directly in an inline table on the lab/quiz page (not hidden only inside a modal).
   - Persist logged points in `localStorage` so switching tabs or refreshing does not lose student work.
   - Ensure every DOM element ID read by `record*()` functions exists in the HTML (and `showToast()` is defined if called).
5. **Google Sheets Payload & Apps Script Sync**:
   - Every submission payload MUST include an explicit integer `unit: 1`..`7` so `Master_Code.gs` routes to the exact unit tab.
   - Keep `Master_Code.gs` and `Unit1/Code.gs` headers 1-to-1 aligned with `appendUnitRow()` columns.
   - See [references/sheets-schema.md](./references/sheets-schema.md) for exact column layouts and tab names.

## 4. Verification Before Reporting Done

Run the project validation script after every edit to verify there are no JS syntax errors in any HTML file or Apps Script file:

```bash
node .agents/skills/elec-power-dev/scripts/validate.js
```

Confirm all files pass (`ALL CHECKS PASSED`) before responding to the user.
