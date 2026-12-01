// Bağlantıdaki #tr/#en, yoksa tarayıcı dili; diğer diller İngilizce
function pick() {
  var h = (location.hash || "").slice(1);
  if (["tr", "en"].indexOf(h) < 0) {
    h = (navigator.language || "en").slice(0, 2).toLowerCase() === "tr" ? "tr" : "en";
  }
  document.querySelectorAll("section").forEach(function (s) { s.classList.toggle("on", s.id === h); });
  document.querySelectorAll("nav.lang a").forEach(function (a) { a.classList.toggle("on", a.dataset.l === h); });
  document.documentElement.lang = h;
}
window.addEventListener("hashchange", pick);
pick();
