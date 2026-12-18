/* SautiLume accessibility tools.
   One button, labelled "Accessibility", opens a small panel with:
   larger and smaller text, high contrast, dark mode, grayscale, underlined links,
   easy-read font, stop moving pictures, read this page aloud, and reset.
   Built in house: no third-party widget, no outside scripts, nothing sent anywhere.
   The visitor's choices are kept in this browser's local storage under "sl_a11y",
   so they stay on every page and on the next visit. Reset clears them. */
(function () {
  var KEY = "sl_a11y";
  var SIZES = [100, 115, 130, 150, 175];
  var FLAGS = ["contrast", "dark", "gray", "links", "font", "still"];
  var root = document.documentElement;
  var state = load();

  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    if (!s || typeof s !== "object") s = {};
    if (SIZES.indexOf(s.size) < 0) s.size = 100;
    return s;
  }
  function save() {
    var empty = state.size === 100 && FLAGS.every(function (f) { return !state[f]; });
    try { empty ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }
  function apply() {
    root.style.fontSize = state.size === 100 ? "" : state.size + "%";
    FLAGS.forEach(function (f) { root.classList.toggle("a11y-" + f, !!state[f]); });
  }
  apply(); /* runs before the page paints, so there is no flash of the old look */

  var css =
    ".a11y-btn{display:inline-flex;align-items:center;gap:8px;font:inherit;font-weight:700;font-size:0.92rem;color:#1B2A5A;background:#fff;" +
      "border:2px solid #1B2A5A;border-radius:999px;padding:7px 14px;cursor:pointer;line-height:1.2;min-height:44px}" +
    ".a11y-btn[aria-expanded=true]{background:#1B2A5A;color:#fff}" +
    ".a11y-btn svg{width:22px;height:22px;flex:0 0 auto}" +
    ".a11y-btn:focus-visible,.a11y-panel button:focus-visible{outline:3px solid #2BC5EA;outline-offset:3px}" +
    "@media (max-width:520px){.a11y-btn{padding:7px 9px}.a11y-btn .a11y-word{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}}" +
    ".a11y-slot{display:flex;align-items:center}" +
    ".a11y-panel{position:fixed;top:76px;right:16px;z-index:1100;width:min(340px,calc(100vw - 32px));max-height:calc(100vh - 96px);overflow:auto;" +
      "background:#fff;color:#1B2A5A;border:2px solid #1B2A5A;border-radius:16px;padding:16px;box-shadow:0 18px 40px -12px rgba(27,42,90,.35);" +
      "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;font-size:1rem;line-height:1.4}" +
    ".a11y-panel[hidden]{display:none}" +
    ".a11y-panel h2{font-size:1.1rem;margin:0 0 4px}" +
    ".a11y-panel p.a11y-hint{margin:0 0 12px;font-size:0.85rem;color:#44547A}" +
    ".a11y-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}" +
    ".a11y-panel button.a11y-opt{font:inherit;font-size:0.92rem;font-weight:700;text-align:left;color:#1B2A5A;background:#F4F8FB;" +
      "border:2px solid #E3E9F2;border-radius:12px;padding:10px 12px;min-height:48px;cursor:pointer}" +
    ".a11y-panel button.a11y-opt[aria-pressed=true]{background:#1B2A5A;border-color:#1B2A5A;color:#fff}" +
    ".a11y-panel button.a11y-wide{grid-column:1 / -1}" +
    ".a11y-size{grid-column:1 / -1;display:flex;align-items:center;justify-content:space-between;gap:8px}" +
    ".a11y-size output{font-weight:700;font-size:0.92rem;min-width:7em;text-align:center}" +
    ".a11y-size button.a11y-opt{flex:1;text-align:center}" +
    ".a11y-close{float:right;font:inherit;font-weight:700;background:none;border:0;color:#1B2A5A;cursor:pointer;padding:4px 6px;min-height:44px}" +
    ".a11y-live{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
    /* Underlined links */
    "html.a11y-links a{text-decoration:underline !important;text-underline-offset:3px}" +
    /* Easy-read font: plain, wide letters with more space between lines and words */
    "html.a11y-font body,html.a11y-font body *:not(svg):not(svg *){font-family:Verdana,Tahoma,'Trebuchet MS',sans-serif !important;" +
      "letter-spacing:0.03em !important;word-spacing:0.12em !important}" +
    "html.a11y-font p,html.a11y-font li{line-height:1.85 !important}" +
    /* Grayscale: whole page except the panel itself */
    "html.a11y-gray body > *:not(.a11y-panel){filter:grayscale(1)}" +
    /* Stop moving pictures: no slides, fades or smooth scrolling */
    "html.a11y-still,html.a11y-still *{scroll-behavior:auto !important;animation:none !important;transition:none !important}" +
    /* High contrast: black on white, blue underlined links, thick focus ring. Photos are left as they are. */
    "html.a11y-contrast body,html.a11y-contrast body *:not(img):not(svg):not(svg *):not(video){background-color:#fff !important;background-image:none !important;" +
      "color:#000 !important;-webkit-text-fill-color:#000 !important;border-color:#000 !important;box-shadow:none !important;text-shadow:none !important}" +
    "html.a11y-contrast a,html.a11y-contrast a *{color:#0000CC !important;-webkit-text-fill-color:#0000CC !important;text-decoration:underline !important}" +
    "html.a11y-contrast :focus-visible{outline:4px solid #000 !important;outline-offset:3px !important}" +
    "html.a11y-contrast .a11y-panel button.a11y-opt[aria-pressed=true],html.a11y-contrast .a11y-btn[aria-expanded=true]{background-color:#000 !important;color:#fff !important;-webkit-text-fill-color:#fff !important}" +
    /* Dark mode: white and yellow on black. Photos are left as they are, unlike a colour flip. */
    "html.a11y-dark body,html.a11y-dark body *:not(img):not(svg):not(svg *):not(video){background-color:#000 !important;background-image:none !important;" +
      "color:#fff !important;-webkit-text-fill-color:#fff !important;border-color:#fff !important;box-shadow:none !important;text-shadow:none !important}" +
    "html.a11y-dark a,html.a11y-dark a *{color:#FFEB3B !important;-webkit-text-fill-color:#FFEB3B !important;text-decoration:underline !important}" +
    "html.a11y-dark :focus-visible{outline:4px solid #FFEB3B !important;outline-offset:3px !important}" +
    "html.a11y-dark .a11y-panel button.a11y-opt[aria-pressed=true],html.a11y-dark .a11y-btn[aria-expanded=true]{background-color:#FFEB3B !important;color:#000 !important;-webkit-text-fill-color:#000 !important}" +
    /* The part being read aloud gets a clear outline so people can follow along */
    ".a11y-reading{outline:3px solid #2BC5EA !important;outline-offset:4px;border-radius:4px}" +
    "html.a11y-dark .a11y-reading{outline-color:#FFEB3B !important}html.a11y-contrast .a11y-reading{outline-color:#000 !important}";
  var style = document.createElement("style");
  style.id = "a11yStyles";
  style.appendChild(document.createTextNode(css));
  (document.head || root).appendChild(style);

  var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><circle cx="12" cy="4" r="2.2"/>' +
    '<path d="M20.5 7.2c-2.6.7-5.6 1-8.5 1s-5.9-.3-8.5-1l-.5 1.9c2.1.6 4.5.9 6.8 1.1V13l-2.2 8.3 1.9.5L11.4 15h1.2l1.9 6.8 1.9-.5L14.2 13v-2.8c2.3-.2 4.7-.5 6.8-1.1z"/></svg>';

  var canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  function opt(id, label, wide) {
    return '<button type="button" class="a11y-opt' + (wide ? " a11y-wide" : "") + '" data-a11y="' + id + '" aria-pressed="false">' + label + "</button>";
  }

  function build() {
    var slot = document.getElementById("a11ySlot");
    if (!slot) {
      /* Other pages: put the button in the page header, before the "Back to site" link */
      var header = document.querySelector("header .wrap") || document.querySelector("header");
      slot = document.createElement("div");
      slot.id = "a11ySlot";
      if (header) {
        var back = header.querySelector("a.back");
        slot.style.marginLeft = "auto";
        slot.style.marginRight = "16px";
        header.insertBefore(slot, back || null);
      } else {
        slot.style.cssText = "position:fixed;top:12px;right:12px;z-index:1100";
        document.body.appendChild(slot);
      }
    }
    slot.classList.add("a11y-slot");

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "a11y-btn";
    btn.id = "a11yButton";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "a11yPanel");
    btn.innerHTML = ICON + '<span class="a11y-word">Accessibility</span>';
    slot.appendChild(btn);

    var panel = document.createElement("div");
    panel.className = "a11y-panel";
    panel.id = "a11yPanel";
    panel.hidden = true;
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", "a11yTitle");
    panel.innerHTML =
      '<button type="button" class="a11y-close" aria-label="Close accessibility tools">Close</button>' +
      '<h2 id="a11yTitle">Accessibility tools</h2>' +
      '<p class="a11y-hint">Change how this website looks and sounds. Your choices stay on this device only.</p>' +
      '<div class="a11y-grid">' +
        '<div class="a11y-size" role="group" aria-label="Text size">' +
          '<button type="button" class="a11y-opt" data-a11y="smaller">A&minus; Smaller</button>' +
          '<output id="a11ySizeOut" aria-live="polite"></output>' +
          '<button type="button" class="a11y-opt" data-a11y="larger">A+ Larger</button>' +
        "</div>" +
        opt("contrast", "High contrast") +
        opt("dark", "Dark mode") +
        opt("gray", "Grayscale") +
        opt("links", "Underline links") +
        opt("font", "Easy-read font") +
        opt("still", "Stop moving pictures") +
        (canSpeak ? opt("read", "Read this page aloud", true) : "") +
        '<button type="button" class="a11y-opt a11y-wide" data-a11y="reset">Reset all</button>' +
      "</div>";
    document.body.appendChild(panel);

    var live = document.createElement("div");
    live.className = "a11y-live";
    live.setAttribute("role", "status");
    live.setAttribute("aria-live", "polite");
    document.body.appendChild(live);

    function say(msg) { live.textContent = ""; setTimeout(function () { live.textContent = msg; }, 60); }

    function sync() {
      FLAGS.forEach(function (f) {
        var b = panel.querySelector('[data-a11y="' + f + '"]');
        if (b) b.setAttribute("aria-pressed", state[f] ? "true" : "false");
      });
      var r = panel.querySelector('[data-a11y="read"]');
      if (r) {
        r.setAttribute("aria-pressed", reading ? "true" : "false");
        r.textContent = reading ? "Stop reading" : "Read this page aloud";
      }
      panel.querySelector("#a11ySizeOut").textContent = "Text " + state.size + "%";
      panel.querySelector('[data-a11y="smaller"]').disabled = state.size === SIZES[0];
      panel.querySelector('[data-a11y="larger"]').disabled = state.size === SIZES[SIZES.length - 1];
    }

    function open(show) {
      panel.hidden = !show;
      btn.setAttribute("aria-expanded", show ? "true" : "false");
      if (show) { var first = panel.querySelector("button.a11y-opt:not([disabled])"); if (first) first.focus(); }
    }

    btn.addEventListener("click", function () { open(panel.hidden); });
    panel.querySelector(".a11y-close").addEventListener("click", function () { open(false); btn.focus(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) { open(false); btn.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) open(false);
    });

    var NAMES = { contrast: "High contrast", dark: "Dark mode", gray: "Grayscale", links: "Underline links", font: "Easy-read font", still: "Stop moving pictures" };

    panel.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-a11y]") : null;
      if (!b) return;
      var a = b.getAttribute("data-a11y");
      var i = SIZES.indexOf(state.size);
      if (a === "larger" && i < SIZES.length - 1) { state.size = SIZES[i + 1]; say("Text size " + state.size + " percent"); }
      else if (a === "smaller" && i > 0) { state.size = SIZES[i - 1]; say("Text size " + state.size + " percent"); }
      else if (a === "reset") {
        state = { size: 100 }; stopReading(); say("All settings reset");
      } else if (a === "read") {
        reading ? (stopReading(), say("Stopped reading")) : startReading();
      } else if (NAMES[a]) {
        state[a] = !state[a];
        /* High contrast and dark mode cannot both be on */
        if (a === "contrast" && state.contrast) state.dark = false;
        if (a === "dark" && state.dark) state.contrast = false;
        say(NAMES[a] + (state[a] ? " on" : " off"));
      }
      apply(); save(); sync();
    });

    /* Read aloud with the phone's or computer's own voice. Nothing leaves the device.
       Text is spoken one sentence at a time, because Chrome stops long speech after about 15 seconds. */
    var reading = false, queue = [], current = null;
    function blocks() {
      var main = document.getElementById("main") || document.querySelector("main") || document.body;
      return Array.prototype.filter.call(
        main.querySelectorAll("h1,h2,h3,h4,p,li,summary,figcaption,td,th,blockquote"),
        function (el) {
          if (el.closest(".a11y-panel,[aria-hidden=true],[hidden]")) return false;
          if (el.parentElement && el.parentElement.closest("p,li,td,th,blockquote")) return false;
          var r = el.getBoundingClientRect();
          return (r.width > 0 || r.height > 0) && el.textContent.trim().length > 1;
        });
    }
    function startReading() {
      queue = [];
      blocks().forEach(function (el) {
        var text = el.textContent.replace(/\s+/g, " ").trim();
        var parts = [];
        (text.match(/[^.!?]+[.!?]*/g) || [text]).forEach(function (s) {
          s = s.trim(); if (!s) return;
          /* Keep "Dr. Kigathi" and similar together instead of pausing after the dot */
          if (parts.length && /\b(Dr|Mr|Mrs|Ms|Prof|St|No|Ltd|e\.g|i\.e)\.$/i.test(parts[parts.length - 1])) parts[parts.length - 1] += " " + s;
          else parts.push(s);
        });
        parts.forEach(function (s) { queue.push({ el: el, text: s }); });
      });
      if (!queue.length) return;
      reading = true; sync(); next();
    }
    function next() {
      if (!reading) return;
      var item = queue.shift();
      if (current && (!item || item.el !== current)) current.classList.remove("a11y-reading");
      if (!item) { reading = false; current = null; sync(); return; }
      if (item.el !== current) {
        current = item.el; current.classList.add("a11y-reading");
        current.scrollIntoView({ block: "center", behavior: state.still ? "auto" : "smooth" });
      }
      var u = new SpeechSynthesisUtterance(item.text);
      u.lang = root.lang || "en";
      u.rate = 0.95;
      u.onend = next;
      u.onerror = function () { stopReading(); };
      window.speechSynthesis.speak(u);
    }
    function stopReading() {
      reading = false; queue = [];
      if (canSpeak) window.speechSynthesis.cancel();
      if (current) current.classList.remove("a11y-reading");
      current = null;
      sync();
    }
    window.addEventListener("pagehide", function () { if (canSpeak) window.speechSynthesis.cancel(); });

    sync();
  }

  /* Other scripts (such as the photo slideshow) can check this before moving anything */
  window.slA11yStill = function () {
    return root.classList.contains("a11y-still") ||
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
