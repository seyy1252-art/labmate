/* Experiments page: search + filters, card list, detail modal with saved checklist. */

const state = { query: "", course: "All", type: "All" };

const grid = document.getElementById("exp-grid");
const countEl = document.getElementById("result-count");
const searchEl = document.getElementById("search");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");
let lastFocused = null;

/* ---------- Filters ---------- */
function buildChips(containerId, key, values) {
  const box = document.getElementById(containerId);
  box.innerHTML = ["All", ...values].map(v =>
    `<button class="chip" data-key="${key}" data-value="${escapeHTML(v)}" aria-pressed="${v === "All"}">${escapeHTML(v === "All" ? (key === "course" ? "All courses" : "All types") : v)}</button>`
  ).join("");
  box.addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    state[key] = chip.dataset.value;
    box.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", String(c === chip)));
    render();
  });
}

function matches(exp) {
  if (state.course !== "All" && exp.course !== state.course) return false;
  if (state.type !== "All" && exp.type !== state.type) return false;
  if (!state.query) return true;
  const haystack = [exp.title, exp.summary, exp.concept, exp.course, exp.type, ...exp.reagents.map(r => r.name)]
    .join(" ").toLowerCase();
  return state.query.toLowerCase().split(/\s+/).every(word => haystack.includes(word));
}

/* ---------- Cards ---------- */
function cardHTML(exp) {
  const p = progressOf(exp);
  const status = p.done === 0 ? "Not started" : p.done === p.total ? "Ready ✓" : `${p.done}/${p.total} done`;
  return `
    <article class="card exp-card" id="card-${exp.id}">
      <div class="tags">
        <span class="tag course">${escapeHTML(exp.course)}</span>
        <span class="tag">${escapeHTML(exp.type)}</span>
        <span class="tag level-${exp.difficulty}">${escapeHTML(exp.difficulty)}</span>
      </div>
      <h3>${escapeHTML(exp.title)}</h3>
      <p class="muted small">${escapeHTML(exp.summary)}</p>
      <div class="meta"><span>⏱ ${escapeHTML(exp.duration)}</span><span>⚠ ${exp.hazards.length} hazard notes</span></div>
      <div>
        <div class="progress-row small"><span>Pre-lab checklist</span><span>${status}</span></div>
        <div class="bar"><span style="width:${p.pct}%"></span></div>
      </div>
      <div class="actions">
        <button class="btn btn-primary btn-sm" data-open="${exp.id}">Open guide</button>
        ${exp.preset ? `<a class="small" href="calculator.html?preset=${exp.preset}#yield">Yield calculator →</a>` : ""}
      </div>
    </article>`;
}

function render() {
  const list = EXPERIMENTS.filter(matches);
  countEl.textContent = `${list.length} of ${EXPERIMENTS.length} experiments`;
  grid.innerHTML = list.length
    ? list.map(cardHTML).join("")
    : `<div class="no-results">No experiments match your search. Try a reagent name like “NBS” or clear the filters.</div>`;
}

grid.addEventListener("click", e => {
  const btn = e.target.closest("[data-open]");
  if (btn) openModal(btn.dataset.open);
});

searchEl.addEventListener("input", () => {
  state.query = searchEl.value.trim();
  render();
});

/* ---------- Modal ---------- */
function modalHTML(exp) {
  const checks = getChecks(exp.id, exp.checklist.length);
  return `
    <div class="tags"><span class="tag course">${escapeHTML(exp.course)}</span><span class="tag">${escapeHTML(exp.type)}</span><span class="tag level-${exp.difficulty}">${escapeHTML(exp.difficulty)}</span><span class="tag">⏱ ${escapeHTML(exp.duration)}</span></div>
    <h2 id="modal-title" style="margin-top:.6rem">${escapeHTML(exp.title)}</h2>
    <p class="muted">${escapeHTML(exp.summary)}</p>

    <div class="modal-section">
      <h3>Key concept</h3>
      <div class="concept">${escapeHTML(exp.concept)}</div>
    </div>

    <div class="modal-section">
      <h3>Reagents</h3>
      <table class="reagent-table">
        <thead><tr><th>Reagent</th><th>Role</th></tr></thead>
        <tbody>${exp.reagents.map(r => `<tr><td>${escapeHTML(r.name)}</td><td class="muted">${escapeHTML(r.role)}</td></tr>`).join("")}</tbody>
      </table>
    </div>

    <div class="modal-section">
      <h3>Hazards</h3>
      ${exp.hazards.map(h => `<div class="hazard ${h.level}"><strong>${h.level === "high" ? "⚠ High" : "• Caution"}</strong><span>${escapeHTML(h.text)}</span></div>`).join("")}
      <div class="ppe" style="margin-top:.7rem">${exp.ppe.map(x => `<span>${escapeHTML(x)}</span>`).join("")}</div>
    </div>

    <div class="modal-section">
      <div class="check-head">
        <h3 style="margin:0">Pre-lab checklist</h3>
        <span class="small muted" id="check-count"></span>
      </div>
      <div class="bar"><span id="check-bar" style="width:0%"></span></div>
      <ul class="checklist" id="checklist">
        ${exp.checklist.map((item, i) => `
          <li><label><input type="checkbox" data-index="${i}" ${checks[i] ? "checked" : ""}><span>${escapeHTML(item)}</span></label></li>`).join("")}
      </ul>
      <div class="done-banner" id="done-banner">All set. You are ready for this lab.</div>
    </div>

    <div class="modal-footer">
      <button class="btn btn-ghost" id="reset-checks">Reset checklist</button>
      ${exp.preset ? `<a class="btn btn-primary" href="calculator.html?preset=${exp.preset}#yield">Calculate yield →</a>` : ""}
    </div>`;
}

function updateChecklistUI(exp) {
  const boxes = [...modalBody.querySelectorAll("#checklist input")];
  const done = boxes.filter(b => b.checked).length;
  const pct = Math.round((done / boxes.length) * 100);
  modalBody.querySelector("#check-count").textContent = `${done} of ${boxes.length} done`;
  modalBody.querySelector("#check-bar").style.width = pct + "%";
  modalBody.querySelector("#done-banner").classList.toggle("show", done === boxes.length);
}

function openModal(id) {
  const exp = EXPERIMENTS.find(x => x.id === id);
  if (!exp) return;
  lastFocused = document.activeElement;
  modalBody.innerHTML = modalHTML(exp);
  updateChecklistUI(exp);

  modalBody.querySelector("#checklist").addEventListener("change", () => {
    const checks = [...modalBody.querySelectorAll("#checklist input")].map(b => b.checked);
    setChecks(exp.id, checks);
    updateChecklistUI(exp);
  });
  modalBody.querySelector("#reset-checks").addEventListener("click", () => {
    modalBody.querySelectorAll("#checklist input").forEach(b => { b.checked = false; });
    setChecks(exp.id, exp.checklist.map(() => false));
    updateChecklistUI(exp);
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  history.replaceState(null, "", "#" + exp.id);
  modalClose.focus();
}

function closeModal() {
  if (!modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  history.replaceState(null, "", location.pathname + location.search);
  render(); // refresh card progress bars
  if (lastFocused) lastFocused.focus();
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ---------- Init ---------- */
buildChips("course-chips", "course", [...new Set(EXPERIMENTS.map(e => e.course))]);
buildChips("type-chips", "type", [...new Set(EXPERIMENTS.map(e => e.type))]);
render();

// Deep link: experiments.html#aspirin opens that guide directly.
const hash = decodeURIComponent(location.hash.slice(1));
if (hash) openModal(hash);
