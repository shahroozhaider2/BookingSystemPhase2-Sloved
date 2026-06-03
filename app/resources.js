
// ===============================
// DOM references
// ===============================
const actions = document.getElementById("resourceActions");
const resourceNameContainer = document.getElementById("resourceNameContainer");

const role = "admin";

let createButton = null;
let updateButton = null;
let deleteButton = null;

let resourceNameInput = null;
let resourceDescriptionInput = null;

// ===============================
// Button helpers
// ===============================
const BUTTON_BASE_CLASSES =
  "w-full rounded-2xl px-6 py-3 text-sm font-semibold transition-all duration-200 ease-out";

const BUTTON_ENABLED_CLASSES =
  "bg-brand-primary text-white hover:bg-brand-dark/80 shadow-soft";

function addButton({ label, type = "button", value, classes = "" }) {
  const btn = document.createElement("button");

  btn.type = type;
  btn.textContent = label;
  btn.name = "action";

  if (value) {
    btn.value = value;
  }

  btn.className =
    `${BUTTON_BASE_CLASSES} ${classes}`.trim();

  actions.appendChild(btn);

  return btn;
}

function setButtonEnabled(btn, enabled) {
  if (!btn) return;

  btn.disabled = !enabled;

  btn.classList.toggle(
    "cursor-not-allowed",
    !enabled
  );

  btn.classList.toggle(
    "opacity-50",
    !enabled
  );

  if (!enabled) {
    btn.classList.remove(
      "hover:bg-brand-dark/80"
    );
  } else {
    btn.classList.add(
      "hover:bg-brand-dark/80"
    );
  }
}

function renderActionButtons(currentRole) {

  if (currentRole === "reserver") {

    createButton = addButton({
      label: "Create",
      type: "submit",
      value: "create",
      classes: BUTTON_ENABLED_CLASSES
    });

  } else if (currentRole === "admin") {

    createButton = addButton({
      label: "Create",
      type: "submit",
      value: "create",
      classes: BUTTON_ENABLED_CLASSES
    });

    updateButton = addButton({
      label: "Update",
      value: "update",
      classes: BUTTON_ENABLED_CLASSES
    });

    deleteButton = addButton({
      label: "Delete",
      value: "delete",
      classes: BUTTON_ENABLED_CLASSES
    });
  }

  setButtonEnabled(createButton, false);
}

// ===============================
// Resource name input
// ===============================
function createResourceNameInput(container) {

  const input = document.createElement("input");

  input.id = "resourceName";
  input.name = "resourceName";
  input.type = "text";

  input.placeholder =
    "e.g., Meeting Room A";

  input.className = `
    mt-2 w-full rounded-2xl border border-black/10 bg-white
    px-4 py-3 text-sm outline-none
    focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/30
    transition-all duration-200 ease-out
  `;

  container.appendChild(input);

  return input;
}

// ===============================
// Validation
// ===============================
function isResourceNameValid(value) {

  const trimmed = value.trim();

  const allowedPattern =
    /^[a-zA-Z0-9äöåÄÖÅ ]+$/;

  return (
    trimmed.length >= 5 &&
    trimmed.length <= 30 &&
    allowedPattern.test(trimmed)
  );
}

function isResourceDescriptionValid(value) {

  const trimmed = value.trim();

  const allowedPattern =
    /^[a-zA-Z0-9äöåÄÖÅ ,.]+$/;

  return (
    trimmed.length >= 10 &&
    trimmed.length <= 50 &&
    allowedPattern.test(trimmed)
  );
}

window.isResourceNameValid =
  isResourceNameValid;

window.isResourceDescriptionValid =
  isResourceDescriptionValid;

// ===============================
// Visual states
// ===============================
function setInputVisualState(
  input,
  state
) {

  input.classList.remove(
    "border-green-500",
    "bg-green-100",
    "focus:ring-green-500/30",
    "border-red-500",
    "bg-red-100",
    "focus:ring-red-500/30"
  );

  if (state === "valid") {

    input.classList.add(
      "border-green-500",
      "bg-green-100",
      "focus:ring-green-500/30"
    );

  } else if (state === "invalid") {

    input.classList.add(
      "border-red-500",
      "bg-red-100",
      "focus:ring-red-500/30"
    );
  }
}

// ===============================
// Form validation
// ===============================
function validateForm() {

  const nameValue =
    resourceNameInput.value;

  const descriptionValue =
    resourceDescriptionInput.value;

  const nameValid =
    isResourceNameValid(nameValue);

  const descriptionValid =
    isResourceDescriptionValid(
      descriptionValue
    );

  if (nameValue.trim() === "") {
    setInputVisualState(
      resourceNameInput,
      "neutral"
    );
  } else {
    setInputVisualState(
      resourceNameInput,
      nameValid
        ? "valid"
        : "invalid"
    );
  }

  if (
    descriptionValue.trim() === ""
  ) {
    setInputVisualState(
      resourceDescriptionInput,
      "neutral"
    );
  } else {
    setInputVisualState(
      resourceDescriptionInput,
      descriptionValid
        ? "valid"
        : "invalid"
    );
  }

  setButtonEnabled(
    createButton,
    nameValid && descriptionValid
  );
}

// ===============================
// Bootstrapping
// ===============================
renderActionButtons(role);

resourceNameInput =
  createResourceNameInput(
    resourceNameContainer
  );

resourceDescriptionInput =
  document.getElementById(
    "resourceDescription"
  );

resourceNameInput.addEventListener(
  "input",
  validateForm
);

resourceDescriptionInput.addEventListener(
  "input",
  validateForm
);

validateForm();

