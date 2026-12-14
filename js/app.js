import { esc, byTime, buildTimeline, fmtDate, shareText } from "./logic.js";

const KEY = "callsheet.v1";
const emptyState = () => ({ day: { date: "", location: "", call: "" }, scenes: [], cast: [] });

let state;
try { state = JSON.parse(localStorage.getItem(KEY)) || emptyState(); }
catch { state = emptyState(); }

const $ = id => document.getElementById(id);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };

// Which entry is being edited (null = adding a new one)
let editingScene = null;
let editingCast = null;

function resetSceneForm() {
  editingScene = null;
  $("scene-form").reset();
  $("scene-form").querySelector(".add").textContent = "Add scene";
}
function resetCastForm() {
  editingCast = null;
  $("cast-form").reset();
  $("cast-form").querySelector(".add").textContent = "Add cast member";
}

/* ---------- Rendering ---------- */

function renderLists() {
  $("scene-list").innerHTML = [...state.scenes].sort(byTime).map(s => `
    <li>
      <span><b>${esc(s.time)}</b> · Sc ${esc(s.num)} – ${esc(s.desc)}</span>
      <button data-del-scene="${s.id}" aria-label="Delete scene">✕</button>
    </li>`).join("");

  $("cast-list").innerHTML = [...state.cast].sort(byTime).map(c => `
    <li>
      <span><b>${esc(c.time)}</b> · ${esc(c.name)} as ${esc(c.character)}</span>
      <button data-del-cast="${c.id}" aria-label="Delete cast member">✕</button>
    </li>`).join("");
}

function renderSheet() {
  const d = state.day;
  const items = buildTimeline(state);

  $("sheet").innerHTML = `
    <div class="card sheet-head">
    <div class="kicker">Pauly Jr Pictures</div>
      <h1>Call Sheet</h1>
      <div class="meta">${esc(fmtDate(d.date))}</div>
      <div class="meta">📍 ${esc(d.location || "Location not set")}</div>
      <div class="general">General call ${esc(d.call || "--:--")}</div>
    </div>
    <div class="card">
      <h2>Schedule</h2>
      ${items.length ? items.map(i => `
        <div class="tl">
          <div class="t">${esc(i.time)}</div>
          <div>
            <span class="tag ${i.type}">${i.type}</span><b>${esc(i.title)}</b>
            <div>${esc(i.detail)}</div>
          </div>
        </div>`).join("") : `<p class="empty">Nothing scheduled yet.</p>`}
    </div>
    <div class="actions">
      <button id="print">Print</button>
      <button id="share">Share</button>
    </div>`;

  $("print").onclick = () => window.print();
  $("share").onclick = async () => {
    const text = shareText(d, items);
    if (navigator.share) {
      try { await navigator.share({ title: "Call sheet", text }); } catch {}
    } else {
      await navigator.clipboard.writeText(text);
      alert("Copied to clipboard");
    }
  };
}

function showTab(name) {
  const sheet = name === "sheet";
  $("editor").classList.toggle("hidden", sheet);
  $("sheet").classList.toggle("hidden", !sheet);
  $("tab-edit").classList.toggle("active", !sheet);
  $("tab-sheet").classList.toggle("active", sheet);
  if (sheet) renderSheet();
}

/* ---------- Events ---------- */

["date", "location", "call"].forEach(k => {
  $(k).value = state.day[k];
  $(k).addEventListener("input", e => { state.day[k] = e.target.value; save(); });
});

$("scene-form").addEventListener("submit", e => {
  e.preventDefault();
  state.scenes.push({
    id: crypto.randomUUID(),
    num: $("s-num").value.trim(),
    desc: $("s-desc").value.trim(),
    time: $("s-time").value,
  });
  e.target.reset(); save(); renderLists();
});

$("cast-form").addEventListener("submit", e => {
  e.preventDefault();
  state.cast.push({
    id: crypto.randomUUID(),
    name: $("c-name").value.trim(),
    character: $("c-char").value.trim(),
    time: $("c-time").value,
  });
  e.target.reset(); save(); renderLists();
});

document.addEventListener("click", e => {
  const s = e.target.dataset.delScene;
  const c = e.target.dataset.delCast;
  if (s) { state.scenes = state.scenes.filter(x => x.id !== s); save(); renderLists(); }
  if (c) { state.cast = state.cast.filter(x => x.id !== c); save(); renderLists(); }
});

$("tab-edit").onclick = () => showTab("edit");
$("tab-sheet").onclick = () => showTab("sheet");

renderLists();
