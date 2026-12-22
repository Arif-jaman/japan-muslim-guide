/*
  প্রতিটি দানের পেজ/প্রকল্পের ডেটা এখানে।
  R(name, status, cause, place, org, note, url, image?)
  - status : "active" | "closed" | "verify"
      active = দানের পেজ খোলা পাওয়া গেছে (যাচাই করে নিও)
      closed = প্রচারণা বন্ধ বা শেষ
      verify = সংগঠন/প্রকল্পের তথ্য কম, আগে নিশ্চিত হও
  - cause  : "Mosque" | "Mosque construction" | "Education" | "Cemetery" | "Zakat & charity"
  - url    : দানের অফিসিয়াল পেজ। কার্ডে ক্লিক করলে এটাই খোলে।
  নিরাপত্তার জন্য কোনো ব্যাংক অ্যাকাউন্ট নম্বর এখানে রাখা হয়নি।
  নতুন পেজ পেলে নিচের array-তে R(...) লাইন যোগ করলেই কার্ড তৈরি হবে।
*/
const STATUS = {
  active: { label: "Donation Page Found", cls: "b-open" },
  closed: { label: "Campaign Closed",     cls: "b-planned" },
  verify: { label: "Check Before Giving", cls: "b-verify" }
};

const R = (name, status, cause, place, org, note, url, image = "") =>
  ({ name, status, cause, place, org, note, url, image });

const places = [
  R("Tokyo Camii & Diyanet Foundation", "active", "Mosque", "Shibuya, Tokyo", "Tokyo Camii & Diyanet Turkish Culture Center",
    "General donations plus a project for a Research Center with an Islamic library. Online donation is on its official page.",
    "https://tokyocamii.org/tokyo-camii-donations"),
  R("Tokyo International Islamia School (IISO)", "active", "Education", "Otsuka, Tokyo", "Japan Islamic Trust",
    "Funds the International Islamia School Otsuka, a school for Muslim children, run by the Japan Islamic Trust.",
    "https://launchgood.com/v4/campaign/educate_japans_next_generation_of_muslim_tokyo_international_islamia_school"),
  R("Japan Islamic Trust and Syrian Hands Ramadan Campaign", "closed", "Zakat & charity", "Otsuka, Tokyo", "Japan Islamic Trust with Syrian Hands",
    "A Ramadan 2025 campaign for zakat and sadaqah that supported Syrian orphans. It may reopen in another Ramadan.",
    "https://syrianhands.squarespace.com/programs/ramadan-campaign"),
  R("Al-Muttaqin Mosque (Matsudo Masjid)", "active", "Mosque construction", "Matsudo, Chiba", "Islamic Circle of Japan",
    "Raising funds for a building and renovation of a central masjid in Matsudo, a suburb of Tokyo. Several fundraising pages exist, so use the organiser's own link.",
    "https://launchgood.com/v4/campaign/build_a_masjid_in_chiba_japan"),
  R("Tsukuba Masjid", "active", "Mosque construction", "Tsukuba, Ibaraki", "Tsukuba Masjid community",
    "Donations for a new masjid and Islamic community center in Tsukuba, and for upkeep.",
    "https://donorbox.org/masjidtsukuba"),
  R("North Osaka Masjid Project", "active", "Mosque construction", "Osaka", "Local Muslim community (name not verified)",
    "Aims to build the first full-scale masjid in north Osaka. The campaign page lists a first-step goal of 220,000 USD.",
    "https://launchgood.com/v4/campaign/support_muslims_in_osaka_japan_in_their_project"),
  R("Help Bring Islam to Japan (Masjid & Cultural Center)", "verify", "Mosque construction", "Japan (city not verified)", "Organiser not verified",
    "A fundraiser for a masjid and Islamic cultural center. The page says about 150,000 USD was raised in five years. Check who runs it.",
    "https://launchgood.com/project/help_bring_islam_to_japan"),
  R("Japan Muslim Cemetery Project (Chiba Islamic Cultural Center)", "closed", "Cemetery", "Chiba, about 90 minutes from central Tokyo", "Chiba Islamic Cultural Center",
    "Planned a 3,000 sq m cemetery for 800 to 1,000 graves. The campaign closed short of its goal. Check with the center for a new way to give.",
    "https://launchgood.com/v4/campaign/build_muslim_graveyard_in_japan"),
  R("Transparent Hands (zakat from Japan)", "verify", "Zakat & charity", "Pakistan (accepts gifts from Japan)", "Transparent Hands",
    "A Pakistani charity that pays for medical care. Its page explains how people in Japan can give zakat. It is not based in Japan.",
    "https://transparenthands.org/how-to-pay-zakat-from-japan")
];

/* ---------- Image file names (auto, duplicates get -2, -3) ---------- */
const slugSeen = {};
places.forEach(p => {
  if (p.image) return;
  const base = p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  slugSeen[base] = (slugSeen[base] || 0) + 1;
  p.image = base + (slugSeen[base] > 1 ? "-" + slugSeen[base] : "") + ".jpg";
});

const state = { q: "", status: "all", cause: "all" };
const $ = id => document.getElementById(id);

const CAUSES = ["Mosque", "Mosque construction", "Education", "Cemetery", "Zakat & charity"];

/* ---------- Filters ---------- */
const FILTERS = {
  statusFilters: { key: "status", items: [["all", "All"], ["active", "Donation Page Found"], ["verify", "Check Before Giving"], ["closed", "Campaign Closed"]] },
  causeFilters: { key: "cause", items: [["all", "All causes"], ...CAUSES.filter(c => places.some(p => p.cause === c)).map(c => [c, c])] }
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
  d.querySelector("b").textContent = p.cause;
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
    <p class="meta area"></p><div class="tags"><span class="tag"></span></div><p class="meta note"></p><p class="meta org"></p>
    <span class="badge ${s.cls}">${s.label}</span>`;
  const link = body.querySelector(".card-link");
  link.href = p.url;
  link.textContent = p.name;
  link.setAttribute("aria-label", `${p.name} – open donation page in new tab`);
  body.querySelector(".area").textContent = p.place;
  body.querySelector(".tag").textContent = p.cause;
  body.querySelector(".note").textContent = p.note;
  body.querySelector(".org").textContent = "Run by: " + p.org;
  card.appendChild(body);
  return card;
}

/* ---------- Render ---------- */
function matches(p) {
  if (state.status !== "all" && p.status !== state.status) return false;
  if (state.cause !== "all" && p.cause !== state.cause) return false;
  if (state.q) {
    const hay = [p.name, p.place, p.cause, p.org, p.note, STATUS[p.status].label].join(" ").toLowerCase();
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
  $("count").textContent = `${list.length} ${list.length === 1 ? "donation page" : "donation pages"} found`;
}

render();
