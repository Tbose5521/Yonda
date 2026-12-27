const TRADES = [
  ["plumb", "Plumbing"],
  ["spark", "Electrical"],
  ["garden", "Garden"],
  ["handy", "Handyman"],
  ["paint", "Painting"],
  ["clean", "Cleaning"],
];
const SERVICES = [
  ["leak", "plumb", "Leaking tap", "Tap, pipe, or joint", 480, ["Find the leak", "Replace the washer", "Check the pressure"]],
  ["drain", "plumb", "Blocked drain", "Sink, shower, or loo", 650, ["Clear the blockage", "Flush the line", "Check the trap"]],
  ["geyser", "plumb", "Geyser", "No hot water, or a drip", 1450, ["Inspect the geyser", "Fix the drip", "Test the hot water"]],
  ["toilet", "plumb", "Toilet", "Running or not flushing", 560, ["Diagnose the cistern", "Replace the part", "Test the flush"]],
  ["plug", "spark", "Plug or switch", "Dead point, or a new one", 450, ["Isolate the circuit", "Fix the point", "Test it live"]],
  ["lights", "spark", "Lights out", "A room or the passage", 520, ["Trace the fault", "Replace the fitting", "Confirm the lights"]],
  ["db", "spark", "Tripping DB", "Board keeps kicking", 780, ["Test the circuits", "Find the trip", "Label the board"]],
  ["stove", "spark", "Stove or oven", "Plate or oven dead", 890, ["Check the supply", "Repair the element", "Heat-test it"]],
  ["mow", "garden", "Mow and edge", "Cut, edge, blow off", 320, ["Mow the lawn", "Edge the paths", "Blow the clippings"]],
  ["hedge", "garden", "Hedge trim", "Shape and haul", 380, ["Trim the hedges", "Shape the shrubs", "Haul the cuttings"]],
  ["cleanup", "garden", "Garden tidy", "Leaves, beds, debris", 450, ["Clear the beds", "Bag the debris", "Blow the paving"]],
  ["hang", "handy", "Hang and mount", "TV, shelves, mirrors", 380, ["Mark the wall", "Fix the brackets", "Hang it level"]],
  ["door", "handy", "Door or lock", "Sticking, or a new lock", 520, ["Adjust the door", "Fit the lock", "Test the latch"]],
  ["assemble", "handy", "Assemble", "Flat-pack furniture", 420, ["Sort the parts", "Build it square", "Clear the packaging"]],
  ["room", "paint", "Paint a room", "Walls, one room", 980, ["Prep and mask", "Cut in and roll", "Touch the edges"]],
  ["touch", "paint", "Touch-up", "Scuffs and patches", 420, ["Sand the marks", "Spot-prime", "Blend the colour"]],
  ["ceiling", "paint", "Ceiling", "One ceiling", 740, ["Cover the floors", "Roll the ceiling", "Cut the cornice"]],
  ["home", "clean", "Home clean", "Kitchen, bath, floors", 450, ["Kitchen and bath", "Floors", "Take the bins out"]],
  ["move", "clean", "Move-out clean", "Empty place", 780, ["Cupboards and oven", "Bathrooms", "Floors"]],
  ["windows", "clean", "Windows", "Inside and out", 360, ["Inside glass", "Outside glass", "Wipe the frames"]],
];
const CREWS = [
  { id: "andre", name: "Andre Mokoena", rating: 4.95, jobs: 840, eta: 6, vehicle: "White Hilux", plate: "NN 62 ZN", home: "Section 1, Madadeni", trades: ["plumb", "handy"], color: "#1c7a48" },
  { id: "maya", name: "Amy Chen", rating: 4.98, jobs: 612, eta: 8, vehicle: "Silver NP200", plate: "NN 18 ZN", home: "Osizweni", trades: ["spark", "plumb"], color: "#124e30" },
  { id: "priya", name: "Priya Naidoo", rating: 4.99, jobs: 401, eta: 11, vehicle: "White bakkie", plate: "NN 09 ZN", home: "Arbor Park", trades: ["paint", "clean", "spark"], color: "#c2582d" },
  { id: "luis", name: "Rui Ferreira", rating: 4.93, jobs: 1104, eta: 4, vehicle: "Green Hilux", plate: "NN 21 ZN", home: "Section 5, Madadeni", trades: ["garden", "handy", "paint"], color: "#3d6b4f" },
];
const PLACES = [
  { id: "madadeni", label: "Madadeni, Newcastle", note: "Hoot at the gate.", lat: -27.745, lng: 30.0386 },
  { id: "section3", label: "Section 3, Madadeni", note: "Near the shops.", lat: -27.7525, lng: 30.028 },
  { id: "osizweni", label: "Osizweni, Newcastle", note: "Call at the turn.", lat: -27.787, lng: 29.991 },
  { id: "newcastle", label: "Scott Street, Newcastle", note: "Town parking.", lat: -27.7569, lng: 29.9315 },
  { id: "arbor", label: "Arbor Park, Newcastle", note: "Face-brick house.", lat: -27.7692, lng: 29.9375 },
];
const REFS = {
  andre: [["Thandi M.", 5, "Fixed the kitchen tap the same morning.", "Madadeni"], ["Johan P.", 5, "The geyser drip is gone.", "Section 5"], ["Ayesha K.", 4, "The drain is clear.", "Osizweni"]],
  maya: [["Kagiso R.", 5, "The lounge plug has worked since.", "Osizweni"], ["Lindiwe S.", 5, "She labelled the DB board.", "Arbor Park"], ["Johan P.", 5, "She told me the price first.", "Newcastle"]],
  priya: [["Ayesha K.", 5, "The paint edges are clean.", "Arbor Park"], ["Thandi M.", 5, "Move-out clean, oven included.", "Madadeni"], ["Kagiso R.", 4, "Windows look new.", "Newcastle"]],
  luis: [["Lindiwe S.", 5, "Lawn cut and clippings taken.", "Section 5"], ["Johan P.", 5, "The TV is level.", "Newcastle"], ["Ayesha K.", 4, "The hedge looks sharp.", "Osizweni"]],
};
const COPY = {
  en: ["A pro at your house.", "Madadeni and Newcastle. ID and proof of address are checked before anyone comes inside.", "What do you need?"],
  zu: ["Umsebenzi ekhaya lakho.", "EMadadeni naseNewcastle. I-ID nekheli kuhlolwa kuqala.", "Udingani?"],
  af: ["'n Vakman by jou huis.", "Net Madadeni en Newcastle. ID en adres word nagegaan.", "Wat het jy nodig?"],
};

const blank = () => ({
  account: null, lastAccount: null, tab: "home", mode: "book", lang: "en",
  serviceId: "leak", size: "standard", when: "now", repeat: "once",
  addressId: "madadeni", places: [], tender: "cash", promo: "", plus: false,
  family: [], billTo: "", idLast4: "", supportNote: "", phase: "compose",
  crewId: null, progress: 0, rating: 5, note: "", tipRate: 0.15, history: [],
  worker: null, workPhase: "offline", offer: null, cards: [], page: "root",
  gate: "start", sent: "",
});
let saved = {};
try { saved = JSON.parse(localStorage.getItem("grove-vscode") || "{}"); } catch (e) { saved = {}; }
let state = Object.assign(blank(), saved);
state.booted = false;

const SUPABASE_URL = "https://ixjdhwujbqxmyskfcbwl.supabase.co";
const SUPABASE_KEY = "sb_publishable_W_YOWujZqCZxMi4A-vBh8A_i2m0LM8q";
const sb = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
function e164(d) { return "+27" + String(d).slice(1); }
let map;
let tick;

function save() { localStorage.setItem("grove-vscode", JSON.stringify(state)); }
function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&" + "amp;")
    .replace(/</g, "&" + "lt;")
    .replace(/>/g, "&" + "gt;")
    .replace(/"/g, "&" + "quot;")
    .replace(/'/g, "&#" + "39;");
}
function money(n) { return "R" + Math.round(n).toLocaleString("en-ZA"); }
function service(id) { return SERVICES.find((s) => s[0] === (id || state.serviceId)) || SERVICES[0]; }
function crew(id) { return CREWS.find((c) => c.id === id) || CREWS[0]; }
function place() {
  return state.places.find((p) => p.id === state.addressId) || PLACES.find((p) => p.id === state.addressId) || PLACES[0];
}
function promoOff(code) { const k = String(code || "").toUpperCase(); return k === "MADADENI" ? 30 : k === "GROVE27" ? 20 : 0; }
function quote(person) {
  const base = service()[4];
  const size = state.size === "small" ? 0.82 : state.size === "large" ? 1.45 : 1;
  const when = state.when === "afternoon" ? 0.94 : state.when === "tomorrow" ? 0.88 : 1;
  const repeat = state.repeat === "weekly" ? 0.92 : 1;
  const labor = Math.round(base * size * when * repeat);
  const travel = Math.round(45 + (person ? person.eta : 8) * 12);
  const fee = Math.max(35, Math.round((labor + travel) * 0.1));
  const tip = Math.round((labor + travel + fee) * state.tipRate);
  const off = promoOff(state.promo);
  const sub = labor + travel + fee;
  return { labor, travel, fee, tip, off, total: Math.max(0, sub + tip - off), sub };
}
function split(q) {
  const job = q.labor + q.travel;
  const commission = Math.round(job * 0.18);
  return { commission, keep: job - commission };
}
function crewsFor() {
  const trade = service()[1];
  const list = CREWS.filter((c) => c.trades.includes(trade));
  return (list.length ? list : CREWS).slice().sort((a, b) => a.eta - b.eta);
}
function shownRating(person) {
  const mine = state.history.filter((h) => h.crewId === person.id).map((h) => h.rating);
  if (!mine.length) return person.rating;
  const sum = person.rating * person.jobs + mine.reduce((a, b) => a + b, 0);
  return sum / (person.jobs + mine.length);
}
function phoneOk(d) { return /^0[6-8]\d{8}$/.test(d); }
function formatPhone(raw) {
  const d = String(raw || "").replace(/\D/g, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return d.slice(0, 3) + " " + d.slice(3);
  return d.slice(0, 3) + " " + d.slice(3, 6) + " " + d.slice(6);
}
function saIdOk(raw) {
  if (!/^\d{13}$/.test(raw)) return false;
  const month = Number(raw.slice(2, 4));
  const day = Number(raw.slice(4, 6));
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  if (raw[10] !== "0" && raw[10] !== "1") return false;
  let sum = 0; let alt = false;
  for (let i = raw.length - 1; i >= 0; i--) {
    let n = raw.charCodeAt(i) - 48;
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n; alt = !alt;
  }
  return sum % 10 === 0;
}
function luhn(raw) {
  const d = raw.replace(/\D/g, "");
  if (d.length < 13) return false;
  let sum = 0; let alt = false;
  for (let i = d.length - 1; i >= 0; i--) {
    let n = d.charCodeAt(i) - 48;
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n; alt = !alt;
  }
  return sum % 10 === 0;
}
function first(name) { return String(name || "").split(" ")[0]; }
function stars(n) { return "★★★★★".slice(0, Math.round(n)) + "☆☆☆☆☆".slice(Math.round(n)); }

function render() {
  const app = document.getElementById("app");
  if (!state.booted) {
    app.innerHTML = `<div class="phone"><div class="splash"><div><h1>Grove</h1><p>Madadeni · Newcastle</p></div><div class="bar"><i></i></div></div></div>`;
    return;
  }
  if (!state.account) {
    app.innerHTML = `<div class="phone"><div class="gate">${gate()}</div></div>`;
    return;
  }
  const body = state.tab === "home" ? (state.mode === "work" ? workView() : homeView()) : state.tab === "activity" ? activityView() : accountView();
  app.innerHTML = `<div class="phone">${body}<nav class="nav">
    <button data-act="tab" data-tab="home" class="${state.tab === "home" ? "on" : ""}">Home</button>
    <button data-act="tab" data-tab="activity" class="${state.tab === "activity" ? "on" : ""}">Activity</button>
    <button data-act="tab" data-tab="account" class="${state.tab === "account" ? "on" : ""}">Account</button>
  </nav></div>`;
  if (state.tab === "home" && state.mode === "book") mountMap();
}

function gate() {
  const last = state.lastAccount;
  if (state.gate === "mobile") return `<button class="back" data-act="gate" data-gate="start">Back</button><h1>Your number</h1><p class="muted">We will text you a 6-digit code.</p><form data-form="mobile" class="stack"><div class="two"><div class="field" style="display:grid;place-items:center;font-weight:700">+27</div><input class="field" name="phone" inputmode="tel" placeholder="082 555 0142" /></div><p class="warn" id="err"></p><button class="primary">Next</button></form>`;
  if (state.gate === "code") return `<button class="back" data-act="gate" data-gate="mobile">Back</button><h1>Enter the code</h1><p class="muted">We texted a code to ${esc(formatPhone(state.phoneDraft))}.</p><form data-form="code" class="stack"><input class="field" name="code" inputmode="numeric" maxlength="6" style="text-align:center;font-size:28px;letter-spacing:.4em" /><p class="warn" id="err"></p><button class="primary">Continue</button></form>`;
  if (state.gate === "mail") return `<button class="back" data-act="gate" data-gate="start">Back</button><h1>Which email?</h1><div class="stack"><button class="choice" data-act="provider" data-provider="gmail">Gmail <small>name@gmail.com</small></button><button class="choice" data-act="provider" data-provider="outlook">Outlook <small>name@outlook.com</small></button><button class="choice" data-act="provider" data-provider="icloud">iCloud <small>name@icloud.com</small></button><button class="choice" data-act="provider" data-provider="email">Another email <small>Any address</small></button></div>`;
  if (state.gate === "details") {
    const mobile = state.provider === "mobile";
    return `<button class="back" data-act="gate" data-gate="${mobile ? "code" : "mail"}">Back</button><h1>Your name</h1><form data-form="details" class="stack"><input class="field" name="name" placeholder="Thabo Nkosana" />${mobile ? "" : `<input class="field" name="email" type="email" placeholder="Email" /><input class="field" name="password" type="password" placeholder="Password, 8 characters" /><p class="note">The password is checked and not saved.</p>`}<p class="warn" id="err"></p><button class="ink">Continue</button></form>`;
  }
  if (state.gate === "find") return `<button class="back" data-act="gate" data-gate="start">Back</button><h1>Find my account</h1><p class="muted">Use the email or number last saved on this phone.</p><form data-form="find" class="stack"><input class="field" name="query" placeholder="Email or 082 number" /><p class="warn" id="err"></p><button class="ink">Look up</button></form>`;
  return `<p class="brand">Grove</p><h1>A skilled person, at your house.</h1><p class="muted">Madadeni and Newcastle.</p><div class="stack">${last ? `<button class="choice" data-act="restore"><span>Continue as ${esc(first(last.name))}<small>${esc(last.email || formatPhone(last.phone))}</small></span></button>` : ""}<button class="choice" data-act="gate" data-gate="mobile">Continue with your number</button><button class="choice" data-act="gate" data-gate="mail">Continue with email</button><button class="back" data-act="gate" data-gate="find" style="margin-top:12px">Find my account</button></div>`;
}

function homeView() {
  const t = COPY[state.lang] || COPY.en;
  const here = place();
  const nearest = crewsFor()[0];
  const q = quote(nearest);
  if (state.phase === "matching") return sheet(`<h2>Finding a pro</h2><p class="muted">Checking registered pros around ${esc(here.label)}.</p>`);
  if (state.phase === "choose") {
    const cards = crewsFor().map((person, index) => {
      const price = quote(person);
      const refs = (REFS[person.id] || []).length + state.history.filter((h) => h.crewId === person.id).length;
      return `<article class="pro"><button class="person" data-act="profile" data-id="${person.id}"><span class="avatar" style="background:${person.color}">${esc(first(person.name)[0])}</span><span><b>${esc(person.name)}</b> ${index === 0 ? `<span class="note">Closest</span>` : ""}<small class="note">${stars(shownRating(person))} ${shownRating(person).toFixed(2)} · ${refs} references</small><small class="note">${person.eta} min · ${esc(person.vehicle)}</small><small class="trust">ID checked · lives in ${esc(person.home)}</small></span></button><button class="primary" data-act="request" data-id="${person.id}"><span style="display:flex;justify-content:space-between;padding:0 16px"><span>Request ${esc(first(person.name))}</span><span>${money(price.sub - price.off)}</span></span></button></article>`;
    }).join("");
    return sheet(`<button class="back" data-act="phase" data-phase="compose">Edit request</button><h2>Pros nearby</h2><p class="muted">${esc(service()[2])}</p>${cards}`);
  }
  if (state.phase === "profile") {
    const person = crew(state.crewId);
    const mine = state.history.filter((h) => h.crewId === person.id);
    const refs = [...(REFS[person.id] || []), ...mine.map((h) => ["You", h.rating, h.note || "Rated after the job.", "Your house"])];
    return sheet(`<button class="back" data-act="phase" data-phase="choose">Back</button><div class="person"><span class="avatar" style="background:${person.color}">${esc(first(person.name)[0])}</span><span><h2>${esc(person.name)}</h2><p class="note">${stars(shownRating(person))} ${shownRating(person).toFixed(2)} · ${esc(person.vehicle)} · ${esc(person.plate)}</p><p class="trust">ID checked · lives in ${esc(person.home)}</p></span></div><button class="primary" data-act="request" data-id="${person.id}" style="margin-top:12px">Request ${esc(first(person.name))}</button><h3 style="margin-top:16px">References</h3>${refs.map((r) => `<div class="card" style="margin-top:8px"><b>${esc(r[0])}</b> ${stars(r[1])}<p class="note">${esc(r[2])}</p><p class="note">${esc(r[3])}</p></div>`).join("")}`);
  }
  if (state.phase === "enroute" || state.phase === "working") {
    const person = crew(state.crewId);
    const tasks = service()[5];
    const done = state.phase === "working" ? tasks.length : 0;
    const mins = Math.max(1, Math.round(person.eta * (1 - state.progress)));
    const text = encodeURIComponent(`Grove is sending ${person.name} to ${here.label}. ${person.vehicle}, ${person.plate}. Lives in ${person.home}. ID checked. About ${mins} min away.`);
    return sheet(`<p class="trust">${state.phase === "enroute" ? mins + " min away" : "At the house"}</p><h2>${esc(first(person.name))} · ${esc(service()[2])}</h2><p class="note">${esc(person.vehicle)} · ${esc(person.plate)} · ${esc(person.home)}</p><ul class="checklist">${tasks.map((task, i) => `<li>${i < done ? "✓" : "•"} ${esc(task)}</li>`).join("")}</ul><div class="stack"><a class="ghost" style="display:grid;place-items:center;text-decoration:none;border-radius:999px" target="_blank" href="https://wa.me/?text=${text}">Tell someone who's coming</a><a class="ink" style="display:grid;place-items:center;text-decoration:none" target="_blank" href="https://www.google.com/maps/dir/?api=1&destination=${here.lat},${here.lng}&travelmode=driving">Navigate in Google Maps</a>${state.phase === "enroute" ? `<button class="primary" data-act="phase" data-phase="working">They have arrived</button>` : `<button class="primary" data-act="phase" data-phase="pay">Job done</button>`}<button class="back" data-act="cancel">Cancel</button></div>`);
  }
  if (state.phase === "pay") {
    const person = crew(state.crewId);
    const q = quote(person);
    const s = split(q);
    return sheet(`<h2>Pay ${esc(first(person.name))}</h2>${payChoices()}<div class="payrow"><span>Labour</span><span>${money(q.labor)}</span></div><div class="payrow"><span>Travel</span><span>${money(q.travel)}</span></div><div class="payrow"><span>Fee</span><span>${money(q.fee)}</span></div><div class="payrow"><span>Tip</span><span>${money(q.tip)}</span></div>${q.off ? `<div class="payrow"><span>Promo</span><span>-${money(q.off)}</span></div>` : ""}<div class="sum"><span>Total</span><span>${money(q.total)}</span></div><p class="note">${esc(first(person.name))} keeps ${money(s.keep + q.tip)}. Grove's 18% is ${money(s.commission)}. No bank is charged on this trial.</p><p class="label">Tip</p><div class="grid3">${[0, 0.1, 0.15, 0.2].map((n) => `<button class="seg ${state.tipRate === n ? "on" : ""}" data-act="tip" data-tip="${n}">${n === 0 ? "None" : Math.round(n * 100) + "%"}</button>`).join("")}</div><button class="primary" data-act="paynow">Pay ${money(q.total)}</button>`);
  }
  if (state.phase === "receipt") {
    const last = state.history[0];
    return sheet(`<h2>Paid</h2><p class="muted">${esc(last.ref)} · ${money(last.total)}</p><p class="note">${esc(crew(last.crewId).name)} finished ${esc(service(last.serviceId)[2])}.</p><div class="stars">${[1, 2, 3, 4, 5].map((n) => `<button data-act="rate" data-rate="${n}" class="${n <= state.rating ? "on" : ""}">★</button>`).join("")}</div><textarea class="field" id="review" placeholder="Short reference"></textarea><button class="primary" style="margin-top:10px" data-act="save-review">Save stars</button><button class="ghost" data-act="again">Book another</button>`);
  }
  const jobs = SERVICES.filter((item) => item[1] === service()[1]);
  return `<div class="home"><div class="mapwrap"><div id="map"></div><div class="mark"><b>G</b> Grove</div><a class="gbtn" target="_blank" href="https://www.google.com/maps/search/?api=1&query=${here.lat},${here.lng}">Open in Google Maps</a></div><div class="sheet"><div class="handle"></div><h2>${esc(t[0])}</h2><p class="note">${esc(first(nearest.name))} can reach ${esc(here.label.split(",")[0])} in ${nearest.eta} min.</p><p class="trust">${esc(t[1])}</p><button class="choice addr" data-act="phase" data-phase="places"><span class="dot">📍</span><span><b>${esc(here.label)}</b><small>${state.located ? esc(here.note) : "Use your location for the real house"}</small></span></button><button class="choice" data-act="phase" data-phase="paymethod" style="margin-top:8px"><span>Pay with ${esc(state.tender)}</span><small>${state.promo ? state.promo + " is on" : "Cash, card, EFT, PayFast, Ozow"}</small></button><p class="label">${esc(t[2])}</p><div class="grid3">${TRADES.map(([id, name]) => `<button class="tile ${service()[1] === id ? "on" : ""}" data-act="trade" data-trade="${id}">${esc(name)}</button>`).join("")}</div><p class="label">The job</p><div class="hscroll">${jobs.map((item) => `<button class="tile ${state.serviceId === item[0] ? "on" : ""}" data-act="service" data-service="${item[0]}">${esc(item[2])}<small>${esc(item[3])}</small></button>`).join("")}</div><p class="label">How big</p><div class="grid3">${[["small", "Small", "Quick"], ["standard", "Standard", "Typical"], ["large", "Big", "Larger"]].map(([id, name, hint]) => `<button class="seg ${state.size === id ? "on" : ""}" data-act="size" data-size="${id}">${name}<small>${hint}</small></button>`).join("")}</div><p class="label">When</p><div class="grid3">${[["now", "Now", "Next pro"], ["afternoon", "Later", "After 2"], ["tomorrow", "Tomorrow", "Morning"]].map(([id, name, hint]) => `<button class="seg ${state.when === id ? "on" : ""}" data-act="when" data-when="${id}">${name}<small>${hint}</small></button>`).join("")}</div><p class="label">How often</p><div class="grid3" style="grid-template-columns:1fr 1fr">${[["once", "Once", "This visit"], ["weekly", "Every week", "8% off"]].map(([id, name, hint]) => `<button class="seg ${state.repeat === id ? "on" : ""}" data-act="repeat" data-repeat="${id}">${name}<small>${hint}</small></button>`).join("")}</div><p class="note">About ${Math.round(50 * (state.size === "large" ? 1.45 : state.size === "small" ? 0.82 : 1))} min on site, plus the drive.</p><div class="cta"><button class="primary" data-act="see">See pros · from ${money(q.sub - q.off)}</button></div></div></div>`;
}

function sheet(inner) {
  const here = place();
  return `<div class="home"><div class="mapwrap"><div id="map"></div><a class="gbtn" target="_blank" href="https://www.google.com/maps/dir/?api=1&destination=${here.lat},${here.lng}&travelmode=driving">Open in Google Maps</a></div><div class="sheet"><div class="handle"></div>${inner}</div></div>`;
}

function payChoices() {
  return `<div class="grid3" style="grid-template-columns:1fr 1fr">${["cash", "card", "eft", "payfast", "ozow"].map((id) => `<button class="seg ${state.tender === id ? "on" : ""}" data-act="tender" data-tender="${id}">${id === "payfast" ? "PayFast" : id === "ozow" ? "Ozow" : id === "eft" ? "EFT" : id[0].toUpperCase() + id.slice(1)}</button>`).join("")}</div>${state.tender === "card" ? `<form data-form="card" class="stack"><input class="field" name="pan" inputmode="numeric" placeholder="Card number" /><input class="field" name="exp" placeholder="MM/YY" /><p class="warn" id="err"></p><button class="ghost">Save card</button></form>${state.cards[0] ? `<p class="note">Card •••• ${esc(state.cards[0].last4)}</p>` : ""}` : `<p class="note">A bank is charged only after a PayFast or Ozow merchant account is connected.</p>`}`;
}

function activityView() {
  const rows = state.history.length ? state.history.map((h) => `<div class="line"><span>${esc(service(h.serviceId)[2])}<small>${esc(crew(h.crewId).name)} · ${stars(h.rating)}</small></span><b>${money(h.total)}</b></div>`).join("") : `<p class="pad muted" style="margin-top:16px">Nothing yet. A finished visit shows the pro, the price, and your stars.</p>`;
  return `<div class="page"><h1>Activity</h1><p class="muted">Jobs you have paid for on this phone.</p>${rows}</div>`;
}

function accountView() {
  const a = state.account;
  if (state.page === "profile") return page(`<h2>Profile</h2><form data-form="profile" class="stack"><input class="field" name="name" value="${esc(a.name)}" /><input class="field" name="phone" value="${esc(formatPhone(a.phone))}" /><input class="field" name="email" value="${esc(a.email)}" placeholder="Email, optional" /><p class="warn" id="err"></p><button class="ink">Save</button></form><form data-form="id" class="stack"><input class="field" name="id" inputmode="numeric" maxlength="13" placeholder="SA ID, 13 digits" /><button class="ghost">Check ID</button><p class="note">${state.idLast4 ? "ID ending " + esc(state.idLast4) + " is saved. A person has not confirmed it yet." : "Only the last 4 digits stay on this phone."}</p><p class="warn" id="err2"></p></form>`);
  if (state.page === "pay") return page(`<h2>How do you want to pay?</h2><p class="muted">Pick one. Set up later leaves it on cash.</p>${payChoices()}<button class="ghost" data-act="later">Set up later</button>`);
  if (state.page === "support") return page(`<h2>Support</h2><p class="muted">This note stays on the phone. Nobody at Grove reads it until a real desk is open.</p><form data-form="support" class="stack"><textarea class="field" name="note">${esc(state.supportNote)}</textarea><button class="ink">Save note</button></form><a class="ghost" style="display:grid;place-items:center;text-decoration:none;margin-top:8px" href="tel:10111">Emergency? Call 10111</a>`);
  if (state.page === "safety") return page(`<h2>Safety</h2><div class="card">A pro cannot go online until their ID, skill, home address, and proof of address are on the Madadeni desk.</div><div class="card" style="margin-top:8px">On a live visit, send who is coming on WhatsApp. It includes the name, bakkie, and plate.</div><div class="card" style="margin-top:8px">If you feel unsafe, step outside and call 10111. Grove cannot send the police.</div>`);
  if (state.page === "places") return page(`<h2>Saved places</h2>${[...state.places, ...PLACES].slice(0, 8).map((p) => `<button class="line" data-act="pick-place" data-id="${esc(p.id)}"><span>${esc(p.label)}<small>${esc(p.note || "")}</small></span></button>`).join("")}<button class="primary" data-act="gps">Use my location</button><p class="warn" id="err"></p>`);
  if (state.page === "settings") return page(`<h2>Settings</h2><div class="grid3">${[["en", "English"], ["zu", "isiZulu"], ["af", "Afrikaans"]].map(([id, name]) => `<button class="seg ${state.lang === id ? "on" : ""}" data-act="lang" data-lang="${id}">${name}</button>`).join("")}</div><p class="note">Google Maps key, same map Uber and Bolt use. Leave blank to keep the street map and open Google for directions.</p><form data-form="gkey" class="stack"><input class="field" name="key" placeholder="Maps JavaScript API key" /><button class="ink">Save key</button></form>`);
  if (state.page === "plus") return page(`<h2>Grove Plus</h2><p class="muted">Pros see a Plus home first. The R49 month is not charged on this trial.</p><button class="primary" data-act="plus">${state.plus ? "Turn Plus off" : "Turn Plus on"}</button>`);
  if (state.page === "promos") return page(`<h2>Promotions</h2><p class="muted">${state.promo ? state.promo + " takes R" + promoOff(state.promo) + " off." : "MADADENI is R30 off. GROVE27 is R20 off."}</p><form data-form="promo" class="stack"><input class="field" name="code" value="${esc(state.promo)}" placeholder="Code" /><p class="warn" id="err"></p><button class="ink">Apply</button></form>`);
  if (state.page === "family") return page(`<h2>Family</h2><p class="muted">They can ask you to book. Payment still happens on this phone.</p>${state.family.map((p) => `<div class="line"><span>${esc(p.name)}<small>${esc(formatPhone(p.phone))}</small></span><button data-act="drop-kin" data-id="${p.id}">Remove</button></div>`).join("")}<form data-form="family" class="stack"><input class="field" name="name" placeholder="Name and surname" /><input class="field" name="phone" placeholder="082 555 0142" /><p class="warn" id="err"></p><button class="ink">Add</button></form>`);
  if (state.page === "workprofile") return page(`<h2>Work profile</h2><p class="muted">The business name is stored. The receipt still shows the house.</p><form data-form="bill" class="stack"><input class="field" name="bill" value="${esc(state.billTo)}" placeholder="Business name" /><button class="ink">Save</button></form>`);
  return `<div class="page cream"><div class="page" style="padding-bottom:8px"><h1>Account</h1><p style="font-size:20px;font-weight:750;margin-top:8px">${esc(a.name)}</p><p class="note">${esc(a.email || formatPhone(a.phone))}${state.plus ? " · Plus" : ""}</p>${state.idLast4 ? "" : `<button class="choice" data-act="page" data-page="profile" style="margin-top:12px"><span>Safer visits start with your name<small style="color:#1c7a48">Check your ID</small></span></button>`}</div><div class="block">${row("Profile", "profile")}${row("Payment", "pay")}${row("Support", "support")}${row("Safety", "safety")}${row("Saved places", "places")}${row("Settings", "settings")}</div><div class="block">${row("Grove Plus", "plus")}${row("Promotions", "promos")}${row("Family", "family")}${row("Work profile", "workprofile")}<button class="line" data-act="earn"><span>Earn with Grove<small>Register and take jobs nearby</small></span></button></div><div class="pad"><button class="ghost" data-act="signout">Sign out</button><p class="note" style="text-align:center;margin-top:14px">Grove 1.3 · Madadeni</p></div></div>`;
}

function row(label, page) { return `<button class="line" data-act="page" data-page="${page}"><span>${label}</span><span>›</span></button>`; }
function page(inner) { return `<div class="page"><button class="back" data-act="page" data-page="root">Account</button>${inner}</div>`; }

function workView() {
  const w = state.worker;
  if (!w) return `<div class="page"><button class="back" data-act="book">Booking</button><h2>Work on Grove</h2><p class="muted">Register your ID, skills, home, and proof of address before you can go online.</p><form data-form="worker" class="stack"><input class="field" name="name" placeholder="Name and surname" /><input class="field" name="id" inputmode="numeric" maxlength="13" placeholder="SA ID" /><input class="field" name="phone" placeholder="082 number" /><select class="field" name="trade">${TRADES.map(([id, name]) => `<option value="${id}">${esc(name)}</option>`).join("")}</select><input class="field" name="street" placeholder="Street" /><select class="field" name="suburb">${["Madadeni", "Section 1, Madadeni", "Section 3, Madadeni", "Section 5, Madadeni", "Osizweni", "Newcastle", "Arbor Park", "Hutten Heights", "Fernwood", "Lennoxton"].map((s) => `<option>${esc(s)}</option>`).join("")}</select><select class="field" name="proof"><option value="bill">Municipal bill</option><option value="bank">Bank statement</option><option value="lease">Lease</option></select><input class="field" name="file" placeholder="Proof file name" /><p class="warn" id="err"></p><button class="ink">Submit to the Madadeni desk</button></form></div>`;
  if (w.status !== "approved") return `<div class="page"><button class="back" data-act="book">Booking</button><h2>${w.status === "rejected" ? "Not approved" : "Waiting for the Madadeni desk"}</h2><p class="muted">${esc(w.name)} · ID •••• ${esc(w.idLast4)} · ${esc(w.suburb)} · ${esc(w.proof)}</p><p class="note">This decision stays on this phone. Approve only after you have looked at the ID and the proof.</p><button class="primary" data-act="approve">Approve for Madadeni homes</button><button class="ghost" data-act="reject">Reject</button></div>`;
  if (state.workPhase === "offer" && state.offer) {
    const o = state.offer;
    return `<div class="page"><h2>New job</h2><p>${esc(o.customer)} · ${esc(o.service)} · ${esc(o.place)}</p><div class="payrow"><span>Job</span><span>${money(o.gross)}</span></div><div class="payrow"><span>Grove 18%</span><span>${money(o.commission)}</span></div><div class="sum"><span>You keep</span><span>${money(o.keep)}</span></div><p class="note">Tip is extra and is all yours. Same-day payout is the keep plus the tip, once payments are live.</p><button class="primary" data-act="accept">Accept</button><button class="ghost" data-act="decline">Decline</button></div>`;
  }
  if (state.workPhase === "enroute" || state.workPhase === "working") return `<div class="page"><h2>${state.workPhase === "enroute" ? "Driving" : "Working"}</h2><p class="muted">${esc(state.offer.place)}</p><button class="primary" data-act="${state.workPhase === "enroute" ? "startjob" : "finishjob"}">${state.workPhase === "enroute" ? "Start the work" : "Finish"}</button></div>`;
  if (state.workPhase === "paid") return `<div class="page"><h2>Paid</h2><p class="muted">You keep ${money(state.offer.keep)}. Grove took ${money(state.offer.commission)}.</p><button class="primary" data-act="stay">Stay online</button></div>`;
  return `<div class="page"><button class="back" data-act="book">Booking</button><h2>${state.workPhase === "waiting" ? "You're online" : "Ready"}</h2><p class="muted">${esc(w.name)} · ${esc(w.suburb)}</p>${state.workPhase === "waiting" ? `<button class="primary" data-act="offer">Show a nearby job</button><button class="ghost" data-act="offline">Go offline</button>` : `<button class="primary" data-act="online">Go online</button>`}</div>`;
}

function mountMap() {
  const here = place();
  const node = document.getElementById("map");
  if (!node || typeof L === "undefined") return;
  if (map) { map.remove(); map = null; }
  map = L.map(node, { zoomControl: false, attributionControl: true }).setView([here.lat, here.lng], 15);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap" }).addTo(map);
  L.circleMarker([here.lat, here.lng], { radius: 10, color: "#fffdf8", weight: 2, fillColor: "#c2582d", fillOpacity: 1 }).addTo(map);
  if (state.phase === "enroute" && state.crewId) {
    const person = crew(state.crewId);
    const lat = here.lat - 0.012 * (1 - state.progress);
    const lng = here.lng - 0.012 * (1 - state.progress);
    L.polyline([[lat, lng], [here.lat, here.lng]], { color: "#1c7a48", weight: 4 }).addTo(map);
    L.circleMarker([lat, lng], { radius: 8, color: "#fffdf8", weight: 2, fillColor: "#1c7a48", fillOpacity: 1 }).addTo(map);
  }
  setTimeout(() => map && map.invalidateSize(), 60);
}

function signIn(account) {
  state.account = account;
  state.lastAccount = account;
  state.tab = "home";
  state.gate = "start";
  save();
  render();
}
function emailOk(value, provider) {
  const email = value.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false;
  if (provider === "gmail") return email.endsWith("@gmail.com");
  if (provider === "outlook") return /@(outlook|hotmail|live)\.com$/.test(email);
  if (provider === "icloud") return /@(icloud|me)\.com$/.test(email);
  return true;
}
function say(id, text) { const n = document.getElementById(id); if (n) n.textContent = text; }

document.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-act]");
  if (!btn) return;
  const act = btn.dataset.act;
  if (act === "gate") { state.gate = btn.dataset.gate; render(); return; }
  if (act === "provider") { state.provider = btn.dataset.provider; state.gate = "details"; render(); return; }
  if (act === "restore" && state.lastAccount) { signIn(state.lastAccount); return; }
  if (act === "tab") { state.tab = btn.dataset.tab; state.page = "root"; save(); render(); return; }
  if (act === "page") { state.page = btn.dataset.page; render(); return; }
  if (act === "signout") { if (sb) sb.auth.signOut(); state.lastAccount = state.account && state.account.provider === "mobile" ? null : state.account; state.account = null; state.gate = "start"; save(); render(); return; }
  if (act === "trade") { state.serviceId = SERVICES.find((s) => s[1] === btn.dataset.trade)[0]; save(); render(); return; }
  if (act === "service") { state.serviceId = btn.dataset.service; save(); render(); return; }
  if (act === "size") { state.size = btn.dataset.size; save(); render(); return; }
  if (act === "when") { state.when = btn.dataset.when; save(); render(); return; }
  if (act === "repeat") { state.repeat = btn.dataset.repeat; save(); render(); return; }
  if (act === "tip") { state.tipRate = Number(btn.dataset.tip); render(); return; }
  if (act === "tender") { state.tender = btn.dataset.tender; save(); render(); return; }
  if (act === "lang") { state.lang = btn.dataset.lang; save(); render(); return; }
  if (act === "plus") { state.plus = !state.plus; save(); render(); return; }
  if (act === "later") { state.tender = "cash"; state.page = "root"; save(); render(); return; }
  if (act === "phase") {
    if (btn.dataset.phase === "paymethod") { state.tab = "account"; state.page = "pay"; save(); render(); return; }
    state.phase = btn.dataset.phase;
    if (state.phase === "places") { state.tab = "account"; state.page = "places"; }
    save(); render(); return;
  }
  if (act === "see") { state.phase = "matching"; render(); setTimeout(() => { state.phase = "choose"; render(); }, 900); return; }
  if (act === "profile") { state.crewId = btn.dataset.id; state.phase = "profile"; render(); return; }
  if (act === "request") { state.crewId = btn.dataset.id; state.phase = "enroute"; state.progress = 0; save(); render(); startTrip(); return; }
  if (act === "cancel") { stopTrip(); state.phase = "compose"; state.crewId = null; save(); render(); return; }
  if (act === "paynow") { pay(); return; }
  if (act === "rate") { state.rating = Number(btn.dataset.rate); render(); return; }
  if (act === "save-review") {
    const text = document.getElementById("review");
    if (state.history[0]) state.history[0].note = text ? text.value.slice(0, 180) : "";
    if (state.history[0]) state.history[0].rating = state.rating;
    save(); render(); return;
  }
  if (act === "again") { state.phase = "compose"; state.crewId = null; state.rating = 5; save(); render(); return; }
  if (act === "pick-place") { state.addressId = btn.dataset.id; state.tab = "home"; state.phase = "compose"; state.page = "root"; save(); render(); return; }
  if (act === "gps") { locate(); return; }
  if (act === "drop-kin") { state.family = state.family.filter((p) => p.id !== btn.dataset.id); save(); render(); return; }
  if (act === "earn") { state.mode = "work"; state.tab = "home"; save(); render(); return; }
  if (act === "book") { state.mode = "book"; save(); render(); return; }
  if (act === "approve") { state.worker.status = "approved"; save(); render(); return; }
  if (act === "reject") { state.worker.status = "rejected"; save(); render(); return; }
  if (act === "online") { state.workPhase = "waiting"; save(); render(); return; }
  if (act === "offline") { state.workPhase = "offline"; state.offer = null; save(); render(); return; }
  if (act === "offer") {
    const item = SERVICES[Math.floor(Math.random() * SERVICES.length)];
    const spot = PLACES[Math.floor(Math.random() * PLACES.length)];
    const labor = item[4]; const travel = 90; const commission = Math.round((labor + travel) * 0.18);
    state.offer = { customer: ["Thandi M.", "Johan P.", "Ayesha K.", "Kagiso R.", "Lindiwe S."][Math.floor(Math.random() * 5)], service: item[2], place: spot.label, gross: labor + travel, commission, keep: labor + travel - commission };
    state.workPhase = "offer"; save(); render(); return;
  }
  if (act === "accept") { state.workPhase = "enroute"; save(); render(); return; }
  if (act === "decline") { state.workPhase = "waiting"; state.offer = null; save(); render(); return; }
  if (act === "startjob") { state.workPhase = "working"; save(); render(); return; }
  if (act === "finishjob") { state.workPhase = "paid"; save(); render(); return; }
  if (act === "stay") { state.workPhase = "waiting"; state.offer = null; save(); render(); return; }
});

document.addEventListener("submit", (event) => {
  const form = event.target.closest("form");
  if (!form) return;
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const kind = form.dataset.form;
  if (kind === "mobile") {
    const digits = String(data.phone || "").replace(/\D/g, "");
    if (!phoneOk(digits)) return say("err", "Use a South African number, like 082 555 0142.");
    if (!sb) return say("err", "Cannot reach the login service. Check your internet.");
    state.phoneDraft = digits;
    say("err", "Sending your code...");
    sb.auth.signInWithOtp({ phone: e164(digits) }).then(({ error }) => {
      if (error) return say("err", "Could not send the code: " + error.message);
      state.gate = "code";
      render();
    });
    return;
  }
  if (kind === "code") {
    const token = String(data.code || "").replace(/\D/g, "");
    if (token.length !== 6) return say("err", "Enter the 6-digit code.");
    say("err", "Checking...");
    sb.auth.verifyOtp({ phone: e164(state.phoneDraft), token, type: "sms" }).then(({ data: res, error }) => {
      if (error) return say("err", "That code is wrong or has expired.");
      state.provider = "mobile";
      const known = res && res.user && res.user.user_metadata && res.user.user_metadata.name;
      if (known) return signIn({ name: known, email: "", phone: state.phoneDraft, provider: "mobile" });
      state.gate = "details";
      render();
    });
    return;
  }
  if (kind === "details") {
    const name = String(data.name || "").trim();
    if (name.length < 2) return say("err", "Enter your name.");
    if (state.provider !== "mobile") {
      if (!emailOk(String(data.email || ""), state.provider)) return say("err", "Check that email.");
      if (String(data.password || "").length < 8) return say("err", "Use at least 8 characters.");
    }
    if (state.provider === "mobile" && sb) sb.auth.updateUser({ data: { name } });
    signIn({ name, email: state.provider === "mobile" ? "" : String(data.email).trim().toLowerCase(), phone: state.phoneDraft || "", provider: state.provider || "email" });
    return;
  }
  if (kind === "find") {
    const q = String(data.query || "").trim().toLowerCase().replace(/\s/g, "");
    const last = state.lastAccount;
    const phone = (last && last.phone || "").replace(/\D/g, "");
    const digits = q.replace(/\D/g, "");
    if (!last || (last.email !== q && digits !== phone)) return say("err", "No saved account on this phone matches that.");
    signIn(last);
    return;
  }
  if (kind === "card") {
    const pan = String(data.pan || "").replace(/\D/g, "");
    if (!luhn(pan)) return say("err", "That card number does not check out.");
    if (pan.endsWith("0002")) return say("err", "That card was declined.");
    state.cards = [{ last4: pan.slice(-4) }];
    save(); render(); return;
  }
  if (kind === "profile") {
    const digits = String(data.phone || "").replace(/\D/g, "");
    if (String(data.name || "").trim().length < 2) return say("err", "Enter your name.");
    if (digits && !phoneOk(digits)) return say("err", "Check the cellphone number.");
    state.account = Object.assign({}, state.account, { name: String(data.name).trim(), phone: digits, email: String(data.email || "").trim().toLowerCase() });
    state.lastAccount = state.account;
    save(); render(); return;
  }
  if (kind === "id") {
    const raw = String(data.id || "").replace(/\D/g, "");
    if (!saIdOk(raw)) return say("err2", "That ID number does not check out.");
    state.idLast4 = raw.slice(-4);
    save(); render(); return;
  }
  if (kind === "support") { state.supportNote = String(data.note || "").slice(0, 400); save(); render(); return; }
  if (kind === "promo") {
    const code = String(data.code || "").toUpperCase();
    if (!promoOff(code)) return say("err", "Try MADADENI or GROVE27.");
    state.promo = code; save(); render(); return;
  }
  if (kind === "family") {
    const name = String(data.name || "").trim();
    const digits = String(data.phone || "").replace(/\D/g, "");
    if (name.split(/\s+/).length < 2 || !phoneOk(digits)) return say("err", "Use a name and surname, and a real cellphone.");
    state.family.unshift({ id: String(Date.now()), name, phone: digits });
    save(); render(); return;
  }
  if (kind === "bill") { state.billTo = String(data.bill || "").slice(0, 60); save(); render(); return; }
  if (kind === "gkey") { localStorage.setItem("grove-gmaps-key", String(data.key || "").trim()); render(); return; }
  if (kind === "worker") {
    const raw = String(data.id || "").replace(/\D/g, "");
    const digits = String(data.phone || "").replace(/\D/g, "");
    if (String(data.name || "").trim().split(/\s+/).length < 2) return say("err", "Enter a name and surname.");
    if (!saIdOk(raw)) return say("err", "That ID number does not check out.");
    if (!phoneOk(digits)) return say("err", "Check the cellphone.");
    if (!String(data.street || "").trim() || !String(data.file || "").trim()) return say("err", "Add the street and the proof file name.");
    state.worker = { name: String(data.name).trim(), idLast4: raw.slice(-4), phone: digits, trade: data.trade, street: data.street, suburb: data.suburb, proof: data.proof + ": " + data.file, status: "pending" };
    save(); render();
  }
});

function pay() {
  const person = crew(state.crewId);
  const q = quote(person);
  const s = split(q);
  state.history.unshift({
    id: String(Date.now()), crewId: person.id, serviceId: state.serviceId,
    total: q.total, rating: state.rating, note: "", ref: "GRV-" + Date.now().toString(36).toUpperCase().slice(-6),
    commission: s.commission, keep: s.keep,
  });
  state.phase = "receipt";
  stopTrip();
  save();
  render();
}
function startTrip() {
  stopTrip();
  tick = setInterval(() => {
    if (state.phase !== "enroute") return stopTrip();
    state.progress = Math.min(1, state.progress + 0.08);
    if (state.progress >= 1) { state.phase = "working"; stopTrip(); }
    save(); render();
  }, 1000);
}
function stopTrip() { if (tick) clearInterval(tick); tick = null; }
function locate() {
  if (!navigator.geolocation) return say("err", "This browser has no location.");
  navigator.geolocation.getCurrentPosition((pos) => {
    const lat = pos.coords.latitude;
    const lng = pos.coords.longitude;
    const id = "geo-" + lat.toFixed(4);
    const spot = { id, label: "Your location", note: "From this phone", lat, lng };
    state.places = [spot, ...state.places.filter((p) => p.id !== id)];
    state.addressId = id;
    state.located = true;
    state.tab = "home";
    state.phase = "compose";
    state.page = "root";
    save();
    render();
  }, () => say("err", "Location is off. Pick a saved place."), { enableHighAccuracy: true, maximumAge: 0, timeout: 12000 });
}

if (sb) {
  sb.auth.getSession().then(({ data: res }) => {
    const u = res && res.session && res.session.user;
    if (u && !state.account) {
      const name = u.user_metadata && u.user_metadata.name;
      if (name) {
        state.account = { name, email: "", phone: String(u.phone || "").replace(/^27/, "0"), provider: "mobile" };
        save();
        render();
      }
    }
    if (!u && state.account && state.account.provider === "mobile") {
      state.account = null;
      save();
      render();
    }
  });
}

setTimeout(() => { state.booted = true; render(); }, 3600);
render();
