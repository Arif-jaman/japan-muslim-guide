/*
  প্রতিটি কবরস্থানের ডেটা এখানে।
  R(name, status, region, place, org, note, url?, image?)
  - status : "open" | "limited" | "verify" | "planned"
      open    = সূত্রে মুসলিম দাফন গ্রহণের কথা আছে
      limited = দাফন চলে, কিন্তু জায়গা কম বা সীমিত
      verify  = শুধু নাম/অল্প তথ্য পাওয়া গেছে, আগে নিশ্চিত করো
      planned = পরিকল্পনা বা স্থগিত, এখনো চালু নয়
  - region : Hokkaido | Tohoku | Kanto | Chubu | Kansai | Chugoku | Kyushu
  - place  : প্রদেশ ও শহর
  - org    : যে মসজিদ/সংস্থা পরিচালনা বা সমন্বয় করে (জানা থাকলে)
  - url    : official website। ফাঁকা থাকলে Google Maps লিংক খুলবে।
  সঠিক ঠিকানা এখনো যাচাই হয়নি, তাই কার্ডে "Not verified yet" দেখায়।
  নতুন কবরস্থান পেলে নিচের array-তে R(...) লাইন যোগ করলেই কার্ড তৈরি হবে।
*/
const STATUS = {
  open:    { label: "Accepts Muslim Burial", cls: "b-open" },
  limited: { label: "Limited Space",         cls: "b-limited" },
  verify:  { label: "Check Availability",    cls: "b-verify" },
  planned: { label: "Planned / On Hold",     cls: "b-planned" }
};

const R = (name, status, region, place, org, note, url = "", image = "") =>
  ({ name, status, region, place, org, note, url, image });

const places = [
  // Hokkaido
  R("Yoichi Reien", "limited", "Hokkaido", "Yoichi, Hokkaido", "Hokkaido Islamic Society (Sapporo Mosque)",
    "A regular cemetery in Yoichi with burial rights for Muslims. A 2020 report said only 4 to 5 free spaces were left.",
    "https://www.sapporomasjid.com/services/burial-assistance/"),

  // Kanto
  R("Yawara Muslim Graveyard", "open", "Kanto", "Tsukubamirai, Ibaraki", "Japan Islamic Trust (Otsuka Mosque)",
    "Has an office and prayer room, and room for about 450 graves. One older source gave a cost of 135,000 yen per grave. Ask for current fees."),
  R("Muslim Graveyard Ibaraki Japan (MGIJ)", "open", "Kanto", "Omitama, Ibaraki", "Madinah Mosque",
    "Muslim graveyard run with Madinah Mosque.", "http://www.mgij.org/"),
  R("Joso Temple Cemetery (Muslim plots)", "open", "Kanto", "Joso, Ibaraki", "Japan Islamic Trust",
    "A Buddhist temple cemetery where the Japan Islamic Trust rents 500 plots for Muslim burials."),
  R("Honjo Kodama Seichi Reien", "open", "Kanto", "Honjo, Saitama", "Cemetery owner",
    "A regular cemetery that accepts burial in all areas. Known for white tombstones with Arabic script."),
  R("Tama Muslim Graveyard", "verify", "Kanto", "Tokyo", "Islamic Center Japan (listed)",
    "Named in one guide only. Ask Islamic Center Japan for the location and availability."),

  // Chubu
  R("Yamanashi Muslim Cemetery (Monju-in Enzan Islam Reien)", "open", "Chubu", "Koshu, Yamanashi", "Japan Muslim Association",
    "Long-running cemetery used by Muslims from across Japan."),
  R("Shimizu Reien Islamic Cemetery", "open", "Chubu", "Shizuoka City, Shizuoka", "Islamic Center Japan",
    "Offers burial plots for Muslims."),

  // Kansai
  R("Hashimoto Muslim Graveyard", "open", "Kansai", "Hashimoto, Wakayama", "Osaka-area Muslim community",
    "Serves the Kansai region. Another source lists an Osaka Islamic Center Reien in Wakayama, which may be the same place.",
    "http://hashimotograveyard.jp/"),
  R("Kobe Foreigners Cemetery (Muslim section)", "verify", "Kansai", "Kobe, Hyogo", "Kobe Muslim Mosque (listed)",
    "Listed by Kobe Muslim Mosque. Current availability not verified."),
  R("Kyoto Koraiji International Burial Cemetery", "limited", "Kansai", "Kyoto", "Koraiji temple",
    "A temple-run cemetery that offers a limited number of plots for Muslim burials."),

  // Chugoku
  R("Hiroshima Islamic Cultural Center Cemetery", "verify", "Chugoku", "Hiroshima", "Hiroshima Islamic Cultural Center",
    "A recently set up Muslim graveyard, mentioned in one report. Location and availability not verified."),

  // Kyushu
  R("Beppu Catholic Church Cemetery", "limited", "Kyushu", "Beppu, Oita", "Catholic Beppu Church with Beppu Muslim Association",
    "The only place Muslims could be buried in Kyushu, per a 2019 report. Space was running out."),
  R("Hiji Muslim Cemetery Project", "planned", "Kyushu", "Hiji, Oita", "Beppu Muslim Association",
    "Planned as Kyushu's first Muslim cemetery. On hold after the town mayor said he would not approve the sale of municipal land."),

  // Tohoku
  R("Miyagi Prefecture Muslim Cemetery Plan", "planned", "Tohoku", "Miyagi", "Miyagi Prefecture",
    "A planned earth-burial cemetery that would be the first in Tohoku. The governor said it will go ahead despite objections.")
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
  encodeURIComponent(`${p.name} ${p.place} Japan`);
const linkFor = p => p.url || mapsLink(p);

const state = { q: "", status: "all", region: "all" };
const $ = id => document.getElementById(id);

const REGIONS = ["Hokkaido", "Tohoku", "Kanto", "Chubu", "Kansai", "Chugoku", "Kyushu"];

/* ---------- Filters ---------- */
const FILTERS = {
  statusFilters: { key: "status", items: [["all", "All"], ["open", "Accepts Burial"], ["limited", "Limited Space"], ["verify", "Check Availability"], ["planned", "Planned / On Hold"]] },
  regionFilters: { key: "region", items: [["all", "All regions"], ...REGIONS.filter(r => places.some(p => p.region === r)).map(r => [r, r])] }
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
  d.innerHTML = "<b>Muslim Graveyard</b><span></span>";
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

  const s = STATUS[p.status];
  const body = document.createElement("div");
  body.className = "card-body";
  body.innerHTML = `<h2><a class="card-link" target="_blank" rel="noopener noreferrer"></a></h2>
    <p class="meta area"></p><p class="meta note"></p><p class="meta org"></p><p class="meta addr"></p>
    <span class="badge ${s.cls}">${s.label}</span>`;
  const link = body.querySelector(".card-link");
  link.href = linkFor(p);
  link.textContent = p.name;
  link.setAttribute("aria-label", `${p.name} – open in new tab`);
  body.querySelector(".area").textContent = p.place;
  body.querySelector(".note").textContent = p.note;
  body.querySelector(".org").textContent = "Managed by: " + p.org;
  body.querySelector(".addr").textContent = "Exact address: Not verified yet";
  card.appendChild(body);
  return card;
}

/* ---------- Render ---------- */
function matches(p) {
  if (state.status !== "all" && p.status !== state.status) return false;
  if (state.region !== "all" && p.region !== state.region) return false;
  if (state.q) {
    const hay = [p.name, p.place, p.region, p.org, p.note, STATUS[p.status].label].join(" ").toLowerCase();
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
  $("count").textContent = `${list.length} ${list.length === 1 ? "graveyard" : "graveyards"} found`;
}

render();
