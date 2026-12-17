(function () {
  const DATA = window.WORKOUT_DATA;
  if (!DATA) return;

  const LS_KEYS = {
    logs: "workout_logs_v1",
    customVideos: "custom_videos_v1",
    dailyChecks: "daily_habit_checks_v1",
    eyeCareState: "eye_care_state_v1",
    setProgress: "set_progress_v1",
    activeTab: "active_tab_v1",
    activeDay: "active_day_v1",
    activeSchedule: "active_schedule_v1",
    iosBannerDismissed: "ios_install_banner_dismissed_v1"
  };

  const IS_LOCAL_FILE = window.location.protocol === "file:";

  // Shared AudioContext (unlocked on user tap for iOS Safari / PWA compatibility)
  let sharedAudioCtx = null;

  function unlockAudio() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!sharedAudioCtx) {
        sharedAudioCtx = new Ctx();
      }
      if (sharedAudioCtx.state === "suspended") {
        sharedAudioCtx.resume();
      }
      const buffer = sharedAudioCtx.createBuffer(1, 1, 22050);
      const src = sharedAudioCtx.createBufferSource();
      src.buffer = buffer;
      src.connect(sharedAudioCtx.destination);
      src.start(0);
    } catch (_) {
      // Audio unavailable
    }
  }

  // Screen Wake Lock (keeps iPhone / mobile screen awake during active timers)
  let wakeLockSentinel = null;

  function isAnyTimerRunning() {
    return Boolean(restRunning || boxingState.running || pacerState.running || eyeTimerState.running);
  }

  function updateWakeLockBadge(active) {
    const badge = document.getElementById("wakelock-status");
    if (badge) {
      badge.style.display = active ? "block" : "none";
    }
  }

  async function syncWakeLock() {
    if (!("wakeLock" in navigator) || !navigator.wakeLock) return;
    if (isAnyTimerRunning() && document.visibilityState === "visible") {
      if (!wakeLockSentinel) {
        try {
          wakeLockSentinel = await navigator.wakeLock.request("screen");
          updateWakeLockBadge(true);
          wakeLockSentinel.addEventListener("release", () => {
            wakeLockSentinel = null;
            updateWakeLockBadge(false);
          });
        } catch (_) {
          updateWakeLockBadge(false);
        }
      }
    } else if (wakeLockSentinel) {
      try {
        await wakeLockSentinel.release();
      } catch (_) {
        // Ignore release error
      }
      wakeLockSentinel = null;
      updateWakeLockBadge(false);
    }
  }

  async function copyTextSafe(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fallback below
      }
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function extractYouTubeId(url) {
    if (!url) return null;
    const trimmed = url.trim();
    const patterns = [
      /[?&]v=([a-zA-Z0-9_-]{11})/,
      /youtu\.be\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
      /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/
    ];
    for (const pat of patterns) {
      const m = trimmed.match(pat);
      if (m && m[1]) return m[1];
    }
    return null;
  }

  function ytEmbedUrl(vidId) {
    return `https://www.youtube.com/embed/${encodeURIComponent(vidId)}?rel=0&playsinline=1&cc_load_policy=1`;
  }

  function ytWatchUrl(vidId) {
    return `https://www.youtube.com/watch?v=${encodeURIComponent(vidId)}`;
  }

  function ytThumbUrl(vidId) {
    return `https://i.ytimg.com/vi/${encodeURIComponent(vidId)}/hqdefault.jpg`;
  }

  function hydrateIframes(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll("iframe[data-src]").forEach((frame) => {
      frame.src = frame.dataset.src;
      frame.removeAttribute("data-src");
    });
  }

  function buildEmbedSectionHtml(entityId, title, videosObj, opts = {}) {
    const v = videosObj || {};
    const customVideos = loadJson(LS_KEYS.customVideos, {});
    const savedVid = customVideos[entityId] || "";
    const baseEmbeds = Array.isArray(v.embeds) ? v.embeds : [];
    const embeds = savedVid
      ? [
          {
            id: savedVid,
            label: "⭐ 自訂內嵌影片",
            author: "使用者自訂",
            title: title
          },
          ...baseEmbeds
        ]
      : baseEmbeds;

    const eager = Boolean(opts.eager);
    const collapsible = Boolean(opts.collapsible);
    const defaultOpen = Boolean(opts.defaultOpen);
    const allowCustom = Boolean(opts.allowCustom);
    const uid = "vid-" + escapeHtml(entityId);
    const first = embeds[0] || null;
    const shouldLoadNow = eager && (!collapsible || defaultOpen);

    const switchBarHtml =
      embeds.length > 1
        ? `<div class="video-switch-bar">
            ${embeds
              .map(
                (em, i) => `
              <button
                type="button"
                class="video-switch-btn ${i === 0 ? "active" : ""}"
                data-target="${uid}"
                data-video-id="${escapeHtml(em.id)}"
                data-caption="${escapeHtml((em.author ? em.author + " · " : "") + (em.title || ""))}"
              >${escapeHtml(em.label || "教學影片 " + (i + 1))}</button>`
              )
              .join("")}
          </div>`
        : "";

    const playerHtml = first
      ? `
        ${switchBarHtml}
        <div class="video-caption" id="${uid}-caption">${escapeHtml(
          (first.author ? first.author + " · " : "") + (first.title || "")
        )}</div>
        <div class="embed-frame-wrap">
          ${
            IS_LOCAL_FILE
              ? `<a
                  id="${uid}-local-link"
                  class="yt-local-card"
                  href="${ytWatchUrl(first.id)}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img id="${uid}-local-thumb" src="${ytThumbUrl(first.id)}" alt="${escapeHtml(title)}" loading="lazy" />
                  <div class="yt-local-overlay">
                    <span class="yt-play-badge">▶ 在 YouTube 開啟示範影片</span>
                    <span class="yt-local-hint">本機檔案模式已避開 Error 153；使用 GitHub Pages 網址可直接站內播放</span>
                  </div>
                </a>`
              : `<iframe
                  id="${uid}-frame"
                  ${shouldLoadNow ? `src="${ytEmbedUrl(first.id)}"` : `data-src="${ytEmbedUrl(first.id)}"`}
                  title="${escapeHtml(title)}"
                  frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen
                  loading="lazy"
                ></iframe>`
          }
        </div>`
      : `<div style="font-size:0.84rem;color:var(--text-dim);margin-top:6px;">尚未指定內嵌影片，可貼上 YouTube 網址直接嵌入。</div>`;

    const linksHtml = `
      <div class="video-links-row" style="margin-top: 10px; margin-bottom: ${allowCustom ? "8px" : "0"};">
        ${
          v.davidMiaoChannelSearchUrl
            ? `<a class="btn btn-sm btn-primary" href="${escapeHtml(v.davidMiaoChannelSearchUrl)}" target="_blank" rel="noopener noreferrer">▶ 金剛熊頻道搜尋</a>`
            : ""
        }
        ${
          v.davidMiaoYouTubeSearchUrl
            ? `<a class="btn btn-sm btn-amber" href="${escapeHtml(v.davidMiaoYouTubeSearchUrl)}" target="_blank" rel="noopener noreferrer">YouTube 搜金剛熊</a>`
            : ""
        }
        ${
          v.scienceDemoSearchUrl
            ? `<a class="btn btn-sm btn-secondary" href="${escapeHtml(v.scienceDemoSearchUrl)}" target="_blank" rel="noopener noreferrer">科學動作搜尋</a>`
            : ""
        }
      </div>`;

    const customHtml = allowCustom
      ? `
      <div class="custom-video-row">
        <input type="text" class="input-custom-yt" data-ex-id="${escapeHtml(entityId)}" placeholder="想換其他影片？貼上 YouTube 網址（watch?v= / youtu.be/ / shorts/）即可覆蓋" />
        <button type="button" class="btn btn-sm btn-secondary btn-save-yt" data-ex-id="${escapeHtml(entityId)}">套用自訂影片</button>
        ${
          savedVid
            ? `<button type="button" class="btn btn-sm btn-danger btn-clear-yt" data-ex-id="${escapeHtml(entityId)}">恢復預設教學</button>`
            : ""
        }
      </div>`
      : "";

    if (collapsible) {
      return `
        <div class="collapsible-video-wrap">
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;">
            <button type="button" class="btn btn-sm btn-primary btn-toggle-video" data-open="${defaultOpen ? "1" : "0"}">
              ${defaultOpen ? "▲ 收合內嵌教學影片" : "▶ 展開內嵌教學影片"}
            </button>
            ${embeds.length > 1 ? `<span style="font-size:0.78rem;color:var(--text-dim);">內含 ${embeds.length} 支影片可切換</span>` : ""}
          </div>
          <div class="video-collapse-body ${defaultOpen ? "" : "hidden"}">
            ${playerHtml}
            ${linksHtml}
            ${customHtml}
          </div>
        </div>`;
    }

    return `
      <div class="video-panel">
        ${
          v.searchHint
            ? `<div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 8px;">🎬 <strong>內嵌動作教學（支援倍速慢放 / CC 字幕 / 全螢幕）：</strong>${escapeHtml(v.searchHint)}</div>`
            : ""
        }
        ${playerHtml}
        ${linksHtml}
        ${customHtml}
      </div>`;
  }

  function bindVideoWidgetEvents(rootEl, rerenderFn) {
    if (!rootEl) return;

    rootEl.querySelectorAll(".video-switch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bar = btn.closest(".video-switch-bar");
        if (bar) {
          bar.querySelectorAll(".video-switch-btn").forEach((b) => b.classList.remove("active"));
        }
        btn.classList.add("active");

        const targetId = btn.dataset.target;
        const vidId = btn.dataset.videoId;
        const caption = btn.dataset.caption || "";
        const frame = document.getElementById(targetId + "-frame");
        const localLink = document.getElementById(targetId + "-local-link");
        const localThumb = document.getElementById(targetId + "-local-thumb");
        const capEl = document.getElementById(targetId + "-caption");
        if (capEl) capEl.textContent = caption;
        if (frame && vidId) {
          frame.src = ytEmbedUrl(vidId);
          frame.removeAttribute("data-src");
        }
        if (localLink && vidId) {
          localLink.href = ytWatchUrl(vidId);
        }
        if (localThumb && vidId) {
          localThumb.src = ytThumbUrl(vidId);
        }
      });
    });

    rootEl.querySelectorAll(".btn-toggle-video").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wrap = btn.closest(".collapsible-video-wrap");
        const body = wrap ? wrap.querySelector(".video-collapse-body") : null;
        if (!body) return;
        const isHidden = body.classList.toggle("hidden");
        btn.dataset.open = isHidden ? "0" : "1";
        btn.textContent = isHidden ? "▶ 展開內嵌教學影片" : "▲ 收合內嵌教學影片";
        if (!isHidden) {
          hydrateIframes(wrap);
        }
      });
    });

    rootEl.querySelectorAll(".btn-save-yt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const exId = btn.dataset.exId;
        const input = rootEl.querySelector(`.input-custom-yt[data-ex-id="${exId}"]`);
        const vidId = extractYouTubeId(input ? input.value : "");
        if (!vidId) {
          alert("無法辨識 YouTube 影片網址，請貼上包含 watch?v=、youtu.be/ 或 shorts/ 的完整連結。");
          return;
        }
        const map = loadJson(LS_KEYS.customVideos, {});
        map[exId] = vidId;
        saveJson(LS_KEYS.customVideos, map);
        if (typeof rerenderFn === "function") rerenderFn();
      });
    });

    rootEl.querySelectorAll(".btn-clear-yt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const exId = btn.dataset.exId;
        const map = loadJson(LS_KEYS.customVideos, {});
        delete map[exId];
        saveJson(LS_KEYS.customVideos, map);
        if (typeof rerenderFn === "function") rerenderFn();
      });
    });
  }

  function findExerciseById(exId) {
    for (const day of DATA.days) {
      const found = day.exercises.find((e) => e.id === exId);
      if (found) return { day, ex: found };
    }
    return null;
  }

  function getTodayProgress() {
    const today = todayStr();
    const raw = loadJson(LS_KEYS.setProgress, { date: today, sets: {}, prepDone: {} });
    if (!raw || raw.date !== today) {
      return { date: today, sets: {}, prepDone: {} };
    }
    return {
      date: today,
      sets: raw.sets && typeof raw.sets === "object" ? raw.sets : {},
      prepDone: raw.prepDone && typeof raw.prepDone === "object" ? raw.prepDone : {}
    };
  }

  function saveTodayProgress(prog) {
    saveJson(LS_KEYS.setProgress, prog);
  }

  function getLatestLogForExercise(exId) {
    const logs = loadJson(LS_KEYS.logs, []);
    return logs.find((l) => l.exerciseId === exId) || null;
  }

  function getTodayScheduleItem() {
    const jsDay = new Date().getDay();
    return (
      DATA.meta.weeklySplitOverview.find((item) => item.jsDay === jsDay) ||
      DATA.meta.weeklySplitOverview[0]
    );
  }

  // Analyze whether logged workout qualifies for load progression
  function evaluateProgression(entry) {
    if (!entry.qualityPass) {
      return {
        cls: "fix",
        text: "⚠️ 品質閘門未過：下次先維持或微降 10% 重量，優先修順 360° 呼吸與關節對位。"
      };
    }
    const found = findExerciseById(entry.exerciseId);
    const nums = (String(entry.reps || "").match(/\d+/g) || []).map(Number);
    if (!found || nums.length === 0) {
      return {
        cls: "hold",
        text: "📌 已記錄！保持下放有煞車不拖戲（1.5–2.5 秒）、底部不彈跳、向上帶爆發意圖推拉，累積滿目標次數上限後再加重。"
      };
    }
    const targetNums = (String(found.ex.reps).match(/\d+/g) || []).map(Number);
    const upperTarget = targetNums.length >= 2 ? targetNums[1] : targetNums[0] || 12;
    const minDone = Math.min(...nums);
    const rirNum = Number(entry.rir);

    if (minDone >= upperTarget && rirNum >= 1) {
      return {
        cls: "up",
        text: `🚀 品質＋次數雙達標（最低組達 ${minDone} 下且 RIR ${rirNum}）：下次建議增加 1–2.5kg（若已達居家重量上限，再啟用 3–4 秒慢離心／彈力帶破限工具）！`
      };
    }
    return {
      cls: "hold",
      text: `✅ 訓練刺激理想！下次先用同重量嘗試把每組次數推向 ${upperTarget} 下，品質穩住再升級重量。`
    };
  }

  // ---------------- TAB NAVIGATION ----------------
  function switchTab(tabId, opts = {}) {
    if (!document.getElementById("tab-" + tabId)) return;
    if (tabId !== "program") stopBoxingTimer();
    let activeNavBtn = null;
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      const isActive = btn.dataset.tab === tabId;
      btn.classList.toggle("active", isActive);
      if (isActive) activeNavBtn = btn;
    });
    if (activeNavBtn && typeof activeNavBtn.scrollIntoView === "function") {
      activeNavBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
    document.querySelectorAll(".bottom-nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === "tab-" + tabId);
    });
    const restWidget = document.getElementById("rest-timer-widget");
    if (restWidget) {
      restWidget.style.display = tabId === "eye-care" && !restRunning ? "none" : "";
    }
    saveJson(LS_KEYS.activeTab, tabId);
    if (opts.scrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function initNavigation() {
    document.getElementById("btn-dm-channel").href = DATA.meta.channelUrl;
    document.getElementById("btn-dm-playlists").href = DATA.meta.playlistsUrl;

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
    document.querySelectorAll(".bottom-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab, { scrollTop: true }));
    });
    document.querySelectorAll("[data-goto-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.gotoTab, { scrollTop: true }));
    });

    const hashTab = (window.location.hash || "").replace(/^#/, "");
    const savedTab = loadJson(LS_KEYS.activeTab, "overview");
    const initialTab = document.getElementById("tab-" + hashTab) ? hashTab : savedTab;
    if (document.getElementById("tab-" + initialTab)) {
      switchTab(initialTab);
    }

    window.addEventListener("hashchange", () => {
      const next = (window.location.hash || "").replace(/^#/, "");
      if (next && document.getElementById("tab-" + next)) {
        switchTab(next, { scrollTop: true });
      }
    });
  }

  // ---------------- TAB 1: OVERVIEW ----------------
  function renderTodayDashboard() {
    const dash = document.getElementById("today-dashboard");
    if (!dash) return;
    const item = getTodayScheduleItem();
    const isRest = item.code === "REST";
    const isBoxing = item.code === "BOXING";
    const today = todayStr();
    const checksData = loadJson(LS_KEYS.dailyChecks, { date: today, checked: {} });
    const drills = (DATA.sexualHealthAndBreathing && DATA.sexualHealthAndBreathing.dailyRoutine && DATA.sexualHealthAndBreathing.dailyRoutine.drills) || [];
    const doneBreathing = checksData.date === today
      ? drills.filter((d) => Boolean(checksData.checked[d.id])).length
      : 0;
    const eyeState = getEyeCareState();
    const eyeMode = getActiveEyeMode(eyeState.modeId);
    const eyeSteps = eyeMode ? eyeMode.steps : [];
    const doneEyeSteps = eyeSteps.filter((s) => Boolean(eyeState.todayChecked[s.id])).length;
    const isEyeDoneToday = eyeState.completedDates.includes(today);
    const scheduleHint = isRest
      ? "週日完全恢復：安排 20–25 分鐘 Zone 2 快走 ＋ 獨立完成睡前呼吸與護眼。"
      : isBoxing
        ? "週六白天（10:00–17:30）：15 分鐘拳擊 HIIT → 10 分鐘髖骨盆活化 → 10 分鐘滾筒釋放。"
        : "平日方案 A：18:15 輕碳水充能 → 19:15 準時開練 → 20:35 溫水澡 → 20:55 正餐。";

    dash.innerHTML = `
      <div class="today-dash-main">
        <div class="today-dash-eyebrow">
          <span class="pill ${isRest ? "pill-amber" : isBoxing ? "pill-rose" : "pill-emerald"}" style="margin-bottom:0;">
            📅 今日任務 · ${escapeHtml(item.day)}（${escapeHtml(item.code)}）
          </span>
          <span class="stat-chip">⏱ ${escapeHtml(item.duration)}</span>
          <span class="stat-chip">🌬️ 睡前呼吸 ${doneBreathing}/${drills.length}</span>
          <span class="stat-chip ${isEyeDoneToday ? "highlight" : ""}">👁️ 睡前護眼 ${isEyeDoneToday ? "✅ 完成" : `${doneEyeSteps}/${eyeSteps.length}`}</span>
        </div>
        <h2 class="today-dash-title">${escapeHtml(item.label)}</h2>
        <p class="today-dash-sub">${escapeHtml(scheduleHint)}｜✨ ${escapeHtml(item.extra)}</p>
      </div>
      <div class="today-dash-actions">
        ${
          !isRest && item.dayId
            ? `<button type="button" class="btn btn-primary" id="btn-today-start" data-day-id="${escapeHtml(item.dayId)}">🚀 直接開練今日課表</button>`
            : `<button type="button" class="btn btn-primary" id="btn-today-rest-sh">🌬️ 進入呼吸與恢復專區</button>`
        }
        <button type="button" class="btn btn-secondary" id="btn-today-sh">睡前 5m 呼吸</button>
        <button type="button" class="btn btn-secondary" id="btn-today-eye">👁️ 睡前護眼</button>
      </div>
    `;

    const startBtn = dash.querySelector("#btn-today-start");
    if (startBtn) {
      startBtn.addEventListener("click", () => {
        switchTab("program", { scrollTop: true });
        renderDayDetail(startBtn.dataset.dayId);
      });
    }
    const restShBtn = dash.querySelector("#btn-today-rest-sh");
    if (restShBtn) {
      restShBtn.addEventListener("click", () => switchTab("sexual-health", { scrollTop: true }));
    }
    const shBtn = dash.querySelector("#btn-today-sh");
    if (shBtn) {
      shBtn.addEventListener("click", () => switchTab("sexual-health", { scrollTop: true }));
    }
    const eyeBtn = dash.querySelector("#btn-today-eye");
    if (eyeBtn) {
      eyeBtn.addEventListener("click", () => switchTab("eye-care", { scrollTop: true }));
    }
  }

  function renderOverview() {
    renderTodayDashboard();
    const todayJsDay = new Date().getDay();
    const weeklyGrid = document.getElementById("weekly-overview-grid");
    weeklyGrid.innerHTML = DATA.meta.weeklySplitOverview
      .map((item) => {
        const isRest = item.code === "REST";
        const isBoxing = item.code === "BOXING";
        const isToday = item.jsDay === todayJsDay;
        const dayIndex = DATA.days.findIndex((d) => d.code === item.code);
        return `
          <div class="week-day-card ${!isRest ? "clickable" : ""} ${isToday ? "is-today" : ""}" ${
          !isRest && dayIndex >= 0 ? `data-jump-day="${escapeHtml(DATA.days[dayIndex].id)}"` : ""
        }>
            <div class="week-day-top">
              <span class="week-day-name">${escapeHtml(item.day)} ${isToday ? '<span class="today-tag">今日</span>' : ""}</span>
              <span class="week-code ${isRest ? "rest" : isBoxing ? "boxing" : ""}">${escapeHtml(item.code)}</span>
            </div>
            <div class="week-label">${escapeHtml(item.label)}</div>
            <div class="week-extra">⏱ ${escapeHtml(item.duration)}<br/>✨ ${escapeHtml(item.extra)}</div>
          </div>
        `;
      })
      .join("");

    weeklyGrid.querySelectorAll("[data-jump-day]").forEach((el) => {
      el.addEventListener("click", () => {
        switchTab("program", { scrollTop: true });
        renderDayDetail(el.dataset.jumpDay);
      });
    });

    const prinGrid = document.getElementById("principles-grid");
    prinGrid.innerHTML = DATA.corePrinciples
      .map(
        (p) => `
      <div class="card principle-card">
        <div class="pill pill-emerald">${escapeHtml(p.badge)}</div>
        <h3>${escapeHtml(p.title)}</h3>
        <p class="principle-summary">${escapeHtml(p.summary)}</p>
        <ul class="clean-ul">
          ${p.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
        </ul>
        ${buildEmbedSectionHtml(p.id, p.title, p.videos, {
          eager: true,
          collapsible: true,
          defaultOpen: false,
          allowCustom: false
        })}
      </div>
    `
      )
      .join("");
    bindVideoWidgetEvents(prinGrid, renderOverview);
  }

  // ---------------- TAB 2: SCHEDULE ----------------
  function renderSchedule(planId) {
    document.getElementById("schedule-summary-text").textContent = DATA.schedule.summary;
    const tabsEl = document.getElementById("schedule-plan-tabs");
    const activeId = planId || loadJson(LS_KEYS.activeSchedule, DATA.schedule.plans[0].id);

    tabsEl.innerHTML = DATA.schedule.plans
      .map(
        (pl) => `
      <button class="subtab-btn ${pl.id === activeId ? "active" : ""}" data-plan-id="${escapeHtml(pl.id)}">
        ${escapeHtml(pl.name.split("｜")[0])} · ${escapeHtml(pl.badge)}
      </button>
    `
      )
      .join("");

    tabsEl.querySelectorAll(".subtab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        saveJson(LS_KEYS.activeSchedule, btn.dataset.planId);
        renderSchedule(btn.dataset.planId);
      });
    });

    const plan = DATA.schedule.plans.find((p) => p.id === activeId) || DATA.schedule.plans[0];
    document.getElementById("schedule-plan-content").innerHTML = `
      <div class="card">
        <div class="pill pill-amber">${escapeHtml(plan.badge)}</div>
        <h3 style="margin: 4px 0 8px;">${escapeHtml(plan.name)}</h3>
        <p style="color: var(--text-muted); margin-top: 0;">${escapeHtml(plan.whyBest)}</p>
        <div class="timeline-list">
          ${plan.items
            .map(
              (it) => `
            <div class="timeline-item">
              <div>
                <div class="timeline-time">${escapeHtml(it.time)}</div>
                <div class="timeline-phase">${escapeHtml(it.phase)}</div>
              </div>
              <div class="timeline-body">
                <h4>${escapeHtml(it.title)}</h4>
                <p>${escapeHtml(it.detail)}</p>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;

    document.getElementById("schedule-rules-grid").innerHTML = DATA.schedule.fiveRules
      .map(
        (r) => `
      <div class="card rule-box">
        <h4>${escapeHtml(r.title)}</h4>
        <p>${escapeHtml(r.detail)}</p>
      </div>
    `
      )
      .join("");
  }

  // ---------------- BOXING HIIT TIMER STATE ----------------
  const BOXING_MODES = {
    explosive20: { label: "爆發衝刺 20s 動 / 30s 休（10 回合）", work: 20, rest: 30, rounds: 10 },
    explosive30: { label: "進階爆發 30s 動 / 30s 休（10 回合）", work: 30, rest: 30, rounds: 10 },
    cardio45: { label: "影片同步 45s 動 / 10s 休（12 回合）", work: 45, rest: 10, rounds: 12 }
  };

  const BOXING_COMBOS = [
    "1-2 刺拳 ＋ 後手直拳（後腳掌蹬地轉髖，短促吐氣「嘶！」）",
    "1-2-3 刺拳 ＋ 直拳 ＋ 前手平勾拳（胸椎旋轉，收拳立刻沉肩）",
    "下潛閃躲 ＋ 2-3 反擊（微屈髖不圓腰，手肘微彎留 5–10° 防超伸）",
    "1-1-2 雙刺拳試探 ＋ 重砲直拳（前鋸肌送拳，肋骨不外翻）",
    "5-2 前手上勾 ＋ 後手直拳（由下往上蹬髖發力，護住下巴）"
  ];

  let boxingInterval = null;
  let boxingPhaseEndMs = 0;
  let boxingState = {
    mode: "explosive20",
    running: false,
    phase: "ready", // ready | work | rest | done
    secLeft: 20,
    round: 1
  };

  function stopBoxingTimer() {
    if (boxingInterval) {
      clearInterval(boxingInterval);
      boxingInterval = null;
    }
    boxingState.running = false;
    boxingPhaseEndMs = 0;
    syncWakeLock();
  }

  function updateBoxingTimerUI() {
    const mode = BOXING_MODES[boxingState.mode];
    const phaseEl = document.getElementById("hiit-phase-badge");
    const clockEl = document.getElementById("hiit-countdown");
    const roundEl = document.getElementById("hiit-round-text");
    const comboEl = document.getElementById("hiit-combo-title");
    const tipEl = document.getElementById("hiit-combo-tip");
    const startBtn = document.getElementById("btn-hiit-start");
    if (!phaseEl || !clockEl) return;

    const mm = String(Math.floor(boxingState.secLeft / 60)).padStart(2, "0");
    const ss = String(boxingState.secLeft % 60).padStart(2, "0");
    clockEl.textContent = `${mm}:${ss}`;
    roundEl.textContent = `回合 ${boxingState.round} / ${mode.rounds}`;
    startBtn.textContent = boxingState.running ? "暫停" : boxingState.phase === "done" ? "重新開始" : "開始回合";

    phaseEl.classList.remove("work", "rest");
    if (boxingState.phase === "work") {
      phaseEl.classList.add("work");
      phaseEl.textContent = "🔥 全力爆發衝刺";
      comboEl.textContent = BOXING_COMBOS[(boxingState.round - 1) % BOXING_COMBOS.length];
      tipEl.textContent = "全力維持初速度，每記出拳配合短促嘴吐氣「嘶！」，手肘微彎不鎖死。";
    } else if (boxingState.phase === "rest") {
      phaseEl.classList.add("rest");
      phaseEl.textContent = "🌬️ 積極恢復呼吸";
      comboEl.textContent = "雙肩下沉甩手 ＋ 輕微前後腳彈步";
      tipEl.textContent = "鼻吸 3 秒、嘴慢吐 4 秒回補 ATP-CP 能量，下一回合準備！";
    } else if (boxingState.phase === "done") {
      phaseEl.classList.add("rest");
      phaseEl.textContent = "✅ 全部回合完成";
      comboEl.textContent = "恭喜完成！趁體溫高直接接 10 分鐘髖骨盆專項";
      tipEl.textContent = "別忘了在下方快速紀錄完成回合數與體感 RIR。";
    } else {
      phaseEl.textContent = "準備就緒";
      comboEl.textContent = BOXING_COMBOS[0];
      tipEl.textContent = "先確認空手無負重、足底三點踩穩、肋骨下沉不聳肩。";
    }
  }

  function tickBoxingTimer() {
    if (!boxingState.running) return;
    const mode = BOXING_MODES[boxingState.mode];
    const remaining = Math.ceil((boxingPhaseEndMs - Date.now()) / 1000);
    boxingState.secLeft = Math.max(0, remaining);
    if (boxingState.secLeft <= 0) {
      if (boxingState.phase === "work") {
        if (boxingState.round >= mode.rounds) {
          stopBoxingTimer();
          boxingState.phase = "done";
          boxingState.secLeft = 0;
          playTone(1046, 0.55);
        } else {
          boxingState.phase = "rest";
          boxingState.secLeft = mode.rest;
          boxingPhaseEndMs = Date.now() + mode.rest * 1000;
          playTone(440, 0.35);
        }
      } else if (boxingState.phase === "rest") {
        boxingState.round += 1;
        boxingState.phase = "work";
        boxingState.secLeft = mode.work;
        boxingPhaseEndMs = Date.now() + mode.work * 1000;
        playTone(880, 0.4);
      }
    }
    updateBoxingTimerUI();
  }

  function buildBoxingExtrasHtml(day) {
    if (day.code !== "BOXING") return "";
    const rev = day.boxingReview;
    const rules = day.boxingBiomechanics || [];
    const mode = BOXING_MODES[boxingState.mode];

    return `
      ${
        rev
          ? `<div class="card boxing-review-card">
              <div class="pill pill-rose">科學強度審查報告</div>
              <h3 style="margin: 2px 0 6px;">${escapeHtml(rev.title)}</h3>
              <p style="margin: 0; font-weight: 700; color: var(--amber);">${escapeHtml(rev.verdict)}</p>
              <div class="boxing-review-grid">
                <div class="boxing-review-box">
                  <h4 style="color: var(--emerald);">✅ 居家優勢（為何值得保留）</h4>
                  <ul class="clean-ul" style="margin-bottom:0;">
                    ${rev.pros.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}
                  </ul>
                </div>
                <div class="boxing-review-box">
                  <h4 style="color: var(--rose);">⚠️ 爆發力生理落差</h4>
                  <ul class="clean-ul" style="margin-bottom:0;">
                    ${rev.gap.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}
                  </ul>
                </div>
              </div>
              <p style="margin: 12px 0 0; font-size: 0.9rem; color: var(--text-muted);">
                <strong style="color: var(--sky);">💡 最佳化雙模式解方：</strong>${escapeHtml(rev.solution)}
              </p>
            </div>`
          : ""
      }

      <div class="card hiit-timer-card" id="boxing-hiit-widget">
        <div class="pill pill-amber">互動間歇計時器 · 模式 B</div>
        <h3 style="margin: 2px 0 6px;">🥊 爆發力拳擊 HIIT 計時器（ATP-CP 真爆發衝刺）</h3>
        <div class="hiit-mode-bar">
          ${Object.entries(BOXING_MODES)
            .map(
              ([key, cfg]) => `
            <button type="button" class="hiit-mode-btn ${boxingState.mode === key ? "active" : ""}" data-hiit-mode="${key}">
              ${escapeHtml(cfg.label)}
            </button>`
            )
            .join("")}
        </div>
        <div class="hiit-display-grid">
          <div class="hiit-clock-box">
            <div class="hiit-phase-badge" id="hiit-phase-badge">準備就緒</div>
            <div class="hiit-countdown" id="hiit-countdown">00:${String(mode.work).padStart(2, "0")}</div>
            <div class="hiit-round-text" id="hiit-round-text">回合 1 / ${mode.rounds}</div>
            <div style="display:flex;gap:8px;justify-content:center;margin-top:10px;">
              <button type="button" class="btn btn-sm btn-primary" id="btn-hiit-start">開始回合</button>
              <button type="button" class="btn btn-sm btn-secondary" id="btn-hiit-reset">重設</button>
            </div>
          </div>
          <div class="hiit-combo-box">
            <div style="font-size:0.78rem;color:var(--text-dim);font-weight:700;">當前回合出拳焦點</div>
            <div class="hiit-combo-title" id="hiit-combo-title">${escapeHtml(BOXING_COMBOS[0])}</div>
            <p style="margin:0;font-size:0.88rem;color:var(--text-muted);" id="hiit-combo-tip">先確認空手無負重、足底三點踩穩、肋骨下沉不聳肩。</p>
          </div>
        </div>
      </div>

      ${
        rules.length
          ? `<h3 class="section-title">🛡️ David Miao 拳擊生物力學 4 鐵則（護肩、護肘、鎖核心＋直接內嵌教學）</h3>
             <div class="boxing-rules-grid" id="boxing-rules-grid">
               ${rules
                 .map(
                   (r) => `
                 <div class="boxing-rule-card">
                   <h4>${escapeHtml(r.title)}</h4>
                   <p style="margin: 0 0 8px; font-size: 0.88rem; color: var(--text-muted);">${escapeHtml(r.detail)}</p>
                   ${buildEmbedSectionHtml(r.id, r.title, r.videos, {
                     eager: true,
                     collapsible: false,
                     allowCustom: false
                   })}
                 </div>`
                 )
                 .join("")}
             </div>`
          : ""
      }
    `;
  }

  function initBoxingHiitTimer(container) {
    const widget = container.querySelector("#boxing-hiit-widget");
    if (!widget) return;

    widget.querySelectorAll(".hiit-mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopBoxingTimer();
        boxingState.mode = btn.dataset.hiitMode;
        boxingState.phase = "ready";
        boxingState.round = 1;
        boxingState.secLeft = BOXING_MODES[boxingState.mode].work;
        widget.querySelectorAll(".hiit-mode-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        updateBoxingTimerUI();
      });
    });

    const startBtn = widget.querySelector("#btn-hiit-start");
    const resetBtn = widget.querySelector("#btn-hiit-reset");

    startBtn.addEventListener("click", () => {
      unlockAudio();
      const mode = BOXING_MODES[boxingState.mode];
      if (boxingState.running) {
        stopBoxingTimer();
      } else {
        if (boxingState.phase === "ready" || boxingState.phase === "done") {
          boxingState.phase = "work";
          boxingState.round = 1;
          boxingState.secLeft = mode.work;
          playTone(880, 0.35);
        }
        boxingState.running = true;
        boxingPhaseEndMs = Date.now() + boxingState.secLeft * 1000;
        boxingInterval = setInterval(tickBoxingTimer, 250);
        syncWakeLock();
      }
      updateBoxingTimerUI();
    });

    resetBtn.addEventListener("click", () => {
      stopBoxingTimer();
      boxingState.phase = "ready";
      boxingState.round = 1;
      boxingState.secLeft = BOXING_MODES[boxingState.mode].work;
      updateBoxingTimerUI();
    });

    updateBoxingTimerUI();
  }

  // ---------------- TAB 3: PPLUL PROGRAM ----------------
  function renderDayTabs(activeDayId) {
    const tabsEl = document.getElementById("day-tabs");
    tabsEl.innerHTML = DATA.days
      .map(
        (d) => `
      <button class="day-tab-btn ${d.id === activeDayId ? "active" : ""}" data-day-id="${escapeHtml(d.id)}">
        ${escapeHtml(d.code)} · ${escapeHtml(d.title.split("｜")[0])}
      </button>
    `
      )
      .join("");

    tabsEl.querySelectorAll(".day-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => renderDayDetail(btn.dataset.dayId));
    });
  }

  function renderDayDetail(dayId) {
    stopBoxingTimer();
    const todayItem = getTodayScheduleItem();
    const defaultDayId = (todayItem && todayItem.dayId) || DATA.days[0].id;
    const activeId = dayId || loadJson(LS_KEYS.activeDay, defaultDayId);
    saveJson(LS_KEYS.activeDay, activeId);
    renderDayTabs(activeId);

    const day = DATA.days.find((d) => d.id === activeId) || DATA.days[0];
    const container = document.getElementById("day-detail-container");
    const progress = getTodayProgress();
    const prepCollapsed = Boolean(progress.prepDone[day.id]);

    function countDaySets(prog) {
      let total = 0;
      let done = 0;
      day.exercises.forEach((ex) => {
        const n = Math.max(1, Number(ex.sets) || 1);
        total += n;
        const arr = Array.isArray(prog.sets[ex.id]) ? prog.sets[ex.id] : [];
        for (let i = 0; i < n; i++) {
          if (arr[i]) done++;
        }
      });
      return { done, total };
    }

    const dayStats = countDaySets(progress);
    const cd = day.cooldown || {};
    const cdItems = Array.isArray(cd.items) ? cd.items : [];

    container.innerHTML = `
      <div class="card day-summary-card">
        <div class="day-summary-top">
          <div>
            <div class="pill ${day.code === "BOXING" ? "pill-rose" : "pill-sky"}">${escapeHtml(day.recommendedDay)} · 預估 ${escapeHtml(day.estimatedMinutes)} 分鐘</div>
            <h2 style="margin: 4px 0;">${escapeHtml(day.title)}</h2>
            <p style="color: var(--text-muted); margin: 4px 0;">${escapeHtml(day.subtitle)}</p>
          </div>
          <div class="day-progress-pill" id="day-sets-counter">
            ✅ 今日完成 <strong id="day-sets-done">${dayStats.done}</strong> / ${dayStats.total} 組
          </div>
        </div>
        <div class="day-meta-row">
          ${day.focusMuscles.map((m) => `<span class="stat-chip">${escapeHtml(m)}</span>`).join("")}
        </div>
      </div>

      <div class="stage-nav-bar" aria-label="訓練三階段快速導覽">
        <div class="stage-pills">
          <button type="button" class="stage-pill-btn ${prepCollapsed ? "done" : ""}" id="stage-pill-prep" data-scroll-target="stage-prep">
            ${prepCollapsed ? "✅" : "①"} 訓前開機
          </button>
          <button type="button" class="stage-pill-btn" data-scroll-target="stage-main">② 主訓練（${day.exercises.length} 動）</button>
          <button type="button" class="stage-pill-btn" data-scroll-target="stage-cooldown">③ 訓後收操</button>
        </div>
        <div class="stage-bar-actions">
          <button type="button" class="btn btn-sm btn-secondary" id="btn-reset-day-sets">重置今日勾選</button>
        </div>
      </div>

      ${buildBoxingExtrasHtml(day)}

      <section id="stage-prep" class="prep-section ${prepCollapsed ? "collapsed" : ""}">
        <div class="prep-section-header">
          <h3 class="section-title">階段 1｜高效 RAMP × 金剛熊訓前開機</h3>
          <button type="button" class="btn btn-sm ${prepCollapsed ? "btn-secondary" : "btn-primary"}" id="btn-toggle-prep">
            ${prepCollapsed ? "▶ 展開訓前開機" : "✅ 熱身完成・收合"}
          </button>
        </div>
        <div class="prep-grid">
          ${day.prepRoutine
            .map(
              (pr, pidx) => `
            <div class="prep-card">
              ${pr.stepTag ? `<div class="prep-step-tag">${escapeHtml(pr.stepTag)}</div>` : ""}
              <h4>${escapeHtml(pr.name)}</h4>
              <div class="prep-meta">⏱ ${escapeHtml(pr.duration)} · 器材：${escapeHtml(pr.tools)}</div>
              <p style="font-size: 0.9rem; margin: 0 0 8px;">${escapeHtml(pr.detail)}</p>
              ${buildEmbedSectionHtml(`${day.id}-prep-${pidx}`, pr.name, pr.videos, {
                eager: true,
                collapsible: true,
                defaultOpen: false,
                allowCustom: false
              })}
            </div>
          `
            )
            .join("")}
        </div>
      </section>

      <h3 class="section-title" id="stage-main">階段 2｜主訓練動作（點組數豆自動計時）</h3>
      <div class="exercises-stack">
        ${day.exercises
          .map((ex, idx) => {
            const setCount = Math.max(1, Number(ex.sets) || 1);
            const checkedArr = Array.isArray(progress.sets[ex.id]) ? progress.sets[ex.id] : [];
            let doneCount = 0;
            for (let i = 0; i < setCount; i++) {
              if (checkedArr[i]) doneCount++;
            }
            const allDone = doneCount >= setCount;
            const lastLog = getLatestLogForExercise(ex.id);
            const lastAdv = lastLog ? evaluateProgression(lastLog) : null;
            const lastLogHtml = lastLog
              ? `<div class="last-log-badge ${lastAdv && lastAdv.cls === "up" ? "up" : ""}">
                  📌 上次（${escapeHtml(lastLog.date)}）：${escapeHtml(lastLog.weight)} × ${escapeHtml(lastLog.reps)}（RIR ${escapeHtml(lastLog.rir)}）${
                  lastAdv && lastAdv.cls === "up" ? " · 🚀 可加重" : ""
                }
                </div>`
              : "";

            return `
          <article class="exercise-card ${idx === 0 ? "open" : ""} ${allDone ? "all-sets-done" : ""}" data-ex-id="${escapeHtml(ex.id)}" data-sets="${setCount}" data-rest="${escapeHtml(ex.restSeconds)}">
            <div class="exercise-header">
              <div class="ex-title-wrap">
                <h3>
                  <span>${idx + 1}. ${escapeHtml(ex.name)}</span>
                  <span class="ex-done-badge" style="display:${allDone ? "inline-block" : "none"};">✅ 完成</span>
                </h3>
                <div class="ex-en">${escapeHtml(ex.enName)} · ${escapeHtml(ex.equipment)}</div>
                ${lastLogHtml}
              </div>
              <div class="ex-badges">
                <span class="stat-chip highlight">${escapeHtml(ex.sets)} 組 × ${escapeHtml(ex.reps)}</span>
                <span class="stat-chip ex-progress-chip">${doneCount}/${setCount} 組</span>
                <span class="stat-chip">RIR ${escapeHtml(ex.rir)}</span>
                <span class="stat-chip" title="格式：離心(1.5–2.5秒有煞車)-底部停頓(不彈跳)-向心(X=爆發意圖)-頂峰停頓">節奏 ${escapeHtml(ex.tempo)}</span>
                <button type="button" class="btn btn-sm btn-secondary btn-set-timer" data-rest="${escapeHtml(ex.restSeconds)}">⏱ 休 ${escapeHtml(ex.restSeconds)}s</button>
                <span class="ex-chevron" aria-hidden="true">▼</span>
              </div>
            </div>

            <div class="exercise-body">
              <div class="set-tracker-bar">
                <span class="set-tracker-label">🎯 組數打卡（點選即自動啟動 ${escapeHtml(ex.restSeconds)} 秒休息計時）：</span>
                <div class="set-pills-row">
                  ${Array.from({ length: setCount }, (_, sIdx) => {
                    const isChk = Boolean(checkedArr[sIdx]);
                    return `<button type="button" class="set-pill-btn ${isChk ? "checked" : ""}" data-ex-id="${escapeHtml(ex.id)}" data-set-idx="${sIdx}" data-rest="${escapeHtml(ex.restSeconds)}">${isChk ? "✓ " : ""}S${sIdx + 1}</button>`;
                  }).join("")}
                </div>
              </div>

              <div class="ex-split-grid">
                <div class="ex-col-primary">
                  <div class="callout-breath">
                    <strong>🌬️ David Miao（金剛熊）呼吸與腹內壓細節：</strong>
                    <span>${escapeHtml(ex.davidMiaoBreathing)}</span>
                  </div>

                  ${buildEmbedSectionHtml(ex.id, ex.name, ex.videos, {
                    eager: idx === 0,
                    collapsible: false,
                    allowCustom: true
                  })}

                  <div class="inline-quick-log">
                    <h4>📝 快速記錄這組訓練（即時檢驗是否該加重）</h4>
                    <div class="inline-log-grid">
                      <div>
                        <input type="text" class="ql-weight" value="${lastLog ? escapeHtml(lastLog.weight) : ""}" placeholder="重量（例：16kg 或 徒手）" />
                      </div>
                      <div>
                        <input type="text" class="ql-reps" placeholder="次數/回合（例：12,11,10）" />
                      </div>
                      <div>
                        <select class="ql-rir">
                          <option value="0">0 RIR</option>
                          <option value="1" selected>1 RIR</option>
                          <option value="2">2 RIR</option>
                          <option value="3">3+ RIR</option>
                        </select>
                      </div>
                      <div>
                        <label style="display:flex;align-items:center;gap:6px;font-size:0.82rem;cursor:pointer;">
                          <input type="checkbox" class="ql-quality" checked /> 呼吸對位滿分
                        </label>
                      </div>
                      <div>
                        <button type="button" class="btn btn-sm btn-primary btn-quick-save" data-day-code="${escapeHtml(
                          day.code
                        )}" data-ex-id="${escapeHtml(ex.id)}" data-ex-name="${escapeHtml(ex.name)}">存入日誌</button>
                      </div>
                    </div>
                    <div class="ql-feedback" style="margin-top:6px;font-size:0.84rem;"></div>
                  </div>
                </div>

                <div class="ex-col-details">
                  <div class="ex-mobile-tabs">
                    <button type="button" class="ex-mtab-btn active" data-pane="steps">📐 執行步驟 & 避錯</button>
                    <button type="button" class="ex-mtab-btn" data-pane="load">⚖️ 肌群 & 漸進加重</button>
                  </div>

                  <div class="ex-detail-pane" data-pane="steps">
                    <div class="detail-block">
                      <h4>📐 動作設定與標準執行細節</h4>
                      <ol class="clean-ul">
                        ${ex.setupAndExecution.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
                      </ol>
                    </div>
                    <div class="detail-block warn">
                      <h4>🚫 常見代償錯誤與現場修正</h4>
                      <ul class="clean-ul">
                        ${ex.commonMistakes.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}
                      </ul>
                    </div>
                  </div>

                  <div class="ex-detail-pane mobile-hidden" data-pane="load">
                    <div class="detail-block">
                      <h4>🎯 目標肌群與高 CP 值選題原因</h4>
                      <p style="margin: 0 0 6px; font-size: 0.88rem;"><strong>目標肌群：</strong>${escapeHtml(ex.targetMuscles.join("、"))}</p>
                      <p style="margin: 0; font-size: 0.88rem; color: var(--text-muted);">${escapeHtml(ex.whyHighROI)}</p>
                    </div>
                    <div class="detail-block load">
                      <h4>⚖️ 負荷調整與雙重漸進指南</h4>
                      <p style="margin: 0; font-size: 0.9rem;">${escapeHtml(ex.loadAdjustment)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        `;
          })
          .join("")}
      </div>

      <section id="stage-cooldown" class="card cooldown-card">
        <div class="cooldown-header">
          <h3>階段 3｜${escapeHtml(cd.title || "訓後降壓收操")}</h3>
          ${cd.duration ? `<span class="pill pill-sky" style="margin-bottom:0;">⏱ ${escapeHtml(cd.duration)}</span>` : ""}
        </div>
        <p style="margin: 0; color: var(--text-muted); font-size: 0.92rem;">${escapeHtml(cd.detail || "")}</p>
        ${
          cdItems.length
            ? `<div class="cooldown-list">
                ${cdItems
                  .map(
                    (it, cIdx) => `
                  <div class="cooldown-item">
                    <div class="cooldown-item-text">
                      <div class="cooldown-item-title">${cIdx + 1}. ${escapeHtml(it.name)}（${escapeHtml(it.duration)}）</div>
                      <div class="cooldown-item-cue">${escapeHtml(it.cue)}</div>
                    </div>
                    ${
                      it.seconds
                        ? `<button type="button" class="btn btn-sm btn-secondary btn-set-timer" data-rest="${escapeHtml(it.seconds)}">⏱ 計時 ${escapeHtml(
                            it.seconds >= 60 ? Math.round(it.seconds / 60) + "m" : it.seconds + "s"
                          )}</button>`
                        : ""
                    }
                  </div>
                `
                  )
                  .join("")}
              </div>`
            : ""
        }
        ${
          cd.linkSexualHealth
            ? `<div class="cooldown-sh-cta">
                <span style="font-size:0.88rem;color:var(--emerald);font-weight:700;">🔥 本日為每週 3 次髖骨盆專項日，趁體溫最高立即銜接效果最好！</span>
                <button type="button" class="btn btn-primary btn-sm" id="btn-jump-weekly-sh">前往 10 分鐘髖骨盆專項 →</button>
              </div>`
            : ""
        }
      </section>
    `;

    // Stage smooth scroll buttons
    container.querySelectorAll("[data-scroll-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const el = document.getElementById(btn.dataset.scrollTarget);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Collapsible Warm-up toggle
    const prepToggleBtn = container.querySelector("#btn-toggle-prep");
    const prepSection = container.querySelector("#stage-prep");
    const stagePillPrep = container.querySelector("#stage-pill-prep");
    if (prepToggleBtn && prepSection) {
      prepToggleBtn.addEventListener("click", () => {
        const nowCollapsed = prepSection.classList.toggle("collapsed");
        prepToggleBtn.textContent = nowCollapsed ? "▶ 展開訓前開機" : "✅ 熱身完成・收合";
        prepToggleBtn.classList.toggle("btn-primary", !nowCollapsed);
        prepToggleBtn.classList.toggle("btn-secondary", nowCollapsed);
        if (stagePillPrep) {
          stagePillPrep.classList.toggle("done", nowCollapsed);
          stagePillPrep.textContent = (nowCollapsed ? "✅" : "①") + " 訓前開機";
        }
        const prog = getTodayProgress();
        prog.prepDone[day.id] = nowCollapsed;
        saveTodayProgress(prog);
      });
    }

    // Reset today's checked sets for this day
    const resetDayBtn = container.querySelector("#btn-reset-day-sets");
    if (resetDayBtn) {
      resetDayBtn.addEventListener("click", () => {
        const prog = getTodayProgress();
        day.exercises.forEach((ex) => {
          delete prog.sets[ex.id];
        });
        delete prog.prepDone[day.id];
        saveTodayProgress(prog);
        renderDayDetail(day.id);
      });
    }

    // Jump straight to 10-min Hip/Pelvic section on Tue/Thu/Sat
    const jumpShBtn = container.querySelector("#btn-jump-weekly-sh");
    if (jumpShBtn) {
      jumpShBtn.addEventListener("click", () => {
        switchTab("sexual-health");
        setTimeout(() => {
          const target = document.getElementById("sh-weekly-title");
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      });
    }

    // Exercise accordion toggle
    container.querySelectorAll(".exercise-header").forEach((hdr) => {
      hdr.addEventListener("click", (e) => {
        if (e.target.closest(".btn-set-timer")) return;
        const card = hdr.closest(".exercise-card");
        const isOpen = card.classList.toggle("open");
        if (isOpen) hydrateIframes(card);
      });
    });

    // Interactive Set Tracker pills (auto-starts rest timer when checking ON)
    container.querySelectorAll(".set-pill-btn").forEach((pill) => {
      pill.addEventListener("click", () => {
        const exId = pill.dataset.exId;
        const sIdx = Number(pill.dataset.setIdx);
        const restSec = Number(pill.dataset.rest) || 90;
        const card = pill.closest(".exercise-card");
        const setCount = Number(card.dataset.sets) || 1;
        const prog = getTodayProgress();
        if (!Array.isArray(prog.sets[exId])) prog.sets[exId] = [];
        const nextChecked = !Boolean(prog.sets[exId][sIdx]);
        prog.sets[exId][sIdx] = nextChecked;
        saveTodayProgress(prog);

        pill.classList.toggle("checked", nextChecked);
        pill.textContent = (nextChecked ? "✓ " : "") + "S" + (sIdx + 1);

        let exDone = 0;
        for (let i = 0; i < setCount; i++) {
          if (prog.sets[exId][i]) exDone++;
        }
        const chip = card.querySelector(".ex-progress-chip");
        if (chip) chip.textContent = `${exDone}/${setCount} 組`;
        const doneBadge = card.querySelector(".ex-done-badge");
        const isAll = exDone >= setCount;
        card.classList.toggle("all-sets-done", isAll);
        if (doneBadge) doneBadge.style.display = isAll ? "inline-block" : "none";

        const updated = countDaySets(prog);
        const doneEl = document.getElementById("day-sets-done");
        if (doneEl) doneEl.textContent = String(updated.done);

        if (nextChecked && restSec >= 15) {
          setAndStartRestTimer(restSec);
        }
      });
    });

    // Mobile detail mini-tabs inside each exercise card
    container.querySelectorAll(".ex-mtab-btn").forEach((mbtn) => {
      mbtn.addEventListener("click", () => {
        const col = mbtn.closest(".ex-col-details");
        if (!col) return;
        const pane = mbtn.dataset.pane;
        col.querySelectorAll(".ex-mtab-btn").forEach((b) => b.classList.toggle("active", b === mbtn));
        col.querySelectorAll(".ex-detail-pane").forEach((p) => {
          p.classList.toggle("mobile-hidden", p.dataset.pane !== pane);
        });
      });
    });

    container.querySelectorAll(".btn-set-timer").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const sec = Number(btn.dataset.rest) || 90;
        setAndStartRestTimer(sec);
      });
    });

    bindVideoWidgetEvents(container, () => renderDayDetail(day.id));
    initBoxingHiitTimer(container);

    container.querySelectorAll(".btn-quick-save").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = btn.closest(".inline-quick-log");
        const weight = box.querySelector(".ql-weight").value.trim();
        const reps = box.querySelector(".ql-reps").value.trim();
        const rir = box.querySelector(".ql-rir").value;
        const qualityPass = box.querySelector(".ql-quality").checked;
        const fb = box.querySelector(".ql-feedback");

        if (!weight || !reps) {
          fb.innerHTML = `<span style="color: var(--rose);">請填寫重量與次數後再儲存。</span>`;
          return;
        }

        const entry = {
          id: "log-" + Date.now(),
          date: todayStr(),
          dayCode: btn.dataset.dayCode,
          exerciseId: btn.dataset.exId,
          exerciseName: btn.dataset.exName,
          weight,
          reps,
          rir,
          qualityPass,
          note: "課表內快速紀錄"
        };
        const logs = loadJson(LS_KEYS.logs, []);
        logs.unshift(entry);
        saveJson(LS_KEYS.logs, logs);

        const adv = evaluateProgression(entry);
        fb.innerHTML = `<span style="color: var(--emerald);">✔ 已儲存！</span> ${escapeHtml(adv.text)}`;
        renderLogsSection();
      });
    });
  }

  function initProgramControls() {
    document.getElementById("btn-expand-all").addEventListener("click", () => {
      document.querySelectorAll(".exercise-card").forEach((c) => {
        c.classList.add("open");
        hydrateIframes(c);
      });
    });
    document.getElementById("btn-collapse-all").addEventListener("click", () => {
      document.querySelectorAll(".exercise-card").forEach((c) => c.classList.remove("open"));
    });
  }

  // ---------------- TAB 4: SEXUAL HEALTH & BREATHING ----------------
  let pacerTimer = null;
  let pacerState = { running: false, phase: "inhale", secLeft: 4, cycles: 0 };

  function updatePacerUI() {
    const circle = document.getElementById("pacer-circle");
    const phaseEl = document.getElementById("pacer-phase");
    const secEl = document.getElementById("pacer-sec");
    const cyclesEl = document.getElementById("pacer-cycles");
    const toggleBtn = document.getElementById("btn-pacer-toggle");

    cyclesEl.textContent = String(pacerState.cycles);
    toggleBtn.textContent = pacerState.running ? "暫停引導" : "開始引導練習";

    circle.classList.remove("inhale", "exhale");
    if (!pacerState.running) {
      phaseEl.textContent = "準備";
      secEl.textContent = "4s / 6s";
      return;
    }
    if (pacerState.phase === "inhale") {
      circle.classList.add("inhale");
      phaseEl.textContent = "鼻吸 · 會陰舒張";
    } else {
      circle.classList.add("exhale");
      phaseEl.textContent = "口吐 · 輕提承托";
    }
    secEl.textContent = pacerState.secLeft + "s";
  }

  function initPacer() {
    document.getElementById("btn-pacer-toggle").addEventListener("click", () => {
      unlockAudio();
      if (pacerState.running) {
        pacerState.running = false;
        clearInterval(pacerTimer);
        pacerTimer = null;
        updatePacerUI();
        syncWakeLock();
        return;
      }
      pacerState.running = true;
      pacerState.phase = "inhale";
      pacerState.secLeft = 4;
      updatePacerUI();
      syncWakeLock();

      pacerTimer = setInterval(() => {
        pacerState.secLeft -= 1;
        if (pacerState.secLeft <= 0) {
          if (pacerState.phase === "inhale") {
            pacerState.phase = "exhale";
            pacerState.secLeft = 6;
          } else {
            pacerState.cycles += 1;
            pacerState.phase = "inhale";
            pacerState.secLeft = 4;
          }
        }
        updatePacerUI();
      }, 1000);
    });

    document.getElementById("btn-pacer-reset").addEventListener("click", () => {
      pacerState.running = false;
      clearInterval(pacerTimer);
      pacerTimer = null;
      pacerState = { running: false, phase: "inhale", secLeft: 4, cycles: 0 };
      updatePacerUI();
      syncWakeLock();
    });
  }

  function renderDrillCard(drill, showCheck) {
    const today = todayStr();
    const checksData = loadJson(LS_KEYS.dailyChecks, { date: today, checked: {} });
    const isChecked = checksData.date === today && Boolean(checksData.checked[drill.id]);

    return `
      <div class="drill-card">
        <div class="drill-top">
          <div>
            <h3 style="margin: 0; font-size: 1.05rem;">${escapeHtml(drill.name)}</h3>
            <div style="font-size: 0.84rem; color: var(--text-dim);">⏱ ${escapeHtml(drill.duration)} · 器材：${escapeHtml(drill.tools)}</div>
          </div>
          ${
            showCheck
              ? `<label class="drill-check">
                  <input type="checkbox" class="daily-drill-chk" data-drill-id="${escapeHtml(drill.id)}" ${isChecked ? "checked" : ""} />
                  <span>今日已完成</span>
                </label>`
              : ""
          }
        </div>
        <ol class="clean-ul">
          ${drill.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
        </ol>
        <p style="font-size: 0.9rem; color: var(--emerald); margin: 6px 0 10px;">
          <strong>生理效益：</strong>${escapeHtml(drill.benefit)}
        </p>
        ${buildEmbedSectionHtml(drill.id, drill.name, drill.videos, {
          eager: true,
          collapsible: true,
          defaultOpen: false,
          allowCustom: false
        })}
      </div>
    `;
  }

  function renderSexualHealth() {
    const sh = DATA.sexualHealthAndBreathing;
    document.getElementById("sh-badge").textContent = sh.badge;
    document.getElementById("sh-title").textContent = sh.title;
    document.getElementById("sh-overview").textContent = sh.overview;

    document.getElementById("sh-myths-grid").innerHTML = sh.myths
      .map(
        (m) => `
      <div class="card">
        <h4 style="margin: 0 0 6px; color: var(--rose);">${escapeHtml(m.myth)}</h4>
        <p style="margin: 0; font-size: 0.9rem; color: var(--text-muted);">${escapeHtml(m.truth)}</p>
      </div>
    `
      )
      .join("");

    document.getElementById("sh-daily-title").textContent = sh.dailyRoutine.title;
    document.getElementById("sh-daily-meta").textContent = `${sh.dailyRoutine.duration} · ${sh.dailyRoutine.frequency}`;
    const dailyEl = document.getElementById("sh-daily-drills");
    dailyEl.innerHTML = sh.dailyRoutine.drills
      .map((d) => renderDrillCard(d, true))
      .join("");
    bindVideoWidgetEvents(dailyEl, renderSexualHealth);

    document.querySelectorAll(".daily-drill-chk").forEach((chk) => {
      chk.addEventListener("change", () => {
        const today = todayStr();
        let data = loadJson(LS_KEYS.dailyChecks, { date: today, checked: {} });
        if (data.date !== today) data = { date: today, checked: {} };
        data.checked[chk.dataset.drillId] = chk.checked;
        saveJson(LS_KEYS.dailyChecks, data);
        renderTodayDashboard();
      });
    });

    document.getElementById("sh-weekly-title").textContent = sh.weeklyRoutine.title;
    document.getElementById("sh-weekly-meta").textContent = `${sh.weeklyRoutine.duration} · ${sh.weeklyRoutine.frequency}`;
    const weeklyEl = document.getElementById("sh-weekly-drills");
    weeklyEl.innerHTML = sh.weeklyRoutine.drills
      .map((d) => renderDrillCard(d, false))
      .join("");
    bindVideoWidgetEvents(weeklyEl, renderSexualHealth);

    document.getElementById("sh-cardio-title").textContent = sh.cardioRoutine.title;
    document.getElementById("sh-cardio-detail").textContent = sh.cardioRoutine.detail;
    document.getElementById("sh-medical-note").textContent = sh.medicalNote;
  }

  // ---------------- TAB 4.5: INDEPENDENT BEDTIME EYE CARE ----------------
  let eyeInterval = null;
  let eyeStepEndMs = 0;
  let eyeTimerState = {
    running: false,
    stepIndex: 0,
    secLeft: 70,
    doneAll: false,
    lastSubIdx: -1,
    lastBlinkPhaseKey: ""
  };

  function getEyeCareState() {
    const today = todayStr();
    const raw = loadJson(LS_KEYS.eyeCareState, null);
    const defaultMode = (DATA.eyeCare && DATA.eyeCare.modes && DATA.eyeCare.modes[0] && DATA.eyeCare.modes[0].id) || "hands-only";
    if (!raw || typeof raw !== "object") {
      return {
        modeId: defaultMode,
        muted: false,
        todayDate: today,
        todayChecked: {},
        completedDates: [],
        buyingChecked: {}
      };
    }
    const sameDay = raw.todayDate === today;
    return {
      modeId: raw.modeId || defaultMode,
      muted: Boolean(raw.muted),
      todayDate: today,
      todayChecked: sameDay && raw.todayChecked && typeof raw.todayChecked === "object" ? raw.todayChecked : {},
      completedDates: Array.isArray(raw.completedDates) ? raw.completedDates : [],
      buyingChecked: raw.buyingChecked && typeof raw.buyingChecked === "object" ? raw.buyingChecked : {}
    };
  }

  function saveEyeCareState(st) {
    saveJson(LS_KEYS.eyeCareState, st);
  }

  function getActiveEyeMode(modeId) {
    if (!DATA.eyeCare || !Array.isArray(DATA.eyeCare.modes)) return null;
    return DATA.eyeCare.modes.find((m) => m.id === modeId) || DATA.eyeCare.modes[0];
  }

  function offsetDateStr(baseDateStr, deltaDays) {
    const parts = baseDateStr.split("-").map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() + deltaDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function calcEyeCareStreak(dates) {
    const set = new Set(Array.isArray(dates) ? dates : []);
    const today = todayStr();
    let cursor = set.has(today) ? today : offsetDateStr(today, -1);
    let streak = 0;
    while (set.has(cursor)) {
      streak += 1;
      cursor = offsetDateStr(cursor, -1);
    }
    return streak;
  }

  function playSoftChime(freq = 432, durationSec = 0.45, volume = 0.085) {
    const st = getEyeCareState();
    if (st.muted) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!sharedAudioCtx) {
        sharedAudioCtx = new Ctx();
      }
      if (sharedAudioCtx.state === "suspended") {
        sharedAudioCtx.resume();
      }
      const now = sharedAudioCtx.currentTime;
      const osc = sharedAudioCtx.createOscillator();
      const gain = sharedAudioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);
      osc.connect(gain);
      gain.connect(sharedAudioCtx.destination);
      osc.start(now);
      osc.stop(now + durationSec + 0.02);
    } catch (_) {
      // Ignore audio errors
    }
  }

  function playEyeStepChime() {
    playSoftChime(432, 0.4, 0.09);
    setTimeout(() => playSoftChime(528, 0.5, 0.085), 220);
  }

  function playEyeCompleteChord() {
    playSoftChime(396, 0.55, 0.08);
    setTimeout(() => playSoftChime(528, 0.6, 0.08), 240);
    setTimeout(() => playSoftChime(639, 0.75, 0.075), 500);
  }

  function stopEyeTimer() {
    if (eyeInterval) {
      clearInterval(eyeInterval);
      eyeInterval = null;
    }
    eyeTimerState.running = false;
    eyeStepEndMs = 0;
    syncWakeLock();
  }

  function markEyeCareDoneToday(markAllSteps = false) {
    const st = getEyeCareState();
    const today = todayStr();
    if (markAllSteps) {
      const mode = getActiveEyeMode(st.modeId);
      if (mode) {
        mode.steps.forEach((s) => {
          st.todayChecked[s.id] = true;
        });
      }
    }
    if (!st.completedDates.includes(today)) {
      st.completedDates.push(today);
      st.completedDates.sort();
    }
    saveEyeCareState(st);
    renderEyeCare();
    renderTodayDashboard();
  }

  function unmarkEyeCareToday() {
    const st = getEyeCareState();
    const today = todayStr();
    st.todayChecked = {};
    st.completedDates = st.completedDates.filter((d) => d !== today);
    saveEyeCareState(st);
    renderEyeCare();
    renderTodayDashboard();
  }

  function loadEyeStepIntoTimer(stepIdx, autoStart = false) {
    const st = getEyeCareState();
    const mode = getActiveEyeMode(st.modeId);
    if (!mode || !mode.steps.length) return;
    const clampedIdx = Math.max(0, Math.min(stepIdx, mode.steps.length - 1));
    const step = mode.steps[clampedIdx];
    stopEyeTimer();
    eyeTimerState = {
      running: false,
      stepIndex: clampedIdx,
      secLeft: step.seconds,
      doneAll: false,
      lastSubIdx: -1,
      lastBlinkPhaseKey: ""
    };
    if (autoStart) {
      startEyeTimer();
    } else {
      updateEyeTimerUI();
    }
  }

  function startEyeTimer() {
    unlockAudio();
    const st = getEyeCareState();
    const mode = getActiveEyeMode(st.modeId);
    if (!mode || !mode.steps.length) return;
    if (eyeTimerState.doneAll) {
      eyeTimerState.stepIndex = 0;
      eyeTimerState.secLeft = mode.steps[0].seconds;
      eyeTimerState.doneAll = false;
      eyeTimerState.lastSubIdx = -1;
      eyeTimerState.lastBlinkPhaseKey = "";
    }
    if (eyeTimerState.secLeft <= 0) {
      eyeTimerState.secLeft = mode.steps[eyeTimerState.stepIndex].seconds;
    }
    eyeTimerState.running = true;
    eyeStepEndMs = Date.now() + eyeTimerState.secLeft * 1000;
    playSoftChime(432, 0.35, 0.08);
    if (eyeInterval) clearInterval(eyeInterval);
    eyeInterval = setInterval(tickEyeTimer, 250);
    updateEyeTimerUI();
    syncWakeLock();
  }

  function advanceEyeStep(fromAutoComplete = false) {
    const st = getEyeCareState();
    const mode = getActiveEyeMode(st.modeId);
    if (!mode || !mode.steps.length) return;
    const currentStep = mode.steps[eyeTimerState.stepIndex];
    if (fromAutoComplete && currentStep) {
      st.todayChecked[currentStep.id] = true;
      saveEyeCareState(st);
    }

    if (eyeTimerState.stepIndex + 1 < mode.steps.length) {
      eyeTimerState.stepIndex += 1;
      const nextStep = mode.steps[eyeTimerState.stepIndex];
      eyeTimerState.secLeft = nextStep.seconds;
      eyeTimerState.doneAll = false;
      eyeTimerState.lastSubIdx = -1;
      eyeTimerState.lastBlinkPhaseKey = "";
      if (eyeTimerState.running) {
        eyeStepEndMs = Date.now() + nextStep.seconds * 1000;
        playEyeStepChime();
      }
      renderEyeCareStepsAndStreak();
      renderTodayDashboard();
      updateEyeTimerUI();
    } else {
      stopEyeTimer();
      eyeTimerState.secLeft = 0;
      eyeTimerState.doneAll = true;
      playEyeCompleteChord();
      markEyeCareDoneToday(true);
      updateEyeTimerUI();
    }
  }

  function tickEyeTimer() {
    if (!eyeTimerState.running) return;
    const st = getEyeCareState();
    const mode = getActiveEyeMode(st.modeId);
    if (!mode || !mode.steps.length) return;
    const step = mode.steps[eyeTimerState.stepIndex];
    if (!step) return;

    const remaining = Math.ceil((eyeStepEndMs - Date.now()) / 1000);
    eyeTimerState.secLeft = Math.max(0, remaining);

    if (eyeTimerState.secLeft <= 0) {
      advanceEyeStep(true);
      return;
    }

    const elapsed = Math.max(0, step.seconds - eyeTimerState.secLeft);

    // Trigger soft chime on sub-cue shift (e.g. 5 bony orbital points)
    if (Array.isArray(step.subCues) && step.subCues.length > 0) {
      let acc = 0;
      let activeSubIdx = 0;
      for (let i = 0; i < step.subCues.length; i += 1) {
        acc += step.subCues[i].sec;
        if (elapsed < acc) {
          activeSubIdx = i;
          break;
        }
        activeSubIdx = i;
      }
      if (activeSubIdx !== eyeTimerState.lastSubIdx) {
        if (eyeTimerState.lastSubIdx !== -1) {
          playSoftChime(432, 0.3, 0.075);
        }
        eyeTimerState.lastSubIdx = activeSubIdx;
      }
    }

    // Trigger soft chime on Korb/Kim complete blink phases (2s close -> 2s gentle squeeze -> 2s relax)
    if (step.blinkCycles) {
      const cycleIdx = Math.min(step.blinkCycles, Math.floor(elapsed / 6) + 1);
      const secInCycle = elapsed % 6;
      const phaseCode = secInCycle < 2 ? "close" : secInCycle < 4 ? "squeeze" : "relax";
      const phaseKey = `${cycleIdx}-${phaseCode}`;
      if (phaseKey !== eyeTimerState.lastBlinkPhaseKey) {
        if (eyeTimerState.lastBlinkPhaseKey !== "") {
          if (phaseCode === "close") playSoftChime(396, 0.25, 0.07);
          else if (phaseCode === "squeeze") playSoftChime(480, 0.28, 0.075);
          else playSoftChime(330, 0.28, 0.065);
        }
        eyeTimerState.lastBlinkPhaseKey = phaseKey;
      }
    }

    updateEyeTimerUI();
  }

  function updateEyeTimerUI() {
    const st = getEyeCareState();
    const mode = getActiveEyeMode(st.modeId);
    if (!mode || !mode.steps.length) return;
    if (eyeTimerState.stepIndex >= mode.steps.length) {
      eyeTimerState.stepIndex = 0;
      eyeTimerState.secLeft = mode.steps[0].seconds;
    }
    const step = mode.steps[eyeTimerState.stepIndex];

    const phasePill = document.getElementById("eye-timer-phase-pill");
    const titleEl = document.getElementById("eye-timer-step-title");
    const cueEl = document.getElementById("eye-timer-cue");
    const clockSub = document.getElementById("eye-clock-sub");
    const clockDisplay = document.getElementById("eye-clock-display");
    const progressEl = document.getElementById("eye-clock-progress");
    const subBanner = document.getElementById("eye-subcue-banner");
    const pillsWrap = document.getElementById("eye-step-pills");
    const startBtn = document.getElementById("btn-eye-start");
    const muteBtn = document.getElementById("btn-eye-mute");
    if (!phasePill || !clockDisplay) return;

    const mm = String(Math.floor(eyeTimerState.secLeft / 60)).padStart(2, "0");
    const ss = String(eyeTimerState.secLeft % 60).padStart(2, "0");
    clockDisplay.textContent = `${mm}:${ss}`;
    clockDisplay.classList.toggle("running", eyeTimerState.running);
    progressEl.textContent = `步驟 ${eyeTimerState.stepIndex + 1} / ${mode.steps.length}`;
    startBtn.textContent = eyeTimerState.running
      ? "⏸ 暫停引導"
      : eyeTimerState.doneAll
        ? "▶ 再跑一次流程"
        : "▶ 開始閉眼引導";
    muteBtn.textContent = st.muted ? "🔕 柔音提示：靜音" : "🔔 柔音提示：開";

    if (eyeTimerState.doneAll) {
      phasePill.textContent = "✅ 今晚護眼完成";
      titleEl.textContent = "已完成今晚全部護眼步驟，可關燈仰睡";
      cueEl.textContent = "確認仰睡不壓眼眶、枕高適中不壓頸靜脈，祝您今晚深睡修復！";
      clockSub.textContent = "完成";
      subBanner.style.display = "none";
    } else {
      phasePill.textContent = eyeTimerState.running ? `進行中 · ${step.phaseTag}` : `待命 · ${step.phaseTag}`;
      titleEl.textContent = step.name;
      cueEl.textContent = step.guide;
      clockSub.textContent = eyeTimerState.running ? "閉眼跟隨中" : "本步時長";

      const elapsed = Math.max(0, step.seconds - eyeTimerState.secLeft);
      subBanner.classList.remove("blink-squeeze");
      if (Array.isArray(step.subCues) && step.subCues.length > 0) {
        let acc = 0;
        let sub = step.subCues[0];
        for (let i = 0; i < step.subCues.length; i += 1) {
          acc += step.subCues[i].sec;
          if (elapsed < acc) {
            sub = step.subCues[i];
            break;
          }
          sub = step.subCues[i];
        }
        subBanner.style.display = "block";
        subBanner.innerHTML = `<strong>📍 目前眼眶硬骨定位：${escapeHtml(sub.label)}</strong>${escapeHtml(sub.cue)}`;
      } else if (step.blinkCycles) {
        const cycleIdx = Math.min(step.blinkCycles, Math.floor(elapsed / 6) + 1);
        const secInCycle = elapsed % 6;
        let phaseLabel = "① 輕柔完全閉眼（確認上下眼瞼密合）";
        let phaseHint = "維持 2 秒，感受上下眼皮輕輕相接、不留細縫。";
        if (secInCycle >= 2 && secInCycle < 4) {
          subBanner.classList.add("blink-squeeze");
          phaseLabel = "② 溫和微擠閉眼皮（2–3/10 柔力）";
          phaseHint = "像用眼皮溫柔夾住一張薄衛生紙停 2 秒；額頭與下巴全程完全放鬆不皺眉！";
        } else if (secInCycle >= 4) {
          phaseLabel = "③ 放開眼皮自然放鬆";
          phaseHint = "完全卸掉眼周力道微張或輕鬆閉眼休息 2 秒，準備下一次循環。";
        }
        subBanner.style.display = "block";
        subBanner.innerHTML = `<strong>👁️ 完整眨眼節奏（第 ${cycleIdx} / ${step.blinkCycles} 次）：${phaseLabel}</strong>${phaseHint}`;
      } else {
        subBanner.style.display = "none";
      }
    }

    if (pillsWrap) {
      pillsWrap.innerHTML = mode.steps
        .map((s, idx) => {
          const isDone = Boolean(st.todayChecked[s.id]);
          const isActive = !eyeTimerState.doneAll && idx === eyeTimerState.stepIndex;
          return `
            <button type="button" class="eye-step-pill ${isActive ? "active" : ""} ${isDone ? "done" : ""}" data-eye-step-idx="${idx}">
              ${isDone ? "✓ " : `${idx + 1}. `}${escapeHtml(s.phaseTag.split("｜")[1] || s.phaseTag)}
            </button>
          `;
        })
        .join("");

      pillsWrap.querySelectorAll("[data-eye-step-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          loadEyeStepIntoTimer(Number(btn.dataset.eyeStepIdx), false);
          renderEyeCareStepsAndStreak();
        });
      });
    }

    document.querySelectorAll(".eye-step-card").forEach((card, idx) => {
      card.classList.toggle("is-active", !eyeTimerState.doneAll && idx === eyeTimerState.stepIndex);
    });
  }

  function renderEyeCareStepsAndStreak() {
    const ec = DATA.eyeCare;
    if (!ec) return;
    const st = getEyeCareState();
    const mode = getActiveEyeMode(st.modeId);
    if (!mode) return;
    const today = todayStr();
    const isDoneToday = st.completedDates.includes(today);
    const streak = calcEyeCareStreak(st.completedDates);
    const doneCount = mode.steps.filter((s) => Boolean(st.todayChecked[s.id])).length;

    const streakBar = document.getElementById("eye-streak-bar");
    if (streakBar) {
      streakBar.innerHTML = `
        <div class="eye-streak-stats">
          <span class="stat-chip ${isDoneToday ? "highlight" : ""}">
            ${isDoneToday ? "✅ 今晚護眼已打卡完成" : `⏳ 今晚進度：${doneCount} / ${mode.steps.length} 步`}
          </span>
          <span class="stat-chip">🔥 連續 ${streak} 天</span>
          <span class="stat-chip">📅 累計 ${st.completedDates.length} 晚</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${
            isDoneToday
              ? `<button type="button" class="btn btn-sm btn-secondary" id="btn-eye-unmark">取消今晚打卡</button>`
              : `<button type="button" class="btn btn-sm btn-primary" id="btn-eye-quick-done">✅ 一鍵標記今晚護眼完成</button>`
          }
        </div>
      `;
      const qBtn = streakBar.querySelector("#btn-eye-quick-done");
      if (qBtn) qBtn.addEventListener("click", () => markEyeCareDoneToday(true));
      const uBtn = streakBar.querySelector("#btn-eye-unmark");
      if (uBtn) uBtn.addEventListener("click", () => unmarkEyeCareToday());
    }

    const metaEl = document.getElementById("eye-steps-meta");
    if (metaEl) {
      metaEl.textContent = `${mode.durationText} · 今日已完成 ${doneCount}/${mode.steps.length}`;
    }

    const listEl = document.getElementById("eye-steps-list");
    if (listEl) {
      listEl.innerHTML = mode.steps
        .map((step, idx) => {
          const isChecked = Boolean(st.todayChecked[step.id]);
          const isActive = !eyeTimerState.doneAll && idx === eyeTimerState.stepIndex;
          const subPointsHtml = Array.isArray(step.subCues)
            ? `<div class="eye-subpoints-grid">
                ${step.subCues
                  .map(
                    (sc) => `
                  <div class="eye-subpoint-chip">
                    <strong>${escapeHtml(sc.label)}</strong>
                    ${escapeHtml(sc.cue)}
                  </div>
                `
                  )
                  .join("")}
              </div>`
            : "";
          return `
            <div class="eye-step-card ${isChecked ? "is-done" : ""} ${isActive ? "is-active" : ""}">
              <div class="drill-top">
                <div>
                  <span class="prep-step-tag">${escapeHtml(step.phaseTag)}</span>
                  <h3 style="margin: 2px 0 4px; font-size: 1.04rem;">${escapeHtml(step.name)}</h3>
                  <div style="font-size: 0.84rem; color: var(--text-dim);">⏱ ${escapeHtml(step.durationLabel)}</div>
                </div>
                <div class="eye-step-actions">
                  <button type="button" class="btn btn-sm btn-secondary btn-eye-jump-start" data-step-idx="${idx}">⏱ 從這步計時</button>
                  <label class="drill-check">
                    <input type="checkbox" class="eye-step-chk" data-step-id="${escapeHtml(step.id)}" ${isChecked ? "checked" : ""} />
                    <span>已完成</span>
                  </label>
                </div>
              </div>
              <p style="margin: 8px 0; font-size: 0.92rem; color: var(--text-main);">${escapeHtml(step.guide)}</p>
              ${subPointsHtml}
              <div class="eye-safety-box">🛡️ ${escapeHtml(step.safetyNote)}</div>
              <p class="eye-evidence-line">🔬 實證依據：${escapeHtml(step.evidence)}</p>
            </div>
          `;
        })
        .join("");

      listEl.querySelectorAll(".btn-eye-jump-start").forEach((btn) => {
        btn.addEventListener("click", () => {
          loadEyeStepIntoTimer(Number(btn.dataset.stepIdx), true);
          const card = document.getElementById("eye-guided-card");
          if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      });

      listEl.querySelectorAll(".eye-step-chk").forEach((chk) => {
        chk.addEventListener("change", () => {
          const cur = getEyeCareState();
          cur.todayChecked[chk.dataset.stepId] = chk.checked;
          const activeMode = getActiveEyeMode(cur.modeId);
          const allChecked = activeMode && activeMode.steps.every((s) => Boolean(cur.todayChecked[s.id]));
          const d = todayStr();
          if (allChecked && !cur.completedDates.includes(d)) {
            cur.completedDates.push(d);
            cur.completedDates.sort();
          } else if (!allChecked && !chk.checked) {
            // Keep manual completion only if not explicitly unchecked from full completion
            cur.completedDates = cur.completedDates.filter((x) => x !== d);
          }
          saveEyeCareState(cur);
          renderEyeCareStepsAndStreak();
          updateEyeTimerUI();
          renderTodayDashboard();
        });
      });
    }
  }

  function renderEyeCare() {
    const ec = DATA.eyeCare;
    if (!ec) return;
    const st = getEyeCareState();
    const mode = getActiveEyeMode(st.modeId);
    if (!mode) return;

    document.getElementById("eye-badge").textContent = ec.badge;
    document.getElementById("eye-title").textContent = ec.title;
    document.getElementById("eye-overview").textContent = ec.overview;

    document.getElementById("eye-profile-rules").innerHTML = ec.profileRules
      .map(
        (r, i) => `
      <div class="eye-rule-card ${i < 2 ? "danger" : ""}">
        <h4><span>${escapeHtml(r.icon)}</span>${escapeHtml(r.title)}</h4>
        <p>${escapeHtml(r.detail)}</p>
      </div>
    `
      )
      .join("");

    const modeTabsEl = document.getElementById("eye-mode-tabs");
    modeTabsEl.innerHTML = ec.modes
      .map(
        (m) => `
      <button type="button" class="subtab-btn ${m.id === mode.id ? "active" : ""}" data-eye-mode="${escapeHtml(m.id)}">
        ${escapeHtml(m.shortLabel)}
      </button>
    `
      )
      .join("");

    modeTabsEl.querySelectorAll("[data-eye-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextModeId = btn.dataset.eyeMode;
        const cur = getEyeCareState();
        cur.modeId = nextModeId;
        saveEyeCareState(cur);
        stopEyeTimer();
        const nextMode = getActiveEyeMode(nextModeId);
        eyeTimerState = {
          running: false,
          stepIndex: 0,
          secLeft: nextMode && nextMode.steps[0] ? nextMode.steps[0].seconds : 60,
          doneAll: false,
          lastSubIdx: -1,
          lastBlinkPhaseKey: ""
        };
        renderEyeCare();
        renderTodayDashboard();
      });
    });

    document.getElementById("eye-mode-summary").innerHTML = `
      <div class="pill pill-emerald" style="margin-bottom: 6px;">${escapeHtml(mode.badge)} · ${escapeHtml(mode.durationText)}</div>
      <h3 style="margin: 0 0 6px;">${escapeHtml(mode.name)}</h3>
      <p style="margin: 0; font-size: 0.9rem; color: var(--text-muted);">${escapeHtml(mode.summary)}</p>
    `;

    // Sync initial timer duration if not running and out of bounds
    if (!eyeTimerState.running && !eyeTimerState.doneAll) {
      if (eyeTimerState.stepIndex >= mode.steps.length) {
        eyeTimerState.stepIndex = 0;
      }
      const curStep = mode.steps[eyeTimerState.stepIndex];
      if (curStep && (eyeTimerState.secLeft <= 0 || eyeTimerState.secLeft > curStep.seconds)) {
        eyeTimerState.secLeft = curStep.seconds;
      }
    }

    renderEyeCareStepsAndStreak();
    updateEyeTimerUI();

    // Buying checklist
    const buyBody = document.getElementById("eye-buying-body");
    if (buyBody) {
      buyBody.innerHTML = ec.buyingChecklist
        .map((item) => {
          const checked = Boolean(st.buyingChecked[item.id]);
          return `
            <label class="eye-buy-item">
              <input type="checkbox" class="eye-buy-chk" data-buy-id="${escapeHtml(item.id)}" ${checked ? "checked" : ""} />
              <div>
                <strong>${escapeHtml(item.title)}</strong>
                <span>${escapeHtml(item.detail)}</span>
              </div>
            </label>
          `;
        })
        .join("");

      buyBody.querySelectorAll(".eye-buy-chk").forEach((chk) => {
        chk.addEventListener("change", () => {
          const cur = getEyeCareState();
          cur.buyingChecked[chk.dataset.buyId] = chk.checked;
          saveEyeCareState(cur);
        });
      });
    }

    document.getElementById("eye-upstream-grid").innerHTML = ec.upstreamAndSleep
      .map(
        (u) => `
      <div class="card rule-box">
        <h4>${escapeHtml(u.title)}</h4>
        <p>${escapeHtml(u.detail)}</p>
      </div>
    `
      )
      .join("");

    document.getElementById("eye-medical-note").textContent = ec.medicalNote;
  }

  function initEyeCareControls() {
    const startBtn = document.getElementById("btn-eye-start");
    const nextBtn = document.getElementById("btn-eye-next");
    const resetBtn = document.getElementById("btn-eye-reset");
    const muteBtn = document.getElementById("btn-eye-mute");
    const toggleBuyBtn = document.getElementById("btn-toggle-buying");

    if (startBtn) {
      startBtn.addEventListener("click", () => {
        if (eyeTimerState.running) {
          stopEyeTimer();
          updateEyeTimerUI();
        } else {
          startEyeTimer();
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        unlockAudio();
        advanceEyeStep(false);
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        loadEyeStepIntoTimer(0, false);
        renderEyeCareStepsAndStreak();
      });
    }
    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        const cur = getEyeCareState();
        cur.muted = !cur.muted;
        saveEyeCareState(cur);
        if (!cur.muted) {
          unlockAudio();
          playSoftChime(432, 0.25, 0.07);
        }
        updateEyeTimerUI();
      });
    }
    if (toggleBuyBtn) {
      toggleBuyBtn.addEventListener("click", () => {
        const body = document.getElementById("eye-buying-body");
        if (!body) return;
        const hidden = body.classList.toggle("hidden");
        toggleBuyBtn.textContent = hidden ? "展開選購清單 ▼" : "收合選購清單 ▲";
      });
    }
  }

  // ---------------- TAB 5: EQUIPMENT & MYOFASCIAL ----------------
  function renderEquipmentAndMyofascial() {
    document.getElementById("equipment-grid").innerHTML = DATA.equipment
      .map(
        (eq) => `
      <div class="card">
        <div class="pill pill-sky">${escapeHtml(eq.spec)}</div>
        <h3 style="margin: 4px 0 8px; font-size: 1.04rem;">${escapeHtml(eq.name)}</h3>
        <ul class="clean-ul">
          ${eq.roles.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
        </ul>
        <p style="margin: 0; font-size: 0.86rem; color: var(--amber);">💡 ${escapeHtml(eq.tip)}</p>
      </div>
    `
      )
      .join("");

    document.getElementById("myofascial-grid").innerHTML = DATA.myofascialGuide
      .map(
        (mg) => `
      <div class="card">
        <h3 style="margin: 0 0 10px; color: var(--emerald);">${escapeHtml(mg.tool)}</h3>
        ${mg.targets
          .map(
            (t) => `
          <div style="margin-bottom: 12px; padding-bottom: 10px; border-bottom: 1px dashed var(--border);">
            <div style="font-weight: 700;">${escapeHtml(t.area)}</div>
            <div style="font-size: 0.8rem; color: var(--amber); margin: 2px 0 4px;">時機：${escapeHtml(t.when)}</div>
            <div style="font-size: 0.88rem; color: var(--text-muted);">${escapeHtml(t.how)}</div>
          </div>
        `
          )
          .join("")}
      </div>
    `
      )
      .join("");
  }

  // ---------------- TAB 6: LOGS & PROGRESSION ----------------
  function populateLogSelectors() {
    const daySel = document.getElementById("log-day");
    const exSel = document.getElementById("log-exercise");
    const filterSel = document.getElementById("filter-day");
    document.getElementById("log-date").value = todayStr();

    daySel.innerHTML = DATA.days
      .map((d) => `<option value="${escapeHtml(d.code)}">${escapeHtml(d.title)}</option>`)
      .join("");

    filterSel.innerHTML =
      `<option value="ALL">全部訓練日</option>` +
      DATA.days
        .map((d) => `<option value="${escapeHtml(d.code)}">${escapeHtml(d.code)} · ${escapeHtml(d.title.split("｜")[0])}</option>`)
        .join("");

    function syncExercisesForDay() {
      const code = daySel.value;
      const day = DATA.days.find((d) => d.code === code) || DATA.days[0];
      exSel.innerHTML = day.exercises
        .map((ex) => `<option value="${escapeHtml(ex.id)}">${escapeHtml(ex.name)}</option>`)
        .join("");
    }
    daySel.addEventListener("change", syncExercisesForDay);
    syncExercisesForDay();

    filterSel.addEventListener("change", renderLogsSection);
  }

  function renderLogsSection() {
    const logs = loadJson(LS_KEYS.logs, []);
    const filterVal = document.getElementById("filter-day").value || "ALL";
    const filtered = filterVal === "ALL" ? logs : logs.filter((l) => l.dayCode === filterVal);
    const listEl = document.getElementById("logs-list-container");

    if (filtered.length === 0) {
      listEl.innerHTML = `<p style="color: var(--text-dim);">目前尚無符合條件的訓練紀錄。您可以在課表卡片內快速記錄，或使用上方表單新增。</p>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((entry) => {
        const adv = evaluateProgression(entry);
        return `
        <div class="log-entry-card">
          <div class="log-entry-main">
            <div class="log-entry-title">
              [${escapeHtml(entry.dayCode)}] ${escapeHtml(entry.exerciseName)}
            </div>
            <div class="log-entry-meta">
              📅 ${escapeHtml(entry.date)} · 🏋️ ${escapeHtml(entry.weight)} · 🔢 ${escapeHtml(entry.reps)} 下 · RIR ${escapeHtml(entry.rir)} ·
              ${entry.qualityPass ? "✅ 金剛熊品質通過" : "⚠️ 品質需修正"}
              ${entry.note ? ` · 📝 ${escapeHtml(entry.note)}` : ""}
            </div>
            <div class="log-advice ${adv.cls}">${escapeHtml(adv.text)}</div>
          </div>
          <div>
            <button type="button" class="btn btn-sm btn-danger btn-del-log" data-log-id="${escapeHtml(entry.id)}">刪除</button>
          </div>
        </div>
      `;
      })
      .join("");

    listEl.querySelectorAll(".btn-del-log").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = loadJson(LS_KEYS.logs, []).filter((x) => x.id !== btn.dataset.logId);
        saveJson(LS_KEYS.logs, next);
        renderLogsSection();
      });
    });
  }

  function initLogsEvents() {
    document.getElementById("manual-log-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const exSel = document.getElementById("log-exercise");
      const exName = exSel.options[exSel.selectedIndex] ? exSel.options[exSel.selectedIndex].text : "";
      const entry = {
        id: "log-" + Date.now(),
        date: document.getElementById("log-date").value || todayStr(),
        dayCode: document.getElementById("log-day").value,
        exerciseId: exSel.value,
        exerciseName: exName,
        weight: document.getElementById("log-weight").value.trim(),
        reps: document.getElementById("log-reps").value.trim(),
        rir: document.getElementById("log-rir").value,
        qualityPass: document.getElementById("log-quality").checked,
        note: document.getElementById("log-note").value.trim()
      };
      const logs = loadJson(LS_KEYS.logs, []);
      logs.unshift(entry);
      saveJson(LS_KEYS.logs, logs);
      document.getElementById("log-weight").value = "";
      document.getElementById("log-reps").value = "";
      document.getElementById("log-note").value = "";
      renderLogsSection();
    });

    function buildLogsMarkdown() {
      const logs = loadJson(LS_KEYS.logs, []).slice(0, 20);
      if (logs.length === 0) return "";
      const lines = [
        "請我的 Antigravity 健身教練 Agent 幫我記錄並分析以下近期訓練（判斷呼吸品質與下次負荷）：",
        "",
        "| 日期 | 訓練日 | 動作 | 重量 | 次數 | RIR | 呼吸品質 | 備註 |",
        "| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |",
        ...logs.map(
          (l) =>
            `| ${l.date} | ${l.dayCode} | ${l.exerciseName} | ${l.weight} | ${l.reps} | ${l.rir} | ${
              l.qualityPass ? "通過" : "需修正"
            } | ${l.note || "-"} |`
        )
      ];
      return lines.join("\n");
    }

    document.getElementById("btn-copy-md").addEventListener("click", async () => {
      const fb = document.getElementById("copy-feedback");
      const md = buildLogsMarkdown();
      if (!md) {
        fb.textContent = "目前沒有可複製的紀錄，請先新增一筆訓練！";
        return;
      }
      const ok = await copyTextSafe(md);
      fb.textContent = ok
        ? "✅ 已複製最近紀錄的 Markdown 表格！直接貼給 Antigravity 對話框即可。"
        : "瀏覽器限制自動複製，請改用「手機一鍵分享紀錄」或「匯出備份 (JSON)」。";
    });

    const shareBtn = document.getElementById("btn-share-md");
    if (shareBtn && typeof navigator.share === "function") {
      shareBtn.style.display = "inline-flex";
      shareBtn.addEventListener("click", async () => {
        const fb = document.getElementById("copy-feedback");
        const md = buildLogsMarkdown();
        if (!md) {
          fb.textContent = "目前沒有可分享的紀錄，請先新增一筆訓練！";
          return;
        }
        try {
          await navigator.share({
            title: `居家 PPLUL 訓練紀錄 (${todayStr()})`,
            text: md
          });
          fb.textContent = "✅ 已透過系統分享選單傳送訓練紀錄！";
        } catch (err) {
          if (err && err.name !== "AbortError") {
            const ok = await copyTextSafe(md);
            fb.textContent = ok
              ? "✅ 已自動複製 Markdown 紀錄至剪貼簿！"
              : "分享取消或裝置不支援分享，可改按「複製 Markdown」。";
          }
        }
      });
    }

    document.getElementById("btn-export-json").addEventListener("click", () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        logs: loadJson(LS_KEYS.logs, []),
        customVideos: loadJson(LS_KEYS.customVideos, {}),
        dailyChecks: loadJson(LS_KEYS.dailyChecks, {}),
        eyeCareState: loadJson(LS_KEYS.eyeCareState, null)
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `workout-backup-${todayStr()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("input-import-json").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (Array.isArray(parsed.logs)) saveJson(LS_KEYS.logs, parsed.logs);
          if (parsed.customVideos && typeof parsed.customVideos === "object") {
            saveJson(LS_KEYS.customVideos, parsed.customVideos);
          }
          if (parsed.dailyChecks && typeof parsed.dailyChecks === "object") {
            saveJson(LS_KEYS.dailyChecks, parsed.dailyChecks);
          }
          if (parsed.eyeCareState && typeof parsed.eyeCareState === "object") {
            saveJson(LS_KEYS.eyeCareState, parsed.eyeCareState);
          }
          renderLogsSection();
          renderDayDetail();
          renderEyeCare();
          renderTodayDashboard();
          document.getElementById("copy-feedback").textContent = "✅ 備份匯入成功！";
        } catch (_) {
          alert("JSON 格式無效，無法匯入。");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("btn-clear-logs").addEventListener("click", () => {
      if (!confirm("確定要清空所有訓練紀錄嗎？建議先按匯出備份。")) return;
      saveJson(LS_KEYS.logs, []);
      renderLogsSection();
    });
  }

  // ---------------- TAB 7: AGENT GUIDE ----------------
  function renderAgentGuide() {
    const ag = DATA.agentGuide;
    document.getElementById("agent-intro").textContent = ag.intro;

    document.getElementById("agent-files-grid").innerHTML = ag.createdFiles
      .map(
        (f) => `
      <div class="card">
        <div class="pill pill-sky">${escapeHtml(f.role)}</div>
        <h3 style="margin: 4px 0 8px;"><code>${escapeHtml(f.path)}</code></h3>
        <p style="margin: 0; font-size: 0.9rem; color: var(--text-muted);">${escapeHtml(f.desc)}</p>
      </div>
    `
      )
      .join("");

    document.getElementById("agent-prompts-grid").innerHTML = ag.starterPrompts
      .map(
        (sp, i) => `
      <div class="card prompt-card">
        <h4 style="margin: 0; color: var(--emerald);">${escapeHtml(sp.label)}</h4>
        <pre id="prompt-pre-${i}">${escapeHtml(sp.prompt)}</pre>
        <button type="button" class="btn btn-sm btn-secondary btn-copy-prompt" data-idx="${i}">複製提問範本</button>
      </div>
    `
      )
      .join("");

    document.querySelectorAll(".btn-copy-prompt").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = DATA.agentGuide.starterPrompts[Number(btn.dataset.idx)].prompt;
        const ok = await copyTextSafe(text);
        if (ok) {
          btn.textContent = "✅ 已複製！";
          setTimeout(() => {
            btn.textContent = "複製提問範本";
          }, 1800);
        } else {
          alert("請手動選取文字複製。");
        }
      });
    });

    document.getElementById("agent-slash-grid").innerHTML = ag.slashCommands
      .map(
        (sc) => `
      <div class="card rule-box">
        <h4><code>${escapeHtml(sc.cmd)}</code></h4>
        <p>${escapeHtml(sc.desc)}</p>
      </div>
    `
      )
      .join("");
  }

  // ---------------- FLOATING REST TIMER ----------------
  let restInterval = null;
  let restTotal = 120;
  let restLeft = 120;
  let restEndMs = 0;
  let restRunning = false;

  function playTone(freq = 660, durationSec = 0.5) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!sharedAudioCtx) {
        sharedAudioCtx = new Ctx();
      }
      if (sharedAudioCtx.state === "suspended") {
        sharedAudioCtx.resume();
      }
      const osc = sharedAudioCtx.createOscillator();
      const gain = sharedAudioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, sharedAudioCtx.currentTime);
      gain.gain.setValueAtTime(0.18, sharedAudioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, sharedAudioCtx.currentTime + durationSec);
      osc.connect(gain);
      gain.connect(sharedAudioCtx.destination);
      osc.start();
      osc.stop(sharedAudioCtx.currentTime + durationSec);
    } catch (_) {
      // AudioContext blocked or unavailable
    }
  }

  function playGentleBeep() {
    playTone(660, 0.45);
    setTimeout(() => playTone(880, 0.35), 220);
  }

  function renderTimerDisplay() {
    const mm = String(Math.floor(restLeft / 60)).padStart(2, "0");
    const ss = String(restLeft % 60).padStart(2, "0");
    const text = `${mm}:${ss}`;
    document.getElementById("timer-display").textContent = text;
    const mini = document.getElementById("timer-mini-display");
    if (mini) mini.textContent = text;
    document.getElementById("btn-timer-start").textContent = restRunning ? "暫停" : "開始";
  }

  function setTimerCollapsed(collapsed) {
    const w = document.getElementById("rest-timer-widget");
    const btn = document.getElementById("btn-timer-collapse");
    if (!w || !btn) return;
    w.classList.toggle("collapsed", collapsed);
    btn.textContent = collapsed ? "＋" : "－";
  }

  function setAndStartRestTimer(seconds) {
    unlockAudio();
    clearInterval(restInterval);
    restInterval = null;
    restTotal = seconds;
    restLeft = seconds;
    restRunning = true;
    restEndMs = Date.now() + seconds * 1000;
    setTimerCollapsed(false);
    document.querySelectorAll(".preset-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.sec) === seconds);
    });
    renderTimerDisplay();
    restInterval = setInterval(tickRestTimer, 250);
    syncWakeLock();
  }

  function tickRestTimer() {
    if (!restRunning) return;
    restLeft = Math.max(0, Math.ceil((restEndMs - Date.now()) / 1000));
    if (restLeft <= 0) {
      restLeft = 0;
      restRunning = false;
      restEndMs = 0;
      clearInterval(restInterval);
      restInterval = null;
      playGentleBeep();
      syncWakeLock();
    }
    renderTimerDisplay();
  }

  function initRestTimer() {
    const headerToggle = document.getElementById("timer-header-toggle");
    if (headerToggle) {
      headerToggle.addEventListener("click", () => {
        const w = document.getElementById("rest-timer-widget");
        setTimerCollapsed(!w.classList.contains("collapsed"));
      });
    }

    // Start collapsed on small screens so iPhone viewport stays clean until needed
    if (window.innerWidth <= 768) {
      setTimerCollapsed(true);
    }

    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        clearInterval(restInterval);
        restInterval = null;
        restRunning = false;
        restEndMs = 0;
        restTotal = Number(btn.dataset.sec);
        restLeft = restTotal;
        document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderTimerDisplay();
        syncWakeLock();
      });
    });

    document.getElementById("btn-timer-start").addEventListener("click", () => {
      unlockAudio();
      if (restRunning) {
        restRunning = false;
        restEndMs = 0;
        clearInterval(restInterval);
        restInterval = null;
      } else {
        if (restLeft <= 0) restLeft = restTotal;
        restRunning = true;
        restEndMs = Date.now() + restLeft * 1000;
        restInterval = setInterval(tickRestTimer, 250);
      }
      renderTimerDisplay();
      syncWakeLock();
    });

    document.getElementById("btn-timer-reset").addEventListener("click", () => {
      clearInterval(restInterval);
      restInterval = null;
      restRunning = false;
      restEndMs = 0;
      restLeft = restTotal;
      renderTimerDisplay();
      syncWakeLock();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        if (restRunning) tickRestTimer();
        if (boxingState.running) tickBoxingTimer();
        if (eyeTimerState.running) tickEyeTimer();
        syncWakeLock();
      }
    });

    renderTimerDisplay();
  }

  // ---------------- PWA & iOS INSTALL SUPPORT ----------------
  function initPwaSupport() {
    const canUseSw =
      "serviceWorker" in navigator &&
      (window.location.protocol === "https:" ||
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1");

    if (canUseSw) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {
          // Ignore SW registration issues in restricted environments
        });
      });
    }

    // Desktop Chrome / Edge / Android install button
    let deferredInstallPrompt = null;
    const installBtn = document.getElementById("btn-install-pwa");
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (installBtn) installBtn.style.display = "inline-flex";
    });

    if (installBtn) {
      installBtn.addEventListener("click", async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        try {
          await deferredInstallPrompt.userChoice;
        } catch (_) {
          // Ignore
        }
        deferredInstallPrompt = null;
        installBtn.style.display = "none";
      });
    }

    window.addEventListener("appinstalled", () => {
      if (installBtn) installBtn.style.display = "none";
    });

    // iOS Safari (non-standalone) "Add to Home Screen" helper banner
    const ua = window.navigator.userAgent || "";
    const isIos =
      /iP(hone|ad|od)/.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isStandalone =
      window.navigator.standalone === true ||
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
    const dismissed = loadJson(LS_KEYS.iosBannerDismissed, false);
    const iosBanner = document.getElementById("ios-install-banner");
    const dismissBtn = document.getElementById("btn-dismiss-ios-banner");

    if (iosBanner && isIos && !isStandalone && !dismissed && !IS_LOCAL_FILE) {
      iosBanner.style.display = "flex";
    }
    if (dismissBtn && iosBanner) {
      dismissBtn.addEventListener("click", () => {
        iosBanner.style.display = "none";
        saveJson(LS_KEYS.iosBannerDismissed, true);
      });
    }
  }

  // ---------------- BOOTSTRAP ----------------
  document.addEventListener("DOMContentLoaded", () => {
    const fileWarnEl = document.getElementById("local-file-warning");
    if (fileWarnEl && IS_LOCAL_FILE) {
      fileWarnEl.style.display = "block";
    }
    initPwaSupport();
    initNavigation();
    renderOverview();
    renderSchedule();
    initProgramControls();
    renderDayDetail();
    initPacer();
    renderSexualHealth();
    initEyeCareControls();
    renderEyeCare();
    renderEquipmentAndMyofascial();
    populateLogSelectors();
    initLogsEvents();
    renderLogsSection();
    renderAgentGuide();
    initRestTimer();
  });
})();
