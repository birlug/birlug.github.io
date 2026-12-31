(() => {
  const root = document.documentElement;
  const pop = document.querySelector("[data-cookie-pop]");
  const toggle = document.querySelector("[data-theme-toggle]");
  const get = (store, key) => { try { return window[store].getItem(key); } catch { return null; } };
  const set = (store, key, value) => { try { window[store].setItem(key, value); } catch {} };
  const animate = document.startViewTransition && matchMedia("(prefers-reduced-motion: no-preference)").matches;
  const label = () => { toggle.setAttribute("aria-checked", root.classList.contains("is-dark")); };
  const paint = dark => {
    const change = () => { root.classList.toggle("is-dark", dark); label(); };
    if (animate) return document.startViewTransition(change).finished;
    change();
    return Promise.resolve();
  };
  const show = () => { toggle.hidden = false; if (!get("sessionStorage", "cookie49")) pop.hidden = false; };
  label();
  // Let the dark page register first, then spread cream from the centre.
  if (root.classList.contains("is-dark") && get("localStorage", "theme49") !== "dark") setTimeout(() => paint(false).finally(show), 450);
  else show();
  toggle.addEventListener("click", () => {
    const dark = !root.classList.contains("is-dark");
    set("localStorage", "theme49", dark ? "dark" : "cream");
    paint(dark);
  });
  const replies = {yes: ["نوش جان!", "یه کم هم برای جمعه بذارید."], no: ["بابا خفن!", "جمعه ۱۷:۳۰ می‌بینیمتون."]};
  const close = () => { pop.hidden = true; set("sessionStorage", "cookie49", "1"); };
  pop.addEventListener("click", event => {
    const answer = event.target.closest("[data-answer]")?.dataset.answer;
    if (!answer) return;
    const text = pop.querySelector("[data-cookie-text]");
    [...text.children].forEach((line, i) => { line.textContent = replies[answer][i]; });
    text.focus({preventScroll: true});
    pop.querySelector(".cookie-btns").hidden = true;
    if (answer === "yes") root.classList.add("is-bitten");
    setTimeout(close, 6000);
  });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && !pop.hidden) close(); });
})();
