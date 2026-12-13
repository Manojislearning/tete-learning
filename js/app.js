// TETE Learning – simple hash-router app. No build step, works on GitHub Pages.
(function () {
  const app = document.getElementById("app");
  const titleEl = document.getElementById("pageTitle");
  const backBtn = document.getElementById("backBtn");

  // ---------- saved progress (on this phone/browser only) ----------
  const KEY = "tete-learning-v1";
  let state = { done: {}, quiz: {}, checklist: {}, dark: false };
  try { Object.assign(state, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  if (state.dark) document.body.classList.add("dark");
  document.getElementById("themeBtn").onclick = () => {
    state.dark = !state.dark;
    document.body.classList.toggle("dark", state.dark);
    save();
  };
  backBtn.onclick = () => history.back();

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function subjectProgress(code) {
    const c = window.CONTENT[code];
    if (!c) return 0;
    const d = state.done[code] || {};
    return Math.round(c.topics.filter(t => d[t.id]).length / c.topics.length * 100);
  }

  function setNav(tab, title, showBack) {
    titleEl.textContent = title;
    backBtn.hidden = !showBack;
    document.querySelectorAll(".bottomnav a").forEach(a => a.classList.toggle("active", a.dataset.tab === tab));
    window.scrollTo(0, 0);
  }

  // ---------- Home ----------
  function renderHome() {
    setNav("home", "TETE Learning", false);
    let html = `<p class="muted">Your IGNOU courses. Tap a subject to study. New subjects are added stage by stage.</p>`;
    window.SUBJECTS.forEach(s => {
      const ready = !!window.CONTENT[s.code];
      const p = subjectProgress(s.code);
      html += ready
        ? `<a class="card" href="#/subject/${s.code}/learn">
             <div class="code">${s.code} · ${s.type}</div>
             <div class="title">${esc(s.name)}</div>
             <div class="muted">${p}% topics done</div>
             <div class="bar"><div style="width:${p}%"></div></div>
           </a>`
        : `<div class="card">
             <div class="code">${s.code} · ${s.type}</div>
             <div class="title">${esc(s.name)}</div>
             <span class="tag soon">Coming in Stage ${s.stage}</span>
           </div>`;
    });
    html += `<a class="card" href="#/student"><div class="title">🎓 New here? Read the Student Guide</div>
             <div class="muted">Marks, assignments, exams, answer writing, checklist.</div></a>`;
    app.innerHTML = html;
  }

  // ---------- Subject ----------
  function renderSubject(code, view) {
    const s = window.SUBJECTS.find(x => x.code === code);
    const c = window.CONTENT[code];
    if (!s || !c) return renderHome();
    setNav("home", s.code, true);

    const tabs = [["learn", "📖 Learn"], ["practice", "📝 Exam Qs"], ["quiz", "✅ Quiz"], ["cards", "🃏 Flashcards"]];
    let html = `<div class="code">${s.code}</div><h2>${esc(s.name)}</h2>
      <div class="tabs">${tabs.map(([k, l]) => `<button class="${k === view ? "active" : ""}" data-go="${k}">${l}</button>`).join("")}</div>
      <div id="view"></div>`;
    app.innerHTML = html;
    app.querySelectorAll("[data-go]").forEach(b => b.onclick = () => location.hash = `#/subject/${code}/${b.dataset.go}`);
    const v = document.getElementById("view");
    ({ learn: viewLearn, practice: viewPractice, quiz: viewQuiz, cards: viewCards }[view] || viewLearn)(v, code, c);
  }

  function viewLearn(v, code, c) {
    const d = state.done[code] = state.done[code] || {};
    let html = `<div class="note">${esc(c.exam)}</div>`;
    c.topics.forEach(t => {
      html += `<details class="topic"><summary>${esc(t.title)}<span class="done-mark">${d[t.id] ? "✅" : "⬜"}</span></summary>
        <div class="body"><ul>${t.points.map(p => `<li>${p}</li>`).join("")}</ul>
        <button class="btn ${d[t.id] ? "ghost" : ""}" data-topic="${t.id}">${d[t.id] ? "Mark as not done" : "Mark as done"}</button></div></details>`;
    });
    html += `<p class="muted">Tip: read the unit in your IGNOU block first, then use these notes to revise.</p>`;
    v.innerHTML = html;
    v.querySelectorAll("[data-topic]").forEach(b => b.onclick = () => {
      const id = b.dataset.topic;
      d[id] = !d[id]; save();
      const det = b.closest("details");
      det.querySelector(".done-mark").textContent = d[id] ? "✅" : "⬜";
      b.textContent = d[id] ? "Mark as not done" : "Mark as done";
      b.classList.toggle("ghost", d[id]);
    });
  }

  function viewPractice(v, code, c) {
    v.innerHTML = `<div class="note">Questions in the style of previous TEE papers. Write the answer on paper in ~300 words, then check with the Learn notes.</div>
      <div class="card"><ol>${c.practice.map(q => `<li>${esc(q)}</li>`).join("")}</ol></div>
      <a class="btn ghost full" href="#/student/writing" style="text-align:center;text-decoration:none">How to write an answer →</a>`;
  }

  function viewQuiz(v, code, c) {
    const qs = c.quiz.slice().sort(() => Math.random() - 0.5);
    let i = 0, score = 0;
    function show() {
      if (i >= qs.length) {
        const best = Math.max(state.quiz[code] || 0, score);
        state.quiz[code] = best; save();
        v.innerHTML = `<div class="card" style="text-align:center"><h2>Score: ${score} / ${qs.length}</h2>
          <div class="muted">Best: ${best} / ${qs.length}</div>
          <button class="btn" id="again">Try again</button></div>`;
        document.getElementById("again").onclick = () => viewQuiz(v, code, c);
        return;
      }
      const q = qs[i];
      v.innerHTML = `<div class="card"><div class="muted">Question ${i + 1} of ${qs.length} · Score ${score}</div>
        <div class="title">${esc(q.q)}</div>
        ${q.o.map((o, k) => `<button class="option" data-k="${k}">${esc(o)}</button>`).join("")}
        <div id="after"></div></div>`;
      v.querySelectorAll(".option").forEach(b => b.onclick = () => {
        const k = +b.dataset.k;
        v.querySelectorAll(".option").forEach(x => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) score++; else b.classList.add("wrong");
        document.getElementById("after").innerHTML = `<div class="explain">${k === q.a ? "✅ Correct." : "❌ Not quite."} ${esc(q.e)}</div>
          <button class="btn full" id="next">Next</button>`;
        document.getElementById("next").onclick = () => { i++; show(); };
      });
    }
    show();
  }

  function viewCards(v, code, c) {
    const cards = c.flashcards;
    let i = 0, back = false;
    function show() {
      const [f, b] = cards[i];
      v.innerHTML = `<div class="muted">Card ${i + 1} of ${cards.length} · tap card to flip</div>
        <div class="card flash ${back ? "back" : ""}" id="fc">${esc(back ? b : f)}</div>
        <div class="row"><button class="btn ghost" id="prev">← Prev</button><button class="btn" id="nxt">Next →</button></div>`;
      document.getElementById("fc").onclick = () => { back = !back; show(); };
      document.getElementById("prev").onclick = () => { i = (i - 1 + cards.length) % cards.length; back = false; show(); };
      document.getElementById("nxt").onclick = () => { i = (i + 1) % cards.length; back = false; show(); };
    }
    show();
  }

  // ---------- Student guide ----------
  function renderStudent(openId) {
    setNav("student", "Student Guide", false);
    const g = window.STUDENT_GUIDE;
    const cl = state.checklist;
    let html = `<p class="muted">Guidelines and things every IGNOU student should know. Always confirm dates on ignou.ac.in.</p>`;
    g.sections.forEach(s => {
      html += `<details class="topic" id="sec-${s.id}" ${s.id === openId ? "open" : ""}>
        <summary>${s.icon} ${esc(s.title)}</summary><div class="body">${s.html}</div></details>`;
    });
    html += `<div class="card"><h3>☑️ My IGNOU checklist</h3>
      ${g.checklist.map((t, k) => `<label class="check"><input type="checkbox" data-c="${k}" ${cl[k] ? "checked" : ""}><span>${esc(t)}</span></label>`).join("")}</div>`;
    app.innerHTML = html;
    app.querySelectorAll("[data-c]").forEach(cb => cb.onchange = () => { cl[cb.dataset.c] = cb.checked; save(); });
    if (openId) { const el = document.getElementById("sec-" + openId); if (el) el.scrollIntoView(); }
  }

  // ---------- Progress ----------
  function renderProgress() {
    setNav("progress", "My Progress", false);
    let html = "";
    window.SUBJECTS.forEach(s => {
      const c = window.CONTENT[s.code];
      if (!c) return;
      const p = subjectProgress(s.code);
      const q = state.quiz[s.code];
      html += `<div class="card"><div class="code">${s.code}</div><div class="title">${esc(s.name)}</div>
        <div class="muted">Topics: ${p}% · Best quiz: ${q != null ? q + " / " + c.quiz.length : "not taken"}</div>
        <div class="bar"><div style="width:${p}%"></div></div></div>`;
    });
    const total = window.STUDENT_GUIDE.checklist.length;
    const ticked = Object.values(state.checklist).filter(Boolean).length;
    html += `<div class="card"><div class="title">🎓 Checklist</div><div class="muted">${ticked} of ${total} done</div>
      <div class="bar"><div style="width:${Math.round(ticked / total * 100)}%"></div></div></div>
      <p class="muted">Progress is saved on this phone/browser only.</p>
      <button class="btn ghost" id="reset">Reset all progress</button>`;
    app.innerHTML = html;
    document.getElementById("reset").onclick = () => {
      if (confirm("Delete all saved progress on this device?")) {
        state = { done: {}, quiz: {}, checklist: {}, dark: state.dark }; save(); renderProgress();
      }
    };
  }

  // ---------- router ----------
  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    if (parts[0] === "subject") renderSubject(parts[1], parts[2] || "learn");
    else if (parts[0] === "student") renderStudent(parts[1]);
    else if (parts[0] === "progress") renderProgress();
    else renderHome();
  }
  window.addEventListener("hashchange", route);
  route();
})();
