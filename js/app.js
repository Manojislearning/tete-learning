// TETE Learning – Duolingo-style IGNOU study app. No build step.
(function () {
  const app = document.getElementById("app");
  const topbar = document.getElementById("topbar");
  const nav = document.getElementById("bottomnav");

  // ---------- saved progress (this phone only) ----------
  const KEY = "tete-learning-v2";
  let state = { done: {}, xp: 0, streak: 0, lastDay: "", checklist: {}, dark: false };
  try { Object.assign(state, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
  if (state.dark) document.body.classList.add("dark");

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const dayStr = d => d.toISOString().slice(0, 10);

  function liveStreak() {
    const y = new Date(); y.setDate(y.getDate() - 1);
    return (state.lastDay === dayStr(new Date()) || state.lastDay === dayStr(y)) ? state.streak : 0;
  }

  function chrome(tab, title, back) {
    topbar.hidden = false; nav.hidden = false; document.body.classList.remove("in-lesson");
    topbar.innerHTML = `
      ${back ? `<button class="icon-btn" onclick="history.back()" aria-label="Back">←</button>` : ""}
      <h1>${esc(title)}</h1>
      <span class="stat">🔥 ${liveStreak()}</span>
      <span class="stat">⭐ ${state.xp}</span>
      <button class="icon-btn" id="themeBtn" aria-label="Theme">🌓</button>`;
    document.getElementById("themeBtn").onclick = () => {
      state.dark = !state.dark; document.body.classList.toggle("dark", state.dark); save();
    };
    nav.querySelectorAll("a").forEach(a => a.classList.toggle("active", a.dataset.tab === tab));
    window.scrollTo(0, 0);
  }

  const doneCount = code => {
    const c = window.CONTENT[code]; const d = state.done[code] || {};
    return c ? c.lessons.filter(l => d[l.id]).length : 0;
  };

  // ---------- Home ----------
  function renderHome() {
    chrome("home", "TETE Learning", false);
    let html = `<h2 class="hello">What do you want to learn?</h2>`;
    const soon = [];
    window.SUBJECTS.forEach(s => {
      const c = window.CONTENT[s.code];
      if (!c) { soon.push(s); return; }
      const n = doneCount(s.code), t = c.lessons.length;
      html += `<a class="subject" href="#/s/${s.code}">
        <div class="big">${c.emoji}</div>
        <div class="grow"><div class="sname">${esc(s.name)}</div>
        <div class="small">${s.code} · ${n}/${t} lessons</div>
        <div class="bar"><div style="width:${n / t * 100}%"></div></div></div>
        <div class="go">›</div></a>`;
    });
    if (soon.length) html += `<h3 class="small" style="margin-top:22px">🔒 COMING SOON</h3><div class="soon-box">
      ${soon.map(s => `<div>${esc(s.name)}</div>`).join("")}</div>`;
    app.innerHTML = html;
  }

  // ---------- Lesson path ----------
  function renderPath(code) {
    const s = window.SUBJECTS.find(x => x.code === code), c = window.CONTENT[code];
    if (!s || !c) return renderHome();
    chrome("home", s.name, true);
    const d = state.done[code] || {};
    const current = c.lessons.findIndex(l => !d[l.id]);
    const offsets = [0, 60, 90, 60, 0, -60, -90, -60];
    let html = `<a class="report-btn" href="#/x/${code}">⭐ Most asked exam questions<span>From ${c.papers} past papers ›</span></a>
      <div class="path">`;
    c.lessons.forEach((l, i) => {
      const st = d[l.id] ? "done" : (i === current ? "now" : "open");
      html += `<div class="node-wrap" style="transform:translateX(${offsets[i % 8]}px)">
        ${st === "now" ? `<div class="start">START</div>` : ""}
        <a class="node ${st}" href="#/l/${code}/${i}">${st === "done" ? "✓" : l.emoji}</a>
        <div class="node-label">${esc(l.title)}</div></div>`;
    });
    html += `</div>`;
    app.innerHTML = html;
    const now = app.querySelector(".node.now");
    if (now) now.scrollIntoView({ block: "center" });
  }

  // ---------- Lesson player ----------
  function renderLesson(code, idx) {
    const c = window.CONTENT[code]; const lesson = c && c.lessons[idx];
    if (!lesson) return renderHome();
    topbar.hidden = true; nav.hidden = true; document.body.classList.add("in-lesson");
    const queue = lesson.steps.slice();
    const total = queue.length;
    let pos = 0, correct = 0, asked = 0;

    function frame(inner, footer) {
      app.innerHTML = `<div class="lesson">
        <div class="lesson-top"><button class="icon-btn dark-x" id="quit">✕</button>
          <div class="bar thick grow"><div style="width:${Math.min(pos / total, 1) * 100}%"></div></div></div>
        <div class="lesson-body">${inner}</div>
        <div class="footer" id="footer">${footer}</div></div>`;
      window.scrollTo(0, 0);
      document.getElementById("quit").onclick = () => {
        if (confirm("Quit this lesson? Progress in this lesson will be lost.")) location.hash = `#/s/${code}`;
      };
    }

    function step() {
      if (pos >= queue.length) return finish();
      const st = queue[pos];
      if (st.q) return question(st);
      frame(`<div class="learn"><div class="learn-emoji">${st.e}</div><h2>${st.h}</h2>
          ${st.p.map(x => `<p>${x}</p>`).join("")}
          ${st.ex ? `<div class="example"><b>Example:</b> ${st.ex}</div>` : ""}</div>`,
        `<button class="btn full" id="next">Continue</button>`);
      document.getElementById("next").onclick = () => { pos++; step(); };
    }

    function question(st) {
      let pick = null;
      frame(`<div class="qlabel">Choose the right answer</div><h2>${st.q}</h2>
          <div>${st.o.map((o, k) => `<button class="option" data-k="${k}">${o}</button>`).join("")}</div>`,
        `<button class="btn full" id="check" disabled>Check</button>`);
      const opts = app.querySelectorAll(".option");
      opts.forEach(b => b.onclick = () => {
        opts.forEach(x => x.classList.remove("picked")); b.classList.add("picked");
        pick = +b.dataset.k; document.getElementById("check").disabled = false;
      });
      document.getElementById("check").onclick = () => {
        asked++;
        const ok = pick === st.a;
        opts.forEach(x => { x.disabled = true; if (+x.dataset.k === st.a) x.classList.add("right"); });
        if (ok) correct++; else { opts[pick].classList.add("wrong"); queue.push(st); }
        const f = document.getElementById("footer");
        f.className = "footer " + (ok ? "good" : "bad");
        f.innerHTML = `<div class="verdict">${ok ? "✅ Correct!" : "❌ Not quite"}</div>
          <div class="why">${st.why}${ok ? "" : " <i>(You'll see this again.)</i>"}</div>
          <button class="btn full ${ok ? "" : "red"}" id="next">Continue</button>`;
        document.getElementById("next").onclick = () => { pos++; step(); };
      };
    }

    function finish() {
      const first = !(state.done[code] || {})[lesson.id];
      const gained = 10 + correct;
      state.xp += gained;
      (state.done[code] = state.done[code] || {})[lesson.id] = true;
      const today = dayStr(new Date());
      if (state.lastDay !== today) { state.streak = liveStreak() + 1; state.lastDay = today; }
      save();
      const acc = asked ? Math.round(correct / asked * 100) : 100;
      app.innerHTML = `<div class="lesson"><div class="lesson-body center">
        <div class="learn-emoji">🎉</div><h2>Lesson complete!</h2>
        <div class="results">
          <div class="res"><div class="rn">+${gained}</div><div class="small">XP</div></div>
          <div class="res"><div class="rn">${acc}%</div><div class="small">Accuracy</div></div>
          <div class="res"><div class="rn">🔥 ${state.streak}</div><div class="small">Day streak</div></div>
        </div>
        ${first ? "" : `<p class="small">Practice round – good revision.</p>`}</div>
        <div class="footer"><button class="btn full" id="next">Continue</button></div></div>`;
      window.scrollTo(0, 0);
      document.getElementById("next").onclick = () => location.hash = `#/s/${code}`;
    }

    step();
  }

  // ---------- Most-asked report ----------
  function renderExam(code) {
    const c = window.CONTENT[code]; if (!c) return renderHome();
    chrome("home", "Most asked", true);
    app.innerHTML = `<h2>⭐ Most asked questions</h2>
      <p class="small">Counted from ${c.papers} past exam papers (Dec 2022 – Jun 2026). Highest first. Tap to see what to write.</p>` +
      c.repeats.map((r, i) => `<details class="rep">
        <summary><div class="rank">${i + 1}</div><div class="grow"><div class="rt">${esc(r.t)}</div>
          <div class="dots">${"●".repeat(r.n)}<span>${"●".repeat(c.papers - r.n)}</span> <b>${r.n}/${c.papers} papers</b></div></div></summary>
        <div class="rep-body"><div class="small">Asked in: ${esc(r.y)}</div>
          <div class="sample">“${esc(r.q)}”</div>
          <div class="small"><b>Write about:</b></div><ul>${r.pts.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div></details>`).join("") +
      `<h3 style="margin-top:24px">Asked once</h3><div class="once">${c.once.map(o => `<span>${esc(o)}</span>`).join("")}</div>
      <p class="small">D = December, J = June, 22 = 2022. The Dec 2024 paper was not available online.</p>
      <a class="btn ghost full" href="#/g/write">How to write an answer →</a>`;
  }

  // ---------- Student guide ----------
  function renderStudent() {
    chrome("student", "Student Guide", false);
    const g = window.STUDENT_GUIDE;
    app.innerHTML = `<h2 class="hello">Know your IGNOU</h2><div class="grid">
      ${g.sections.map(s => `<a class="tile" href="#/g/${s.id}"><div class="big">${s.icon}</div><div>${esc(s.title)}</div></a>`).join("")}
      </div><div class="card"><h3>☑️ My checklist</h3>
      ${g.checklist.map((t, k) => `<label class="check"><input type="checkbox" data-c="${k}" ${state.checklist[k] ? "checked" : ""}><span>${esc(t)}</span></label>`).join("")}
      </div><button class="btn ghost" id="reset">Reset my progress</button>`;
    app.querySelectorAll("[data-c]").forEach(cb => cb.onchange = () => { state.checklist[cb.dataset.c] = cb.checked; save(); });
    document.getElementById("reset").onclick = () => {
      if (confirm("Delete all lessons, XP and streak on this phone?")) {
        state = { done: {}, xp: 0, streak: 0, lastDay: "", checklist: {}, dark: state.dark }; save(); renderStudent();
      }
    };
  }

  function renderGuide(id) {
    const s = window.STUDENT_GUIDE.sections.find(x => x.id === id);
    if (!s) return renderStudent();
    chrome("student", s.title, true);
    app.innerHTML = `<div class="learn-emoji center">${s.icon}</div>` +
      s.lines.map(l => `<div class="line">${l}</div>`).join("");
  }

  // ---------- router ----------
  function route() {
    const [p, a, b] = location.hash.replace(/^#\/?/, "").split("/");
    if (p === "s") renderPath(a);
    else if (p === "l") renderLesson(a, +b);
    else if (p === "x") renderExam(a);
    else if (p === "student") renderStudent();
    else if (p === "g") renderGuide(a);
    else renderHome();
  }
  window.addEventListener("hashchange", route);
  route();
})();
