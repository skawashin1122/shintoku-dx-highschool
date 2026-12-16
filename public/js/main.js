(() => {
  "use strict";
  const P = window.PROJECTS, EV = window.EVENT, TH = window.THEMES;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const toMin = (hm) => { const [h, m] = hm.split(":").map(Number); return h * 60 + m; };
  const addMin = (hm, d) => { const t = toMin(hm) + d; return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`; };

  /* ---------- 画像が無いときの代替表示（校章・キャラクター） ---------- */
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    const swap = () => {
      if (img.dataset.fallback === "emblem") {
        img.src = "data:image/svg+xml," + encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#fff" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4 3"/><text x="24" y="29" font-size="12" text-anchor="middle" fill="#0284C7" font-family="sans-serif">校章</text></svg>');
      } else {
        const ph = document.createElement("div");
        ph.className = img.className + " chara-ph";
        ph.textContent = "キャラクター画像";
        img.replaceWith(ph);
      }
    };
    if (img.complete && img.naturalWidth === 0) swap(); else img.addEventListener("error", swap, { once: true });
  });

  /* ---------- ヒーローのタイピング演出 ---------- */
  const typing = $("#typing");
  const cmd = innerWidth < 600 ? "deploy nichinan-dx --teams 8" : "deploy nichinan-dx --teams 8 --region ap-northeast-1";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) typing.textContent = cmd;
  else { let i = 0; const t = setInterval(() => { typing.textContent = cmd.slice(0, ++i); if (i >= cmd.length) clearInterval(t); }, 45); }

  /* ---------- 固定ナビ（ヒーローを過ぎたら表示） ---------- */
  const nav = $("#nav");
  new IntersectionObserver(([e]) => nav.classList.toggle("is-visible", !e.isIntersecting), { rootMargin: "-80px 0px 0px" }).observe($(".hero__title"));

  /* ---------- 作品カード ---------- */
  const cards = $("#cards");
  cards.innerHTML = P.map((p) => `
    <button class="card" style="--c:${p.color}" data-id="${p.id}" data-half="${p.half}" data-theme="${p.theme}" aria-haspopup="dialog">
      <div class="card__head"><span class="card__no mono">No.${p.no} ${p.time}</span><span>${esc(TH[p.theme].emoji + " " + TH[p.theme].label)}</span></div>
      <img class="card__icon" src="${p.icon}" alt="" loading="lazy" width="88" height="88">
      <p class="card__en">${esc(p.en)}</p>
      <h3 class="card__title">${esc(p.title)}</h3>
      <p class="card__team">${esc(p.team)}</p>
      <p class="card__catch">${esc(p.catch)}</p>
      <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    </button>`).join("");

  /* ---------- 絞り込み ---------- */
  $("#themeFilters").insertAdjacentHTML("beforeend",
    Object.entries(TH).map(([k, t]) => `<button class="chip" data-value="${k}">${t.emoji} ${esc(t.label)}</button>`).join(""));
  const filter = { half: "all", theme: "all" };
  document.querySelectorAll("[data-filter-group]").forEach((row) => {
    row.addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      row.querySelectorAll(".chip").forEach((c) => c.classList.toggle("is-active", c === b));
      filter[row.dataset.filterGroup] = b.dataset.value;
      cards.querySelectorAll(".card").forEach((c) => {
        c.hidden = !((filter.half === "all" || c.dataset.half === filter.half) && (filter.theme === "all" || c.dataset.theme === filter.theme));
      });
    });
  });

  /* ---------- タイムテーブル ---------- */
  const talk = (p) => `
    <li class="tl tl--talk" style="--c:${p.color}" data-id="${p.id}" data-start="${p.time}" data-end="${addMin(p.time, 10)}">
      <span class="tl__time">${p.time}</span>
      <div class="tl__body" role="button" tabindex="0" aria-label="${esc(p.title)}の詳細を開く">
        <img src="${p.icon}" alt="" loading="lazy">
        <div><p class="tl__title">No.${p.no} ${esc(p.title)}</p><p class="tl__sub">${esc(p.team)}</p></div>
      </div>
    </li>`;
  const block = (time, end, title, sub) => `
    <li class="tl tl--block" data-start="${time}" data-end="${end}">
      <span class="tl__time">${time}</span>
      <div class="tl__body"><p class="tl__title">${title}</p><p class="tl__sub">${sub}</p></div>
    </li>`;
  const first = P.filter((p) => p.half === "前半"), second = P.filter((p) => p.half === "後半");
  $("#timeline").innerHTML =
    block("12:45", "13:00", "受付開始", "来賓・保護者受付") +
    block("13:00", "13:10", "開会", "事業概要説明ムービー／学校長挨拶") +
    first.map(talk).join("") +
    block("13:50", "14:00", "休憩・換気", "10分") +
    second.map(talk).join("") +
    block("14:40", "15:00", "講評・閉会", "連携機関講師代表／県教育委員会指導主事") +
    block("15:00", "15:00", "終了", "ご来場ありがとうございました");

  /* ---------- 詳細モーダル（#project-01 などで直接開ける） ---------- */
  const modal = $("#modal"), body = $("#modalBody");
  const openModal = (id, push = true) => {
    const p = P.find((x) => x.id === id); if (!p) return;
    body.style.setProperty("--c", p.color);
    body.innerHTML = `
      <header class="m-head">
        <button class="m-close" aria-label="閉じる">×</button>
        <div class="m-head__row">
          <img src="${p.icon}" alt="">
          <div>
            <p class="m-head__meta">No.${p.no} ／ ${p.half} ${p.time}〜 ／ ${esc(TH[p.theme].label)}</p>
            <h2 id="modalTitle">${esc(p.title)}</h2>
            <p class="m-head__team">${esc(p.team)}</p>
          </div>
        </div>
        <p class="m-catch">${esc(p.catch)}</p>
      </header>
      <div class="m-body">
        <section class="m-sec"><h3>PROBLEM ─ 解決したい課題</h3><p>${esc(p.problem)}</p></section>
        <section class="m-sec"><h3>USER ─ 誰のためのアプリか</h3><p>${esc(p.target)}</p></section>
        <section class="m-sec"><h3>FEATURES ─ 主な機能</h3><ol>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ol></section>
        <section class="m-sec"><h3>TECH ─ 使用技術</h3><ul class="m-tech">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></section>
        <section class="m-sec"><h3>NEXT ─ 次にやってみたいこと</h3><p>${esc(p.next)}</p></section>
        <div class="m-foot">
          ${p.slides ? `<a class="btn" href="${p.slides}" target="_blank" rel="noopener">発表資料（PDF）を見る</a>` : `<span class="btn" aria-disabled="true">発表資料は発表会後に公開予定</span>`}
        </div>
      </div>`;
    body.querySelector(".m-close").addEventListener("click", () => closeModal());
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    if (push && location.hash !== "#" + id) history.pushState({ id }, "", "#" + id);
  };
  const closeModal = (fromPop = false) => {
    if (modal.open) modal.close();
    if (!fromPop && /^#project-/.test(location.hash)) history.back();
  };
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  modal.addEventListener("cancel", (e) => { e.preventDefault(); closeModal(); });
  document.addEventListener("click", (e) => {
    const el = e.target.closest(".card, .tl--talk"); if (el) openModal(el.dataset.id);
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".tl--talk .tl__body")) { e.preventDefault(); openModal(e.target.closest(".tl").dataset.id); }
  });
  window.addEventListener("popstate", () => {
    const id = location.hash.slice(1);
    if (/^project-/.test(id)) openModal(id, false); else closeModal(true);
  });
  if (/^#project-/.test(location.hash)) {
    const id = location.hash.slice(1);
    history.replaceState(null, "", location.pathname + location.search);
    history.pushState({ id }, "", "#" + id);
    openModal(id, false);
  }

  /* ---------- 当日モード（端末の時計で表示を切り替え） ---------- */
  // 動作確認用：URLに ?now=2027-01-21T13:25 を付けるとその時刻として表示
  const q = new URLSearchParams(location.search).get("now");
  const now = () => (q ? new Date(q) : new Date());
  const status = $("#status"), sLabel = $("#statusLabel"), sSub = $("#statusSub"), bubble = $("#charaBubble");
  const surveyBtn = $("#surveyBtn");
  const defaultBubble = bubble.innerHTML;

  const update = () => {
    const d = now();
    const ymd = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const m = d.getHours() * 60 + d.getMinutes();
    let label, sub = "", live = false, nowId = null, nowBlock = null;

    document.querySelectorAll(".is-now").forEach((el) => el.classList.remove("is-now"));
    cards.querySelectorAll(".live-badge").forEach((b) => b.remove());

    if (ymd < EV.date) {
      const days = Math.ceil((new Date(EV.date + "T00:00:00") - new Date(ymd + "T00:00:00")) / 864e5);
      label = `開催まで あと ${days} 日`; sub = "2027年1月21日（木）13:00 開会";
    } else if (ymd > EV.date || m >= toMin("15:00")) {
      label = "ご来場ありがとうございました"; sub = "発表資料・当日の様子は順次公開します";
    } else if (m < toMin("12:45")) {
      label = "本日開催！"; sub = "12:45 受付開始／13:00 開会";
    } else {
      const talkNow = P.find((p) => m >= toMin(p.time) && m < toMin(p.time) + 10);
      if (talkNow) {
        live = true; nowId = talkNow.id;
        const next = P.find((p) => p.no === talkNow.no + 1);
        label = `ただいま発表中：No.${talkNow.no} ${talkNow.title}`;
        sub = next ? `次：No.${next.no} ${next.title}（${next.time}〜）` : "次：講評・閉会（14:40〜）";
      } else {
        const blk = EV.schedule.find((s) => m >= toMin(s.start) && m < toMin(s.end));
        label = blk ? blk.label : "まもなく開始"; sub = blk ? blk.sub : "";
        nowBlock = blk ? blk.start : null;
        live = !!blk && blk.label !== "受付中";
      }
    }

    sLabel.textContent = label; sSub.textContent = sub;
    status.classList.toggle("is-live", live);

    if (nowId) {
      const p = P.find((x) => x.id === nowId);
      cards.querySelector(`[data-id="${nowId}"]`)?.classList.add("is-now");
      cards.querySelector(`[data-id="${nowId}"] .card__head`)?.insertAdjacentHTML("beforeend", '<span class="live-badge">発表中</span>');
      document.querySelector(`.tl[data-id="${nowId}"]`)?.classList.add("is-now");
      bubble.innerHTML = `ただいま<br><strong>${esc(p.team)}</strong> が発表中！`;
    } else {
      if (nowBlock) document.querySelector(`.tl--block[data-start="${nowBlock}"]`)?.classList.add("is-now");
      bubble.innerHTML = defaultBubble;
    }

    // アンケート：当日 14:40 以降（または翌日以降）に有効化
    const open = ymd > EV.date || (ymd === EV.date && m >= toMin(EV.surveyOpen));
    if (open && EV.surveyUrl) {
      surveyBtn.removeAttribute("aria-disabled"); surveyBtn.href = EV.surveyUrl;
      surveyBtn.target = "_blank"; surveyBtn.rel = "noopener"; surveyBtn.textContent = "アンケートに回答する";
    } else {
      surveyBtn.setAttribute("aria-disabled", "true"); surveyBtn.removeAttribute("href");
      surveyBtn.textContent = open ? "アンケートは準備中です" : `${EV.surveyOpen}から回答できます`;
    }
  };
  update();
  if (!q) setInterval(update, 30 * 1000);
})();
