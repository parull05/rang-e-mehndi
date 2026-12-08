// ---- EDIT THESE ----
const WHATSAPP_NUMBER = "6268054254"; // country code + number, no + or spaces
const PHONE_NUMBER = "+916268054254";
const WA_MESSAGE = "Hi, I'd like to book mehndi.\nEvent date: \nVenue: \nNumber of people: ";

// ONE LINE PER PHOTO: file name inside the images folder, category, and a short name.
// This one list builds BOTH the Gallery folders and the "Choose your vibe" photos.
const PICKS = [
 { file: "bridal-1.jpg",  vibe: "Bridal",  name: "Bridal 1" },
  { file: "bridal-2.jpg",  vibe: "Bridal",  name: "Bridal 2" },
  { file: "bridal-3.jpg", vibe: "Bridal", name: "Bridal 3" },
  { file: "bridal-4.jpg", vibe: "Bridal", name: "Bridal 4" },
  { file: "bridal-5.jpg", vibe: "Bridal", name: "Bridal 5" },
  { file: "arabic-1.jpg",  vibe: "Arabic",  name: "Arabic 1" },
  { file: "arabic-2.jpg",  vibe: "Arabic",  name: "Arabic 2" },
  { file: "arabic-3.jpg",  vibe: "Arabic",  name: "Arabic 3" },
  { file: "arabic-4.jpg",  vibe: "Arabic",  name: "Arabic 4" },
  { file: "arabic-5.jpg",  vibe: "Arabic",  name: "Arabic 5" },
  { file: "minimal-1.jpg", vibe: "Minimal", name: "Minimal 1" },
  { file: "minimal-2.jpg", vibe: "Minimal", name: "Minimal 2" },
  { file: "minimal-3.jpg", vibe: "Minimal", name: "Minimal 3" },
  { file: "minimal-4.jpg", vibe: "Minimal", name: "Minimal 4" },
  { file: "minimal-5.jpg", vibe: "Minimal", name: "Minimal 5" },
  { file: "kids-1.jpg",    vibe: "Kids",    name: "Kids 1" },
 { file: "kids-2.jpg",    vibe: "Kids",    name: "Kids 2" },
 { file: "kids-3.jpg",    vibe: "Kids",    name: "Kids 3" },
 { file: "kids-4.jpg",    vibe: "Kids",    name: "Kids 4" },
  { file: "peacock-1.jpg", vibe: "Peacock designs", name: "Peacock 1" },
  { file: "peacock-2.jpg", vibe: "Peacock designs", name: "Peacock 2" },
  { file: "peacock-3.jpg", vibe: "Peacock designs", name: "Peacock 3" },
  { file: "peacock-4.jpg", vibe: "Peacock designs", name: "Peacock 4" },
 { file: "peacock-5.jpg", vibe: "Peacock designs", name: "Peacock 5" },
 { file: "feet-1.jpg", vibe: "Feet", name: "Feet 1" },
 { file: "feet-2.jpg", vibe: "Feet", name: "Feet 2" },
 { file: "feet-3.jpg", vibe: "Feet", name: "Feet 3" },
 { file: "feet-4.jpg", vibe: "Feet", name: "Feet 4" }

];
// --------------------

// Mobile menu
const nav = document.getElementById("nav"), menuBtn = document.querySelector(".menu-btn");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); } });

// Lightbox (big view of one photo)
const lb = document.getElementById("lb"), lbImg = lb.querySelector("img");
lb.addEventListener("click", () => lb.hidden = true);

// ---- Hero: henna mandala that draws itself behind the text ----
(function () {
  const svg = document.getElementById("henna-bg");
  if (!svg) return;
  const NS = "http://www.w3.org/2000/svg";
  function add(tag, attrs, cls, delay) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (cls === "d") e.setAttribute("pathLength", "1");
    e.setAttribute("class", cls);
    e.style.animationDelay = delay.toFixed(2) + "s";
    svg.appendChild(e);
  }
  function petals(n, rIn, rOut, w, off, start, step) {
    const m1 = rIn + (rOut - rIn) * 0.3, m2 = rIn + (rOut - rIn) * 0.7;
    for (let i = 0; i < n; i++) {
      const d = `M0 ${-rIn} C${w} ${-m1} ${w} ${-m2} 0 ${-rOut} C${-w} ${-m2} ${-w} ${-m1} 0 ${-rIn}Z`;
      add("path", { d, transform: `rotate(${off + i * 360 / n})` }, "d", start + i * step);
    }
  }
  add("circle", { cx: 0, cy: 0, r: 290 }, "d", 0);
  add("circle", { cx: 0, cy: 0, r: 276 }, "d", 0.3);
  // scalloped ring
  const N = 40, R = 252; let sc = "";
  for (let i = 0; i <= N; i++) {
    const a = i * 2 * Math.PI / N, x = (R * Math.cos(a)).toFixed(1), y = (R * Math.sin(a)).toFixed(1);
    sc += i ? `A20.5 20.5 0 0 1 ${x} ${y}` : `M${x} ${y}`;
  }
  add("path", { d: sc }, "d", 0.6);
  add("circle", { cx: 0, cy: 0, r: 192 }, "d", 1.2);
  petals(12, 70, 185, 32, 0, 1.0, 0.12);
  petals(24, 198, 242, 12, 0, 2.2, 0.06);
  petals(12, 28, 78, 14, 15, 2.6, 0.08);
  add("circle", { cx: 0, cy: 0, r: 26 }, "d", 3.4);
  add("circle", { cx: 0, cy: 0, r: 12 }, "d", 3.7);
  for (let i = 0; i < 40; i++) {
    const a = i * 2 * Math.PI / 40;
    add("circle", { cx: (283 * Math.cos(a)).toFixed(1), cy: (283 * Math.sin(a)).toFixed(1), r: 2.6 }, "dot", 4 + i * 0.04);
  }
})();

// ---- Loved designs (saved on this phone/browser) ----
const LS_KEY = "rang-e-mehndi-loved";
const known = new Set(PICKS.map(p => p.file));
let loved = new Set();
try { loved = new Set((JSON.parse(localStorage.getItem(LS_KEY)) || []).filter(f => known.has(f))); } catch (e) {}

function toggleLove(file) {
  loved.has(file) ? loved.delete(file) : loved.add(file);
  try { localStorage.setItem(LS_KEY, JSON.stringify([...loved])); } catch (e) {}
  syncLoved();
  if (!fModal.hidden && openName === "Loved") renderModal();
}

// ---- Gallery folders ----
const foldersBox = document.getElementById("folders"), fModal = document.getElementById("folder-modal"),
      fTitle = document.getElementById("fm-title"), fGrid = document.getElementById("fm-grid");
let lastFolder = null, openName = null;

function photosOf(name) { return name === "Loved" ? PICKS.filter(p => loved.has(p.file)) : PICKS.filter(p => p.vibe === name); }

function renderModal() {
  const photos = photosOf(openName);
  fTitle.textContent = openName === "Loved" ? "♥ Loved" : openName;
  fGrid.innerHTML = "";
  if (!photos.length) { fGrid.innerHTML = '<p class="empty">Nothing saved yet. Tap the heart on any design to keep it here.</p>'; return; }
  photos.forEach(p => {
    const w = document.createElement("div"); w.className = "mphoto";
    const img = document.createElement("img");
    img.src = "images/" + p.file; img.alt = p.name; img.loading = "lazy";
    img.addEventListener("error", () => img.remove());
    img.addEventListener("click", () => { lbImg.src = img.src; lbImg.alt = img.alt; lb.hidden = false; });
    w.append(img);
    if (openName === "Loved") {
      const h = document.createElement("button");
      h.type = "button"; h.className = "heart"; h.dataset.file = p.file;
      h.setAttribute("aria-label", "Remove " + p.name + " from Loved");
      h.onclick = () => toggleLove(p.file);
      w.append(h);
    }
    fGrid.append(w);
  });
  syncLoved();
}
function openFolder(name, btn) {
  lastFolder = btn; openName = name;
  renderModal();
  fModal.hidden = false;
  document.body.style.overflow = "hidden";
  fModal.querySelector(".fm-close").focus();
}
function closeFolder() {
  fModal.hidden = true;
  document.body.style.overflow = "";
  if (lastFolder) lastFolder.focus();
}

[...new Set(PICKS.map(p => p.vibe))].forEach(v => {
  const photos = PICKS.filter(p => p.vibe === v);
  const b = document.createElement("button");
  b.type = "button"; b.className = "folder";
  b.innerHTML = `<span class="folder-img"><img src="images/${photos[0].file}" alt="" loading="lazy"></span><span class="folder-name">${v}</span><span class="folder-count">${photos.length} photo${photos.length > 1 ? "s" : ""}</span>`;
  b.querySelector("img").addEventListener("error", e => e.target.remove());
  b.onclick = () => openFolder(v, b);
  foldersBox.append(b);
});
fModal.querySelector(".fm-close").addEventListener("click", closeFolder);
fModal.addEventListener("click", e => { if (e.target === fModal) closeFolder(); });
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (!lb.hidden) lb.hidden = true; else if (!fModal.hidden) closeFolder();
});

// Contact links
const waUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WA_MESSAGE);
document.getElementById("wa").href = waUrl;
document.getElementById("wa-big").href = waUrl;
const callBtn = document.getElementById("call");
if (callBtn) callBtn.href = "tel:" + PHONE_NUMBER;

// Review form -> WhatsApp
const rf = document.getElementById("review-form");
rf.addEventListener("submit", e => {
  e.preventDefault();
  const msg = `New review for Rang-e-Mehndi\nName: ${rf.rname.value}\nReview: ${rf.rtext.value}`;
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  rf.reset();
});

// ---- Choose your vibe (tap the heart to save) ----
let curVibe = "All";
const vibeBox = document.getElementById("vibes"), picker = document.getElementById("picker"),
      pickCount = document.getElementById("pick-count"), lovedOpen = document.getElementById("loved-open");

function renderPicks() {
  vibeBox.innerHTML = "";
  ["All", ...new Set(PICKS.map(p => p.vibe))].forEach(v => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = v; b.className = v === curVibe ? "on" : "";
    b.setAttribute("aria-pressed", v === curVibe);
    b.onclick = () => { curVibe = v; renderPicks(); };
    vibeBox.append(b);
  });
  picker.innerHTML = "";
  PICKS.filter(p => curVibe === "All" || p.vibe === curVibe).forEach(p => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "pick"; b.dataset.file = p.file;
    b.setAttribute("aria-label", "Save " + p.name + " to Loved");
    b.innerHTML = `<img src="images/${p.file}" alt="${p.name}" loading="lazy"><span class="tag">${p.vibe}</span><span class="heart" aria-hidden="true"></span>`;
    b.querySelector("img").addEventListener("error", e => e.target.remove());
    b.onclick = () => toggleLove(p.file);
    picker.append(b);
  });
  syncLoved();
}

// Keeps every heart, the Loved folder card and the count in step
function syncLoved() {
  document.querySelectorAll("[data-file]").forEach(el => {
    const on = loved.has(el.dataset.file);
    el.classList.toggle("on", on);
    el.setAttribute("aria-pressed", on);
    const h = el.classList.contains("heart") ? el : el.querySelector(".heart");
    if (h) h.textContent = on ? "♥" : "♡";
  });
  pickCount.textContent = loved.size ? `${loved.size} design${loved.size > 1 ? "s" : ""} saved in Loved` : "Nothing saved yet";
}
lovedOpen.addEventListener("click", () => openFolder("Loved", lovedOpen));
renderPicks();