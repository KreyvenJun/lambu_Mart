// LambuMart - account page
// Reads the saved user (if any) and displays it.

(function () {
  "use strict";

  var nameEl = document.getElementById("accountName");
  var contactEl = document.getElementById("accountContact");
  var fullNameEl = document.getElementById("accountFullName");
  var emailEl = document.getElementById("accountEmail");
  var avatarEl = document.getElementById("accountAvatar");

  if (!nameEl) {
    return;
  }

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
  var fullName = "";
  var contact = "";

  if (user) {
    var first = (user.firstName || "").trim();
    var last = (user.lastName || "").trim();
    fullName = (first + " " + last).trim();
    contact = (user.email || "").trim();
  }

  if (!fullName) {
    fullName = "LambuMart Shopper";
  }
  if (!contact) {
    contact = "Signed in as a guest";
  }

  nameEl.textContent = fullName;
  if (fullNameEl) {
    fullNameEl.textContent = fullName;
  }
  if (contactEl) {
    contactEl.textContent = contact;
  }
  if (emailEl) {
    emailEl.textContent = user && user.email ? user.email : "Not provided";
  }
  if (avatarEl) {
    avatarEl.textContent = getInitials(fullName);
  }
})();
