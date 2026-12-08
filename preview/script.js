"use strict";

const copyButton = document.getElementById("copy-code");
const copyStatus = document.getElementById("copy-status");
let resetCopyLabel;

copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  clearTimeout(resetCopyLabel);
  copyButton.disabled = true;
  copyButton.textContent = "Copy code";
  copyStatus.textContent = "";

  try {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      throw new Error("Clipboard is unavailable.");
    }
    await navigator.clipboard.writeText("FABRICAPPS");
    copyButton.textContent = "Copied!";
    copyStatus.textContent = "FABRICAPPS copied to clipboard.";
    resetCopyLabel = setTimeout(() => {
      copyButton.textContent = "Copy code";
    }, 2500);
  } catch {
    copyStatus.textContent = "Couldn't copy the code. Select and copy FABRICAPPS manually.";
  } finally {
    copyButton.disabled = false;
  }
});

const headerRegister = document.querySelector(".site-header .button-compact");
const registrationDialog = document.getElementById("registration-reminder");
const registrationCountdown = document.getElementById("registration-countdown");
const registrationCancel = document.getElementById("registration-cancel");

if (typeof registrationDialog.showModal === "function") {
  let registrationTimer;
  const stopRegistration = () => {
    clearInterval(registrationTimer);
    registrationTimer = undefined;
  };

  headerRegister.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    if (registrationDialog.open) {
      return;
    }

    registrationCountdown.textContent = "5s";
    registrationDialog.showModal();
    const deadline = Date.now() + 5000;
    registrationTimer = window.setInterval(() => {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      registrationCountdown.textContent = `${seconds}s`;
      if (seconds === 0) {
        stopRegistration();
        window.location.assign(headerRegister.href);
      }
    }, 1000);
  });

  registrationCancel.addEventListener("click", () => {
    stopRegistration();
    registrationDialog.close();
  });
  registrationDialog.addEventListener("cancel", stopRegistration);
  registrationDialog.addEventListener("close", () => {
    stopRegistration();
    headerRegister.focus();
  });
  window.addEventListener("pagehide", () => {
    stopRegistration();
    if (registrationDialog.open) {
      registrationDialog.close();
    }
  });
}
