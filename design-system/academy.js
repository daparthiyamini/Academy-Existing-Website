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

  function layoutPlaced(root, dragPx, animate) {
    var track = root.querySelector("[data-nw-placed-track]");
    if (!track) return;
    var cards = track.querySelectorAll(".nw-reel");
    var count = cards.length;
    if (!count) return;
    var index = Number(root.getAttribute("data-index") || 0);
    if (index < 0) index = 0;
    if (index >= count) index = count - 1;
    var gap = parseFloat(window.getComputedStyle(track).columnGap || window.getComputedStyle(track).gap) || 0;
    var step = cards[0].getBoundingClientRect().width + gap;
    var px = -index * step + (dragPx || 0);
    track.style.transition = animate === false ? "none" : "";
    track.style.transform = "translate3d(" + px + "px,0,0)";
    var pos = step ? -px / step : 0;
    for (var i = 0; i < count; i++) {
      var distance = Math.abs(i - pos);
      var settle = distance >= 1 ? 0 : 1 - distance;
      cards[i].style.setProperty("--k", settle.toFixed(3));
      cards[i].classList.toggle("is-active", i === index && !dragPx);
    }
    var live = root.querySelector("[data-nw-placed-live]");
    if (live && !dragPx) {
      var name = cards[index].getAttribute("data-name") || "";
      live.textContent = name ? "Showing " + name : "";
    }
  }

  function movePlaced(root, direction) {
    var count = root.querySelectorAll(".nw-reel").length;
    if (!count) return;
    var index = Number(root.getAttribute("data-index") || 0) + direction;
    index = (index % count + count) % count;
    root.setAttribute("data-index", String(index));
    layoutPlaced(root, 0, true);
  }

  function bootPlaced() {
    var roots = document.querySelectorAll("[data-nw-placed]");
    for (var i = 0; i < roots.length; i++) layoutPlaced(roots[i], 0, false);
  }

  var placedDrag = null;

  document.addEventListener("click", function (event) {
    var placedButton = event.target.closest("[data-nw-placed-dir]");
    if (placedButton) {
      var placedRoot = placedButton.closest("[data-nw-placed]");
      if (placedRoot) movePlaced(placedRoot, Number(placedButton.getAttribute("data-nw-placed-dir")));
      return;
    }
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

  document.addEventListener("pointerdown", function (event) {
    if (event.button && event.button !== 0) return;
    var stage = event.target.closest("[data-nw-placed-stage]");
    if (!stage || event.target.closest("a, button")) return;
    var root = stage.closest("[data-nw-placed]");
    if (!root) return;
    placedDrag = { root: root, stage: stage, x: event.clientX, y: event.clientY, active: false };
  });

  document.addEventListener("pointermove", function (event) {
    if (!placedDrag) return;
    var dx = event.clientX - placedDrag.x;
    var dy = event.clientY - placedDrag.y;
    if (!placedDrag.active) {
      if (Math.abs(dx) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        placedDrag = null;
        return;
      }
      placedDrag.active = true;
      placedDrag.stage.classList.add("is-dragging");
    }
    layoutPlaced(placedDrag.root, dx, false);
  });

  document.addEventListener("pointerup", function (event) {
    if (!placedDrag) return;
    var drag = placedDrag;
    placedDrag = null;
    drag.stage.classList.remove("is-dragging");
    if (!drag.active) return;
    var card = drag.root.querySelector(".nw-reel");
    var track = drag.root.querySelector("[data-nw-placed-track]");
    var gap = track ? parseFloat(window.getComputedStyle(track).columnGap || window.getComputedStyle(track).gap) || 0 : 0;
    var step = card ? card.getBoundingClientRect().width + gap : 1;
    var dx = event.clientX - drag.x;
    if (dx <= -step * 0.18) movePlaced(drag.root, 1);
    else if (dx >= step * 0.18) movePlaced(drag.root, -1);
    else layoutPlaced(drag.root, 0, true);
  });

  document.addEventListener("pointercancel", function () {
    if (!placedDrag) return;
    var root = placedDrag.root;
    placedDrag.stage.classList.remove("is-dragging");
    placedDrag = null;
    layoutPlaced(root, 0, true);
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootPlaced);
  else bootPlaced();
  window.addEventListener("resize", bootPlaced);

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
