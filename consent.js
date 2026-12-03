/* SautiLume cookie notice.
   Shown once per browser, as a bar at the bottom of the page, until the visitor chooses Allow all, Allow essential cookies only, or Decline.
   The site sets no advertising or tracking cookies. Decline and Essential only switch off the
   anonymous usage counts (usage.js reads this choice); Allow all keeps them.
   The choice is saved in localStorage, key "sl_cookie_consent". */
(function () {
  "use strict";
  var KEY = "sl_cookie_consent";
  var STYLE_ID = "slConsentStyle";
  var BANNER_ID = "slConsent";

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; }
  }
  function write(choice) {
    try { localStorage.setItem(KEY, JSON.stringify({ choice: choice, date: new Date().toISOString() })); } catch (e) {}
  }
  function clear() {
    try { localStorage.removeItem(KEY); } catch (e) {}
  }

  var css =
    ".sl-consent{position:fixed;left:0;right:0;bottom:0;z-index:1000;display:flex;align-items:center;justify-content:center;gap:20px;" +
      "padding:14px 24px calc(14px + env(safe-area-inset-bottom));" +
      "background:#0f1a3d;border-top:3px solid #2BC5EA;color:#fff;box-shadow:0 -14px 40px -16px rgba(15,26,61,0.6);" +
      "font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Helvetica,Arial,sans-serif;animation:slConsentIn .3s ease-out}" +
    ".sl-consent-body{flex:1 1 auto;min-width:0;max-width:820px}" +
    ".sl-consent-text{margin:0;font-size:0.9rem;line-height:1.5;color:#e3ecff}" +
    ".sl-consent-text strong{color:#fff}" +
    ".sl-consent-text a,.sl-consent .sl-essential{color:#2BC5EA;font-weight:700}" +
    ".sl-consent .sl-essential{background:none;border:0;padding:0;font:inherit;font-weight:700;text-decoration:underline;cursor:pointer;color:#2BC5EA;white-space:normal}" +
    ".sl-consent-actions{flex:0 0 auto;display:flex;gap:10px;align-items:center}" +
    ".sl-consent button.sl-btn{font:inherit;font-weight:700;font-size:0.92rem;line-height:1.2;border-radius:999px;" +
      "padding:11px 22px;cursor:pointer;border:2px solid transparent;white-space:nowrap}" +
    ".sl-consent .sl-decline{background:transparent;color:#fff;border-color:rgba(255,255,255,0.4)}" +
    ".sl-consent .sl-decline:hover{border-color:#fff}" +
    ".sl-consent .sl-accept{background:linear-gradient(90deg,#2BC5EA,#A6CE39);color:#0f1a3d}" +
    ".sl-consent .sl-accept:hover{opacity:0.9}" +
    ".sl-consent button:focus-visible,.sl-consent a:focus-visible{outline:3px solid #fff;outline-offset:2px}" +
    "@keyframes slConsentIn{from{opacity:0;transform:translateY(100%)}to{opacity:1;transform:translateY(0)}}" +
    "@media (max-width:720px){.sl-consent{flex-direction:column;align-items:stretch;gap:12px;padding:14px 16px calc(14px + env(safe-area-inset-bottom))}" +
      ".sl-consent-actions button{flex:1}}" +
    "@media (prefers-reduced-motion:reduce){.sl-consent{animation:none}}" +
    "@media print{.sl-consent{display:none}}";

  var html =
    '<div class="sl-consent-body">' +
      '<p class="sl-consent-text" id="slConsentText" role="group"><strong id="slConsentTitle">Cookies.</strong> We use essential cookies to run this site. With your OK we also count visits anonymously to improve SautiLume. ' +
        'No ads, no tracking, and we never store your questions or voice. ' +
        '<button type="button" class="sl-essential">Allow essential cookies only</button> &middot; <a href="cookies.html">Cookie settings</a></p>' +
    '</div>' +
    '<div class="sl-consent-actions">' +
      '<button type="button" class="sl-btn sl-decline">Decline</button>' +
      '<button type="button" class="sl-btn sl-accept">Allow all</button>' +
    '</div>';

  function show() {
    if (document.getElementById(BANNER_ID)) return;
    if (!document.getElementById(STYLE_ID)) {
      var style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = css;
      document.head.appendChild(style);
    }
    var banner = document.createElement("div");
    banner.id = BANNER_ID;
    banner.className = "sl-consent";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-modal", "false");
    banner.setAttribute("aria-labelledby", "slConsentTitle");
    banner.setAttribute("aria-describedby", "slConsentText");
    banner.innerHTML = html;

    function choose(choice) {
      write(choice);
      banner.parentNode.removeChild(banner);
      document.dispatchEvent(new CustomEvent("sl-consent-change", { detail: { choice: choice } }));
    }
    banner.querySelector(".sl-accept").addEventListener("click", function () { choose("accepted"); });
    banner.querySelector(".sl-decline").addEventListener("click", function () { choose("declined"); });
    banner.querySelector(".sl-essential").addEventListener("click", function () { choose("essential"); });

    // Bottom bar. Placed first in the DOM so keyboard and screen reader users reach it early.
    document.body.insertBefore(banner, document.body.firstChild);
  }

  window.SautiLumeConsent = {
    get: function () { var v = read(); return (v && v.choice) || null; },
    reset: function () { clear(); show(); }
  };

  if (!read()) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show);
    else show();
  }
})();
