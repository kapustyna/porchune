
const codeInput = document.getElementById("porchCode");
const dots = document.querySelectorAll(".code-dot");
const keypadButtons = document.querySelectorAll(".key");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

const noticeDialog = document.getElementById("noticeDialog");
const signupDialog = document.getElementById("signupDialog");

function updateDisplay() {
  const code = codeInput.value;

  dots.forEach((dot, index) => {
    dot.classList.toggle("filled", index < code.length);
  });
}

function addDigit(digit) {
  if (codeInput.value.length < 6) {
    codeInput.value += digit;
    updateDisplay();
    loginMessage.textContent = "";
  }
}

function clearCode() {
  codeInput.value = "";
  updateDisplay();
  loginMessage.textContent = "";
}

function removeDigit() {
  codeInput.value = codeInput.value.slice(0, -1);
  updateDisplay();
  loginMessage.textContent = "";
}

// Keypad buttons: respond to taps and mouse clicks.
keypadButtons.forEach(button => {
  button.addEventListener("pointerup", event => {
    event.preventDefault();

    if (button.dataset.key !== undefined) {
      addDigit(button.dataset.key);
    }

    if (button.dataset.action === "clear") {
      clearCode();
    }

    if (button.dataset.action === "backspace") {
      removeDigit();
    }
  });
});

// Allow physical keyboard input too.
codeInput.addEventListener("input", () => {
  codeInput.value = codeInput.value.replace(/\D/g, "").slice(0, 6);
  updateDisplay();
});

// Handle Enter.
loginForm.addEventListener("submit", event => {
  event.preventDefault();

  if (codeInput.value.length !== 6) {
    loginMessage.textContent = "Please enter all six digits.";
    return;
  }

  document.getElementById("dialogTitle").textContent =
    "Your porch is nearly ready!";

  document.getElementById("dialogMessage").textContent =
    "The account sign-in system isn't connected yet. We'll add that when we set up Supabase.";

  noticeDialog.showModal();
});

// Forgot code.
document.getElementById("forgotCode").addEventListener("click", () => {
  document.getElementById("dialogTitle").textContent = "Locked out?";

  document.getElementById("dialogMessage").textContent =
    "We'll build your account recovery system when we set up Porchune accounts.";

  noticeDialog.showModal();
});

// New neighbour.
document.getElementById("newNeighbour").addEventListener("click", () => {
  signupDialog.showModal();
});

// Close dialogs.
document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    button.closest("dialog").close();
  });
});
