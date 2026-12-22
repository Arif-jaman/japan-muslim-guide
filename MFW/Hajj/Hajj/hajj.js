/*
  প্রতিটি এজেন্সির ডেটা এখানে।
  R(name, status, place, services, note, address?, phone?, url?, image?)
  - status   : "official" | "stated" | "reported"
      official = সরকারি/দূতাবাস অফিস
      stated   = এজেন্সি নিজে Hajj-এর অনুমোদন আছে বলে জানায়, যাচাই হয়নি
      reported = সংবাদ বা তাদের সাইটে Hajj/Umrah সেবার কথা আছে
  - services : ["Hajj", "Umrah", "Visa info"] ইত্যাদি
  - address / phone : শুধু যেগুলো পাওয়া গেছে। ফাঁকা থাকলে "Not verified yet"।
  - url      : official website। ফাঁকা থাকলে Google Maps লিংক খুলবে।
  টাকা দেওয়ার আগে Nusuk Hajj প্ল্যাটফর্মে বা দূতাবাসে এজেন্সির অনুমোদন যাচাই করো।
  নতুন এজেন্সি পেলে নিচের array-তে R(...) লাইন যোগ করলেই কার্ড তৈরি হবে।
*/
const STATUS = {
  official: { label: "Official Office",              cls: "b-open" },
  stated:   { label: "Says Authorized (Verify)",     cls: "b-stated" },
  reported: { label: "Offers Hajj / Umrah Services", cls: "b-limited" }
};

const R = (name, status, place, services, note, address = "", phone = "", url = "", image = "") =>
  ({ name, status, place, services, note, address, phone, url, image });

const places = [
  R("Embassy of Saudi Arabia in Japan, Consular Section", "official", "Tokyo",
    ["Visa info"],
    "Handles Saudi visa questions. Its site says Hajj and Umrah visas are not handled through the usual visa center.",
    "", "", "https://embassies.mofa.gov.sa/sites/japan/EN/Services/Pages/Visa-Requirements.aspx"),
  R("e-holidays Hajj", "stated", "Chuo-ku, Tokyo",
    ["Hajj", "Umrah"],
    "Says it is an authorized agent in Japan, approved by Saudi Arabia's Ministry of Hajj, with full Hajj packages.",
    "16-3 Nihombashi Koamicho, Wakabashi Building 2F, Chuo-ku, Tokyo 103-0016", "03-3252-0345", "http://www.e-holidays-hajj.jp/"),
  R("Hisar Travel (Japan Hajj)", "stated", "Japan (city not verified)",
    ["Hajj", "Umrah"],
    "Hajj registration page for pilgrims in Japan. Its site says it offers a comfort package from Japan at roughly 8,500 USD per person. Prices may have changed.",
    "", "", "https://www.japanhajj.com/hajj/"),
  R("H.I.S. Umrah and Hajj Travel", "reported", "Tokyo",
    ["Hajj", "Umrah"],
    "Japan's largest travel company. A 2023 report said it handled most arrangements for pilgrims leaving Japan. It also sells Umrah tours from Tokyo.",
    "", "", "https://www.his-j.com/tyo/tour/umrah/index.html"),
  R("Hijaz Hajj Umrah Ltd.", "stated", "Based in Bangladesh, serves Japan residents",
    ["Hajj"],
    "A Bangladesh agency with Hajj 2027 packages for Bangladeshis living in Japan. Says it has government approval. It is not located in Japan.",
    "", "", "https://www.hijazhajjnumrah.com/hajj-from-japan")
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
  encodeURIComponent(`${p.name} ${p.address || p.place} Japan`);
const linkFor = p => p.url || mapsLink(p);

const state = { q: "", status: "all", service: "all" };
const $ = id => document.getElementById(id);

const SERVICES = ["Hajj", "Umrah", "Visa info"];

/* ---------- Filters ---------- */
const FILTERS = {
  statusFilters: { key: "status", items: [["all", "All"], ["official", "Official Office"], ["stated", "Says Authorized"], ["reported", "Offers Services"]] },
  serviceFilters: { key: "service", items: [["all", "All services"], ...SERVICES.filter(s => places.some(p => p.services.includes(s))).map(s => [s, s])] }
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
  d.innerHTML = "<b>Hajj &amp; Umrah</b><span></span>";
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
    <p class="meta area"></p><div class="tags"></div><p class="meta note"></p><p class="meta addr"></p><p class="meta phone"></p>
    <span class="badge ${s.cls}">${s.label}</span>`;
  const link = body.querySelector(".card-link");
  link.href = linkFor(p);
  link.textContent = p.name;
  link.setAttribute("aria-label", `${p.name} – open in new tab`);
  body.querySelector(".area").textContent = p.place;
  const tags = body.querySelector(".tags");
  p.services.forEach(sv => { const t = document.createElement("span"); t.className = "tag"; t.textContent = sv; tags.appendChild(t); });
  body.querySelector(".note").textContent = p.note;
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
  card.appendChild(body);
  return card;
}

/* ---------- Render ---------- */
function matches(p) {
  if (state.status !== "all" && p.status !== state.status) return false;
  if (state.service !== "all" && !p.services.includes(state.service)) return false;
  if (state.q) {
    const hay = [p.name, p.place, p.note, p.address, ...p.services, STATUS[p.status].label].join(" ").toLowerCase();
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
  $("count").textContent = `${list.length} ${list.length === 1 ? "agency" : "agencies"} found`;
}

render();
