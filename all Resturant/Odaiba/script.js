/*
  প্রতিটি রেস্টুরেন্টের ডেটা এখানে।
  R(name, status, type, food, area, url, address, note, alcohol)
  - status : certified | listed | options | verify
  - type   : filter-এর জন্য খাবারের ধরন
  - alcohol: true হলে "Serves alcohol" ব্যাজ দেখাবে
  - image  : নাম থেকে নিজে নিজেই তৈরি হয় -> image/sojibo-soba-divercity-tokyo-plaza.jpg
  - url    : official website / Instagram। ফাঁকা থাকলে Google Maps search লিংক খুলবে।
  - address: ঠিকানা, ফোন, সময়
  - note   : কার্ডে ছোট সতর্কতা লাইন
*/
const STATUS = {
  certified: { label: "Certified Halal",         cls: "b-certified" },
  listed:    { label: "Halal Stated by Shop",    cls: "b-listed" },
  options:   { label: "Halal Options Available", cls: "b-options" },
  verify:    { label: "Halal Status to Verify",  cls: "b-verify" }
};

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const R = (name, status, type, food, area, url = "", address = "", note = "", alcohol = false) =>
  ({ name, status, type, food, area, url, address, note, alcohol, image: slug(name) + ".jpg" });

const restaurants = [
  // 1. Certified
  R("Japanese Restaurant SAKURA (Hilton Tokyo Odaiba)", "certified", "Japanese", "Halal Japanese multi-course meals, shokado lunch box", "Hilton Odaiba",
    "", "台場1-9-1 Hilton Tokyo Odaiba · Lunch 11:30–14:30, Dinner 17:30–21:30",
    "Certified by Nippon Asia Halal Association since 2015. The hotel's other Sakura restaurants (tempura, sushi, teppanyaki) are separate, so book the Japanese one."),
  R("SOJIBO Soba (DiverCity Tokyo Plaza)", "certified", "Japanese", "Halal soba noodles and Japanese classics", "DiverCity",
    "", "青海1-1-10 DiverCity Tokyo Plaza · 03-5520-1310 · 11:00–22:00 (last order 21:00)",
    "Halal certified since 2018. Reported to use separate utensils for halal meals. Near the Gundam statue."),
  R("Khazana Daiba (DECKS)", "certified", "Indian", "Indian curry, weekday lunch buffet from about 1,050 yen, vegetarian options", "DECKS",
    "", "台場1-6-1 DECKS Tokyo Beach Seaside Mall 5F · 050-5461-1353 · 11:00–23:00",
    "Described as halal certified (2021 source). Prayer room with a simple wudu area is in DECKS Tokyo Beach."),

  // 2. Shop says halal
  R("Ozgur Kitchen Halal Kebab", "listed", "Kebab", "Halal kebab", "Odaiba",
    "", "",
    "Named in a halal directory guide for Odaiba. Address and hours not confirmed. Check it is still open."),

  // 3. Halal options
  R("Indian Restaurant Mumbai Aqua City Odaiba", "options", "Indian", "Tandoori grill, biryani, seekh kebab, curry", "Aqua City",
    "", "台場1-7-1 Aqua City Odaiba 6F · 03-6457-1566",
    "Halal-friendly, Muslim Friendly sign displayed, but not certified. Wine and cocktails are served. Tabelog lists 050-5594-4354.", true),
  R("THE OVEN Aqua City Odaiba", "options", "Buffet", "American all-you-can-eat buffet with a halal food corner", "Aqua City",
    "", "台場1-7-1 Aqua City Odaiba 6F · Mon–Fri lunch 11:00–16:00, dinner 17:00–23:00",
    "Only the halal corner is halal. Check what is separated and whether alcohol is served."),

  // 4. To verify
  R("Nirvanam Ariake", "verify", "Indian", "South Indian specialty restaurant", "Ariake",
    "", "",
    "Tagged halal on a directory, but no details found. Confirm halal meat."),
  R("Red Lobster Odaiba", "verify", "Seafood", "American seafood chain", "Aqua City",
    "", "台場1-7-1 Aqua City Odaiba 6F · 11:00–23:00",
    "Not halal certified. Directory says it serves pork and alcohol. Only consider plain seafood with staff confirming, at your own judgment.", true)
];

/* ---------- Helpers ---------- */
const mapsLink = r =>
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(`${r.name} ${r.area} Tokyo`);
const linkFor = r => r.url || mapsLink(r);

const state = { q: "", status: "all", food: "all", area: "all", noAlcohol: false };
const $ = id => document.getElementById(id);

/* ---------- Filters ---------- */
const FILTERS = {
  statusFilters: { key: "status", items: [
    ["all", "All"], ["halal", "Certified / Stated Halal"], ["options", "Halal Options"], ["verify", "To Verify"]
  ]},
  foodFilters: { key: "food", items: [["all", "All food"],
    ...["Japanese","Indian","Buffet","Kebab","Seafood"].map(f => [f, f])
  ]},
  areaFilters: { key: "area", items: [["all", "All areas"],
    ...["Aqua City","DECKS","DiverCity","Hilton Odaiba","Odaiba","Ariake"].map(a => [a, a])
  ]}
};

Object.entries(FILTERS).forEach(([id, { key, items }]) => {
  const row = $(id);
  items.forEach(([value, label]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (value === "all" ? " active" : "");
    b.textContent = label;
    b.addEventListener("click", () => {
      state[key] = value;
      row.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === b));
      render();
    });
    row.appendChild(b);
  });
});

// Alcohol toggle
(() => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "chip toggle";
  b.textContent = "Hide places serving alcohol";
  b.setAttribute("aria-pressed", "false");
  b.addEventListener("click", () => {
    state.noAlcohol = !state.noAlcohol;
    b.classList.toggle("active", state.noAlcohol);
    b.setAttribute("aria-pressed", String(state.noAlcohol));
    render();
  });
  $("alcoholFilter").appendChild(b);
})();

$("search").addEventListener("input", e => { state.q = e.target.value.trim().toLowerCase(); render(); });

/* ---------- Copy buttons ---------- */
document.querySelectorAll(".copy-btn").forEach(btn => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = "Copied";
    } catch (e) {
      btn.textContent = "Press Ctrl+C";
    }
    setTimeout(() => (btn.textContent = "Copy"), 1500);
  });
});

/* ---------- Card ---------- */
function placeholder(name) {
  const d = document.createElement("div");
  d.className = "placeholder";
  d.innerHTML = "<b>Halal Food</b><span></span>";
  d.querySelector("span").textContent = name;
  return d;
}

function makeCard(r) {
  const a = document.createElement("a");
  a.className = "card";
  a.href = linkFor(r);
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.setAttribute("aria-label", `${r.name} – open in new tab`);

  const img = document.createElement("img");
  img.className = "card-img";
  img.src = "image/" + r.image;
  img.alt = r.name;
  img.loading = "lazy";
  img.width = 600; img.height = 220;
  img.addEventListener("error", () => img.replaceWith(placeholder(r.name)), { once: true });
  a.appendChild(img);

  const s = STATUS[r.status];
  const body = document.createElement("div");
  body.className = "card-body";
  body.innerHTML =
    `<h2></h2><p class="meta food"></p><p class="meta addr"></p>` +
    (r.note ? '<p class="meta note-line"></p>' : "") +
    `<div class="badges"><span class="badge ${s.cls}">${s.label}</span>` +
    (r.alcohol ? '<span class="badge b-alcohol">Serves alcohol</span>' : "") +
    `</div>`;
  body.querySelector("h2").textContent = r.name;
  body.querySelector(".food").textContent = r.food;
  body.querySelector(".addr").textContent = r.address || `${r.area}, Tokyo`;
  if (r.note) body.querySelector(".note-line").textContent = r.note;
  a.appendChild(body);
  return a;
}

/* ---------- Render ---------- */
function matches(r) {
  if (state.q && !r.name.toLowerCase().includes(state.q)) return false;
  if (state.status === "halal" && !["certified", "listed"].includes(r.status)) return false;
  if (state.status === "options" && r.status !== "options") return false;
  if (state.status === "verify" && r.status !== "verify") return false;
  if (state.food !== "all" && r.type !== state.food) return false;
  if (state.area !== "all" && r.area !== state.area) return false;
  if (state.noAlcohol && r.alcohol) return false;
  return true;
}

function render() {
  const list = restaurants.filter(matches);
  const frag = document.createDocumentFragment();
  list.forEach(r => frag.appendChild(makeCard(r)));
  $("grid").replaceChildren(frag);
  $("empty").hidden = list.length > 0;
  $("count").textContent = `${list.length} places`;
}

render();
