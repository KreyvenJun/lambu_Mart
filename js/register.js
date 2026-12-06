(function () {
  "use strict";

  var form = document.getElementById("register-form");
  if (!form) {
    return;
  }

  var firstNameInput = document.getElementById("first-name");
  var lastNameInput = document.getElementById("last-name");
  var emailInput = document.getElementById("email");
  var passwordInput = document.getElementById("password");
  var confirmInput = document.getElementById("confirm-password");

  var firstNameError = document.getElementById("first-name-error");
  var lastNameError = document.getElementById("last-name-error");
  var emailError = document.getElementById("email-error");
  var passwordError = document.getElementById("password-error");
  var confirmError = document.getElementById("confirm-error");

  var formError = document.getElementById("form-error");
  var formSuccess = document.getElementById("form-success");
  var submitButton = document.getElementById("register-button");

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

    var firstNameValue = firstNameInput.value.trim();
    var lastNameValue = lastNameInput.value.trim();
    var emailValue = emailInput.value.trim();
    var passwordValue = passwordInput.value;
    var confirmValue = confirmInput.value;
    var valid = true;

    if (!firstNameValue) {
      setFieldError(firstNameInput, firstNameError, "Please enter your first name.");
      valid = false;
    } else {
      setFieldError(firstNameInput, firstNameError, "");
    }

    if (!lastNameValue) {
      setFieldError(lastNameInput, lastNameError, "Please enter your last name.");
      valid = false;
    } else {
      setFieldError(lastNameInput, lastNameError, "");
    }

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
      setFieldError(passwordInput, passwordError, "Please create a password.");
      valid = false;
    } else if (passwordValue.length < 6) {
      setFieldError(passwordInput, passwordError, "Password must be at least 6 characters.");
      valid = false;
    } else {
      setFieldError(passwordInput, passwordError, "");
    }

    if (!confirmValue) {
      setFieldError(confirmInput, confirmError, "Please confirm your password.");
      valid = false;
    } else if (confirmValue !== passwordValue) {
      setFieldError(confirmInput, confirmError, "Passwords do not match.");
      valid = false;
    } else {
      setFieldError(confirmInput, confirmError, "");
    }

    return valid;
  }

  // Clear a field's error as soon as the user edits it.
  [
    [firstNameInput, firstNameError],
    [lastNameInput, lastNameError],
    [emailInput, emailError],
    [passwordInput, passwordError],
    [confirmInput, confirmError]
  ].forEach(function (pair) {
    pair[0].addEventListener("input", function () {
      setFieldError(pair[0], pair[1], "");
      hideMessages();
    });
  });

  // Show / hide password for each toggle.
  form.querySelectorAll("[data-toggle-password]").forEach(function (button) {
    button.addEventListener("click", function () {
      var input = document.getElementById(button.getAttribute("aria-controls"));
      if (!input) {
        return;
      }
      var show = input.type === "password";
      input.type = show ? "text" : "password";
      button.textContent = show ? "Hide" : "Show";
      button.setAttribute("aria-pressed", String(show));
      input.focus();
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validate()) {
      var firstInvalid = form.querySelector(".is-invalid");
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    // Save a basic user record locally, then continue to login.
    submitButton.disabled = true;
    submitButton.textContent = "CREATING ACCOUNT...";
    formSuccess.textContent = "Account created! Taking you to the login page...";
    formSuccess.hidden = false;

    window.setTimeout(function () {
      window.location.href = "login.html";
    }, 1000);
  });
})();
