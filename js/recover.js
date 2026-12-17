(function() {
  const fails = [];
  const text = (k) => typeof t === "function" ? t(k) : k;
  const screen = (many) => `<div class="rc-screen" role="alert"><div class="rc-ico" aria-hidden="true">${typeof ico === "function" ? ico("info", 30) : ""}</div><h2 class="rc-title">${text("rc.title")}</h2><p class="rc-body">${text("rc.body")}</p><div class="rc-actions"><button type="button" class="btn" data-action="rc-retry">${text("rc.retry")}</button><button type="button" class="btn secondary" data-action="rc-home">${text("rc.home")}</button><button type="button" class="btn secondary" data-action="rc-report">${text("rc.report")}</button>${many ? `<button type="button" class="btn secondary" data-action="rc-safe">${text("rc.safe")}</button>` : ""}</div></div>`;
  window.phzPageFail = function(e) {
    const msg = String(e && e.message || e || "").slice(0, 160);
    if (window.phzNote) window.phzNote("render", msg);
    const now = Date.now();
    fails.push(now);
    while (fails.length && now - fails[0] > 30000) fails.shift();
    const app = document.getElementById("app");
    if (!app) return;
    app.classList.remove("page-enter");
    app.innerHTML = screen(fails.length >= 2);
    try {
      if (typeof navHTML === "function") navHTML();
    } catch {
    }
    const b = app.querySelector("[data-action=rc-retry]");
    if (b) b.focus({ preventScroll: true });
  };
  const report = () => {
    const b = window.__BUILD || {};
    const rows = (window.__errlog || []).slice(-12).map((x) => new Date(x.t).toISOString() + " | " + x.k + " | " + (x.p || "-") + " | " + x.m);
    const body = ["My Phizyo " + (b.version || "") + " " + (b.id || ""), navigator.userAgent, ...rows].join("\n");
    const done = () => typeof toast === "function" && toast(text("rc.copied"));
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(body).then(done, () => {
      if (typeof toast === "function") toast(text("err.runtime"));
    });
    else if (typeof toast === "function") toast(text("err.runtime"));
  };
  window.APP_ACTS = Object.assign(window.APP_ACTS || {}, {
    "rc-retry": () => render(),
    "rc-home": () => {
      progId = null;
      goPage("home");
    },
    "rc-report": report,
    "rc-safe": () => window.PhzSafe && window.PhzSafe.show(2)
  });
})();
