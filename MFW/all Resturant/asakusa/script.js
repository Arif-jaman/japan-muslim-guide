/*
  প্রতিটি রেস্টুরেন্টের ডেটা এখানে।
  R(name, status, type, food, area, url, address, note)
  - type : filter-এর জন্য খাবারের ধরন (Wagyu, Ramen, Kebab ...)
  - food : কার্ডে দেখানো খাবারের বিবরণ
  - image: নাম থেকে নিজে নিজেই তৈরি হয়। যেমন "Gyumon Halal Ramen Asakusa" -> image/gyumon-halal-ramen-asakusa.jpg
           ফাইল না থাকলে placeholder দেখাবে।
  - url  : official website / Instagram (যাচাই করে বসাও)। ফাঁকা থাকলে Google Maps search লিংক খুলবে।
  - address: নিশ্চিত ঠিকানা বসাও। ফাঁকা থাকলে শুধু এলাকা দেখাবে।
  - note : কার্ডে ছোট সতর্কতা লাইন (ঐচ্ছিক)।
*/
const STATUS = {
  certified: { label: "Certified Halal",         cls: "b-certified" },
  verify:    { label: "Halal Status to Verify",  cls: "b-verify" },
  friendly:  { label: "Muslim-Friendly",         cls: "b-friendly" },
  options:   { label: "Halal Options Available", cls: "b-options" }
};

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const R = (name, status, type, food, area, url = "", address = "", note = "") =>
  ({ name, status, type, food, area, url, address, note, image: slug(name) + ".jpg" });

const restaurants = [
  // Category 1: Certified / certified menu available
  R("Ninja Yakiniku Wagyu Asakusa", "certified", "Wagyu", "A5 Wagyu, Yakiniku BBQ", "Asakusa"),
  R("Shunpudou 春風堂", "certified", "Ramen", "Wagyu Ramen, Beef Katsu", "Asakusa"),
  R("Shinjuku-tei Asakusa", "certified", "Ramen", "Wagyu Ramen, Karaage", "Asakusa"),
  R("Wagyu Sukiyaki PANGA", "certified", "Wagyu", "Wagyu Sukiyaki", "Asakusa"),
  R("Wagyu Yakiniku PANGA", "certified", "Wagyu", "Wagyu Yakiniku", "Asakusa"),
  R("The Kebab Factory", "verify", "Kebab", "Chicken/Beef Doner, Kebab Wrap, Kebab Rice", "Asakusa", "", "", "Old non-halal dish reports exist. Confirm the current menu."),
  R("Tokyo Sushi Bowl", "certified", "Sushi", "Sushi, Seafood Bowl", "Asakusa"),
  R("Asakusa Sushi Ken", "verify", "Sushi", "Sushi, Sashimi, Tempura", "Asakusa", "", "", "Listed as halal, but alcohol is also served."),
  R("Masudaen Sohonten", "certified", "Sweets & Tea", "Matcha, Japanese Tea", "Asakusa"),

  // Category 2: Muslim-Friendly
  R("Halal Ramen Honolu Premier Asakusa", "friendly", "Ramen", "Chicken/Wagyu Ramen", "Asakusa"),
  R("Honolu Premier Asakusa Hanare", "friendly", "Ramen", "Halal Ramen", "Asakusa"),
  R("Gyumon Halal Ramen Asakusa", "friendly", "Ramen", "Wagyu Ramen, Gyukatsu", "Asakusa"),
  R("Samurai Soul Halal Ramen", "friendly", "Ramen", "Ramen, Wagyu", "Asakusa"),
  R("Halal Wagyu Ramen KIWAMI", "friendly", "Ramen", "Chicken/Wagyu Ramen", "Asakusa"),
  R("Dattebayo Halal and Vegan Ramen", "friendly", "Ramen", "Halal & Vegan Ramen", "Asakusa"),
  R("Sankyu Halal Japanese Food", "friendly", "Ramen", "Ramen, Gyoza, Karaage", "Asakusa"),
  R("Yoshi's Passion", "friendly", "Curry", "Japanese Curry, Katsu Curry", "Asakusa"),
  R("Kawashina Asakusa Wagyu", "friendly", "Wagyu", "Wagyu Sukiyaki, Shabu-shabu", "Asakusa"),
  R("Asakusa Halal Wagyu Steak HACHISAN", "friendly", "Wagyu", "Wagyu Steak", "Asakusa"),
  R("LUXE BURGERS & Sunny's Table", "friendly", "Burger", "Beef/Lamb Burger", "Asakusa"),
  R("Red Dragon Halal Restaurant", "friendly", "Chinese", "Chinese, Lanzhou Noodles, Dumplings", "Asakusa"),
  R("Saray Kebab Kaminarimon", "friendly", "Kebab", "Chicken/Beef Kebab", "Kaminarimon"),
  R("Saray Kebab Nishi-Asakusa", "friendly", "Kebab", "Doner Kebab, Kebab Rice", "Nishi-Asakusa"),
  R("NOSTRA PIZZA Minowa", "friendly", "Pizza", "Pizza, Italian Food", "Minowa", "", "", "A little away from central Asakusa."),

  // Category 3: Special Japanese food / other
  R("Uosho 魚昇", "options", "Japanese", "Fugu (Pufferfish), Japanese Set Menu", "Asakusa", "", "Asakusa 5-10-2 · 03-3872-0030", "Only a specific halal set. Book ahead and confirm."),
  R("Tokiwado Kaminari-okoshi", "options", "Sweets & Tea", "Traditional Kaminari-okoshi sweets", "Asakusa", "", "", "Sweets shop, not a restaurant."),

  // Category 4: Nearby areas (Taito-ku, Ueno, Shin-Okachimachi)
  R("Ayam-YA Shin-Okachimachi", "friendly", "Ramen", "Chicken Ramen", "Motoasakusa"),
  R("Cafeteria Spice Jaya", "friendly", "Other", "Nasi Goreng, Chicken Curry (Indonesian)", "Matsugaya"),
  R("Halal Sakura", "friendly", "Other", "Uzbek Food, Kebab", "Negishi"),
  R("Yakiniku Panga", "friendly", "Wagyu", "Halal Wagyu BBQ", "Shin-Okachimachi"),
  R("TORIBUSHI", "friendly", "Ramen", "Chicken Ramen", "Ueno"),
  R("KARGHAY-HALAL", "friendly", "Other", "Uyghur Food, Samsa, Lagman", "Ueno"),
  R("Chicken Man", "friendly", "Other", "Chicken Dishes", "Ameyoko, Ueno"),
  R("Oskar Kebab", "friendly", "Kebab", "Kebab", "Ameyoko, Ueno"),
  R("Vege Herb Saga", "friendly", "Other", "Vegetarian Indian Food", "Ueno")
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
    ...["Wagyu","Ramen","Kebab","Sushi","Japanese","Burger","Curry","Chinese","Pizza","Sweets & Tea","Other"].map(f => [f, f])
  ]},
  areaFilters: { key: "area", items: [["all", "All areas"],
    ...["Asakusa","Kaminarimon","Nishi-Asakusa","Minowa","Motoasakusa","Matsugaya","Negishi","Shin-Okachimachi","Ueno","Ameyoko, Ueno"].map(a => [a, a])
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
  body.innerHTML = `<h2></h2><p class="meta food"></p><p class="meta addr"></p>${r.note ? '<p class="meta note-line"></p>' : ""}<span class="badge ${s.cls}">${s.label}</span>`;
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
  if (state.status === "certified" && r.status !== "certified") return false;
  if (state.status === "verify" && r.status !== "verify") return false;
  if (state.status === "friendly" && !["friendly", "options"].includes(r.status)) return false;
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
  $("count").textContent = `${list.length} restaurants`;
}

render();
