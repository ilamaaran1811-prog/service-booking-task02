(function () {
  "use strict";

  const form = document.getElementById("booking-form");
  const serviceSelect = document.getElementById("service_id");
  const slotInput = document.getElementById("available_slot");
  const submitButton = document.getElementById("submit-button");
  const formAlert = document.getElementById("form-alert");
  const alertList = document.getElementById("form-alert-list");
  const successPanel = document.getElementById("success-panel");
  const selectedService = document.getElementById("selected-service");
  const servicesState = { items: [] };
  const errorFields = ["service_id", "customer_name", "email", "booking_date"];

  function localDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  const today = localDateString(new Date());
  const dateInput = document.getElementById("booking_date");
  dateInput.min = today;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
  }

  function renderService(service) {
    if (!service) {
      selectedService.innerHTML = '<div class="service-placeholder"><span class="placeholder-icon">＋</span><span>Select a service to see its details</span></div>';
      document.getElementById("summary-slot").textContent = "Not selected";
      slotInput.value = "Choose a service first";
      return;
    }
    selectedService.innerHTML = `
      <div class="service-id">${escapeHtml(service.service_id)}</div>
      <div class="service-name">${escapeHtml(service.name)}</div>
      <div class="service-meta">
        <span class="meta-pill">${Number(service.duration_min)} min</span>
        <span class="meta-pill">Price: ${Number(service.price)} units</span>
      </div>`;
    slotInput.value = service.available_slot;
    document.getElementById("summary-slot").textContent = service.available_slot;
  }

  function clearErrors() {
    errorFields.forEach((name) => {
      const field = document.getElementById(name);
      const block = field.closest(".field-block");
      block.classList.remove("has-error");
      document.getElementById(`${name}-error`).textContent = "";
      field.removeAttribute("aria-invalid");
    });
    formAlert.hidden = true;
    alertList.innerHTML = "";
  }

  function showErrors(errors) {
    clearErrors();
    errorFields.forEach((name) => {
      if (!errors[name]) return;
      const field = document.getElementById(name);
      field.closest(".field-block").classList.add("has-error");
      field.setAttribute("aria-invalid", "true");
      document.getElementById(`${name}-error`).textContent = errors[name];
      const item = document.createElement("li");
      item.textContent = errors[name];
      alertList.appendChild(item);
    });
    formAlert.hidden = false;
    const firstInvalid = errorFields.find((name) => errors[name]);
    if (firstInvalid) document.getElementById(firstInvalid).focus();
  }

  serviceSelect.addEventListener("change", () => {
    const service = servicesState.items.find((item) => item.service_id === serviceSelect.value);
    renderService(service);
    if (serviceSelect.value) {
      serviceSelect.closest(".field-block").classList.remove("has-error");
      document.getElementById("service_id-error").textContent = "";
      serviceSelect.removeAttribute("aria-invalid");
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    successPanel.hidden = true;
    const formData = Object.fromEntries(new FormData(form).entries());
    const result = window.BookingValidation.validateBooking(formData, servicesState.items, today);
    if (!result.valid) {
      showErrors(result.errors);
      return;
    }

    clearErrors();
    const service = result.service;
    document.getElementById("success-name").textContent = formData.customer_name.trim();
    document.getElementById("success-summary").textContent = `${service.name} (${service.service_id}) is selected for ${formData.booking_date} at ${service.available_slot}. Duration: ${service.duration_min} minutes. Price: ${service.price} units.`;
    successPanel.hidden = false;
    form.hidden = true;
    successPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  document.getElementById("book-another").addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    successPanel.hidden = true;
    clearErrors();
    dateInput.min = today;
    renderService(null);
    document.getElementById("customer_name").focus();
  });

  fetch("./data/services.json")
    .then((response) => {
      if (!response.ok) throw new Error(`Could not load services (${response.status}).`);
      return response.json();
    })
    .then((services) => {
      if (!Array.isArray(services) || services.length === 0) throw new Error("The service list is empty or invalid.");
      servicesState.items = services;
      serviceSelect.innerHTML = '<option value="">Choose a service…</option>' + services.map((service) =>
        `<option value="${escapeHtml(service.service_id)}">${escapeHtml(service.service_id)} — ${escapeHtml(service.name)} · ${Number(service.duration_min)} min · ${Number(service.price)} units</option>`
      ).join("");
      submitButton.disabled = false;
      renderService(null);
    })
    .catch((error) => {
      serviceSelect.innerHTML = '<option value="">Service list unavailable</option>';
      const item = document.createElement("li");
      item.textContent = `${error.message} Start the project with a local web server (see README).`;
      alertList.appendChild(item);
      formAlert.hidden = false;
    });
})();
