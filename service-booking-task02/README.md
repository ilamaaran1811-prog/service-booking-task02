# Service Desk — Service Booking Form (SWYNEX Task 02)

A responsive, client-side booking form built for the simulated service booking project. It reads the 24 supplied fictional practice services, validates the booking details, and presents a confirmation only when the form is valid.

> **Simulation only:** This project does not create a real booking, send an email, take payment, store customer details, or connect to a production service.

## Run locally

Requirements: Python 3 (for a local static file server) and a modern browser. No npm packages or internet connection are required.

```bash
cd service-booking-task02
python -m http.server 8000
```

Open `http://localhost:8000` in your browser. Keep the folder structure intact so the app can load `data/services.json`, the CSS, and JavaScript files.

## Project contents

| Path | Purpose |
|---|---|
| `index.html` | Booking form and confirmation interface |
| `css/styles.css` | Responsive layout and styling |
| `js/app.js` | Loads service data, updates the selected service summary, and handles the form flow |
| `js/validation.js` | Reusable booking validation rules |
| `data/practice-data.csv` | Unmodified supplied practice CSV (24 rows, 5 fields) |
| `data/data-dictionary.csv` | Supplied field definitions and units |
| `data/services.json` | Working JSON copy used by the browser |
| `source-files/` | Supplied task brief, learning guide, checklist, and mock JSON input |
| `evidence/` | Completed validation template and browser screenshots |
| `tests/validation.test.js` | Five dependency-free Node.js tests for validation logic |
| `ASSUMPTIONS.md` | Field mapping, assumptions, decisions, and limitations |
| `VALIDATION_REPORT.md` | Expected and observed test outcomes with evidence references |

## Input-to-output workflow

1. Start with the supplied `data/practice-data.csv`; keep that original file unchanged.
2. Convert its 24 rows into `data/services.json`. Preserve `service_id` as text, convert `duration_min` and `price` to numeric values, and retain `name` and `available_slot` as supplied.
3. The form loads the JSON locally. A selected `service_id` resolves to one service record; its `name`, `duration_min`, `price`, and `available_slot` appear in the side summary. The available time is read-only and comes from that same row.
4. The browser validates required booking fields. Invalid entries receive field-level explanations and a summary; a valid entry receives a local confirmation summary.
5. Record the test outcomes in `evidence/validation-template-completed.csv` and review the screenshots in `evidence/`.

## Validation tests

Run the automated validation tests with:

```bash
npm test
```

The tests use Node's built-in test runner and require no package installation. They cover a valid booking, missing fields, a past date, malformed email, and an unknown service ID. Browser screenshots provide visual evidence for the normal, missing-input, and past-date cases.

## Inputs and privacy

All service information comes from the supplied fictional practice dataset and supplied supporting files. The example customer name and email used in screenshots are synthetic (`Alex Demo`, `alex.demo@example.test`). Do not enter real personal information. No network submission or persistent browser storage is implemented.

See [ASSUMPTIONS.md](ASSUMPTIONS.md) for detailed field rules and limitations, and [VALIDATION_REPORT.md](VALIDATION_REPORT.md) for test evidence.
