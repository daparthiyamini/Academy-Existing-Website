/* Tabs and accordion for Academy embeds. One listener, safe to include once. */
(function () {
  if (window.__nwAcademyDS) return;
  window.__nwAcademyDS = true;

  function selectTab(tab) {
    var root = tab.closest("[data-nw-tabs]");
    if (!root) return;
    var id = tab.getAttribute("data-nw-tab");
    var tabs = root.querySelectorAll("[data-nw-tab]");
    var panels = root.querySelectorAll("[data-nw-panel]");
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i] === tab;
      tabs[i].classList.toggle("is-active", on);
      tabs[i].setAttribute("aria-selected", on ? "true" : "false");
      tabs[i].tabIndex = on ? 0 : -1;
    }
    for (var j = 0; j < panels.length; j++) {
      var show = panels[j].getAttribute("data-nw-panel") === id;
      panels[j].classList.toggle("is-active", show);
      if (show) panels[j].removeAttribute("hidden");
      else panels[j].setAttribute("hidden", "");
    }
  }

  document.addEventListener("click", function (event) {
    var tab = event.target.closest("[data-nw-tab]");
    if (tab) {
      selectTab(tab);
      return;
    }
    var trigger = event.target.closest(".nw-acc-trigger");
    if (!trigger) return;
    var item = trigger.closest(".nw-acc-item");
    if (!item) return;
    var open = item.classList.toggle("is-open");
    trigger.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.addEventListener("keydown", function (event) {
    var tab = event.target.closest("[data-nw-tab]");
    if (!tab) return;
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    var root = tab.closest("[data-nw-tabs]");
    if (!root) return;
    var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-nw-tab]"));
    var index = tabs.indexOf(tab);
    if (index < 0) return;
    var next = event.key === "ArrowRight" ? index + 1 : index - 1;
    if (next < 0) next = tabs.length - 1;
    if (next >= tabs.length) next = 0;
    tabs[next].focus();
    selectTab(tabs[next]);
    event.preventDefault();
  });
})();
