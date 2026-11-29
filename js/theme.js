/* Light / dark theme toggle. Choice is saved in localStorage; first visit follows the device setting. */
(function () {
  var KEY = "ss-theme", root = document.documentElement;
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function system() { return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; }
  function apply(t) {
    root.setAttribute("data-theme", t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "dark" ? "#141b26" : "#f3faf8");
    var b = document.getElementById("themeBtn");
    if (b) {
      b.textContent = t === "dark" ? "☀️" : "🌙";
      b.title = b.ariaLabel = t === "dark" ? "Switch to light mode" : "Switch to dark mode";
    }
  }
  var cur = root.getAttribute("data-theme") || stored() || system();
  apply(cur);
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#themeBtn");
    if (!b) return;
    cur = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    try { localStorage.setItem(KEY, cur); } catch (err) {}
    apply(cur);
  });
  if (window.matchMedia) {
    var mq = matchMedia("(prefers-color-scheme: dark)"), fn = function () { if (!stored()) apply(system()); };
    mq.addEventListener ? mq.addEventListener("change", fn) : mq.addListener && mq.addListener(fn);
  }
})();
