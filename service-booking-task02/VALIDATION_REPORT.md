# Validation report

Validation was performed against the local simulated booking form. The expected behaviour is to accept a complete entry using a supplied service and to reject missing or invalid required fields with clear corrective messages.

| Test | Input | Expected result | Observed result | Status | Evidence |
|---|---|---|---|---|---|
| T01 — Normal input | `SERVICE-0001`, Alex Demo, `alex.demo@example.test`, `2027-01-01` | Accept the input and show a confirmation using the selected service's supplied time and details. | Confirmation appeared for Sample A / SERVICE-0001 at 11:00; duration 84 minutes and price 306 units. | PASS | `evidence/04-successful-demo-booking.png` |
| T02 — Missing input | Submit with service, name, email, and date blank. | Reject the form and identify each missing required field. | Four actionable messages appeared: choose a service, enter your name, enter your email address, and choose a booking date. No confirmation appeared. | PASS | `evidence/02-missing-required-fields.png` |
| T03 — Constraint violation | Complete the required fields but enter a past date (`2020-01-01`). | Reject the form and explain that the booking date must be today or a future date. | The date field was highlighted and the message “Choose today or a future date.” appeared. No confirmation appeared. | PASS | `evidence/03-past-date-rejected.png` |
| T04 — Invalid email | Complete the other required fields but enter `bad-email`. | Reject the form and explain the email format requirement. | Email validation displayed “Enter a valid email address, such as alex@example.test.” No confirmation appeared. | PASS | Verified in browser automation; no dedicated screenshot retained. |
| T05 — Unknown service ID | Pass `SERVICE-9999` to the validation function. | Reject the service ID because it is not in the supplied list. | Validation returned an error instructing the user to choose an available option. | PASS | Automated unit test in `tests/validation.test.js`. |

## Test execution

- `npm test`: 5 tests passed, 0 failed.
- Browser automation: page loaded, supplied service data loaded, missing fields rejected, past date rejected, a valid booking confirmed, and malformed email rejected.
- `evidence/01-booking-form.png` shows the initial form before entry.

Test names and outcomes can be reproduced with `npm test`. Visual browser checks can be repeated by starting the local server as documented in `README.md` and exercising the form in a browser.

A further responsive check at a 390-pixel viewport completed without horizontal overflow; see `evidence/05-mobile-layout.png`. The supplied CSV and generated JSON working copy were also compared programmatically: all 24 records and all five fields matched (numeric fields were converted to numbers, and `service_id` remained text). Test output is retained in `evidence/unit-test-results.txt` and `evidence/browser-validation-results.txt`.
