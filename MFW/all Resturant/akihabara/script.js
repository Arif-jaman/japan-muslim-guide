/*
  প্রতিটি রেস্টুরেন্টের ডেটা এখানে।
  - image : image/ ফোল্ডারে ফাইলের নাম (যেমন "moses-kebab.jpg"). ফাইল না থাকলে placeholder দেখাবে।
  - url   : official website / Instagram / Facebook (যাচাই করার পর বসাও). ফাঁকা থাকলে Google Maps search লিংক খুলবে।
  - address: নিশ্চিত ঠিকানা বসাও। ফাঁকা থাকলে শুধু এলাকা দেখাবে।

  নোট: Ueno–Okachimachi তালিকায় যেসব রেস্টুরেন্ট আগে থেকেই আছে, সেগুলো এখানে বাদ দেওয়া হয়েছে।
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
  // Category A: Certified / Verified Halal (Japan Halal Guide অনুযায়ী)
  R("Hangry Joe's Tokyo", "certified", "Burger", "Akihabara", "hangry-joes.jpg"),
  R("Star Kebab Akiba Terrace", "certified", "Kebab", "Sotokanda", "star-kebab.jpg", "", "3-10-10-7 Sotokanda · 03-3255-0004"),
  R("Cinta Jawa Cafe", "certified", "Indonesian", "Akihabara", "cinta-jawa.jpg"),
  R("Luxe Burger and Sunny's Table", "certified", "Burger", "Akihabara", "luxe-burger.jpg"),
  R("Al Mina", "certified", "Arab", "Akihabara", "al-mina.jpg"),

  // Category B: Halal status to verify
  R("Moses Kebab AKIBA Sta.", "verify", "Kebab", "Sotokanda", "moses-kabab.jpeg", "https://japanese-heart.com/en/introduce/mosess-kebab-akihabara/", "1-13-7 Sotokanda · 03-4400-8794 · 24 hours"),
  R("UZ Kebab ハラル", "verify", "Kebab", "Sotokanda", "uz-kebab.jpg", "", "1-8-9 Sotokanda · 070-3321-9898"),
  R("ASLAN KEBAB (HALAL)", "verify", "Kebab", "Kanda", "aslan-kebab.jpg", "", "1-8 Kanda Sakumacho"),
  R("Halal Sakura & Utopia Kebab", "verify", "Kebab", "Akihabara", "sakura-utopia-kebab.jpg"),
  R("Honolu Grande Halal Restaurant", "verify", "Ramen", "Akihabara", "honolu-grande.jpg"),
  R("Halal Wagyu Karemen King", "verify", "Ramen", "Akihabara", "karemen-king.jpg"),
  R("5W Tokyo Akihabara Ueno Beef Dining", "verify", "Japanese", "Akihabara", "5w-tokyo.jpg"),
  R("SHOUTAIAN Kanda", "verify", "Japanese", "Kanda", "shoutaian.jpg"),

  // Category C: Muslim-Friendly / Halal options
  R("Antep Kebab Akihabara", "friendly", "Kebab", "Sotokanda", "antep-kebab.jpg", "", "1-3-5 Sotokanda · 080-8861-6748"),
  R("Mamo Kebab Restaurant Akihabara", "friendly", "Kebab", "Sotokanda", "mamo-kebab.jpg", "", "3-10-5 Sotokanda · 070-8389-0251"),
  R("Eusa", "friendly", "Grocery", "Akihabara", "eusa.jpg"),
  R("Sushi Restaurant Fujiyama Akihabara Honten", "friendly", "Sushi", "Akihabara", "fujiyama.jpg")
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
    ["all", "All"], ["certified", "Certified Halal"], ["verify", "To Verify"], ["friendly", "Muslim-Friendly"]
  ]},
  foodFilters: { key: "food", items: [["all", "All food"],
    ...["Kebab","Ramen","Burger","Japanese","Sushi","Indonesian","Arab","Grocery"].map(f => [f, f])
  ]},
  areaFilters: { key: "area", items: [["all", "All areas"],
    ...["Akihabara","Sotokanda","Kanda"].map(a => [a, a])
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
