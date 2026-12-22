/*
  প্রতিটি মসজিদ / নামাজের জায়গার ডেটা এখানে।
  R(name, type, ward, area, address?, phone?, url?, image?)
  - type    : "mosque" | "prayer" | "musalla"
  - ward    : ফিল্টারের জন্য এলাকা (ward)। area : কার্ডে দেখানো ছোট এলাকার নাম।
  - address / phone : শুধু যেগুলো পাওয়া গেছে সেগুলো বসানো। ফাঁকা থাকলে "Not verified yet"।
  - url     : official website (যাচাই করার পর বসাও)। ফাঁকা থাকলে Google Maps লিংক খুলবে।
  - image   : image/ ফোল্ডারের ফাইল। ফাঁকা রাখলে নাম থেকে নিজে তৈরি হয় (যেমন "tokyo-camii-diyanet-turkish-culture-center.jpg")।
  Mosque ও Prayer Room দুই তালিকায় থাকা একই জায়গা এখানে একবারই আছে।
*/
const TYPE = {
  mosque:  { label: "Mosque",      cls: "b-mosque" },
  prayer:  { label: "Prayer Room", cls: "b-prayer" },
  musalla: { label: "Musalla",     cls: "b-musalla" }
};

const R = (name, type, ward, area, address = "", phone = "", url = "", image = "") =>
  ({ name, type, ward, area, address, phone, url, image });

const places = [
  // Mosques / Masjid
  R("Tokyo Camii & Diyanet Turkish Culture Center", "mosque", "Shibuya", "Yoyogi-Uehara", "1-19 Oyama-cho, Shibuya-ku", "03-5790-0760"),
  R("Islamic Center Japan", "mosque", "Setagaya", "Ohara"),
  R("Asakusa Mosque (Masjid Darul Arqam)", "mosque", "Taito", "Higashi-Asakusa", "1-9-12 Higashi-Asakusa, Taito-ku", "03-3871-6061"),
  R("Otsuka Masjid", "mosque", "Toshima", "Minami-Otsuka", "3-42-7 Minami-Otsuka, Toshima-ku", "03-3971-5631"),
  R("Makki Masjid Tokyo", "mosque", "Katsushika", "Yotsugi"),
  R("Al-Tawheed Masjid Hachioji", "mosque", "Western Tokyo", "Hachioji"),
  R("Shibuya Mushalla", "musalla", "Shibuya", "Shibuya"),
  R("As-Salaam Foundation / As-Salaam Masjid", "mosque", "Taito", "Okachimachi", "4-6-7 Taito, Taito-ku", "03-3836-3533"),
  R("Kinshicho Mosque", "mosque", "Sumida", "Kinshicho"),
  R("Kamata Masjid", "mosque", "Ota", "Kamata"),
  R("Dar Al Taqwa Nihon Islamic Bunka Center", "mosque", "Koto", "Ojima"),
  R("Shin-Okubo Masjid", "mosque", "Shinjuku", "Shin-Okubo"),
  R("Japan Muslim Association", "mosque", "Shinagawa", "Higashi-Gotanda"),
  R("Masjid Indonesia Tokyo", "mosque", "Meguro", "Meguro", "4-6-6 Meguro, Meguro-ku"),
  R("Akabane Mosque", "mosque", "Kita", "Akabane"),
  R("Masjid Nusantara – Akihabara Tokyo", "mosque", "Chiyoda", "Kanda-Sudacho", "Yamaume Building 5F, 2-17 Kanda-Sudacho, Chiyoda-ku"),
  R("Madina Masjid Tokyo", "mosque", "Kita", "Oji"),
  R("Tokyo Nishikasai Masjid", "mosque", "Edogawa", "Nishi-Kasai"),
  R("Aoto Masjid / Darul Uloom Tokyo", "mosque", "Katsushika", "Aoto"),
  R("Fussa Masjid (Former Haijima Masjid)", "mosque", "Western Tokyo", "Fussa"),
  R("Machida Central Mosque", "mosque", "Western Tokyo", "Machida"),
  R("Shin-Koiwa Masjid", "mosque", "Edogawa", "Shin-Koiwa"),
  R("Machida Masjid", "mosque", "Western Tokyo", "Machida"),
  R("Masjid Al Abrar Tokyo", "mosque", "Katsushika", "Katsushika"),
  R("East Tokyo Central Mosque & Cultural Center", "mosque", "Katsushika", "Katsushika"),
  R("Masjid Koganei Tokyo", "mosque", "Western Tokyo", "Koganei"),

  // Prayer rooms / facilities
  R("Hotel Chinzanso Tokyo", "prayer", "Bunkyo", "Bunkyo"),
  R("JNTO Tourist Information Center", "prayer", "Chiyoda", "Marunouchi"),
  R("Toyosu Senkyaku Banrai Prayer Room", "prayer", "Koto", "Toyosu"),
  R("Tokyo Midtown Prayer Space", "prayer", "Minato", "Roppongi"),
  R("Haneda Innovation City Prayer Room", "prayer", "Ota", "Haneda"),
  R("Sakura Hotel Hatagaya Prayer Room", "prayer", "Shibuya", "Hatagaya"),
  R("YUKI WORK Prayer Space", "prayer", "Shibuya", "Yoyogi-Uehara"),
  R("Agora Place Asakusa Prayer Room", "prayer", "Taito", "Asakusa"),
  R("Haneda Airport Terminal 2 Prayer Room (2F)", "prayer", "Ota", "Haneda"),
  R("Haneda Airport Terminal 2 Prayer Room (3F)", "prayer", "Ota", "Haneda"),
  R("Haneda Airport Terminal 3 Prayer Room (3F)", "prayer", "Ota", "Haneda"),
  R("JR Tokyo Station Prayer Room", "prayer", "Chiyoda", "Tokyo Station"),
  R("Juntendo Hospital Prayer Room", "prayer", "Bunkyo", "Hongo"),
  R("Shibuya PARCO Prayer Space (5F)", "prayer", "Shibuya", "Shibuya"),
  R("SMALL WORLDS TOKYO Prayer Room", "prayer", "Koto", "Ariake"),
  R("Takanawa Gateway City Prayer Room", "prayer", "Minato", "Takanawa"),
  R("Tokyo Dome City Prayer Room", "prayer", "Bunkyo", "Suidobashi"),
  R("Tokyo Port City Takeshiba Prayer Room", "prayer", "Minato", "Takeshiba"),
  R("Tokyo Skytree Prayer Space", "prayer", "Sumida", "Oshiage"),
  R("Sunshine City Prince Hotel Prayer Space", "prayer", "Toshima", "Ikebukuro"),
  R("Islamic Culture Exchange Center in Japan", "prayer", "Shinagawa", "Gotanda")
];

/* ---------- Image file names (auto, duplicates get -2, -3) ---------- */
const slugSeen = {};
places.forEach(p => {
  if (p.image) return;
  const base = p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  slugSeen[base] = (slugSeen[base] || 0) + 1;
  p.image = base + (slugSeen[base] > 1 ? "-" + slugSeen[base] : "") + ".jpg";
});

/* ---------- Helpers ---------- */
const mapsLink = p =>
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(`${p.name} ${p.address || p.area} Tokyo`);
const linkFor = p => p.url || mapsLink(p);

const state = { q: "", type: "all", ward: "all" };
const $ = id => document.getElementById(id);

const WARDS = ["Shibuya", "Setagaya", "Taito", "Toshima", "Katsushika", "Sumida", "Ota", "Koto", "Shinjuku", "Shinagawa",
  "Meguro", "Kita", "Chiyoda", "Edogawa", "Bunkyo", "Minato", "Western Tokyo"];

/* ---------- Filters ---------- */
const FILTERS = {
  typeFilters: { key: "type", items: [["all", "All"], ["mosque", "Mosque"], ["prayer", "Prayer Room"], ["musalla", "Musalla"]] },
  wardFilters: { key: "ward", items: [["all", "All areas"], ...WARDS.map(w => [w, w])] }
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
function placeholder(p) {
  const d = document.createElement("div");
  d.className = "placeholder";
  d.innerHTML = "<b></b><span></span>";
  d.querySelector("b").textContent = TYPE[p.type].label;
  d.querySelector("span").textContent = p.name;
  return d;
}

function makeCard(p) {
  const card = document.createElement("article");
  card.className = "card";

  const img = document.createElement("img");
  img.className = "card-img";
  img.src = "image/" + p.image;
  img.alt = p.name;
  img.loading = "lazy";
  img.width = 600; img.height = 220;
  img.addEventListener("error", () => img.replaceWith(placeholder(p)), { once: true });
  card.appendChild(img);

  const t = TYPE[p.type];
  const body = document.createElement("div");
  body.className = "card-body";
  body.innerHTML = `<h2><a class="card-link" target="_blank" rel="noopener noreferrer"></a></h2>
    <p class="meta area"></p><p class="meta addr"></p><p class="meta phone"></p>
    <span class="badge ${t.cls}">${t.label}</span>`;
  const link = body.querySelector(".card-link");
  link.href = linkFor(p);
  link.textContent = p.name;
  link.setAttribute("aria-label", `${p.name} – open in new tab`);
  body.querySelector(".area").textContent = `${p.area}${p.ward === p.area || p.ward === "Western Tokyo" ? "" : ", " + p.ward}`;
  body.querySelector(".addr").textContent = p.address || "Address: Not verified yet";
  const ph = body.querySelector(".phone");
  if (p.phone) {
    ph.append("Phone: ");
    const a = document.createElement("a");
    a.className = "tel";
    a.href = "tel:" + p.phone.replace(/[^\d+]/g, "");
    a.textContent = p.phone;
    ph.appendChild(a);
  } else {
    ph.textContent = "Phone: Not verified yet";
  }
  if (p.type === "prayer") {
    const w = document.createElement("p");
    w.className = "meta warn";
    w.textContent = "Check entry rules before you go.";
    body.insertBefore(w, body.querySelector(".badge"));
  }
  card.appendChild(body);
  return card;
}

/* ---------- Render ---------- */
function matches(p) {
  if (state.type !== "all" && p.type !== state.type) return false;
  if (state.ward !== "all" && p.ward !== state.ward) return false;
  if (state.q) {
    const hay = [p.name, p.area, p.ward, TYPE[p.type].label, p.address].join(" ").toLowerCase();
    if (!state.q.split(/\s+/).every(w => hay.includes(w))) return false;
  }
  return true;
}

function render() {
  const list = places.filter(matches);
  const frag = document.createDocumentFragment();
  list.forEach(p => frag.appendChild(makeCard(p)));
  $("grid").replaceChildren(frag);
  $("empty").hidden = list.length > 0;
  $("count").textContent = `${list.length} ${list.length === 1 ? "place" : "places"} found`;
}

render();
