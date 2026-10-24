(function () {
  var root = document.documentElement;
  var drawer = document.getElementById("mob-drawer");
  var toggle = document.getElementById("mob-toggle");
  var closeBtn = document.getElementById("drawer-close");
  var overlay = document.getElementById("mob-overlay");
  function setDrawer(open) {
    if (!drawer) return;
    if (open) { drawer.removeAttribute("hidden"); }
    drawer.classList.toggle("open", open);
    if (overlay) overlay.classList.toggle("open", open);
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
    root.style.overflow = open ? "hidden" : "";
    if (!open) { setTimeout(function () { if (!drawer.classList.contains("open")) drawer.setAttribute("hidden", ""); }, 260); }
    else if (closeBtn) { closeBtn.focus(); }
  }
  if (toggle) toggle.addEventListener("click", function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setDrawer(false); if (toggle) toggle.focus(); });
  if (overlay) overlay.addEventListener("click", function () { setDrawer(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setDrawer(false); });
  window.addEventListener("resize", function () { if (window.innerWidth > 768) setDrawer(false); });

  var btns = document.querySelectorAll(".faq-q button");
  Array.prototype.forEach.call(btns, function (b) {
    b.addEventListener("click", function () {
      var panel = document.getElementById(b.getAttribute("aria-controls"));
      var open = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", open ? "false" : "true");
      panel.style.maxHeight = open ? "0px" : panel.scrollHeight + "px";
    });
  });
})();
