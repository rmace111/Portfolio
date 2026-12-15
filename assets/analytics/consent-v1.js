/* Macetopia LLC | optional analytics | consent-gated Google Tag Manager.
   Google Tag Manager is NOT requested until a visitor explicitly opts in.
   Consent is optional; pages, checkout links and services remain accessible without it. */
(() => {
  "use strict";
  const CONTAINER_ID = "GTM-T6BKLPPS";
  const KEY = "macetopia_analytics_choice_v1";
  const PRIVACY_URL = "https://rmace111.github.io/Portfolio/macetopia/privacy/";
  const root = document.createElement("section");
  root.id = "mt-analytics-consent";
  root.setAttribute("aria-label", "Optional website analytics");
  const explanation = document.createElement("p");
  explanation.textContent = "May we use optional Google Analytics to understand page visits and links? Declining will not affect the site.";
  const link = document.createElement("a");
  link.href = PRIVACY_URL;
  link.textContent = "Privacy and analytics notice";
  const actions = document.createElement("div");
  actions.className = "mt-consent-actions";
  const accept = document.createElement("button");
  accept.type = "button"; accept.textContent = "Accept analytics";
  const decline = document.createElement("button");
  decline.type = "button"; decline.textContent = "Decline analytics";
  const choices = document.createElement("button");
  choices.type = "button"; choices.textContent = "Privacy choices";
  choices.setAttribute("aria-label", "Change optional analytics choice");
  const status = document.createElement("p");
  status.className = "mt-consent-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  actions.append(accept, decline);
  root.append(explanation, link, actions, choices, status);
  document.body.appendChild(root);

  function remember(v) {
    try { window.localStorage.setItem(KEY, v); } catch (_) { /* prefer no persistence over failure */ }
  }
  function recalled() {
    try {
      const v = window.localStorage.getItem(KEY);
      return v === "accepted" || v === "declined" ? v : null;
    } catch (_) { return null; }
  }
  function render(choice, edit) {
    const ask = edit || choice === null;
    root.classList.toggle("mt-consent-expanded", ask);
    explanation.hidden = !ask;
    link.hidden = !ask;
    actions.hidden = !ask;
    choices.hidden = ask;
    status.textContent = ask ? "Analytics is optional. Choose whether to allow it." :
      choice === "accepted" ? "Analytics accepted. You can change this." :
      "Analytics declined. You can change this.";
  }
  let loaded = false;
  function activate() {
    if (loaded || !/^GTM-[A-Z0-9]{6,16}$/.test(CONTAINER_ID)) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function() { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    window.gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    window.dataLayer.push({"gtm.start": Date.now(), event: "gtm.js"});
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(CONTAINER_ID);
    script.onerror = function () {
      status.textContent = "Analytics unavailable; the site remains usable.";
    };
    document.head.appendChild(script);
  }
  function cleanupCookies() {
    // Best effort only: browser/network provider cookies may require browser settings.
    document.cookie.split(";").forEach(part => {
      const name = part.split("=")[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) return;
      for (const path of ["/", "/Portfolio/"]) {
        document.cookie = name + "=; Max-Age=0; Path=" + path + "; SameSite=Lax";
      }
    });
  }
  accept.addEventListener("click", function () {
    remember("accepted");
    render("accepted", false);
    activate();
  });
  decline.addEventListener("click", function () {
    remember("declined");
    if (loaded) {
      window.gtag("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
      });
      cleanupCookies();
      // The loaded GTM runtime cannot be unloaded safely; reload the page without it.
      window.location.reload();
      return;
    }
    render("declined", false);
  });
  choices.addEventListener("click", () => render(recalled(), true));
  const previous = recalled();
  render(previous, false);
  if (previous === "accepted") activate();
})();