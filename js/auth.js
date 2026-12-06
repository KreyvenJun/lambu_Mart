// ==========================================================================
// LambuMart - shared authentication
// Stores the login session in sessionStorage. Every authentication check
// in the site goes through this single file.
// ==========================================================================

(function (window, document) {
  "use strict";

  var SESSION_KEY = "lambumart-auth";
  var USER_KEY = "lambumart-user";
  var LOGIN_PAGE = "login.html";

  // ------------------------------------------------------------------------
  // Session helpers
  // ------------------------------------------------------------------------

  function readSession() {
    try {
      var saved = window.sessionStorage.getItem(SESSION_KEY);
      if (!saved) {
        return null;
      }

      var session = JSON.parse(saved);
      if (!session || session.authenticated !== true) {
        return null;
      }

      return session;
    } catch (error) {
      return null;
    }
  }

  function readProfile() {
    try {
      var saved = window.localStorage.getItem(USER_KEY);
      if (!saved) {
        return null;
      }

      var profile = JSON.parse(saved);
      return profile && typeof profile === "object" ? profile : null;
    } catch (error) {
      return null;
    }
  }

  function writeProfile(profile) {
    try {
      window.localStorage.setItem(USER_KEY, JSON.stringify(profile));
    } catch (error) {
      // Ignore storage errors; the session still works without the profile.
    }
  }

  function isLoggedIn() {
    return readSession() !== null;
  }

  function getUser() {
    var session = readSession();
    if (!session) {
      return null;
    }

    var profile = readProfile() || {};
    var firstName = String(profile.firstName || "").trim();
    var lastName = String(profile.lastName || "").trim();
    var name = String(session.name || "").trim();

    if (!name) {
      name = (firstName + " " + lastName).trim();
    }

    return {
      email: session.email || profile.email || "",
      name: name,
      firstName: firstName,
      lastName: lastName,
      loggedInAt: session.loggedInAt || ""
    };
  }

  // ------------------------------------------------------------------------
  // Login / logout
  // ------------------------------------------------------------------------

  function saveProfile(email) {
    var profile = readProfile() || {};

    profile.email = email;

    if (!profile.firstName && !profile.lastName) {
      if (email && email.indexOf("@") !== -1) {
        profile.firstName = email.split("@")[0];
      } else {
        profile.firstName = "LambuMart";
        profile.lastName = "Shopper";
      }
    }

    profile.lastLogin = new Date().toISOString();
    writeProfile(profile);

    return profile;
  }

  function login(details) {
    details = details || {};

    var email = String(details.email || "").trim();
    var profile = saveProfile(email);
    var firstName = String(profile.firstName || "").trim();
    var lastName = String(profile.lastName || "").trim();

    var session = {
      authenticated: true,
      email: email,
      name: (firstName + " " + lastName).trim(),
      loggedInAt: new Date().toISOString()
    };

    try {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch (error) {
      // Ignore storage errors.
    }

    return session;
  }

  function clearSession() {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch (error) {
      // Ignore storage errors.
    }

    try {
      window.localStorage.removeItem(USER_KEY);
    } catch (error) {
      // Ignore storage errors.
    }
  }

  function redirectToLogin() {
    try {
      // Hide the protected page while the browser navigates away.
      document.documentElement.style.visibility = "hidden";
    } catch (error) {
      // Ignore styling errors.
    }

    window.location.replace(LOGIN_PAGE);
  }

  // Clears the saved session and sends the visitor to the login page.
  // Pass { redirect: false } to clear the session without navigating.
  function logout(options) {
    options = options || {};
    clearSession();

    if (options.redirect !== false) {
      redirectToLogin();
    }
  }

  // ------------------------------------------------------------------------
  // Page guard
  // ------------------------------------------------------------------------

  function pageRequiresAuth() {
    return document.documentElement.hasAttribute("data-require-auth");
  }

  function requireAuth() {
    if (isLoggedIn()) {
      // Make sure a page restored from the back/forward cache is visible.
      document.documentElement.style.visibility = "";
      return true;
    }

    redirectToLogin();
    return false;
  }

  function guard() {
    if (!pageRequiresAuth()) {
      return true;
    }

    return requireAuth();
  }

  // Check as early as possible, before the rest of the page is used.
  guard();

  // Re-check pages restored from the browser's back/forward cache.
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      guard();
    }
  });

  // Any element marked with data-logout can log out directly.
  document.addEventListener("click", function (event) {
    var target = event.target;
    var trigger = target && target.closest ? target.closest("[data-logout]") : null;

    if (!trigger) {
      return;
    }

    event.preventDefault();
    logout();
  });

  // ------------------------------------------------------------------------
  // Shared API
  // ------------------------------------------------------------------------

  window.LambuAuth = {
    SESSION_KEY: SESSION_KEY,
    isLoggedIn: isLoggedIn,
    getUser: getUser,
    login: login,
    logout: logout,
    clearSession: clearSession,
    requireAuth: requireAuth,
    redirectToLogin: redirectToLogin
  };
})(window, document);
