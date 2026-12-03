/* Shared helpers: navigation, safe localStorage, checklist progress. */

const STORAGE_KEY = "labmate-checklists-v1";

const Store = {
  read() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const data = raw ? JSON.parse(raw) : {};
      return data && typeof data === "object" ? data : {};
    } catch (e) {
      return {};
    }
  },
  write(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      return false; // private mode or storage disabled: app still works for this visit
    }
  }
};

/* Returns an array of booleans (one per checklist item) for an experiment. */
function getChecks(expId, length) {
  const saved = Store.read()[expId] || [];
  return Array.from({ length }, (_, i) => Boolean(saved[i]));
}

function setChecks(expId, checks) {
  const data = Store.read();
  data[expId] = checks;
  Store.write(data);
}

function progressOf(exp) {
  const checks = getChecks(exp.id, exp.checklist.length);
  const done = checks.filter(Boolean).length;
  return { done, total: checks.length, pct: Math.round((done / checks.length) * 100) };
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* Format a number to a fixed number of significant figures.
   Trailing zeros are kept on purpose (1.000 g, not 1 g) because they carry
   precision information in lab work. */
function fmt(n, digits = 4) {
  if (!isFinite(n)) return "–";
  if (n === 0) return "0";
  const abs = Math.abs(n);
  if (abs >= 1e5 || abs < 1e-3) return n.toExponential(digits - 1);
  const s = n.toPrecision(digits);
  return s.includes("e") ? Number(s).toString() : s;
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".menu-btn");
  const links = document.querySelector(".nav-links");
  if (btn && links) {
    btn.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
