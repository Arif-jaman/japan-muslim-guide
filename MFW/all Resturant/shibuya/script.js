/*
  প্রতিটি রেস্টুরেন্টের ডেটা এখানে।
  R(name, status, type, food, area, url, address, note, alcohol)
  - status : certified | listed | options | verify
  - type   : filter-এর জন্য খাবারের ধরন
  - alcohol: true হলে "Serves alcohol" ব্যাজ দেখাবে
  - image  : নাম থেকে নিজে নিজেই তৈরি হয় -> image/gyumon-shibuya.jpg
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
  // 1. Certified / halal-focused
  R("Gyumon Shibuya", "certified", "Yakiniku", "A5 Halal Wagyu, Yakiniku BBQ (grill at your table)", "Shibuya",
    "", "渋谷3-14-5 · 03-5469-2911 · 12:00–23:00"),
  R("Gyumon Yakiniku Shibuya 2nd", "certified", "Yakiniku", "Halal Wagyu BBQ", "Udagawacho",
    "", "宇田川町13-8 千歳会館 2F · 17:00–23:30",
    "Another source lists 渋谷3-15-6 · 080-4444-5622. Confirm the branch before going."),
  R("Halal Wagyu Ramen Shinjuku-tei Shibuya", "certified", "Ramen", "Halal Wagyu Ramen, Chicken Ramen", "Shibuya",
    "", "神南1-17-2 DIX神南ビル B1F · 03-6416-9141 · 12:00–21:00",
    "Prayer space and wudu facilities reported."),
  R("Gyumon Halal Wagyu Ramen Shibuya", "listed", "Ramen", "Halal Wagyu Ramen, Beef Soup", "Shibuya",
    "", "渋谷2-19-17 第106東京ビル B1F · 080-4740-0868 · 12:00–22:00"),
  R("GYUMON Shibuya Scramble", "listed", "Ramen", "Halal Wagyu Ramen, Gyukatsu", "Udagawacho",
    "", "宇田川町24-6 渋ビルヂング 5F · 03-6416-5534 · 12:00–23:00"),
  R("A5 Wagyu Burger GYUMON Shibuya Scramble", "options", "Burger & Chicken", "A5 Wagyu Burger (halal & vegan options)", "Udagawacho",
    "", "宇田川町24-6 渋ビルヂング 5F · 070-5619-9695 · 12:00–23:00"),
  R("Halal Master Chicken Shibuya", "verify", "Burger & Chicken", "Chicken Burger, Fried Chicken, Chicken Twister", "Udagawacho",
    "", "宇田川町33-10 B1F · 080-7043-7786 · 11:00–22:15",
    "One directory says JHF certified, another has only user reports. Ask to see the certificate."),

  // 2. Kebab & Turkish
  R("MAMO KEBAB Meiji-jingumae", "certified", "Kebab", "Chicken Doner Kebab", "Harajuku",
    "", "神宮前6-29-6 · 03-3409-5131 · Mon–Sat 11:00–23:00 · Closed Sun",
    "Directory says Halal Certified, pork-free, alcohol-free."),
  R("MAMO KEBAB Udagawacho", "listed", "Kebab", "Chicken Doner, Beef Kebab, Mixed Kebab, Wrap", "Udagawacho",
    "", "宇田川町29-3 · 03-3409-5131 (directory number)",
    "Owner says halal, but alcohol is served. Check the current certificate.", true),
  R("Kebab Cafe ケバブカフェ", "options", "Kebab", "Doner Kebab, Kofta, Turkish Food", "Dogenzaka",
    "", "道玄坂2-25-10 · 03-3780-1367 · 11:30–23:00",
    "Halal menu and pork-free, but no certificate.", true),
  R("Kebab Box J", "verify", "Kebab", "Chicken Doner, Kebab Sandwich, Falafel", "Harajuku",
    "", "神宮前1-8-8 COXY 188 Building 1F · 03-3470-0706",
    "Older directories say halal. Halal Navi (Oct 2026) could not confirm the current halal menu."),
  R("SHIBUYA KEBAB 渋谷駅前店", "verify", "Kebab", "Turkish Doner Kebab", "Dogenzaka",
    "", "道玄坂2-8-9 市橋ビル · 03-6416-9744",
    "Customers say halal-friendly. No official certification found."),
  R("Antep Kebab", "verify", "Kebab", "Turkish Chicken Kebab", "Harajuku",
    "", "神宮前3-22-4 · 080-8861-6748 · 11:00–21:00 · Closed Mon",
    "Customer reports only. No certificate confirmed."),
  R("Wonder Kebab", "verify", "Kebab", "Doner Kebab, Kebab Rice, Wrap", "Shibuya",
    "", "渋谷2-22-13 東マイアミビル 1F · 03-3498-8183",
    "Listed on a halal-friendly directory, certificate not confirmed."),

  // 3. Other halal / Muslim-friendly
  R("Halal Ramen Honolu Ebisu", "listed", "Ramen", "Chicken Ramen, Halal Gyoza, Karaage", "Ebisu",
    "", "恵比寿南1-23-1 アメリカ橋ビル 1F · 03-5734-1667 · 11:30–21:00"),
  R("HITSUJIMON", "options", "Yakiniku", "Lamb BBQ / Genghis Khan", "Shibuya",
    "", "渋谷3-15-8 並木橋ビル 2F · 03-6427-5633 · 17:00–23:00",
    "Halal-friendly, not certified. Confirm the meat source."),
  R("CARVAAN TOKYO", "options", "Middle Eastern", "Arabian & Mediterranean, Hummus, Falafel, Grill", "Shibuya",
    "", "渋谷2-24-12 Scramble Square 12F · 03-6451-1772 · 11:00–14:30, 17:00–21:00",
    "Ingredients said to be halal certified, but alcohol is served.", true),
  R("Thaliya Nan Curry Shibuya Namiki Bridge", "options", "Indian", "Indian Curry, Naan", "Shibuya",
    "", "Namiki Bridge area · 11:00–22:30",
    "Muslim-friendly only. Halal meat is not guaranteed, ask for specific halal items."),
  R("OHINA CAFE", "options", "Ramen", "Ramen", "Harajuku",
    "", "Harajuku · 10:00–21:00",
    "Halal-friendly. Ask about the soup and sauces."),
  R("Sushi Gonpachi Shibuya", "options", "Sushi", "Sushi, Wagyu", "Shibuya",
    "", "",
    "Some halal options. Book ahead and confirm the menu.", true),
  R("Cinta Jawa Cafe Shibuya", "verify", "Indonesian", "Indonesian Food", "Shibuya",
    "", "",
    "One guide lists it as verified halal. Check the current address and menu.")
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
    ...["Yakiniku","Ramen","Kebab","Burger & Chicken","Middle Eastern","Indian","Sushi","Indonesian"].map(f => [f, f])
  ]},
  areaFilters: { key: "area", items: [["all", "All areas"],
    ...["Shibuya","Dogenzaka","Udagawacho","Harajuku","Ebisu"].map(a => [a, a])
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
