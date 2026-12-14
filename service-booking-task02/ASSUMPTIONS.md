# Assumptions and implementation decisions

## Source data and field mapping

The supplied practice data contains 24 fictional service records and these five fields:

| Supplied field | How the form uses it | Treatment |
|---|---|---|
| `service_id` | Service selector value and stable record key | Preserved as text (for example, `SERVICE-0001`) |
| `name` | Service display name | Displayed as supplied (for example, `Sample A`) |
| `duration_min` | Service duration in minutes | Converted to a number and displayed with `min` |
| `price` | Fictional price value | Converted to a number; displayed as `units` because no currency is specified in the data dictionary |
| `available_slot` | Available time for the selected service | Displayed read-only exactly as supplied (for example, `11:00`) |

`name` in the source dataset describes the service, not the customer. The separate `customer_name` form field captures the fictional customer's name.

## Added booking fields and rules

The supplied data does not define customer or booking-date fields. For a usable booking form, the project adds:

- `customer_name` (required): trimmed text, 2–80 characters.
- `email` (required): basic email format check; maximum input length 254 characters.
- `booking_date` (required): today or a future local calendar date. The browser date control also sets its minimum to today.
- `notes` (optional): free text up to 300 characters; it is not persisted.

No phone number, postal address, payment information, account, or password is collected because these are not required by the brief and are not present in the supplied input.

## Booking behaviour

- A service is chosen by `service_id`, not by `name`, because the supplied service names repeat.
- `available_slot` is derived from the selected service record and cannot be edited independently.
- The selected date is a customer-entered date. The practice input contains time slots but no calendar, capacity, duration conflict, or booking history data.
- A valid submit displays a confirmation summary in the page only. It does not create a server-side booking, reserve a slot, charge a price, or save customer details.
- The interface uses a local static JSON file so it can run without an API or external dependency.

## Validation decisions

The form rejects missing service, missing or too-short customer name, missing or malformed email, and missing or past booking date. It also rejects service IDs that do not exist in the supplied service list. Errors are shown beside the relevant field and in a summary near the top of the form. A valid form hides the input fields and displays a confirmation panel.

## Limitations

This is a front-end demonstration, not a production booking system. There is no authentication, backend, database, email/SMS notification, payment processing, real-time availability check, duplicate-booking prevention, or time-zone policy. `price` has no currency defined, so the UI deliberately labels it in generic units. Since the dataset has no dates or capacity, the interface cannot guarantee that a slot is still available on the chosen date.
