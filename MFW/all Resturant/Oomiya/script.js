/*
  প্রতিটি রেস্টুরেন্টের ডেটা এখানে।
  R(name, status, type, food, area, url, address, note)
  - status: certified | listed | options | verify
  - type  : filter-এর জন্য খাবারের ধরন
  - food  : কার্ডে দেখানো খাবারের বিবরণ
  - image : নাম থেকে নিজে নিজেই তৈরি হয় -> image/doner-kebab-higashi-omiya.jpg
  - url   : official website / Instagram (যাচাই করে বসাও)। ফাঁকা থাকলে Google Maps search লিংক খুলবে।
  - address: ঠিকানা, ফোন, সময়। ফাঁকা থাকলে শুধু এলাকা দেখাবে।
  - note  : কার্ডে ছোট সতর্কতা লাইন
*/
const STATUS = {
  certified: { label: "Certified Halal",        cls: "b-certified" },
  listed:    { label: "Halal Stated by Shop",   cls: "b-listed" },
  options:   { label: "Halal Options Available", cls: "b-options" },
  verify:    { label: "Halal Status to Verify", cls: "b-verify" }
};

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const R = (name, status, type, food, area, url = "", address = "", note = "") =>
  ({ name, status, type, food, area, url, address, note, image: slug(name) + ".jpg" });

const restaurants = [
  // 1. Halal clearly stated / certification info found
  R("Doner Kebab Higashi-Omiya", "listed", "Kebab", "Chicken Kebab, Kebab Wrap, Kebab Rice, Kebab Cup", "Higashi-Omiya",
    "", "東大宮5-30-11, 見沼区 · 048-671-0072 · 10:30–21:30 · Closed Wed", "HALAL stated on the shop's own site. Near Higashi-Omiya Station."),
  // 2. Halal options (not everything is halal)
  R("Cinta Jawa Cafe Omiya", "options", "Indonesian", "Indonesian Food, Chicken Curry, Nasi Goreng", "Omiya",
    "", "大宮区大門町3-37 · 048-780-2699 · 4 min from East Exit", "Only a specific halal menu. Ask for the halal menu."),
  R("SK BAZAAR South Asian Food Mart", "options", "Grocery", "Raw halal meat, South Asian spices and groceries", "Omiya",
    "", "大宮区土手町3-141 · 048-871-5003 · 11:00–20:00", "Grocery shop, not a restaurant."),

  // 3. Sources disagree / not verified
  R("AMARA Indian Cuisine (Cocoon City)", "verify", "Indian", "Chicken Curry, Mutton Curry, Naan", "Omiya",
    "", "Cocoon 2, 3F, 吉敷町4-263-1 · 048-788-1215 · 10:00–21:00", "One directory says certified, Halal Navi says unverified. Call first."),
  R("Delico Indian Nepali Asian Dining & Bar (Deriko)", "verify", "Nepali", "Momo, Chicken Curry, Naan, Kebab Roll", "Omiya",
    "", "大宮区桜木町2-7-3 1F · 048-729-8037 · 11:00–22:30", "Halal not confirmed. Name differs by source (Delico / Deriko)."),
  R("Malika Omiya", "verify", "Nepali", "Indian & Nepali Curry, Naan", "Omiya",
    "", "大宮区宮町3-16 · 048-641-9766", "Halal not confirmed. Do not assume halal."),
  R("Monal Curry Higashi-Omiya", "verify", "Nepali", "Indian-Nepali Curry, Naan", "Higashi-Omiya",
    "", "見沼区東大宮4-19-8 · 048-665-5272", "Halal not confirmed."),
  R("The Tasty Hub Restaurant & Bar", "verify", "Nepali", "Momo, Dal Bhat, Curry", "Kita-ku",
    "", "北区東大成町2-60-11 · 048-658-9047", "Halal not confirmed. Also listed as a bar."),
  R("Indo Asian Taj Mahal", "verify", "Indian", "Indian Curry, Naan", "Omiya",
    "", "大宮区土手町3-203 · 048-783-2920", "Halal not confirmed. Do not order meat without checking."),
  R("Nur's Kebab Car", "verify", "Kebab", "Doner Kebab, Kebab Wrap", "Omiya",
    "", "大宮区大門町2-118 · 080-7817-5558 · Tue, Sat, Sun 11:30–20:00", "Food truck. Confirm it is open and the meat is halal."),
  R("Delhi Darbar", "verify", "Indian", "Seekh Kebab, Soup Curry, Indian Food", "Omiya",
    "", "", "Address and halal status not confirmed. Check before going."),
  R("Surabaya Urawa", "verify", "Indonesian", "Indonesian Food", "Urawa",
    "", "", "Halal status needs checking."),
  R("Asena", "verify", "Middle Eastern", "Turkish Food", "Saitama",
    "", "", "Halal status needs checking."),
];

/* ---------- Helpers ---------- */
const mapsLink = r =>
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(`${r.name} ${r.area} Saitama`);
const linkFor = r => r.url || mapsLink(r);

const state = { q: "", status: "all", food: "all", area: "all" };
const $ = id => document.getElementById(id);

/* ---------- Filters ---------- */
const FILTERS = {
  statusFilters: { key: "status", items: [
    ["all", "All"], ["halal", "Certified / Stated Halal"], ["options", "Halal Options"], ["verify", "To Verify"]
  ]},
  foodFilters: { key: "food", items: [["all", "All food"],
    ...["Kebab","Indian","Nepali","Indonesian","Japanese","Middle Eastern","Grocery"].map(f => [f, f])
  ]},
  areaFilters: { key: "area", items: [["all", "All areas"],
    ...["Omiya","Higashi-Omiya","Kita-ku","Chuo-ku","Urawa","Saitama"].map(a => [a, a])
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
  body.innerHTML = `<h2></h2><p class="meta food"></p><p class="meta addr"></p>${r.note ? '<p class="meta note-line"></p>' : ""}<span class="badge ${s.cls}">${s.label}</span>`;
  body.querySelector("h2").textContent = r.name;
  body.querySelector(".food").textContent = r.food;
  body.querySelector(".addr").textContent = r.address || `${r.area}, Saitama`;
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
