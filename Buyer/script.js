const form = document.querySelector("#orderForm");
const steps = Array.from(document.querySelectorAll("[data-step]"));
const progressSteps = Array.from(document.querySelectorAll("[data-progress-step]"));
const prevButton = document.querySelector("[data-prev]");
const nextButton = document.querySelector("[data-next]");
const stepTitle = document.querySelector("[data-step-title]");
const stepCount = document.querySelector("[data-step-count]");
const reviewContainer = document.querySelector("[data-review]");
const successNote = document.querySelector("[data-success]");
const paymentError = document.querySelector("[data-payment-error]");

const reviewGroups = [
  {
    title: "Customer",
    fields: [
      ["Full Name", "fullName"],
      ["Phone Number", "phone"],
      ["Instagram Username", "instagram"],
      ["WhatsApp Number", "whatsapp"]
    ]
  },
  {
    title: "Products",
    fields: [
      ["Product Name", "productName"],
      ["Quantity", "quantity"],
      ["Price", "price"],
      ["Notes", "notes"]
    ]
  },
  {
    title: "Delivery",
    fields: [
      ["House", "house"],
      ["Street", "street"],
      ["City", "city"],
      ["State", "state"],
      ["Pincode", "pincode"]
    ]
  },
  {
    title: "Payment",
    fields: [["Status", "payment"]]
  }
];

let currentStep = 0;

function getFieldValue(name) {
  const field = form.elements[name];

  if (!field) {
    return "";
  }

  if (field instanceof RadioNodeList) {
    return field.value;
  }

  return field.value.trim();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setFieldError(field, message) {
  const wrapper = field.closest(".field");
  const error = wrapper ? wrapper.querySelector(".error-message") : null;

  if (wrapper) {
    wrapper.classList.toggle("has-error", Boolean(message));
  }

  if (error) {
    error.textContent = message;
  }
}

function validationMessage(field) {
  if (field.validity.valueMissing) {
    return "This field is required.";
  }

  if (field.validity.patternMismatch) {
    if (field.name === "pincode") {
      return "Enter a valid 6-digit pincode.";
    }

    return "Enter a valid contact number.";
  }

  if (field.validity.rangeUnderflow) {
    return "Enter a value greater than zero.";
  }

  return "Please enter a valid value.";
}

function validateStep(index) {
  const step = steps[index];
  const fields = Array.from(step.querySelectorAll("input, textarea"));
  let isValid = true;

  fields.forEach((field) => {
    if (field.type === "radio") {
      return;
    }

    const valid = field.checkValidity();
    setFieldError(field, valid ? "" : validationMessage(field));

    if (!valid) {
      isValid = false;
    }
  });

  const radioGroup = step.querySelectorAll('input[type="radio"][name="payment"]');

  if (radioGroup.length) {
    const hasSelection = Array.from(radioGroup).some((field) => field.checked);
    paymentError.textContent = hasSelection ? "" : "Choose a payment status.";
    isValid = isValid && hasSelection;
  }

  const firstInvalid = step.querySelector(".has-error input, .has-error textarea");

  if (!isValid && firstInvalid) {
    firstInvalid.focus();
  }

  return isValid;
}

function renderReview() {
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  });

  reviewContainer.innerHTML = reviewGroups.map((group) => {
    const items = group.fields.map(([label, name]) => {
      let value = getFieldValue(name) || "-";

      if (name === "price" && value !== "-") {
        value = formatter.format(Number(value));
      }

      return `
        <div class="review-item">
          <span>${escapeHtml(label)}</span>
          <strong>${escapeHtml(value)}</strong>
        </div>
      `;
    }).join("");

    return `
      <article class="review-section">
        <h4>${escapeHtml(group.title)}</h4>
        ${items}
      </article>
    `;
  }).join("");
}

function updateStep() {
  steps.forEach((step, index) => {
    step.classList.toggle("is-active", index === currentStep);
  });

  progressSteps.forEach((step, index) => {
    step.classList.toggle("is-active", index === currentStep);
    step.classList.toggle("is-complete", index < currentStep);
  });

  const title = steps[currentStep].dataset.title;
  stepTitle.textContent = title;
  stepCount.textContent = `Step ${currentStep + 1} of ${steps.length}`;
  prevButton.disabled = currentStep === 0;
  nextButton.textContent = currentStep === steps.length - 1 ? "Submit Order" : "Next";

  if (currentStep === steps.length - 1) {
    renderReview();
  }
}

function goNext() {
  if (currentStep < steps.length - 1) {
    if (!validateStep(currentStep)) {
      return;
    }

    currentStep += 1;
    updateStep();
    return;
  }

  successNote.hidden = false;
  nextButton.disabled = true;
  nextButton.textContent = "Order Ready";
}

function goPrevious() {
  if (currentStep === 0) {
    return;
  }

  currentStep -= 1;
  successNote.hidden = true;
  nextButton.disabled = false;
  updateStep();
}

form.addEventListener("input", (event) => {
  const field = event.target;

  if (field.matches("input:not([type='radio']), textarea")) {
    setFieldError(field, "");
  }
});

form.addEventListener("change", (event) => {
  if (event.target.name === "payment") {
    paymentError.textContent = "";
  }
});

nextButton.addEventListener("click", goNext);
prevButton.addEventListener("click", goPrevious);

updateStep();
