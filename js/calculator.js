/* Calculators page: tabs, mass ⇄ moles, solution prep, dilution, limiting reagent & yield. */

const byId = id => document.getElementById(id);
const compound = id => COMPOUNDS.find(c => c.id === id);
const num = el => {
  const v = parseFloat(el.value);
  return el.value.trim() === "" || isNaN(v) ? null : v;
};

/* ---------- Tabs ---------- */
const tabs = [...document.querySelectorAll(".tab")];
function selectTab(panelId) {
  tabs.forEach(t => {
    const on = t.getAttribute("aria-controls") === panelId;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    byId(t.getAttribute("aria-controls")).hidden = !on;
  });
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => {
    selectTab(t.getAttribute("aria-controls"));
    history.replaceState(null, "", location.pathname + location.search + "#" + t.getAttribute("aria-controls"));
  });
  t.addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    next.focus();
    next.click();
  });
});

function fillCompoundSelect(select) {
  select.innerHTML = COMPOUNDS.map(c => `<option value="${c.id}">${escapeHTML(c.name)}</option>`).join("")
    + `<option value="custom">Custom compound…</option>`;
}

/* ---------- Mass ⇄ Moles ---------- */
const m = {
  compound: byId("m-compound"), mw: byId("m-mw"), density: byId("m-density"),
  amount: byId("m-amount"), unit: byId("m-unit"), error: byId("m-error")
};
fillCompoundSelect(m.compound);

function loadCompound(selectEl, mwEl, densityEl) {
  const c = compound(selectEl.value);
  if (c) {
    mwEl.value = c.mw.toFixed(2);
    if (densityEl) densityEl.value = c.density ?? "";
  } else {
    mwEl.value = "";
    if (densityEl) densityEl.value = "";
    mwEl.focus();
  }
}

function calcMoles() {
  const mw = num(m.mw), d = num(m.density), amt = num(m.amount), unit = m.unit.value;
  const out = { mol: byId("m-out-mol"), g: byId("m-out-g"), ml: byId("m-out-ml") };
  const c = compound(m.compound.value);
  byId("m-out-formula").textContent = c ? c.formula : "Custom";
  m.error.textContent = "";
  out.mol.textContent = out.g.textContent = out.ml.textContent = "–";

  if (amt === null) return;
  if (amt < 0) { m.error.textContent = "Amount cannot be negative."; return; }
  if (!mw || mw <= 0) { m.error.textContent = "Enter a molar mass greater than 0."; return; }

  let grams, mol;
  if (unit === "g") grams = amt;
  else if (unit === "mg") grams = amt / 1000;
  else if (unit === "mL") {
    if (!d || d <= 0) { m.error.textContent = "Converting from mL needs a density. Enter it above."; return; }
    grams = amt * d;
  } else if (unit === "mol") mol = amt;
  else if (unit === "mmol") mol = amt / 1000;

  if (grams !== undefined) mol = grams / mw;
  else grams = mol * mw;

  out.mol.textContent = mol < 0.1 ? `${fmt(mol * 1000)} mmol` : `${fmt(mol)} mol`;
  out.g.textContent = `${fmt(grams)} g`;
  out.ml.textContent = d && d > 0 ? `${fmt(grams / d)} mL` : "needs density";
}

m.compound.addEventListener("change", () => { loadCompound(m.compound, m.mw, m.density); calcMoles(); });
[m.mw, m.density, m.amount, m.unit].forEach(el => el.addEventListener("input", calcMoles));
loadCompound(m.compound, m.mw, m.density);

/* ---------- Solution prep ---------- */
const s = { compound: byId("s-compound"), conc: byId("s-conc"), vol: byId("s-vol"), mw: byId("s-mw") };
fillCompoundSelect(s.compound);
s.compound.value = "naoh";

function calcSolution() {
  const M = num(s.conc), V = num(s.vol), mw = num(s.mw);
  const out = byId("s-out"), detail = byId("s-out-detail");
  if (M === null || V === null || !mw || M < 0 || V < 0) { out.textContent = "–"; detail.textContent = ""; return; }
  const mol = M * V / 1000;
  const g = mol * mw;
  out.textContent = `${fmt(g)} g`;
  detail.textContent = `${fmt(mol * 1000)} mmol in ${fmt(V)} mL. Dissolve, then fill to the mark in a volumetric flask.`;
}
s.compound.addEventListener("change", () => { loadCompound(s.compound, s.mw); calcSolution(); });
[s.conc, s.vol, s.mw].forEach(el => el.addEventListener("input", calcSolution));
loadCompound(s.compound, s.mw);

/* ---------- Dilution ---------- */
const d = { c1: byId("d-c1"), v1: byId("d-v1"), c2: byId("d-c2"), v2: byId("d-v2") };
function calcDilution() {
  const out = byId("d-out"), detail = byId("d-out-detail"), err = byId("d-error");
  const vals = { c1: num(d.c1), v1: num(d.v1), c2: num(d.c2), v2: num(d.v2) };
  const missing = Object.keys(vals).filter(k => vals[k] === null);
  out.textContent = "–"; detail.textContent = ""; err.textContent = "";

  if (Object.values(vals).some(v => v !== null && v <= 0)) { err.textContent = "All values must be greater than 0."; return; }
  if (missing.length > 1) return;
  if (missing.length === 0) { err.textContent = "Leave exactly one field empty to solve for it."; return; }

  const { c1, v1, c2, v2 } = vals;
  const key = missing[0];
  const labels = { c1: "C₁", v1: "V₁", c2: "C₂", v2: "V₂" };
  let result;
  if (key === "c1") result = c2 * v2 / v1;
  if (key === "v1") result = c2 * v2 / c1;
  if (key === "c2") result = c1 * v1 / v2;
  if (key === "v2") result = c1 * v1 / c2;

  const unit = key.startsWith("c") ? "M" : "mL";
  out.textContent = `${labels[key]} = ${fmt(result)} ${unit}`;

  const C1 = key === "c1" ? result : c1, C2 = key === "c2" ? result : c2;
  const V1 = key === "v1" ? result : v1, V2 = key === "v2" ? result : v2;
  if (C2 > C1) { err.textContent = "The final concentration is higher than the stock. Dilution cannot increase concentration."; return; }
  if (V1 > V2) { err.textContent = "Stock volume is larger than the final volume. Check your numbers."; return; }
  detail.textContent = `Take ${fmt(V1)} mL of ${fmt(C1)} M stock and add solvent up to ${fmt(V2)} mL total.`;
}
Object.values(d).forEach(el => el.addEventListener("input", calcDilution));

/* ---------- Limiting reagent & yield ---------- */
const y = { reaction: byId("y-reaction"), reactants: byId("y-reactants"), actual: byId("y-actual") };
y.reaction.innerHTML = Object.entries(REACTIONS).map(([k, r]) => `<option value="${k}">${escapeHTML(r.name)}</option>`).join("");

function renderReactants() {
  const rx = REACTIONS[y.reaction.value];
  byId("y-equation").textContent = rx.equation;
  y.reactants.innerHTML = rx.reactants.map((r, i) => {
    const c = compound(r.id);
    return `
      <div class="reactant-box" id="rb-${i}">
        <div class="rb-head"><span>${escapeHTML(c.name)}</span><span class="small muted">${c.mw.toFixed(2)} g/mol${r.coef > 1 ? ` · ×${r.coef}` : ""}</span></div>
        <div class="input-unit">
          <input type="number" min="0" step="any" inputmode="decimal" data-i="${i}" class="y-amt" placeholder="amount used" aria-label="${escapeHTML(c.name)} amount">
          <select data-i="${i}" class="y-unit" aria-label="${escapeHTML(c.name)} unit">
            <option value="g">g</option>
            ${c.density ? `<option value="mL">mL</option>` : ""}
            <option value="mmol">mmol</option>
          </select>
        </div>
        <div class="small muted" id="rb-info-${i}" style="margin-top:.4rem"></div>
      </div>`;
  }).join("");
  calcYield();
}

function calcYield() {
  const rx = REACTIONS[y.reaction.value];
  const amts = [...y.reactants.querySelectorAll(".y-amt")];
  const units = [...y.reactants.querySelectorAll(".y-unit")];
  const prod = compound(rx.product.id);
  const els = {
    lim: byId("y-limiting"), theory: byId("y-theory"), theoryMol: byId("y-theory-mol"),
    pct: byId("y-percent"), bar: byId("y-bar"), note: byId("y-note")
  };

  // Moles available per reactant, divided by its coefficient ("reaction extents")
  const data = rx.reactants.map((r, i) => {
    const c = compound(r.id);
    const v = num(amts[i]);
    if (v === null || v <= 0) return null;
    let mol;
    if (units[i].value === "g") mol = v / c.mw;
    else if (units[i].value === "mL") mol = (v * c.density) / c.mw;
    else mol = v / 1000;
    return { i, c, mol, extent: mol / r.coef };
  });

  const filled = data.filter(Boolean);
  rx.reactants.forEach((_, i) => {
    byId(`rb-${i}`).classList.remove("limiting");
    byId(`rb-info-${i}`).textContent = "";
    const badge = byId(`rb-${i}`).querySelector(".badge");
    if (badge) badge.remove();
  });

  els.lim.textContent = els.theory.textContent = els.pct.textContent = "–";
  els.theoryMol.textContent = els.note.textContent = "";
  els.bar.style.width = "0%";

  if (filled.length === 0) {
    els.note.textContent = "Enter the amount of at least one reactant.";
    return;
  }

  const lim = filled.reduce((a, b) => (b.extent < a.extent ? b : a));
  filled.forEach(x => {
    const eq = x.extent / lim.extent;
    byId(`rb-info-${x.i}`).textContent = `${fmt(x.mol * 1000)} mmol · ${fmt(eq, 3)} equiv.`;
  });
  const box = byId(`rb-${lim.i}`);
  box.classList.add("limiting");
  box.querySelector(".rb-head span").insertAdjacentHTML("beforeend", ` <span class="badge">LIMITING</span>`);

  const prodMol = lim.extent * rx.product.coef;
  const theoryG = prodMol * prod.mw;
  els.lim.textContent = lim.c.name;
  els.theory.textContent = `${fmt(theoryG)} g`;
  els.theoryMol.textContent = `${fmt(prodMol * 1000)} mmol of ${prod.name}`;

  const notes = [];
  if (filled.length < rx.reactants.length) notes.push("Reactants left blank are assumed to be in excess.");

  const actual = num(y.actual);
  if (actual !== null && actual >= 0) {
    const pct = (actual / theoryG) * 100;
    els.pct.textContent = `${fmt(pct, 3)} %`;
    els.bar.style.width = Math.min(pct, 100) + "%";
    if (pct > 100) notes.push("Over 100% usually means the product is still wet or contains impurities. Dry it and weigh again.");
    else if (pct < 50) notes.push("Low yield. Check for losses during transfer, filtration, or recrystallization.");
  }
  els.note.textContent = notes.join(" ");
}

y.reaction.addEventListener("change", renderReactants);
y.reactants.addEventListener("input", calcYield);
y.reactants.addEventListener("change", calcYield);
y.actual.addEventListener("input", calcYield);

/* ---------- Init from URL (?preset=aspirin#yield) ---------- */
const params = new URLSearchParams(location.search);
const preset = params.get("preset");
if (preset && REACTIONS[preset]) y.reaction.value = preset;
renderReactants();

const startTab = location.hash.slice(1);
selectTab(["moles", "solution", "yield"].includes(startTab) ? startTab : (preset ? "yield" : "moles"));
