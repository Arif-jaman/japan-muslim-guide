/*
  প্রতিটি রেস্টুরেন্টের ডেটা এখানে।
  R(name, status, type, food, area, url, address, note, alcohol)
  - status : certified | listed | options | verify
  - type   : filter-এর জন্য খাবারের ধরন
  - alcohol: true হলে "Serves alcohol" ব্যাজ দেখাবে
  - image  : নাম থেকে নিজে নিজেই তৈরি হয় -> image/sumiyakiya-nishiazabu.jpg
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
  // 1. Halal certification info found
  R("Sumiyakiya Nishiazabu", "certified", "Yakiniku", "Halal Yakiniku (beef & chicken), halal Hida beef", "Nishi-Azabu",
    "http://sumiyakiya.com/", "西麻布3-20-16 · 03-3403-5397 · Mon–Sat 11:30–14:30, 18:00–23:30",
    "About 6 min walk from Roppongi Sta. exit 1A. Sundays/holidays: dinner on request."),
  R("DIPPALACE HERITAGE Roppongi", "certified", "Indian", "Indian & Thai food", "Roppongi",
    "", "六本木3-2-1 住友不動産六本木グランドタワー 2F",
    "Directory: halal certified, no pork, no alcohol, prayer room. Direct from Roppongi-itchome Sta."),
  R("Chicken Man Roppongi", "certified", "Japanese", "Japanese chicken dishes", "Roppongi",
    "", "六本木3-11-7 6F",
    "Directory: halal certified, no pork, no alcohol, prayer room."),

  // 2. Shop says halal / directory listing
  R("KATATATA Motoazabu (Ka Ta Ta Ta)", "listed", "Chinese", "Halal Chinese: dumplings, ramen, wok dishes", "Motoazabu",
    "", "元麻布3-2-20 · Near Hiroo Mosque",
    "Described as 100% halal meat. Halal Media says halal menus except alcoholic drinks, so alcohol seems to be sold.", true),
  R("NEFERTITI TOKYO Nishiazabu", "listed", "Middle Eastern", "Egyptian food, shisha", "Nishi-Azabu",
    "", "西麻布3-1-20 Dear Nishiazabu 1F · 03-6844-8208",
    "Website says 100% halal, staff gave verbal assurance. Alcohol is served.", true),
  R("SHINJUKU-TEI Akasaka (Halal Wagyu)", "listed", "Japanese", "Halal Wagyu dining", "Akasaka",
    "", "",
    "Listed on a halal directory as a halal wagyu restaurant. Address not confirmed. Expensive."),
  R("Organic Tokyo", "listed", "Indian", "Indian food", "Azabu",
    "", "麻布台3-4-9",
    "Tagged halal-certified on a directory, but the detail fields are empty. Confirm."),

  // 3. Halal options
  R("DIYA Roppongi Hills", "options", "Indian", "Halal & vegetarian Indian: curry, biryani, lamb chops", "Roppongi",
    "", "六本木6-10-1 Roppongi Hills B1 · 050-5457-0348",
    "Halal menu. Confirm which items use halal meat."),
  R("Hide Nishi-Azabu", "options", "Japanese", "Old-Tokyo Edo cuisine", "Nishi-Azabu",
    "", "西麻布2-25-24 FT Bldg 3F · 050-5593-9158 · Mon–Sat 18:00–24:00",
    "Halal storage and halal kitchen/cutlery, but no Muslim chef. Book ahead."),

  // 4. To verify
  R("Restaurant Aladdin", "verify", "Middle Eastern", "Iranian food", "Nishi-Azabu",
    "", "西麻布3-2-6 Roppongi Yasuda Bld 2F · 4 min from Roppongi Sta. exit 1C",
    "Listed on a halal directory, but no halal details found."),
  R("FALAFEL BROTHERS Roppongi", "verify", "Middle Eastern", "Vegan Israeli food, falafel", "Roppongi",
    "", "六本木5-1-10",
    "Vegan menu (no meat). Halal certification not stated. Ask about alcohol and sauces."),
  R("Gyukaku Akasaka", "verify", "Yakiniku", "Yakiniku", "Akasaka",
    "", "",
    "Appeared in a halal directory list, but Gyukaku is a regular chain. Confirm exactly what is halal."),
  R("Nirvanam Toranomon", "verify", "Indian", "South & North Indian curry", "Toranomon",
    "", "",
    "Listed on a halal directory feature. Confirm halal meat."),
  R("ITOSHO", "verify", "Vegetarian", "Shojin (Buddhist vegetarian) cuisine", "Azabu",
    "", "麻布十番3-4-7",
    "Vegetarian, tiny shop in Azabu-Juban. Confirm alcohol/mirin and halal status.")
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
    ...["Yakiniku","Japanese","Indian","Middle Eastern","Chinese","Vegetarian"].map(f => [f, f])
  ]},
  areaFilters: { key: "area", items: [["all", "All areas"],
    ...["Roppongi","Nishi-Azabu","Motoazabu","Azabu","Akasaka","Toranomon"].map(a => [a, a])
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
