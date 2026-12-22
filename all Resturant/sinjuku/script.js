/*
  প্রতিটি রেস্টুরেন্টের ডেটা এখানে।
  - image : image/ ফোল্ডারে ফাইলের নাম (যেমন "shinjuku-tei.jpg"). ফাইল না থাকলে placeholder দেখাবে।
  - url   : official website / Instagram / Facebook (যাচাই করার পর বসাও). ফাঁকা থাকলে Google Maps search লিংক খুলবে।
  - address: নিশ্চিত ঠিকানা বসাও। ফাঁকা থাকলে শুধু এলাকা দেখাবে।
*/
const STATUS = {
  certified: { label: "Certified Halal",         cls: "b-certified" },
  verify:    { label: "Halal Status to Verify",  cls: "b-verify" },
  friendly:  { label: "Muslim-Friendly",         cls: "b-friendly" },
  options:   { label: "Halal Options Available", cls: "b-options" }
};

const R = (name, status, food, area, image, url = "", address = "") =>
  ({ name, status, food, area, image, url, address });

const restaurants = [
  // Category A: Certified Halal
  R("HALAL WAGYU RAMEN SHINJUKU-TEI", "certified", "Ramen", "Shinjuku", "sinjuku-wago.jpeg", "", "Shinjuku 3-11-6, B103 · 03-6380-4030"),
  R("Honolu Shinjukugyoenmae", "certified", "Ramen", "Shinjuku Gyoenmae", "honolo.jpeg", "", "Shinjuku 1-31-3, B1F · 03-5357-7664"),
  R("HALAL WAGYU RAMEN GYUGEN", "certified", "Ramen", "Kabukicho", "gyumon.jpeg"),
  R("SARSINA HALAL RESTAURANT", "certified", "Other", "Shinjuku", "sarsina.jpeg"),
  R("Uskudar Kebab", "certified", "Turkish", "Shinjuku", "uskudar-kebab.jpg"),

  // Category B: Halal status to verify
  R("Bosphorus Hasan", "verify", "Turkish", "Shinjuku Gyoenmae", "bosphorus-hasan.jpg"),
  R("Monggo Moro", "verify", "Indonesian", "Shinjuku Gyoenmae", "monggo-moro.jpg"),
  R("Indian Restaurant KHANA", "verify", "Indian", "Nishi-Shinjuku", "khana.jpg", "", "Nishi-Shinjuku 6-16-12 · 03-3344-8622"),
  R("SilkRoad Tarim", "verify", "Central Asian", "Hatsudai", "silkroad-tarim.jpg"),
  R("Samarkand Terrace", "verify", "Central Asian", "Takadanobaba", "samarkand-terrace.jpg"),
  R("Sensei Menkan", "verify", "Chinese", "Takadanobaba", "sensei-menkan.jpg"),
  R("Master Chicken", "verify", "Other", "Takadanobaba", "master-chicken.jpg"),
  R("Kebab Ye", "verify", "Turkish", "Shinjuku", "kebab-ye.jpg", "", "Shinjuku 3-6-7 · 03-3356-5691"),
  R("Cankaya", "verify", "Turkish", "Nishi-Shinjuku", "cankaya.jpg", "", "Nishi-Shinjuku 1-15-7, 3F · 03-3345-0244"),
  R("KHANA KEBAB BIRIYANI", "verify", "Indian", "Nishi-Shinjuku", "khana-kebab-biriyani.jpg"),
  R("SABIHA HALAL RESTAURANT", "verify", "Other", "Shinjuku", "sabiha.jpg"),
  R("SARAY KEBAB CAFE", "verify", "Turkish", "Shinjuku", "saray-kebab.jpg"),
  R("Xiao Wei Yang Salam Halal", "verify", "Chinese", "Shin-Okubo", "xiao-wei-yang.jpg"),
  R("MB HALAL WAGYU RAMEN", "verify", "Ramen", "Shinjuku", "mb-halal-wagyu-ramen.jpg"),
  R("Mini Indian Restaurant", "verify", "Indian", "Shinjuku", "mini-indian.jpg"),
  R("TAMANNA BIRIYANI", "verify", "Indian", "Nishi-Shinjuku", "tamanna.jpg"),
  R("Mughal Halal Indian Restaurant", "verify", "Indian", "Waseda", "mughal.jpg", "", "Nishi-Waseda 1-16-8, 2F · 080-4889-1974"),
  R("Wagyu Steak Burger Kabuki Restaurant", "verify", "Japanese", "Hyakunincho", "kabuki-restaurant.jpg"),
  R("Genki Taisho Wagyu", "verify", "Japanese", "Kabukicho", "genki-taisho.jpg"),
  R("Tokyo Omakase Sushi Wagyu", "verify", "Japanese", "Shinjuku", "tokyo-omakase.jpg"),

  // Category C: Muslim-Friendly (ডিরেক্টরিতে তালিকাভুক্ত — আগে ফোন করে নিশ্চিত হও)
  R("Ankara", "friendly", "Turkish", "Shinjuku", "ankara.jpg"),
  R("Asian Dining THE MEALS", "friendly", "Indian", "Nishi-Shinjuku", "the-meals.jpg"),
  R("Bintang Bali", "friendly", "Indonesian", "Hyakunincho", "bintang-bali.jpg"),
  R("Chicken Man", "friendly", "Turkish", "Katamachi", "chicken-man.jpg"),
  R("Hannibal", "friendly", "Arab", "Hyakunincho", "hannibal.jpg"),
  R("Hisar", "friendly", "Turkish", "Hyakunincho", "hisar.jpg"),
  R("Jingisukan Tarim", "friendly", "Other", "Yotsuya", "jingisukan-tarim.jpg"),
  R("Merah Putih Cafe", "friendly", "Indonesian", "Shin-Okubo", "merah-putih.jpg"),
  R("Moon Café", "friendly", "Indian", "Nakai", "moon-cafe.jpg"),
  R("Nasco Food Court", "friendly", "Indian", "Hyakunincho", "nasco.jpg"),
  R("Pamukkale", "friendly", "Turkish", "Shinjuku", "pamukkale.jpg"),
  R("Poribar", "friendly", "Nepali", "Kita-Shinjuku", "poribar.jpg"),
  R("Solti", "friendly", "Nepali", "Hyakunincho", "solti.jpg"),
  R("Spice Heaven", "friendly", "Indian", "Nishi-Shinjuku", "spice-heaven.jpg"),
  R("Sultan", "friendly", "Indian", "Shingawamachi", "sultan.jpg"),
  R("Khana Kabab", "friendly", "Indian", "Nishi-Shinjuku", "khana-kabab.jpg"),

  // Category D: শুধু কিছু হালাল খাবার / আগাম অনুরোধে ব্যবস্থা
  R("CoCo Ichibanya", "options", "Japanese", "Shinjuku", "coco-ichibanya.jpg"),
  R("Girandole", "options", "Japanese", "Shinjuku", "girandole.jpg"),
  R("Kozue", "options", "Japanese", "Shinjuku", "kozue.jpg"),
  R("Minokichi", "options", "Japanese", "Shinjuku", "minokichi.jpg"),
  R("New York Grill", "options", "Japanese", "Shinjuku", "new-york-grill.jpg"),
  R("Takuan Botantei", "options", "Japanese", "Shinjuku", "takuan-botantei.jpg"),
  R("Yoshiya", "options", "Japanese", "Shinjuku", "yoshiya.jpg")
];

/* ---------- Helpers ---------- */
const mapsLink = r =>
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(`${r.name} ${r.area} Tokyo`);
const linkFor = r => r.url || mapsLink(r);

const state = { q: "", status: "all", food: "all", area: "all" };
const $ = id => document.getElementById(id);

const MAIN_AREAS = ["Shinjuku", "Shinjuku Gyoenmae", "Kabukicho", "Nishi-Shinjuku", "Takadanobaba", "Hyakunincho", "Shin-Okubo"];

/* ---------- Filters ---------- */
const FILTERS = {
  statusFilters: { key: "status", items: [
    ["all", "All"], ["certified", "Certified Halal"], ["verify", "To Verify"], ["friendly", "Muslim-Friendly"]
  ]},
  foodFilters: { key: "food", items: [["all", "All food"],
    ...["Ramen","Japanese","Turkish","Indian","Indonesian","Chinese","Central Asian","Nepali","Arab","Other"].map(f => [f, f])
  ]},
  areaFilters: { key: "area", items: [["all", "All areas"],
    ...MAIN_AREAS.map(a => [a, a]),
    ["others", "Other areas"]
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
  if (state.status === "verify" && r.status !== "verify") return false;
  if (state.status === "friendly" && !["friendly", "options"].includes(r.status)) return false;
  if (state.food !== "all" && r.food !== state.food) return false;
  if (state.area === "others" && MAIN_AREAS.includes(r.area)) return false;
  if (state.area !== "all" && state.area !== "others" && r.area !== state.area) return false;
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
