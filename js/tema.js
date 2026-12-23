(() => {
  const CHAVE = "tg-tema", VALIDOS = ["light", "high-contrast", "dark"];
  const mq = (q) => window.matchMedia(q);
  const contraste = mq("(prefers-contrast: more)"), escuro = mq("(prefers-color-scheme: dark)");
  let manual = null;
  try { const v = localStorage.getItem(CHAVE); if (VALIDOS.includes(v)) manual = v; } catch {}
  const auto = () => (contraste.matches ? "high-contrast" : escuro.matches ? "dark" : "light");
  function aplicar() {
    const tema = manual || auto();
    document.documentElement.dataset.theme = tema;
    document.querySelectorAll("[data-tema]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tema === tema));
  }
  aplicar();
  document.addEventListener("DOMContentLoaded", aplicar);
  [contraste, escuro].forEach((m) => m.addEventListener("change", aplicar));
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-tema]");
    if (!b) return;
    manual = b.dataset.tema;
    try { localStorage.setItem(CHAVE, manual); } catch {}
    aplicar();
  });
})();
