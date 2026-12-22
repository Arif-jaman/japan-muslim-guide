/*
  প্রতিটি sushi bar-এর ডেটা এখানে।
  R(name, status, area, note, address?, phone?, url?, image?)
  - status  : "certified" | "friendly" | "verify"
  - note    : কার্ডে এক লাইনের তথ্য (যেমন কী ধরনের সার্ভিস)
  - address / phone : শুধু যেগুলো পাওয়া গেছে সেগুলো বসানো। ফাঁকা থাকলে "Not verified yet"।
  - url     : official website (যাচাই করার পর বসাও)। ফাঁকা থাকলে Google Maps লিংক খুলবে।
  - image   : image/ ফোল্ডারের ফাইল। ফাঁকা রাখলে নাম থেকে নিজে তৈরি হয়।
  নতুন sushi bar পেলে নিচের array-তে R(...) লাইন যোগ করলেই কার্ড তৈরি হবে।
*/
const STATUS = {
  certified: { label: "Halal-Certified",        cls: "b-certified" },
  friendly:  { label: "Halal-Friendly",         cls: "b-friendly" },
  verify:    { label: "Halal Status to Verify", cls: "b-verify" }
};

const R = (name, status, area, note, address = "", phone = "", url = "", image = "") =>
  ({ name, status, area, note, address, phone, url, image });

const places = [
  R("Asakusa Sushi Ken", "certified", "Asakusa",
    "Reported as Tokyo's first halal-certified sushi restaurant."),
  R("Sushi Bar FUJIYAMA TOKYO Shinjuku East Exit", "friendly", "Shinjuku",
    "All-you-can-eat sushi with a halal-friendly menu.", "5-15-2 Shinjuku, Shinjuku-ku"),
  R("Sushi Sakaba FUJIYAMA TOKYO Akihabara Main Branch", "friendly", "Akihabara",
    "All-you-can-eat sushi with halal-friendly plans.", "1-20 Kanda Sakumacho, Chiyoda-ku", "03-5577-5352"),
  R("Sushi Zanmai Tsukiji", "verify", "Tsukiji",
    "Listed as halal-friendly by one guide only. Ask the staff.", "4-10-2 Tsukiji, Chuo-ku"),
  R("SOU Higashi Kanda", "verify", "Higashi-Kanda",
    "Listed on a halal sushi page of a booking site. Halal status not confirmed."),
  R("Sushi Chidui", "verify", "Tokyo (area not verified)",
    "Listed on a halal sushi page of a booking site. Halal status not confirmed."),
  R("Tokyo Sushi Bowl", "verify", "Tokyo (area not verified)",
    "Listed on a halal sushi page of a booking site. Halal status not confirmed.")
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

const state = { q: "", status: "all", area: "all" };
const $ = id => document.getElementById(id);

const AREAS = ["Asakusa", "Shinjuku", "Akihabara", "Higashi-Kanda", "Tsukiji", "Tokyo (area not verified)"];

/* ---------- Filters ---------- */
const FILTERS = {
  statusFilters: { key: "status", items: [["all", "All"], ["certified", "Halal-Certified"], ["friendly", "Halal-Friendly"], ["verify", "To Verify"]] },
  areaFilters: { key: "area", items: [["all", "All areas"], ...AREAS.map(a => [a, a === "Tokyo (area not verified)" ? "Area not verified" : a])] }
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
  d.innerHTML = "<b>Halal Sushi</b><span></span>";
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
    <p class="meta area"></p><p class="meta note"></p><p class="meta addr"></p><p class="meta phone"></p>
    <span class="badge ${s.cls}">${s.label}</span>`;
  const link = body.querySelector(".card-link");
  link.href = linkFor(p);
  link.textContent = p.name;
  link.setAttribute("aria-label", `${p.name} – open in new tab`);
  body.querySelector(".area").textContent = p.area;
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
  if (state.area !== "all" && p.area !== state.area) return false;
  if (state.q) {
    const hay = [p.name, p.area, STATUS[p.status].label, p.note, p.address].join(" ").toLowerCase();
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
  $("count").textContent = `${list.length} ${list.length === 1 ? "sushi bar" : "sushi bars"} found`;
}

render();
