// LambuMart - logout page
// Clears saved user details and returns to the login page.

(function () {
  "use strict";

  var button = document.getElementById("logoutButton");
  if (!button) {
    return;
  }

  var nameEl = document.getElementById("logoutName");
  var contactEl = document.getElementById("logoutContact");
  var avatarEl = document.getElementById("logoutAvatar");
  var messageEl = document.getElementById("logout-message");
  var USER_KEY = "lambumart-user";

  function loadUser() {
    try {
      var saved = window.localStorage.getItem(USER_KEY);
      if (!saved) {
        return null;
      }
      var parsed = JSON.parse(saved);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (error) {
      return null;
    }
  }

  function getInitials(name) {
    var parts = String(name || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!parts.length) {
      return "LM";
    }
    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  var user = loadUser();
  var fullName = "LambuMart Shopper";
  var contact = "Signed in on this device";

  if (user) {
    var first = (user.firstName || "").trim();
    var last = (user.lastName || "").trim();
    var combined = (first + " " + last).trim();
    if (combined) {
      fullName = combined;
    }
    if (user.email) {
      contact = user.email;
    }
  }

  if (nameEl) {
    nameEl.textContent = fullName;
  }
  if (contactEl) {
    contactEl.textContent = contact;
  }
  if (avatarEl) {
    avatarEl.textContent = getInitials(fullName);
  }

  button.addEventListener("click", function () {
    button.disabled = true;
    button.textContent = "LOGGING OUT...";

    if (messageEl) {
      messageEl.textContent = "You have been logged out. Taking you to the login page...";
      messageEl.hidden = false;
    }

    // Clear the session right away, then show the confirmation briefly.
    if (window.LambuAuth) {
      window.LambuAuth.logout({ redirect: false });
    } else {
      try {
        window.localStorage.removeItem(USER_KEY);
      } catch (error) {
        // Ignore storage errors; still continue to login.
      }
    }

    window.setTimeout(function () {
      if (window.LambuAuth) {
        window.LambuAuth.redirectToLogin();
      } else {
        window.location.href = "login.html";
      }
    }, 700);
  });
})();
