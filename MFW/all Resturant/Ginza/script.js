/*
  প্রতিটি রেস্টুরেন্টের ডেটা এখানে।
  R(name, status, type, food, area, url, address, note, alcohol)
  - status : certified | listed | options | verify
  - type   : filter-এর জন্য খাবারের ধরন
  - alcohol: true হলে "Serves alcohol" ব্যাজ দেখাবে
  - image  : নাম থেকে নিজে নিজেই তৈরি হয় -> image/halal-wagyu-ramen-shinjuku-tei-ginza.jpg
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
  // 1. Certified / fully halal listed
  R("HALAL WAGYU RAMEN SHINJUKU-TEI Ginza", "certified", "Ramen", "Halal A5 Wagyu Ramen, Chicken Chashu Ramen", "Shimbashi",
    "", "内幸町1-6-5 裏コリドー 2F Section K · 080-5913-0161 · 12:00–21:00",
    "Says 100% halal: no pork, no alcohol. Prayer space. 5 min from Shimbashi Sta. (Hibiya exit), 10 min from Ginza Sta."),
  R("Ginza The Emperor", "certified", "Wagyu & Steak", "Halal Kobe and Shiretoko beef yakiniku", "Ginza",
    "", "銀座7-6-10 Assorti Ginza Hanatsubaki-dori Bldg 6F",
    "Certified by a halal authority. Alcohol is served.", true),
  R("Tendon Ginza Itsuki", "certified", "Japanese", "Halal tempura rice bowl (tendon)", "Ginza",
    "", "銀座西3-1 Ginza INZ Bldg · Mon–Fri 11:00–15:00, 17:00–23:15",
    "Japan Halal Foundation certified. Prayer space. Floor differs by source (2F or 12F). Check weekend hours."),
  R("Ginza Tenderloin", "certified", "Wagyu & Steak", "Halal-certified steakhouse", "Ginza",
    "", "銀座8-10-8 Ginza 8-10 Bldg B1F · 03-6264-5990",
    "Prayer space available. Liquor is served.", true),
  R("5W-Tokyo Ginza Tsukiji (Steak, Burger & Ramen)", "certified", "Wagyu & Steak", "Halal Wagyu steak, burger, ramen", "Tsukiji",
    "", "銀座8-18-4 THE FORME GINZA B1 · 234 m from Tsukijishijo Sta.",
    "Directory says all food certified halal and no alcohol."),

  // 2. Halal food, shop itself not certified
  R("KHAN KEBAB BIRYANI", "listed", "Indian", "Halal Indian & Pakistani curry, kebab, biryani", "Ginza",
    "", "銀座8-8-11 博品館 6F · 03-3572-7281",
    "Muslim owner and staff reported. Drink-all-you-can plans exist, so alcohol is served. Older sources list 03-6280-6242.", true),
  R("Annam Indian Restaurant Ginza", "listed", "Indian", "Curry, fresh naan", "Ginza",
    "", "銀座8-10-8 Ginza 8-10 Bldg B1F · 03-6280-6708",
    "Shop is not halal certified, but all food served is said to be halal. Liquor is served.", true),
  R("Kitashinchi Yakiniku Satsuma Ginza", "listed", "Wagyu & Steak", "Premium Wagyu yakiniku", "Ginza",
    "", "銀座8-5-24 Boss Bldg · 03-3573-2955",
    "Shop is not halal certified, but all food served is said to be halal. Liquor is served.", true),
  R("5W-Tokyo-1962 (Halal Wagyu Ramen, Sukiyaki & Sushi)", "listed", "Japanese", "Halal Wagyu ramen, sukiyaki, sushi, steak, burger", "Tsukiji",
    "", "銀座3-12-16 SUN RICH TOWER 1F · 182 m from Higashi-Ginza Sta.",
    "Listed on TableCheck as halal wagyu. Confirm halal certificate."),
  R("5W-Tokyo Ginza Halal Wagyu Sandwich & Pizza", "listed", "Japanese", "Wagyu sandwich, pizza, steak", "Ginza",
    "", "銀座7-11-11 Hasegawa Bldg B1F · 03-6260-6832",
    "Listed as halal wagyu. Confirm halal certificate."),

  // 3. To verify
  R("Nirvanam Ginza", "verify", "Indian", "South Indian curry", "Ginza",
    "", "",
    "Listed on a halal directory feature. No halal details found. Confirm halal meat."),
  R("Zakuro Ginza", "verify", "Japanese", "Japanese restaurant", "Ginza",
    "", "Near Mitsukoshi",
    "Listed on a halal directory feature. No halal details found."),
  R("Rose Bakery Ginza", "verify", "Cafe & Bakery", "Cafe and bakery", "Ginza",
    "", "",
    "Listed on a halal directory feature. No halal details found. Ask about ingredients and alcohol.")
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
    ...["Wagyu & Steak","Ramen","Japanese","Indian","Cafe & Bakery"].map(f => [f, f])
  ]},
  areaFilters: { key: "area", items: [["all", "All areas"],
    ...["Ginza","Tsukiji","Shimbashi"].map(a => [a, a])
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
