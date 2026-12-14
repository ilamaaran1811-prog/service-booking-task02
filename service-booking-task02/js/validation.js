(function (global) {
  "use strict";

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || "").trim());
  }

  function validateBooking(formData, services, today) {
    const errors = {};
    const customerName = String(formData.customer_name || "").trim();
    const email = String(formData.email || "").trim();
    const serviceId = String(formData.service_id || "").trim();
    const bookingDate = String(formData.booking_date || "").trim();
    const service = services.find((item) => item.service_id === serviceId);

    if (!serviceId) {
      errors.service_id = "Choose a service from the list.";
    } else if (!service) {
      errors.service_id = "That service is not in the supplied service list. Choose an available option.";
    }

    if (!customerName) {
      errors.customer_name = "Enter your name.";
    } else if (customerName.length < 2) {
      errors.customer_name = "Name must contain at least 2 characters.";
    } else if (customerName.length > 80) {
      errors.customer_name = "Name must be 80 characters or fewer.";
    }

    if (!email) {
      errors.email = "Enter your email address.";
    } else if (!isValidEmail(email)) {
      errors.email = "Enter a valid email address, such as alex@example.test.";
    }

    if (!bookingDate) {
      errors.booking_date = "Choose a booking date.";
    } else if (bookingDate < today) {
      errors.booking_date = "Choose today or a future date.";
    }

    return { valid: Object.keys(errors).length === 0, errors, service };
  }

  const api = { validateBooking, isValidEmail };
  global.BookingValidation = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
