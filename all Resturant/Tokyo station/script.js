/*
  প্রতিটি রেস্টুরেন্টের ডেটা এখানে।
  R(name, status, type, food, area, url, address, note, alcohol)
  - status : certified | listed | options | verify
  - type   : filter-এর জন্য খাবারের ধরন
  - alcohol: true হলে "Serves alcohol" ব্যাজ দেখাবে
  - image  : নাম থেকে নিজে নিজেই তৈরি হয় -> image/ts-tantan-keiyo-street.jpg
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
  R("Halal Wagyu Yakiniku Shoutaian Kanda", "certified", "Wagyu & Yakiniku", "Halal A5 Wagyu shabu-shabu hot pot", "Kanda",
    "", "",
    "Described as fully halal certified, no pork. Near Kanda Sta. Address not confirmed. Another list marks it as unverified, so ask for the certificate."),
  R("Ginza The Emperor", "certified", "Wagyu & Yakiniku", "Halal Kobe and Shiretoko beef yakiniku", "Ginza",
    "", "銀座7-6-10 Assorti Ginza Hanatsubaki-dori Bldg 6F",
    "In Ginza, about 15 min from Tokyo Station. Certified by a halal authority. Alcohol is served.", true),

  // 2. Halal food, shop itself not certified
  R("Dakshin Otemachi", "listed", "Indian", "South & North Indian, halal-certified meat, many vegetarian dishes", "Otemachi",
    "", "大手町1-5-1 ファーストスクエア 101 · 03-6812-2650",
    "Shop is not certified, but all food served is said to be halal. Liquor is served.", true),
  R("Dakshin Higashi-Nihonbashi", "listed", "Indian", "Masala dosa, South & North Indian, halal-certified meat", "Nihonbashi",
    "", "",
    "Address not confirmed. Same group as Dakshin Otemachi, which serves liquor."),

  // 3. Halal options / vegetarian
  R("T's Tantan (Keiyo Street)", "options", "Vegetarian", "Vegan dandan noodles, gyoza, curry (soy meat)", "Marunouchi",
    "", "丸の内1-9-1 JR Tokyo Station, inside the ticket gates, Keiyo Street 1F · 03-3218-8040 · 7:00–23:00",
    "Fully vegetarian: no meat, seafood, egg or dairy. Not halal certified. Ask about alcohol and sauces."),
  R("As Leaf Tokyo Station", "options", "Cafe & Bakery", "Halal baum kuchen, partly halal menu", "Marunouchi",
    "", "丸の内1-9-1 Tokyo Station",
    "Authorized by the Japan Islamic Trust, only partly halal. No alcohol."),

  // 4. To verify
  R("Maharaja Marunouchi", "verify", "Indian", "Indian dishes, small banquets", "Marunouchi",
    "", "丸の内2-1-1 Marunouchi My Plaza B2F",
    "Listed on a halal directory. No halal details found. Confirm halal meat."),
  R("Restaurant Nawab Nihonbashi", "verify", "Indian", "Indian & Pakistani food", "Nihonbashi",
    "", "日本橋小網町18-9 Tsukasa Bldg 2F · 5 min from Ningyocho Sta.",
    "Listed on a halal directory. No halal details found. Confirm halal meat."),
  R("the pantry Marunouchi", "verify", "Burger", "Gourmet burgers (new concept shop of Homework's)", "Marunouchi",
    "", "丸の内3-3-1",
    "Listed on a halal directory. Confirm the meat and ingredients."),
  R("Rose Bakery Marunouchi", "verify", "Cafe & Bakery", "Meat dishes and vegan options, bakery", "Marunouchi",
    "", "",
    "Listed on a halal directory. Meat dishes are not necessarily halal. Stick to vegan items or confirm.")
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
    ...["Wagyu & Yakiniku","Indian","Vegetarian","Burger","Cafe & Bakery"].map(f => [f, f])
  ]},
  areaFilters: { key: "area", items: [["all", "All areas"],
    ...["Marunouchi","Otemachi","Nihonbashi","Kanda","Ginza"].map(a => [a, a])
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
