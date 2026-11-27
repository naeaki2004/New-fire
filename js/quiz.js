/* ==========================================================================
   마음테스트 — 테스트 진행 · 결과 · 이미지 저장 엔진
   ========================================================================== */
(function () {
  "use strict";

  window.__MT_ERRORS = [];
  window.addEventListener("error", function (e) {
    window.__MT_ERRORS.push(String(e.message || e.error));
  });

  var body = document.body;
  var testId = body.getAttribute("data-test");
  var T = (window.TESTS || {})[testId];
  if (!T) return;

  var SITE = window.SITE || { name: "마음테스트", url: "" };
  var FONT =
    '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", "Noto Sans CJK KR", sans-serif';

  var THEME = {
    money: { bg1: "#EFFBF3", bg2: "#FFF8E5", brand: "#23A367", deep: "#16824F", soft: "#DCF5E7" },
    member: { bg1: "#F1F2FF", bg2: "#FFF2EA", brand: "#6674E6", deep: "#4653C4", soft: "#E6E8FF" },
    kid: { bg1: "#FFF7E6", bg2: "#EAF6FF", brand: "#E5A11A", deep: "#B0740A", soft: "#FFF0CF" },
    bgm: { bg1: "#FFF4E9", bg2: "#F2ECFF", brand: "#D2703F", deep: "#A9542B", soft: "#FBE4D6" },
  }[testId];

  /* 분기형(T.nodes)이면 문항 수는 T.depth, 아니면 문항 배열 길이 */
  var BRANCH = !!T.nodes;
  var TOTAL = BRANCH ? T.depth : T.questions.length;
  var state = {
    i: 0,
    answers: [],
    path: BRANCH ? [T.start] : [],
    opp: [],
    typeId: null,
    locked: false,
    screen: "intro",
  };
  var lastFocused = null;

  /* ---------------------------------------------------------------- utils */
  function $(id) {
    return document.getElementById(id);
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function toast(msg) {
    var el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      el.classList.remove("is-on");
    }, 2200);
  }

  function pageOf(id) {
    var t = (window.TESTS || {})[id];
    return (t && t.page) || "test-" + id + ".html";
  }

  function otherId() {
    if (T.other) return T.other;
    var ids = Object.keys(window.TESTS || {}).filter(function (k) {
      return k !== testId;
    });
    return ids[0];
  }

  function shareUrl(typeId) {
    var base = location.origin + location.pathname;
    return base + "?r=" + typeId;
  }

  function saveRecent(typeId) {
    try {
      var raw = localStorage.getItem("mt.recent");
      var obj = raw ? JSON.parse(raw) : {};
      obj[testId] = { type: typeId, at: Date.now() };
      localStorage.setItem("mt.recent", JSON.stringify(obj));
    } catch (e) {
      /* 저장이 안 되어도 테스트는 계속됩니다 */
    }
  }

  /* ------------------------------------------------------------- 화면 전환 */
  function show(name) {
    state.screen = name;
    ["intro", "quiz", "result", "calc"].forEach(function (k) {
      var el = $("screen-" + k);
      if (!el) return;
      el.classList.toggle("is-active", k === name);
    });
    document.body.classList.toggle("is-quizzing", name === "quiz");
    var pw = $("progressWrap");
    if (pw) pw.style.display = name === "quiz" ? "" : "none";
    var back = $("backBtn");
    if (back) back.setAttribute("aria-label", name === "intro" ? "홈으로" : "뒤로");
    window.scrollTo(0, 0);
  }

  /* ----------------------------------------------------------------- 인트로 */
  function initIntro() {
    $("introArt").innerHTML = window.Art.get(testId, T.introArt);
    if (T.artType === "image") $("introArt").classList.add("is-photo");
    $("introKicker").textContent = T.kicker;
    $("introTitle").textContent = T.title;
    $("introLead").textContent = T.excerpt;
    $("introMeta").innerHTML =
      "<span>" +
      TOTAL +
      "문항</span><i></i><span>약 " +
      (T.minutes || 2) +
      "분</span><i></i><span>이미지 저장</span>";
    $("introBullets").innerHTML = T.introBullets
      .map(function (b, idx) {
        return "<li><b>" + (idx + 1) + "</b><span>" + esc(b) + "</span></li>";
      })
      .join("");

    var other = otherId();
    var otherT = window.TESTS[other];
    if (otherT && $("otherTestLink")) {
      $("otherTestLink").textContent = otherT.title + "  →";
      $("otherTestLink").href = pageOf(other);
    }
    if ($("startBtn")) {
      $("startBtn").addEventListener("click", start);
    }
  }

  /* ---------------------------------------------------------------- 문항 진행 */
  function start() {
    state.i = 0;
    state.answers = [];
    state.opp = [];
    state.path = BRANCH ? [T.start] : [];
    state.locked = false;
    show("quiz");
    renderQuestion(false);
  }

  /* 지금 몇 번째 문항인지 (0부터) */
  function stepIndex() {
    return BRANCH ? state.path.length - 1 : state.i;
  }

  function currentQ() {
    return BRANCH ? T.nodes[state.path[state.path.length - 1]] : T.questions[state.i];
  }

  function progress() {
    var n = stepIndex() + 1;
    $("progressNow").textContent = n;
    $("progressTotal").textContent = "/ " + TOTAL;
    $("progressFill").style.width = (n / TOTAL) * 100 + "%";
    $("progressFill").setAttribute("aria-valuenow", n);
  }

  function renderQuestion(goingBack) {
    var q = currentQ();
    var step = stepIndex();
    state.locked = false;
    progress();

    var card = $("qCard");
    var title = $("qTitle");
    var opts = $("qOptions");
    var num = $("qNum");

    /* 분기 채점용: 이 문항에서 각 유형이 받을 수 있었던 최대 점수 */
    if (BRANCH) {
      var add = {};
      q.a.forEach(function (o) {
        Object.keys(o.s || {}).forEach(function (k) {
          add[k] = Math.max(add[k] || 0, o.s[k]);
        });
      });
      state.opp[step] = add;
    }

    num.innerHTML = "<b>Q" + (step + 1) + "</b>" + (step === 0 ? "  ·  시작!" : "");
    title.innerHTML = esc(q.q).replace(/\n/g, "<br>");

    opts.innerHTML = "";
    q.a.forEach(function (opt, idx) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "opt";
      if (opt.k) b.setAttribute("data-k", opt.k);
      b.innerHTML =
        '<span class="opt-key">' +
        "ABCD"[idx] +
        "</span><span>" +
        esc(opt.t) +
        "</span>";
      b.addEventListener("click", function () {
        pick(b, idx);
      });
      opts.appendChild(b);
    });

    $("qHint").textContent = "정답은 없어요. 더 끌리는 쪽을 골라주세요.";

    /* 등장 애니메이션 다시 재생 */
    card.classList.remove("q-in", "q-back");
    void card.offsetWidth;
    card.classList.add(goingBack ? "q-back" : "q-in");
  }

  function pick(btn, idx) {
    if (state.locked) return;
    state.locked = true;
    btn.classList.add("is-picked");
    if (navigator.vibrate) {
      try {
        navigator.vibrate(8);
      } catch (e) {}
    }

    var q = currentQ();

    if (BRANCH) {
      var opt = q.a[idx];
      var step = stepIndex();
      var next = opt.next || q.next;
      window.setTimeout(function () {
        state.answers[step] = opt;
        if (next && state.path.length < TOTAL) {
          state.path.push(next);
          renderQuestion(false);
        } else {
          finish();
        }
      }, 220);
      return;
    }

    var i = state.i;
    window.setTimeout(function () {
      state.answers[i] = q.a[idx].k;
      if (i + 1 < TOTAL) {
        state.i = i + 1;
        renderQuestion(false);
      } else {
        finish();
      }
    }, 220);
  }

  function goBack() {
    if (state.screen === "quiz") {
      if (BRANCH) {
        if (state.path.length > 1) {
          state.path.pop();
          state.answers.pop();
          state.opp.pop();
          renderQuestion(true);
        } else {
          show("intro");
        }
        return;
      }
      if (state.i > 0) {
        state.i -= 1;
        state.answers.length = state.i;
        renderQuestion(true);
      } else {
        show("intro");
      }
      return;
    }
    if (state.screen === "result" || state.screen === "calc") {
      show("intro");
      return;
    }
    location.href = "index.html";
  }

  /* ------------------------------------------------------------------ 결과 */
  function compute() {
    if (BRANCH) {
      /* 유형별 점수 합 + 그 유형이 받을 수 있었던 최대 점수(기회) */
      var s = {};
      var opp = {};
      state.answers.forEach(function (opt, i) {
        if (!opt) return;
        Object.keys(opt.s || {}).forEach(function (k) {
          s[k] = (s[k] || 0) + opt.s[k];
        });
        var add = state.opp[i] || {};
        Object.keys(add).forEach(function (k) {
          opp[k] = (opp[k] || 0) + add[k];
        });
      });

      /* 기회 대비 얼마나 자주 골랐는지로 비교 (문항마다 등장 횟수가 달라서) */
      var order = T.resultOrder || Object.keys(T.types);
      var best = null;
      var bestScore = -1;
      var bestPts = -1;
      order.forEach(function (id) {
        var pts = s[id] || 0;
        if (pts < 4) return; /* 한두 번 스친 유형이 우연히 1등이 되지 않도록 */
        var sc = (pts + 1) / ((opp[id] || 0) + 2);
        if (sc > bestScore + 1e-9 || (Math.abs(sc - bestScore) < 1e-9 && pts > bestPts)) {
          bestScore = sc;
          bestPts = pts;
          best = id;
        }
      });
      if (!best) {
        order.forEach(function (id) {
          var v = s[id] || 0;
          if (v > bestPts) {
            bestPts = v;
            best = id;
          }
        });
      }
      return best;
    }

    var counts = {};
    state.answers.forEach(function (k) {
      counts[k] = (counts[k] || 0) + 1;
    });
    return T.axes
      .map(function (pair) {
        var a = counts[pair[0]] || 0;
        var b = counts[pair[1]] || 0;
        return a >= b ? pair[0] : pair[1];
      })
      .join("");
  }

  function finish() {
    show("calc");
    window.setTimeout(function () {
      var id = compute();
      if (!T.types[id]) id = Object.keys(T.types)[0];
      state.typeId = id;
      renderResult(id, false);
    }, 620);
  }

  function mateCard(typeId, kind) {
    var m = T.types[typeId];
    if (!m) return "";
    var label = kind === "best" ? "찰떡궁합" : "상극";
    var why = kind === "best" ? m.bestWhy : m.worstWhy;
    return (
      '<div class="mate" data-kind="' + kind + '">' +
      window.Art.get(testId, typeId) +
      '<div class="mate-text">' +
      "<small>" + label + "</small>" +
      "<b>" + esc(m.name) + "</b>" +
      "<span>" + esc(why || "") + "</span>" +
      "</div></div>"
    );
  }

  function renderResult(typeId, fromLink) {
    var t = T.types[typeId];
    if (!t) return;

    show("result");
    $("resultArt").innerHTML = window.Art.get(testId, typeId);
    $("resultLabel").textContent = T.kicker;

    /* 도감 번호 (있을 때만) */
    if ($("resultDex")) {
      $("resultDex").textContent = t.dex || "";
      $("resultDex").style.display = t.dex ? "" : "none";
    }

    $("resultType").textContent = t.name;
    $("resultTagline").textContent = t.tagline;
    $("resultDesc").textContent = t.desc;
    if ($('resultArt')) $('resultArt').classList.toggle('is-photo', !!t.song);
    if ($("resultChips")) {
      $("resultChips").innerHTML = t.chips
        .map(function (c) {
          return '<span class="chip">' + esc(c) + "</span>";
        })
        .join("");
    }

    /* 2027 새해 운세 BGM — 곡 정보 · 가사 · 운세 포인트 · 선정 이유 */
    if (t.song) {
      if (t.accent) document.body.style.setProperty("--bgm-accent", t.accent);
      if (t.soft) document.body.style.setProperty("--bgm-soft", t.soft);
      if ($("bgmSongTitle")) $("bgmSongTitle").textContent = t.song.title;
      if ($("bgmSongArtist")) $("bgmSongArtist").textContent = t.song.artist;
      if ($("lyricBox")) {
        $("lyricBox").innerHTML = (t.song.lyric || [])
          .map(function (line) {
            return "<span>" + esc(line) + "</span>";
          })
          .join("");
      }
      if (t.fortune) {
        if ($("fortunePoint")) $("fortunePoint").textContent = t.fortune.point;
        if ($("fortuneMonth")) $("fortuneMonth").textContent = t.fortune.month;
        if ($("fortuneColor")) $("fortuneColor").textContent = t.fortune.color;
        if ($("fortuneListen")) $("fortuneListen").textContent = t.fortune.listen;
      }
      if ($("whyText")) $("whyText").textContent = t.why || "";
      if ($("bgmTypeName")) $("bgmTypeName").textContent = t.name;
    }

    /* 포켓몬 설명 / 놀이 패널 (데이터에 있을 때만 보임) */
    var panels = [
      { box: "pokemonPanel", body: "pokemonDesc", text: t.pokemonDesc },
      { box: "playPanel", body: "playText", text: t.play },
    ];
    panels.forEach(function (p) {
      var box = $(p.box);
      if (!box) return;
      if (p.text) {
        box.style.display = "";
        $(p.body).textContent = p.text;
      } else {
        box.style.display = "none";
      }
    });

    if ($("mateGrid")) {
      $("mateGrid").innerHTML =
        mateCard(t.best, "best") + (t.worst ? mateCard(t.worst, "worst") : "");
      $("mateGrid").classList.toggle("is-single", !t.worst);
    }

    if ($("tipTitle")) $("tipTitle").textContent = t.tipTitle || T.tipTitle || "포인트";
    if ($("tipText")) $("tipText").textContent = t.tip || "";
    $("resultTestName").textContent = T.title;

    if ($("otherTestLink2")) {
      var other = otherId();
      var otherT = window.TESTS[other] || {};
      $("otherTestLink2").textContent = (otherT.title || "다른 테스트") + " 이어하기";
      $("otherTestLink2").href = pageOf(other);
    }

    state.typeId = typeId;
    saveRecent(typeId);

    if (!fromLink) {
      try {
        history.replaceState(null, "", location.pathname + "?r=" + typeId);
      } catch (e) {}
    }
    document.title = t.name + " — " + T.title + " | " + SITE.name;
  }

  /* --------------------------------------------------------- 결과 카드 PNG */
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxW) {
    var lines = [];
    var line = "";
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (ch === "\n") {
        lines.push(line);
        line = "";
        continue;
      }
      var test = line + ch;
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = ch;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function loadSvg(typeId) {
    return new Promise(function (resolve, reject) {
      var svg = window.Art.get(testId, typeId);
      var img = new Image();
      img.onload = function () {
        resolve(img);
      };
      img.onerror = reject;
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    });
  }

  /* 이미지 일러스트(2027 새해 운세 BGM)는 파일을 그대로 불러옵니다 */
  function loadArt(typeId) {
    if (window.Art && window.Art.isImage(testId)) {
      return new Promise(function (resolve, reject) {
        var img = new Image();
        img.onload = function () {
          resolve(img);
        };
        img.onerror = reject;
        img.src = window.Art.src(testId, typeId);
      });
    }
    return loadSvg(typeId);
  }

  function drawCard(typeId) {
    if (T.cardType === "kid") return drawKidCard(typeId);
    if (T.cardType === "bgm") return drawBgmCard(typeId);
    return loadSvg(typeId).then(function (img) {
      var W = 1080;
      var H = 1350;
      var c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      var ctx = c.getContext("2d");
      var t = T.types[typeId];

      /* 배경 */
      var g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, THEME.bg1);
      g.addColorStop(0.5, "#FFFFFF");
      g.addColorStop(1, THEME.bg2);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = "rgba(255,255,255,.55)";
      ctx.beginPath();
      ctx.arc(70, 120, 120, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(1010, 1240, 150, 0, Math.PI * 2);
      ctx.fill();

      /* 카드 */
      ctx.save();
      ctx.shadowColor = "rgba(60,40,90,.16)";
      ctx.shadowBlur = 40;
      ctx.shadowOffsetY = 18;
      ctx.fillStyle = "#FFFFFF";
      rr(ctx, 60, 60, W - 120, H - 120, 56);
      ctx.fill();
      ctx.restore();

      /* 상단 브랜드 */
      ctx.fillStyle = THEME.brand;
      rr(ctx, 108, 116, 46, 46, 15);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '800 26px ' + FONT;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("마", 131, 141);

      ctx.textAlign = "left";
      ctx.fillStyle = "#2b2434";
      ctx.font = '800 34px ' + FONT;
      ctx.fillText(SITE.name, 172, 141);

      ctx.textAlign = "right";
      ctx.fillStyle = "#918a9e";
      ctx.font = '700 26px ' + FONT;
      ctx.fillText(T.kicker, 972, 141);

      /* 일러스트 */
      var size = 340;
      ctx.drawImage(img, 540 - size / 2, 236, size, size);

      /* 유형 이름 */
      var name = t.name;
      var fs = 88;
      ctx.font = '900 ' + fs + "px " + FONT;
      while (ctx.measureText(name).width > 820 && fs > 56) {
        fs -= 4;
        ctx.font = '900 ' + fs + "px " + FONT;
      }
      ctx.textAlign = "center";
      ctx.fillStyle = "#241f2c";
      ctx.fillText(name, 540, 640);

      /* 한 줄 요약 */
      ctx.font = '700 36px ' + FONT;
      ctx.fillStyle = THEME.deep;
      var tagLines = wrapLines(ctx, t.tagline, 800).slice(0, 2);
      tagLines.forEach(function (ln, idx) {
        ctx.fillText(ln, 540, 752 + idx * 52);
      });

      /* 구분선 */
      var dy = 752 + tagLines.length * 52 + 22;
      ctx.strokeStyle = "rgba(43,36,52,.09)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(190, dy);
      ctx.lineTo(890, dy);
      ctx.stroke();

      /* 강점 칩 */
      ctx.font = '700 28px ' + FONT;
      var chipTexts = t.chips || [];
      var chipW = chipTexts.map(function (s) {
        return ctx.measureText(s).width + 56;
      });
      var totalW = chipW.reduce(function (a, b) {
        return a + b;
      }, 0) + (chipTexts.length - 1) * 16;
      var cx = 540 - totalW / 2;
      var cy = dy + 40;
      chipTexts.forEach(function (s, i) {
        ctx.fillStyle = THEME.soft;
        rr(ctx, cx, cy, chipW[i], 54, 27);
        ctx.fill();
        ctx.fillStyle = THEME.deep;
        ctx.textAlign = "center";
        ctx.fillText(s, cx + chipW[i] / 2, cy + 29);
        cx += chipW[i] + 16;
      });

      /* 궁합 카드 */
      var best = T.types[t.best];
      var worst = T.types[t.worst];
      var boxY = cy + 86;
      [[best, "찰떡궁합", THEME.soft, THEME.deep], [worst, "상극", "#FFE9E3", "#C8553D"]].forEach(
        function (item, idx) {
          var b = item[0];
          if (!b) return;
          var x = idx === 0 ? 106 : 594;
          ctx.fillStyle = "#FBFBFD";
          rr(ctx, x, boxY, 380, 162, 28);
          ctx.fill();
          ctx.strokeStyle = "rgba(43,36,52,.07)";
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.textAlign = "left";
          ctx.fillStyle = item[3];
          ctx.font = '800 24px ' + FONT;
          ctx.fillText(item[1], x + 34, boxY + 48);

          ctx.fillStyle = "#2b2434";
          ctx.font = '900 38px ' + FONT;
          ctx.fillText(b.name, x + 34, boxY + 96);

          ctx.fillStyle = "#918a9e";
          ctx.font = '600 24px ' + FONT;
          var why = idx === 0 ? b.bestWhy : b.worstWhy;
          var lines = wrapLines(ctx, why || "", 300).slice(0, 1);
          ctx.fillText(lines[0] || "", x + 34, boxY + 134);
        }
      );

      /* 하단 */
      ctx.textAlign = "center";
      ctx.fillStyle = "#2b2434";
      ctx.font = '800 30px ' + FONT;
      ctx.fillText("나도 해보기 · " + (SITE.url || "").replace(/^https?:\/\//, ""), 540, 1230);

      ctx.fillStyle = "#918a9e";
      ctx.font = '600 24px ' + FONT;
      ctx.fillText(SITE.tagline, 540, 1272);

      return c;
    });
  }

  /* 아이 포켓몬 테스트 전용 카드: 도감 번호 · 그림 · 포켓몬 설명 · 아이 설명 */
  function drawKidCard(typeId) {
    return loadSvg(typeId).then(function (img) {
      var W = 1080;
      var H = 1350;
      var c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      var ctx = c.getContext("2d");
      var t = T.types[typeId];

      /* 배경 */
      var g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, THEME.bg1);
      g.addColorStop(0.5, "#FFFFFF");
      g.addColorStop(1, THEME.bg2);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = "rgba(255,255,255,.55)";
      ctx.beginPath();
      ctx.arc(70, 110, 120, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(1010, 1250, 150, 0, Math.PI * 2);
      ctx.fill();

      /* 카드 */
      ctx.save();
      ctx.shadowColor = "rgba(90,60,20,.16)";
      ctx.shadowBlur = 40;
      ctx.shadowOffsetY = 18;
      ctx.fillStyle = "#FFFFFF";
      rr(ctx, 48, 48, W - 96, H - 96, 56);
      ctx.fill();
      ctx.restore();

      /* 상단 브랜드 */
      ctx.fillStyle = THEME.brand;
      rr(ctx, 100, 104, 46, 46, 15);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 26px " + FONT;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("마", 123, 129);

      ctx.textAlign = "left";
      ctx.fillStyle = "#2b2434";
      ctx.font = "800 32px " + FONT;
      ctx.fillText(SITE.name, 162, 129);

      ctx.textAlign = "right";
      ctx.fillStyle = "#9b8f78";
      ctx.font = "700 24px " + FONT;
      ctx.fillText(T.kicker, 980, 129);

      /* 그림 */
      var size = 286;
      ctx.drawImage(img, 540 - size / 2, 172, size, size);

      /* 도감 번호 */
      ctx.textBaseline = "middle";
      ctx.font = "800 26px " + FONT;
      var dex = t.dex || "";
      if (dex) {
        var dw = ctx.measureText(dex).width + 48;
        ctx.fillStyle = THEME.soft;
        rr(ctx, 540 - dw / 2, 478, dw, 48, 24);
        ctx.fill();
        ctx.fillStyle = THEME.deep;
        ctx.textAlign = "center";
        ctx.fillText(dex, 540, 503);
      }

      /* 이름 */
      ctx.textBaseline = "alphabetic";
      var fs = 80;
      ctx.font = "900 " + fs + "px " + FONT;
      while (ctx.measureText(t.name).width > 800 && fs > 52) {
        fs -= 4;
        ctx.font = "900 " + fs + "px " + FONT;
      }
      ctx.textAlign = "center";
      ctx.fillStyle = "#241f2c";
      ctx.fillText(t.name, 540, 606);

      /* 한 줄 요약 */
      ctx.font = "700 32px " + FONT;
      ctx.fillStyle = THEME.deep;
      var tag = wrapLines(ctx, t.tagline, 830)[0] || "";
      ctx.fillText(tag, 540, 660);

      /* 구분선 */
      ctx.strokeStyle = "rgba(43,36,52,.09)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(150, 694);
      ctx.lineTo(930, 694);
      ctx.stroke();

      /* 포켓몬 설명 / 아이 설명 */
      function block(title, text, y) {
        ctx.textAlign = "left";
        ctx.fillStyle = THEME.deep;
        ctx.font = "800 25px " + FONT;
        ctx.fillText(title, 150, y);
        ctx.fillStyle = "#4b4354";
        ctx.font = "600 28px " + FONT;
        var lines = wrapLines(ctx, text, 780).slice(0, 2);
        lines.forEach(function (ln, i) {
          ctx.fillText(ln, 150, y + 42 + i * 40);
        });
      }
      block("이 포켓몬은", t.cardPokemon || t.pokemonDesc || "", 748);
      block("우리 아이는", t.cardKid || t.desc || "", 884);

      /* 찰떡궁합 친구 */
      var b = T.types[t.best];
      if (b) {
        ctx.fillStyle = "#FBFBFD";
        rr(ctx, 150, 1012, 780, 132, 30);
        ctx.fill();
        ctx.strokeStyle = "rgba(43,36,52,.07)";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.textAlign = "left";
        ctx.fillStyle = THEME.deep;
        ctx.font = "800 23px " + FONT;
        ctx.fillText("찰떡궁합 친구", 186, 1052);

        ctx.fillStyle = "#2b2434";
        ctx.font = "900 36px " + FONT;
        ctx.fillText(b.dex ? b.dex + "  " + b.name : b.name, 186, 1100);

        ctx.fillStyle = "#8d8595";
        ctx.font = "600 24px " + FONT;
        ctx.fillText(wrapLines(ctx, b.bestWhy || "", 660)[0] || "", 186, 1130);
      }

      /* 하단 */
      ctx.textAlign = "center";
      ctx.fillStyle = "#2b2434";
      ctx.font = "800 28px " + FONT;
      ctx.fillText("나도 해보기 · " + (SITE.url || "").replace(/^https?:\/\//, ""), 540, 1214);

      ctx.fillStyle = "#9b8f78";
      ctx.font = "600 23px " + FONT;
      ctx.fillText(SITE.tagline, 540, 1256);

      return c;
    });
  }

  /* 2027 새해 운세 BGM 카드: 일러스트 · 곡명/가수 · 가사 · 운세 요약 */
  function drawBgmCard(typeId) {
    return loadArt(typeId).then(function (img) {
      var W = 1080;
      var H = 1350;
      var c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      var ctx = c.getContext("2d");
      var t = T.types[typeId];
      var accent = t.accent || THEME.brand;
      var soft = t.soft || THEME.soft;

      /* 배경 */
      var g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#FFF4E9");
      g.addColorStop(0.52, "#FFFFFF");
      g.addColorStop(1, "#F2ECFF");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,255,255,.6)";
      ctx.beginPath();
      ctx.arc(60, 120, 130, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(1030, 1250, 160, 0, Math.PI * 2);
      ctx.fill();

      /* 카드 */
      ctx.save();
      ctx.shadowColor = "rgba(120,70,40,.18)";
      ctx.shadowBlur = 44;
      ctx.shadowOffsetY = 18;
      ctx.fillStyle = "#FFFFFF";
      rr(ctx, 48, 48, W - 96, H - 96, 56);
      ctx.fill();
      ctx.restore();

      /* 상단 브랜드 */
      ctx.fillStyle = accent;
      rr(ctx, 100, 98, 44, 44, 14);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "800 25px " + FONT;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("마", 122, 121);

      ctx.textAlign = "left";
      ctx.fillStyle = "#2b2434";
      ctx.font = "800 31px " + FONT;
      ctx.fillText(SITE.name, 160, 121);

      ctx.textAlign = "right";
      ctx.fillStyle = "#a99c8f";
      ctx.font = "700 23px " + FONT;
      ctx.fillText(T.kicker, 980, 121);

      /* 일러스트 (앨범 자켓) */
      var size = 460;
      var ix = 540 - size / 2;
      var iy = 152;
      ctx.save();
      ctx.shadowColor = "rgba(120,80,50,.18)";
      ctx.shadowBlur = 26;
      ctx.shadowOffsetY = 12;
      ctx.fillStyle = "#FFFFFF";
      rr(ctx, ix - 9, iy - 9, size + 18, size + 18, 42);
      ctx.fill();
      ctx.restore();
      ctx.save();
      rr(ctx, ix, iy, size, size, 32);
      ctx.clip();
      ctx.drawImage(img, ix, iy, size, size);
      ctx.restore();

      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";

      /* 유형 이름 */
      ctx.fillStyle = accent;
      var nfs = 42;
      ctx.font = "900 " + nfs + "px " + FONT;
      while (ctx.measureText(t.name).width > 860 && nfs > 30) {
        nfs -= 2;
        ctx.font = "900 " + nfs + "px " + FONT;
      }
      ctx.fillText(t.name, 540, 676);

      /* 한 줄 운세 요약 */
      ctx.fillStyle = "#5c5468";
      ctx.font = "700 29px " + FONT;
      var tagLines = wrapLines(ctx, t.tagline, 860).slice(0, 2);
      tagLines.forEach(function (ln, i) {
        ctx.fillText(ln, 540, 714 + i * 38);
      });

      /* 곡 정보 */
      ctx.fillStyle = "#a99c8f";
      ctx.font = "800 22px " + FONT;
      ctx.fillText("2027년 나의 BGM", 540, 800);

      ctx.fillStyle = "#241f2c";
      var tfs = 56;
      ctx.font = "900 " + tfs + "px " + FONT;
      while (ctx.measureText(t.song.title).width > 860 && tfs > 34) {
        tfs -= 2;
        ctx.font = "900 " + tfs + "px " + FONT;
      }
      ctx.fillText(t.song.title, 540, 858);

      ctx.fillStyle = "#7d7389";
      ctx.font = "700 31px " + FONT;
      ctx.fillText(t.song.artist, 540, 900);

      /* 가사 박스 — 두 줄을 균등하게 나눠 외톨이 글자가 생기지 않게 */
      var boxX = 110;
      var boxW = 860;
      var lf = 31;
      ctx.font = "600 " + lf + "px " + FONT;
      var lines = [];
      (t.song.lyric || []).forEach(function (raw) {
        var w = wrapLines(ctx, raw, 780);
        if (w.length === 2 && w[1].length < 8) {
          var alt = wrapLines(ctx, raw, Math.max(ctx.measureText(raw).width / 2 + 24, 220));
          if (alt.length <= 2 && alt[alt.length - 1].length >= 8) w = alt;
        }
        w.forEach(function (l) {
          lines.push(l);
        });
      });
      while (lines.length > 3 && lf > 22) {
        lf -= 2;
        ctx.font = "600 " + lf + "px " + FONT;
        lines = [];
        (t.song.lyric || []).forEach(function (raw) {
          wrapLines(ctx, raw, 790).forEach(function (l) {
            lines.push(l);
          });
        });
      }
      lines = lines.slice(0, 3);
      var padTop = 58;
      var lineH = 42;
      var boxY = 926;
      var boxH = padTop + (lines.length - 1) * lineH + 32;
      ctx.fillStyle = soft;
      rr(ctx, boxX, boxY, boxW, boxH, 30);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.95)";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.font = "900 38px Georgia, serif";
      ctx.textAlign = "left";
      ctx.fillText("\u201C", boxX + 26, boxY + 50);
      ctx.fillStyle = "#4b4354";
      ctx.font = "600 " + lf + "px " + FONT;
      ctx.textAlign = "center";
      lines.forEach(function (ln, i) {
        ctx.fillText(ln, 540, boxY + padTop + i * lineH);
      });

      /* 운세 포인트 두 줄 */
      var colorName = String(t.fortune.color || "").split(" #")[0];
      var fy = Math.min(boxY + boxH + 50, 1156);
      ctx.fillStyle = accent;
      ctx.font = "800 23px " + FONT;
      ctx.fillText("행운의 달 " + t.fortune.month + "     ·     행운 컬러 " + colorName, 540, fy);

      ctx.fillStyle = "#8a7f89";
      ctx.font = "700 22px " + FONT;
      ctx.fillText("찰떡 BGM 유형 · " + t.fortune.listen, 540, fy + 38);

      /* 하단 */
      ctx.fillStyle = "#2b2434";
      ctx.font = "800 29px " + FONT;
      ctx.fillText("나도 해보기 · " + (SITE.url || "").replace(/^https?:\/\//, ""), 540, 1246);

      ctx.fillStyle = "#a99c8f";
      ctx.font = "600 23px " + FONT;
      ctx.fillText("2027년 내 새해 운세 BGM은? · " + SITE.tagline, 540, 1286);

      return c;
    });
  }

  function canvasToBlob(canvas) {
    return new Promise(function (resolve) {
      if (canvas.toBlob) {
        canvas.toBlob(function (b) {
          resolve(b);
        }, "image/png");
      } else {
        var data = canvas.toDataURL("image/png").split(",")[1];
        var bin = atob(data);
        var arr = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        resolve(new Blob([arr], { type: "image/png" }));
      }
    });
  }

  function saveImage() {
    if (!state.typeId) return;
    var btn = $("saveBtn");
    btn.disabled = true;
    var original = btn.querySelector("span").textContent;
    btn.querySelector("span").textContent = "만드는 중…";

    drawCard(state.typeId)
      .then(canvasToBlob)
      .then(function (blob) {
        if (!blob) throw new Error("이미지를 만들 수 없어요");
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "마음테스트-" + testId + "-" + state.typeId + ".png";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () {
          URL.revokeObjectURL(url);
        }, 5000);
        toast("결과 카드를 저장했어요. 사진첩에서 확인해 보세요!");
      })
      .catch(function (err) {
        window.__MT_ERRORS.push("saveImage: " + err.message);
        toast("저장에 실패했어요. 길게 눌러 캡처해 주세요.");
      })
      .then(function () {
        btn.disabled = false;
        btn.querySelector("span").textContent = original;
      });
  }

  function shareText(typeId) {
    var t = T.types[typeId];
    return (
      "[" + SITE.name + "] " + T.title + "\n" +
      (T.shareLead || "나의 결과는") + " 「" + t.name + "」\n" +
      (t.dex ? t.dex + " · " : "") +
      (t.song
        ? "BGM · " + t.song.title + " — " + t.song.artist + "\n" +
          "\u201C" + (t.song.lyric || [])[0] + "\u201D\n"
        : "") +
      t.tagline + "\n" +
      shareUrl(typeId)
    );
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (e) {
        reject(e);
      }
      ta.remove();
    });
  }

  function shareResult() {
    if (!state.typeId) return;
    var text = shareText(state.typeId);
    var t = T.types[state.typeId];

    function fallbackCopy() {
      copyText(text)
        .then(function () { toast("공유 문구를 복사했어요. 붙여넣기 해보세요!"); })
        .catch(function () { toast("복사에 실패했어요."); });
    }

    if (!navigator.share) {
      fallbackCopy();
      return;
    }

    drawCard(state.typeId)
      .then(canvasToBlob)
      .then(function (blob) {
        var file = blob ? new File([blob], "마음테스트-" + t.name + ".png", { type: "image/png" }) : null;
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          return navigator.share({
            title: SITE.name + " · " + t.name,
            text: text,
            files: [file],
          });
        }
        return navigator.share({ title: SITE.name + " · " + t.name, text: text, url: shareUrl(state.typeId) });
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") return; // 사용자가 취소
        fallbackCopy();
      });
  }

  function copyResult() {
    if (!state.typeId) return;
    copyText(shareText(state.typeId))
      .then(function () { toast("결과 문구를 복사했어요!"); })
      .catch(function () { toast("복사에 실패했어요. 직접 선택해 주세요."); });
  }

  /* ------------------------------------------------------------------ 초기화 */
  function init() {
    initIntro();

    $("backBtn").addEventListener("click", function (e) {
      if (state.screen === "intro") return;
      e.preventDefault();
      goBack();
    });

    $("saveBtn").addEventListener("click", saveImage);
    $("shareBtn").addEventListener("click", shareResult);
    $("copyBtn").addEventListener("click", copyResult);
    $("retryBtn").addEventListener("click", function () {
      start();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.screen !== "intro") goBack();
    });

    /* 공유 링크(?r=TYPE)로 들어온 경우 바로 결과 */
    var m = /[?&]r=([A-Za-z0-9_-]{2,16})/.exec(location.search);
    if (m && T.types[m[1]]) {
      renderResult(m[1], true);
    } else {
      show("intro");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
