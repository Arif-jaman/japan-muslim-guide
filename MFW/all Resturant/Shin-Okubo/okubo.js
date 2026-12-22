/*
  প্রতিটি রেস্টুরেন্টের ডেটা এখানে।
  R(name, status, food, note, address?, phone?, url?, image?)
  - status  : "certified" | "stated" | "friendly" | "verify"
      certified = কোনো listing-এ halal-certified লেখা আছে
      stated    = দোকান নিজে halal বলে/listing-এ halal লেখা, certificate যাচাই হয়নি
      friendly  = Muslim-friendly (certified নয়)
      verify    = halal status নিশ্চিত নয়
  - address / phone : শুধু যেগুলো পাওয়া গেছে। ফাঁকা থাকলে "Not verified yet"।
  - url     : official website। ফাঁকা থাকলে Google Maps লিংক খুলবে।
  - image   : image/ ফোল্ডারের ফাইল। ফাঁকা রাখলে নাম থেকে নিজে তৈরি হয়।
  নতুন রেস্টুরেন্ট পেলে নিচের array-তে R(...) লাইন যোগ করলেই কার্ড তৈরি হবে।
*/
const STATUS = {
  certified: { label: "Halal-Certified (per listing)", cls: "b-certified" },
  stated:    { label: "Says Halal",                    cls: "b-stated" },
  friendly:  { label: "Muslim-Friendly",               cls: "b-friendly" },
  verify:    { label: "Halal Status to Verify",        cls: "b-verify" }
};

const R = (name, status, food, note, address = "", phone = "", url = "", image = "") =>
  ({ name, status, food, note, address, phone, url, image });

const places = [
  R("Xiao Wei Yang Salam Halal Shin-Okubo", "certified", "Hotpot",
    "Mongolian-style hotpot. Listing says halal-certified, no pork, prayer room.",
    "2-17-3 Hyakunincho, Shinjuku-ku", "03-3368-1618", "https://halalfoodle.com/restaurants/japan/tokyo/shinjuku-city/xiao-wei-yang-salam-halal-shin-okubo-store-japan"),
  R("Halal Wagyu Ramen Okubo", "certified", "Ramen",
    "Ramen, rice bowls and Indonesian dishes. Listing says halal-certified, prayer space.",
    "1-20-16 Hyakunincho, Shinjuku-ku (1F-3F)"),
  R("MB Halal Wagyu Ramen Okubo", "certified", "Ramen",
    "Wagyu ramen and Indonesian dishes, 1 minute from Okubo Station. May be the same business as the one above. Please check.",
    "2-32-3 Hyakunincho, Shinjuku-ku"),
  R("Kabuki Shin Okubo Wagyu Sandwich & Hamburger", "certified", "Japanese",
    "Halal wagyu steak and burgers. Booking site lists it as halal-certified.",
    "1-1-28 Hyakunincho, Takahashi Building 1F, Shinjuku-ku"),
  R("Saray Okubo-ekimae Branch", "certified", "Turkish",
    "Turkish kebab chain. Listing says halal-certified."),
  R("Saray Okubo Station Square Branch", "certified", "Turkish",
    "Turkish kebab chain. Listing says halal-certified."),
  R("Nasco Kebab", "stated", "Turkish",
    "Kebab shop next to Green Nasco, run by the same owner.",
    "2-10-8 Hyakunincho, 1F, Shinjuku-ku"),
  R("Merah Putih Cafe", "stated", "Indonesian",
    "Home-style Indonesian food. The cafe says all ingredients are halal.",
    "2-10-9 Hyakunincho, Shinjuku-ku"),
  R("Salsina Halal Foods", "stated", "Bangladeshi",
    "Rice platters, curries and fish dishes. About 3 minutes from Shin-Okubo Station. Your Shinjuku list has a similar name, Sarsina. Check if they are the same shop."),
  R("Siddique National Mart Shin-Okubo Branch", "stated", "Pakistani",
    "Halal fast food restaurant with a South Asian grocery, 5 minutes from Shin-Okubo Station.",
    "1-1-21 Kitashinjuku, Osada Building 1F, Shinjuku-ku"),
  R("Nasco Food Court", "friendly", "Indian",
    "Indian, Turkish and Arabian dishes, run by an Indian owner."),
  R("Bintang Bali", "friendly", "Indonesian",
    "Indonesian dishes near Okubo Station. Not halal-certified and serves alcohol.",
    "2-27-3 Hyakunincho, Daini Hashimoto Building 3F, Shinjuku-ku"),
  R("Hisar", "friendly", "Turkish",
    "Turkish lunch sets and kebabs near Shin-Okubo Station.",
    "1-24-11 Hyakunincho, Shinjuku-ku"),
  R("Hannibal", "friendly", "Arab",
    "Listed as Muslim-friendly in your Shinjuku directory."),
  R("Solti", "friendly", "Nepali",
    "Listed as Muslim-friendly in your Shinjuku directory."),
  R("Siddique Hyakunincho", "verify", "Pakistani",
    "Branch of a Pakistani and Indian restaurant chain. Halal status not confirmed for this branch."),
  R("Efref Kebab", "verify", "Turkish",
    "24-hour takeout kebab shop near Okubo Station. Halal status not confirmed.",
    "2-23-1 Hyakunincho, Shinjuku-ku"),
  R("Jannat Halal Food", "verify", "Other",
    "Named in one guide as a halal food place in Shin-Okubo. It is also in your grocery directory.")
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
  encodeURIComponent(`${p.name} ${p.address || "Shin-Okubo"} Tokyo`);
const linkFor = p => p.url || mapsLink(p);

const state = { q: "", status: "all", food: "all" };
const $ = id => document.getElementById(id);

const FOODS = ["Turkish", "Indian", "Pakistani", "Bangladeshi", "Indonesian", "Nepali", "Arab", "Ramen", "Hotpot", "Japanese", "Other"];

/* ---------- Filters ---------- */
const FILTERS = {
  statusFilters: { key: "status", items: [["all", "All"], ["certified", "Halal-Certified"], ["stated", "Says Halal"], ["friendly", "Muslim-Friendly"], ["verify", "To Verify"]] },
  foodFilters: { key: "food", items: [["all", "All food"], ...FOODS.filter(f => places.some(p => p.food === f)).map(f => [f, f])] }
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
  d.querySelector("b").textContent = p.food + " food";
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
  body.querySelector(".area").textContent = p.food;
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
  if (state.food !== "all" && p.food !== state.food) return false;
  if (state.q) {
    const hay = [p.name, p.food, STATUS[p.status].label, p.note, p.address].join(" ").toLowerCase();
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
  $("count").textContent = `${list.length} ${list.length === 1 ? "restaurant" : "restaurants"} found`;
}

render();
