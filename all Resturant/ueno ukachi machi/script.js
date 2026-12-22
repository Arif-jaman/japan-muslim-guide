/*
  প্রতিটি রেস্টুরেন্টের ডেটা এখানে।
  - image : images/ ফোল্ডারে ফাইলের নাম (যেমন "ayam-ya.jpg"). ফাইল না থাকলে placeholder দেখাবে।
  - url   : official website / Instagram / Facebook (যাচাই করার পর বসাও). ফাঁকা থাকলে Google Maps search লিংক খুলবে।
  - address: নিশ্চিত ঠিকানা বসাও। ফাঁকা থাকলে শুধু এলাকা দেখাবে।
*/
const STATUS = {
  certified: { label: "Certified Halal",        cls: "b-certified" },
  verify:    { label: "Halal Status to Verify", cls: "b-verify" },
  friendly:  { label: "Muslim-Friendly",        cls: "b-friendly" },
  options:   { label: "Halal Options Available",cls: "b-options" }
};

const R = (name, status, food, area, image, url = "", address = "") =>
  ({ name, status, food, area, image, url, address });

const restaurants = [
  // Category A: Certified Halal
  R("Ayam-Ya (Shin-Okachimachi)", "certified", "Japanese", "Shin-Okachimachi", "ayam-ya.jpeg"),
  R("Wagyu Yakiniku PANGA Ueno", "certified", "Japanese", "Ueno", "panga.jpeg"),
  R("Halal Wagyu Ramen Shinjuku-tei Ueno Park", "certified", "Ramen", "Ueno", "wagyo.jpeg"),
  R("NikoNiko Halal Mazemen & Curry", "certified", "Ramen", "Ueno", "Nikoniko mazemen.jpeg"),
  // R("Halal Yakiniku GYU SAKURA", "certified", "Japanese", "Ueno", "gyu-sakura.jpg"),
  R("Halal Burger Ueno", "certified", "Japanese", "Ueno", "burger ueno.jpeg"),

  // Category B: Halal status to verify
  // R("Halal Ramen Ueno", "verify", "Ramen", "Ueno", "halal-ramen-ueno.jpg"),
  R("Sankyu Halal Japanese Food Ueno", "verify", "Japanese", "Ueno", "sankyu.jpg"),
  R("Halal Ramen Toribushi", "verify", "Ramen", "Ueno", "toribushi.jpg"),
  R("Ueno Halal Wagyu Ramen Ninja", "verify", "Ramen", "Ueno", "ninja.jpg"),
  R("Ueno Halal Wagyu Yakiniku Iwasaki", "verify", "Japanese", "Ueno", "iwasaki.jpg"),
  R("Kagayaki Halal Restaurant", "verify", "Japanese", "Ueno", "kagayaki.jpg"),
  R("Kaenzan Xinjiang Ajido", "verify", "Chinese", "Ueno", "kaenzan.jpg"),
  R("HALAL Chinese Restaurant Aliya", "verify", "Chinese", "Ueno", "aliya.jpg"),
  R("GYUMON Ueno", "verify", "Japanese", "Ueno", "gyumon.jpg"),
  R("UMAIR Halal Wagyu Ramen", "verify", "Ramen", "Ueno", "umair.jpg"),

  // Category C: Muslim-Friendly / Halal options
  R("Khana Khaja Indian & Nepali Dining", "friendly", "Indian", "Ueno", "khana-khaja.jpg"),
  R("Issho Tokyo Ueno", "options", "Japanese", "Ueno", "issho.jpg"),
  R("Hakatamae Robata Isshou Tokyo Ueno", "options", "Japanese", "Ueno", "hakatamae.jpg"),
  R("Yuusyokuya Boo", "options", "Japanese", "Ueno", "yuusyokuya-boo.jpg"),
  R("Venu's South Indian Dining Okachimachi", "friendly", "Indian", "Okachimachi", "venus.jpg"),
  R("Sultan Akihabara", "friendly", "Indian", "Okachimachi", "sultan.jpg"),
  R("Nawab Yushima", "friendly", "Indian", "Yushima", "nawab.jpg"),
  R("Aras Kebab", "friendly", "Turkish", "Ueno", "aras-kebab.jpg"),
  R("Namaste Ueno Kitchen", "friendly", "Indian", "Ueno", "namaste-ueno.jpg"),
  R("Asian Restaurant Monica", "options", "Indian", "Ueno", "monica.jpg"),
  R("Alibaba Silk Road Uyghur Cuisine", "friendly", "Chinese", "Ueno", "alibaba.jpg")
];

/* ---------- Helpers ---------- */
const mapsLink = r =>
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(`${r.name} ${r.area} Tokyo`);
const linkFor = r => r.url || mapsLink(r);

const state = { q: "", status: "all", food: "all", area: "all" };
const $ = id => document.getElementById(id);

/* ---------- Filters ---------- */
const FILTERS = {
  statusFilters: { key: "status", items: [
    ["all", "All"], ["certified", "Certified Halal"], ["friendly", "Muslim-Friendly"]
  ]},
  foodFilters: { key: "food", items: [["all", "All food"],
    ...["Japanese","Indian","Pakistani","Turkish","Chinese","Ramen"].map(f => [f, f])
  ]},
  areaFilters: { key: "area", items: [["all", "All areas"],
    ...["Ueno","Okachimachi","Yushima","Shin-Okachimachi"].map(a => [a, a])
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
  img.src = "image/" + r.image;
  img.src = "image/" + r.image;
  img.src = "image/" + r.image;
  img.alt = r.name;
  img.loading = "lazy";
  img.width = 600; img.height = 220;
  img.addEventListener("error", () => img.replaceWith(placeholder(r.name)), { once: true });
  a.appendChild(img);

  const s = STATUS[r.status];
  const body = document.createElement("div");
  body.className = "card-body";
  body.innerHTML = `<h2></h2><p class="meta food"></p><p class="meta addr"></p><span class="badge ${s.cls}">${s.label}</span>`;
  body.querySelector("h2").textContent = r.name;
  body.querySelector(".food").textContent = r.food;
  body.querySelector(".addr").textContent = r.address || `${r.area}, Tokyo`;
  a.appendChild(body);
  return a;
}

/* ---------- Render ---------- */
function matches(r) {
  if (state.q && !r.name.toLowerCase().includes(state.q)) return false;
  if (state.status === "certified" && r.status !== "certified") return false;
  if (state.status === "friendly" && !["friendly", "options"].includes(r.status)) return false;
  if (state.food !== "all" && r.food !== state.food) return false;
  if (state.area !== "all" && r.area !== state.area) return false;
  return true;
}

function render() {
  const list = restaurants.filter(matches);
  const frag = document.createDocumentFragment();
  list.forEach(r => frag.appendChild(makeCard(r)));
  $("grid").replaceChildren(frag);
  $("empty").hidden = list.length > 0;
  $("count").textContent = `${list.length} restaurants`;
}

render();
