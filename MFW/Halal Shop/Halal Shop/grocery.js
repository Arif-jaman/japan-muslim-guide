/*
  প্রতিটি দোকানের ডেটা এখানে।
  R(name, category, area, image?, url?, address?, products?)
  - image   : image/ ফোল্ডারে ফাইলের নাম। ফাঁকা রাখলে নাম থেকে নিজে তৈরি হয় (যেমন "mb-halal-supershop.jpg")।
              একই নামের দ্বিতীয় দোকান পায় "-2" (যেমন "rogers-kichijoji-2.jpg")। ফাইল না থাকলে placeholder দেখাবে।
  - url     : official website (যাচাই করার পর বসাও)। ফাঁকা থাকলে Google Maps search লিংক খুলবে।
  - address : নিশ্চিত ঠিকানা (চাইলে শেষে ফোন নম্বর: "Okubo 1-1-1 · 03-xxxx-xxxx")। ফাঁকা থাকলে "Not verified yet"।
  - products: যাচাই করা পণ্য, যেমন ["Beef", "Spices"]। ফাঁকা থাকলে কিছু দেখাবে না।
  category শুধু দোকানের নাম দেখে ধরা হয়েছে, halal certification নয়।
*/
const CATEGORY = {
  meat:   { label: "Halal Meat Shop",     cls: "b-meat" },
  halal:  { label: "Halal Grocery",       cls: "b-halal" },
  asian:  { label: "Asian Grocery",       cls: "b-asian" },
  import: { label: "Imported Food Shop",  cls: "b-import" },
  conv:   { label: "Convenience Store",   cls: "b-conv" },
  store:  { label: "Halal Food Store",    cls: "b-store" },
  verify: { label: "Verification Needed", cls: "b-verify" }
};

const R = (name, cat, area, image = "", url = "", address = "", products = []) =>
  ({ name, cat, area, image, url, address, products });

const shops = [
  R("MB Halal Supershop (MB SEMBAKO)", "store", "Okubo"),
  R("TOKIWADO KAMINARI-OKOSHI HONPO", "verify", "Asakusa"),
  R("Oishi Halal", "store", "Oji"),
  R("TAJ Enterprise Ltd", "verify", "Ayase"),
  R("Maya Bazar", "asian", "Meguro"),
  R("Darvish Shop", "verify", "Ningyocho / Kodemmacho"),
  R("Seven-Eleven Edogawa Nishi-Kasai 7-chome", "conv", "Nishi-Kasai"),
  R("Rogers Asakusa Store", "verify", "Asakusa"),
  R("Seven-Eleven Akihabara Eki-Kita", "conv", "Akihabara"),
  R("Rose Family Foods Shiokubo", "verify", "Okubo"),
  R("Asia Halal Food", "store", "Itabashi"),
  R("Holy Heart Halal Food", "store", "Shin-Koiwa"),
  R("NASCO HALAL FOOD Shinjuku No.1", "store", "Okubo"),
  R("Japan Halal Bazar", "halal", "Kameido"),
  R("Manakamana Halal Food Hachioji", "store", "Hachioji"),
  R("Seven-Eleven Nishi-Kasai 3-chome", "conv", "Nishi-Kasai"),
  R("Al Barakah", "verify", "Kameari / Aoto"),
  R("Sonali Halal Food", "store", "Oji"),
  R("National Mart Shin Okubo", "verify", "Okubo"),
  R("Rogers Kichijoji", "verify", "Kichijoji"),
  R("APNA BAZAAR", "asian", "Funabori / Mizue"),
  R("RAHMANIA HALAL FOOD SHOP", "store", "Otsuka"),
  R("JB Halal Food", "store", "Okubo"),
  R("halal_tokyo", "verify", "Mejiro"),
  R("Seven-Eleven Edogawa Seishin Plaza", "conv", "Nishi-Kasai"),
  R("HOLY HALAL FOOD", "store", "Shin-Koiwa"),
  R("South Asian Halal Mart", "halal", "Oji"),
  R("SPICY FOOD NETWORK", "verify", "Akihabara"),
  R("Seven-Eleven Toshima Minami-Otsuka 3-Chome", "conv", "Otsuka"),
  R("Seven-Eleven Edogawa Nishi-Kasai 4-chome", "conv", "Nishi-Kasai"),
  R("Star Bazar Ojima", "asian", "Funabori / Mizue"),
  R("Al-Flah Supermarket", "verify", "Ikebukuro"),
  R("Shinjuku Halal Food", "store", "Okubo"),
  R("SPICY FOOD NETWORK", "verify", "Kanda"),
  R("Seven-Eleven Asakusa Kaminarimon-mae", "conv", "Asakusa"),
  R("Nasco Halal Food", "store", "Okubo"),
  R("IndoBazaar", "asian", "Kamata"),
  R("Sikder Asian Halal Food", "asian", "Kameari / Aoto"),
  R("NASCO HALAL FOOD Shinjuku No.2", "store", "Okubo"),
  R("PROBASHI HALAL FOOD Ikebukuro", "store", "Ikebukuro"),
  R("Seven-Eleven Edogawa Naka-Kasai 3-chome Nishi", "conv", "Nishi-Kasai"),
  R("ASIAN BAZAAR", "asian", "Kamata"),
  R("Hayabusa Halal Market", "halal", "Kanda"),
  R("Jannat Halal Food", "store", "Okubo"),
  R("FATIMAH STORE", "verify", "Ueno"),
  R("Ohtsuya Shouten", "verify", "Ueno"),
  R("KALIBER", "verify", "Mejiro"),
  R("HALAL TOKYO StoreHouse by KALIBER", "store", "Mejiro"),
  R("MAYA BAZAAR", "asian", "Meguro"),
  R("MIC Japan Halal Food", "store", "Okubo"),
  R("BATICROM Foods", "import", "Akabane"),
  R("Rogers Kichijoji", "verify", "Kichijoji")
];

/* ---------- Image file names (auto, duplicates get -2, -3) ---------- */
const slugSeen = {};
shops.forEach(s => {
  if (s.image) return;
  const base = s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  slugSeen[base] = (slugSeen[base] || 0) + 1;
  s.image = base + (slugSeen[base] > 1 ? "-" + slugSeen[base] : "") + ".jpg";
});

/* ---------- Helpers ---------- */
const mapsLink = s =>
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(`${s.name} ${s.area} Tokyo`);
const linkFor = s => s.url || mapsLink(s);

const state = { q: "", cat: "all", area: "all" };
const $ = id => document.getElementById(id);

const AREAS = ["Shin-Okubo / Okubo", "Shinjuku", "Ueno", "Ikebukuro", "Otsuka", "Akabane", "Kanda", "Akihabara",
  "Asakusa", "Kamata", "Meguro", "Oji", "Kameido", "Kameari", "Nishi-Kasai", "Hachioji", "Kichijoji"];

// Which area filters a shop belongs to (Shin-Okubo is in Shinjuku ward)
function areaGroups(s) {
  if (s.area === "Okubo") return ["Shin-Okubo / Okubo", "Shinjuku"];
  const hit = AREAS.find(a => a !== "Shin-Okubo / Okubo" && s.area.includes(a));
  return [hit || "others"];
}

/* ---------- Filters ---------- */
const FILTERS = {
  catFilters: { key: "cat", items: [
    ["all", "All Shops"], ["meat", "Halal Meat"], ["halal", "Halal Grocery"], ["asian", "Asian Grocery"],
    ["import", "Imported Food"], ["conv", "Convenience Store"], ["store", "Halal Food Store"], ["verify", "Verification Needed"]
  ]},
  areaFilters: { key: "area", items: [["all", "All areas"], ...AREAS.map(a => [a, a]), ["others", "Other Areas"]] }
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
  d.innerHTML = "<b>Halal Shop</b><span></span>";
  d.querySelector("span").textContent = name;
  return d;
}

function makeCard(s) {
  const a = document.createElement("a");
  a.className = "card";
  a.href = linkFor(s);
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.setAttribute("aria-label", `${s.name} – open in new tab`);

  const img = document.createElement("img");
  img.className = "card-img";
  img.src = "image/" + s.image;
  img.alt = s.name;
  img.loading = "lazy";
  img.width = 600; img.height = 220;
  img.addEventListener("error", () => img.replaceWith(placeholder(s.name)), { once: true });
  a.appendChild(img);

  const c = CATEGORY[s.cat];
  const body = document.createElement("div");
  body.className = "card-body";
  body.innerHTML = `<h2></h2><p class="meta area"></p><div class="tags"></div><p class="meta addr"></p><span class="badge ${c.cls}">${c.label}</span>`;
  body.querySelector("h2").textContent = s.name;
  body.querySelector(".area").textContent = s.area;
  body.querySelector(".addr").textContent = s.address || "Address: Not verified yet";
  const tags = body.querySelector(".tags");
  if (s.products.length) {
    s.products.forEach(p => { const t = document.createElement("span"); t.className = "tag"; t.textContent = p; tags.appendChild(t); });
  } else {
    tags.remove();
  }
  a.appendChild(body);
  return a;
}

/* ---------- Render ---------- */
function matches(s) {
  if (state.cat !== "all" && s.cat !== state.cat) return false;
  if (state.area !== "all" && !areaGroups(s).includes(state.area)) return false;
  if (state.q) {
    const hay = [s.name, s.area, CATEGORY[s.cat].label, ...s.products].join(" ").toLowerCase();
    if (!state.q.split(/\s+/).every(w => hay.includes(w))) return false;
  }
  return true;
}

function render() {
  const list = shops.filter(matches);
  const frag = document.createDocumentFragment();
  list.forEach(s => frag.appendChild(makeCard(s)));
  $("grid").replaceChildren(frag);
  $("empty").hidden = list.length > 0;
  $("count").textContent = `${list.length} ${list.length === 1 ? "shop" : "shops"} found`;
}

render();
