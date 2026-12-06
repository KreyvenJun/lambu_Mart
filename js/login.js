// LambuMart - login page
// Validates the form, toggles password visibility, and simulates a login.

(function () {
  "use strict";

  var form = document.getElementById("login-form");
  if (!form) {
    return;
  }

  var emailInput = document.getElementById("email");
  var passwordInput = document.getElementById("password");
  var emailError = document.getElementById("email-error");
  var passwordError = document.getElementById("password-error");
  var formError = document.getElementById("form-error");
  var formSuccess = document.getElementById("form-success");
  var submitButton = document.getElementById("login-button");
  var toggleButton = form.querySelector("[data-toggle-password]");

  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var MOBILE_PATTERN = /^(?:\+?63|0)9\d{9}$/;

  function normalizeMobile(value) {
    return value.replace(/[\s-]/g, "");
  }

  function isEmail(value) {
    return EMAIL_PATTERN.test(value);
  }

  function isMobile(value) {
    return MOBILE_PATTERN.test(normalizeMobile(value));
  }

  function setFieldError(input, errorBox, message) {
    input.classList.toggle("is-invalid", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
    errorBox.textContent = message || "";
  }

  function hideMessages() {
    formError.hidden = true;
    formSuccess.hidden = true;
  }

  function validate() {
    hideMessages();

    var emailValue = emailInput.value.trim();
    var passwordValue = passwordInput.value;
    var valid = true;

    if (!emailValue) {
      setFieldError(emailInput, emailError, "Please enter your email or mobile number.");
      valid = false;
    } else if (!isEmail(emailValue) && !isMobile(emailValue)) {
      setFieldError(
        emailInput,
        emailError,
        "Enter a valid email address or mobile number (e.g. 09171234567)."
      );
      valid = false;
    } else {
      setFieldError(emailInput, emailError, "");
    }

    if (!passwordValue) {
      setFieldError(passwordInput, passwordError, "Please enter your password.");
      valid = false;
    } else if (passwordValue.length < 6) {
      setFieldError(passwordInput, passwordError, "Password must be at least 6 characters.");
      valid = false;
    } else {
      setFieldError(passwordInput, passwordError, "");
    }

    return valid;
  }

  // Clear a field's error as soon as the user edits it.
  [emailInput, passwordInput].forEach(function (input) {
    input.addEventListener("input", function () {
      var errorBox = input === emailInput ? emailError : passwordError;
      setFieldError(input, errorBox, "");
      hideMessages();
    });
  });

  // Show / hide password.
  if (toggleButton) {
    toggleButton.addEventListener("click", function () {
      var show = passwordInput.type === "password";
      passwordInput.type = show ? "text" : "password";
      toggleButton.textContent = show ? "Hide" : "Show";
      toggleButton.setAttribute("aria-pressed", String(show));
      passwordInput.focus();
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validate()) {
      var firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    if (!window.LambuAuth) {
      formError.textContent = "Unable to start your session. Please refresh the page and try again.";
      formError.hidden = false;
      return;
    }

    // Save the login state in sessionStorage, then continue to home.
    submitButton.disabled = true;
    submitButton.textContent = "LOGGING IN...";
    formSuccess.textContent = "Welcome back! Taking you to the home page...";
    formSuccess.hidden = false;

    window.LambuAuth.login({ email: emailInput.value.trim() });

    window.setTimeout(function () {
      window.location.href = "home.html";
    }, 700);
  });
})();
