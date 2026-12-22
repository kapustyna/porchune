const comeInsideButton = document.getElementById("comeInside");
const welcomeDialog = document.getElementById("welcomeDialog");
const closeDialogButton = document.getElementById("closeDialog");
const gotItButton = document.getElementById("gotIt");

comeInsideButton.addEventListener("click", () => {
  welcomeDialog.showModal();
});

closeDialogButton.addEventListener("click", () => {
  welcomeDialog.close();
});

gotItButton.addEventListener("click", () => {
  welcomeDialog.close();
});

// Close the popup if someone clicks outside it.
welcomeDialog.addEventListener("click", (event) => {
  if (event.target === welcomeDialog) {
    welcomeDialog.close();
  }
});
