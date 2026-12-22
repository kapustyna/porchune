
// ------------------------------
// FIND PAGE ELEMENTS
// ------------------------------

const howItWorksButton = document.getElementById("howItWorksButton");
const returnButton = document.getElementById("returnButton");
const joinButton = document.getElementById("joinButton");

const howItWorksDialog = document.getElementById("howItWorksDialog");
const returnDialog = document.getElementById("returnDialog");
const joinDialog = document.getElementById("joinDialog");
const signInDialog = document.getElementById("signInDialog");

const keypad = document.getElementById("keypad");
const pinDots = document.querySelectorAll(".pin-dot");
const pinMessage = document.getElementById("pinMessage");
const continueButton = document.getElementById("continueButton");
const forgotCodeButton = document.getElementById("forgotCodeButton");


// ------------------------------
// PIN CODE
// ------------------------------

let pinCode = "";

function updatePinDisplay() {
  pinDots.forEach((dot, index) => {
    dot.classList.toggle("filled", index < pinCode.length);
  });

  continueButton.disabled = pinCode.length !== 6;
}

function addDigit(digit) {
  if (pinCode.length >= 6) return;

  pinCode += digit;
  pinMessage.textContent = "";
  updatePinDisplay();
}

function clearPin() {
  pinCode = "";
  pinMessage.textContent = "";
  updatePinDisplay();
}

function deleteDigit() {
  pinCode = pinCode.slice(0, -1);
  pinMessage.textContent = "";
  updatePinDisplay();
}


// ------------------------------
// OPEN POPUPS
// ------------------------------

howItWorksButton.addEventListener("click", () => {
  howItWorksDialog.showModal();
});

returnButton.addEventListener("click", () => {
  clearPin();
  returnDialog.showModal();
});

joinButton.addEventListener("click", () => {
  joinDialog.showModal();
});


// ------------------------------
// KEYPAD BUTTONS
// ------------------------------

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) return;

  if (button.dataset.digit !== undefined) {
    addDigit(button.dataset.digit);
  }

  if (button.dataset.action === "clear") {
    clearPin();
  }

  if (button.dataset.action === "backspace") {
    deleteDigit();
  }
});


// ------------------------------
// PHYSICAL KEYBOARD SUPPORT
// ------------------------------

returnDialog.addEventListener("keydown", (event) => {
  if (/^[0-9]$/.test(event.key)) {
    event.preventDefault();
    addDigit(event.key);
  }

  if (event.key === "Backspace") {
    event.preventDefault();
    deleteDigit();
  }

  if (event.key === "Escape") {
    clearPin();
  }
});


// ------------------------------
// CONTINUE BUTTON
// ------------------------------

continueButton.addEventListener("click", () => {
  if (pinCode.length !== 6) {
    pinMessage.textContent = "Please enter all six digits.";
    return;
  }

  returnDialog.close();
  signInDialog.showModal();
});


// ------------------------------
// FORGOT CODE
// ------------------------------

forgotCodeButton.addEventListener("click", () => {
  pinMessage.textContent =
    "Account recovery will be available when accounts are set up.";
});


// ------------------------------
// CLOSE POPUPS
// ------------------------------

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    button.closest("dialog").close();
  });
});


// Close a popup by clicking its dark backdrop.
document.querySelectorAll(".popup").forEach(dialog => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
});


// Start with six empty PIN circles.
updatePinDisplay();
