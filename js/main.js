/* ==========================================================================
   마음테스트 — 메인 화면 (카드 일러스트 · 최근 결과)
   ========================================================================== */
(function () {
  "use strict";

  window.__MT_ERRORS = window.__MT_ERRORS || [];
  window.addEventListener("error", function (e) {
    window.__MT_ERRORS.push(String(e.message || e.error));
  });

  function $(sel) {
    return document.querySelector(sel);
  }

  /* 카드 일러스트 채우기 */
  document.querySelectorAll("[data-art]").forEach(function (el) {
    var parts = String(el.getAttribute("data-art")).split(":");
    if (window.Art && parts.length === 2) {
      el.innerHTML = window.Art.get(parts[0], parts[1]);
    }
  });

  /* 최근 본 결과 */
  function timeAgo(ts) {
    var diff = Date.now() - ts;
    var day = Math.floor(diff / 86400000);
    if (day <= 0) return "오늘";
    if (day === 1) return "어제";
    if (day < 7) return day + "일 전";
    return Math.floor(day / 7) + "주 전";
  }

  function renderRecent() {
    var box = $("#recentBox");
    if (!box) return;
    var raw;
    try {
      raw = localStorage.getItem("mt.recent");
    } catch (e) {
      return;
    }
    if (!raw) return;

    var obj;
    try {
      obj = JSON.parse(raw);
    } catch (e) {
      return;
    }

    var items = Object.keys(obj)
      .filter(function (id) {
        return window.TESTS[id] && window.TESTS[id].types[obj[id].type];
      })
      .sort(function (a, b) {
        return obj[b].at - obj[a].at;
      });

    if (!items.length) return;

    box.innerHTML =
      '<p style="margin:2px 0 2px;font-size:12px;font-weight:800;color:var(--ink-3)">최근 본 결과</p>' +
      items
        .map(function (id) {
          var T = window.TESTS[id];
          var t = T.types[obj[id].type];
          var page = T.page || "test-" + id + ".html";
          return (
            '<a class="recent-chip" href="' + page + "?r=" + obj[id].type + '">' +
            window.Art.get(id, obj[id].type) +
            "<span><b>" + t.name + "</b><small>" + T.kicker + " · " + timeAgo(obj[id].at) + "</small></span>" +
            "</a>"
          );
        })
        .join("");
    box.classList.add("is-on");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderRecent);
  } else {
    renderRecent();
  }
})();
