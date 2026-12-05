
// COR Medical Centers - Appointment Form

document.addEventListener("DOMContentLoaded", () => {

  const providersByService = {
    "Pain Management": "Dr. Choxi",
    "Physician Assistant": "PA Maria Salado",
    "Chiropractic Care": "Dania Salal"
  };

  const serviceSelect = document.getElementById("service");
  const providerSelect = document.getElementById("provider");
  const dateInput = document.getElementById("date");
  const appointmentForm = document.getElementById("appointmentForm");
  const confirmation = document.getElementById("confirmation");

  // Check that all required HTML elements exist
  if (
    !serviceSelect ||
    !providerSelect ||
    !dateInput ||
    !appointmentForm ||
    !confirmation
  ) {
    console.error("Some required HTML elements are missing.");
    return;
  }

  // Automatically select the provider
  // according to the selected medical service

  serviceSelect.addEventListener("change", () => {
    const provider = providersByService[serviceSelect.value] || "";
    providerSelect.value = provider;
  });

  // Select service directly from service cards

  document.querySelectorAll(".choose-service").forEach((link) => {

    link.addEventListener("click", () => {

      const service = link.dataset.service;

      if (service && providersByService[service]) {
        serviceSelect.value = service;
        providerSelect.value = providersByService[service];
      }

    });

  });

  // Prevent selecting dates in the past

  const today = new Date();

  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  )
    .toISOString()
    .split("T")[0];

  dateInput.min = localToday;

  // Update copyright year

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Handle appointment form submission

  appointmentForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!appointmentForm.reportValidity()) {
      return;
    }

    const formData = new FormData(appointmentForm);

    const fullName = formData.get("fullName");
    const service = formData.get("service");
    const provider = formData.get("provider");
    const date = formData.get("date");
    const time = formData.get("time");

    const formattedDate = new Date(
      `${date}T12:00:00`
    ).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });

    confirmation.innerHTML = `
      <strong>Appointment Request Prepared!</strong><br><br>

      Thank you, ${escapeHTML(fullName)}!<br><br>

      <strong>Appointment Details:</strong><br>

      Medical Service: ${escapeHTML(service)}<br>

      Healthcare Provider: ${escapeHTML(provider)}<br>

      Preferred Date: ${escapeHTML(formattedDate)}<br>

      Preferred Time: ${escapeHTML(time)}<br><br>

      <strong>Important:</strong> This is a demonstration only.
      Your appointment has not been booked or transmitted.
    `;

    confirmation.style.display = "block";

    confirmation.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });

  });

  // Protect the confirmation message from HTML injection

  function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, (character) => {

      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      };

      return entities[character];

    });

  }

});
