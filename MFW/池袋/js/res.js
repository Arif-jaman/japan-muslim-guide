// Ikebukuro-র halal restaurant data.
// ⚠️ halal status যাচাই না হলে "Halal Certified" লিখবে না — tag-এর type "unknown" ব্যবহার করো।
// 📷 ছবি: images/ ফোল্ডারে  <img>.jpg  নামে নিজের (বা অনুমতি পাওয়া) ছবি রাখলেই card-এ দেখাবে।
//    ছবি না থাকলে সুন্দর placeholder দেখায়।
// 🔗 website "#" বা খালি থাকলে card-এ click করলে Google Maps-এ খুঁজে দেখায়।
const UNVERIFIED = { type: "unknown", label: "Halal status not verified" };
const LISTED = { type: "unknown", label: "Listed as halal · not verified" };

const restaurants = [
  // ---- আগের restaurant গুলো (অপরিবর্তিত) ----
  { img: "shinjukutei", nameJp: "池袋", nameEn: "Halal Wagyu Ramen Shinjuku-tei (Ikebukuro)", location: "Ikebukuro, Tokyo",
    tags: [{ type: "halal", label: "Halal Certified Restaurant" }, { type: "prayer", label: "Prayer Room" }],
    website: "https://www.halal-shinjukutei.com/ikebukuro-store" },
  { img: "shoutaian", nameJp: "池袋", nameEn: "Halal Wagyu Shabu Shabu Shoutaian", location: "Minami-Ikebukuro, Tokyo",
    tags: [{ type: "halal", label: "Halal Certified Restaurant" }],
    website: "https://www.groovyjapan.com/en/halal-wagyu-shabu-shoutaian-ikebukuro/" },
  { img: "malaychan-satu", nameJp: "池袋", nameEn: "Malaychan Satu", location: "Ikebukuro West Side, Tokyo",
    tags: [{ type: "halal", label: "Halal Certified Restaurant" }], website: "#" },
  { img: "saffron", nameJp: "池袋", nameEn: "Saffron Ikebukuro", location: "Ikebukuro East Side, Tokyo",
    tags: [{ type: "halal", label: "Halal-Friendly Restaurant" }], website: "#" },

  // ---- নতুন যোগ করা ----
  { img: "kaenzan", nameJp: "火焔山蘭州拉麺 池袋店", nameEn: "Kaenzan Lanzhou Lamian", cuisine: "蘭州拉麺 / Chinese", location: "Ikebukuro, Tokyo",
    tags: [{ type: "halal", label: "Owner-stated halal" }, { type: "warn", label: "Not certified" }, { type: "warn", label: "Alcohol served" }],
    note: "Whole kitchen checked by Halal Navi staff.", website: "" },
  { img: "aliya", nameJp: "アリヤ ハラールレストラン 池袋", nameEn: "Aliya Halal Restaurant - Ikebukuro", location: "Ikebukuro, Tokyo", tags: [LISTED], website: "" },
  { img: "dopam", nameJp: "花帽新疆料理 ドパム ウイグル料理 halal", nameEn: "Dopam (Uyghur / Xinjiang cuisine)", cuisine: "新疆・ウイグル料理", location: "Ikebukuro, Tokyo", tags: [LISTED], website: "" },
  { img: "gyumon", nameJp: "牛門 池袋店", nameEn: "Gyumon Ikebukuro", cuisine: "Halal Wagyu / Japanese BBQ", location: "Ikebukuro, Tokyo", tags: [LISTED], website: "" },
  { img: "su-rou-fang", nameJp: "酥肉坊", nameEn: "", cuisine: "Halal Chinese", location: "Ikebukuro, Tokyo", tags: [LISTED], website: "" },
  { img: "marhaba", nameJp: "マルハバ ハラールレストラン", nameEn: "Marhaba Halal Restaurant", cuisine: "Pakistani", location: "Ikebukuro, Tokyo", tags: [LISTED], website: "" },
  { img: "grill-hunter", nameJp: "", nameEn: "Grill Hunter Halal", location: "Ikebukuro, Tokyo", tags: [LISTED], website: "" },
  { img: "nice-kebab", nameJp: "ナイスケバブ", nameEn: "Nice! Kebab!", cuisine: "Turkish / Kebab", location: "Ikebukuro, Tokyo", tags: [UNVERIFIED], website: "" },
  { img: "mad-chefs", nameJp: "Halal MAD CHEFs 池袋サンシャイン通り店", nameEn: "Halal MAD CHEFs Ikebukuro Sunshine-dori", location: "Ikebukuro, Tokyo", tags: [LISTED], website: "" },
  { img: "tokyo-halal-deli", nameJp: "立教大学池袋キャンパス", nameEn: "Tokyo Halal Deli & Cafe Restaurant", location: "Rikkyo University Ikebukuro Campus, Tokyo", tags: [LISTED], website: "" },
  { img: "dolan-bullbrothers", nameJp: "", nameEn: "Uyghur Cuisine DOLAN & Bullbrothers Lanzhou Beef Noodles Ikebukuro (Halal)", cuisine: "Uyghur / Lanzhou beef noodles", location: "Ikebukuro, Tokyo", tags: [LISTED], website: "" },
  { img: "efe-kebab", nameJp: "エフェケバブ", nameEn: "Efe Kebab", cuisine: "Turkish", location: "Ikebukuro, Tokyo", tags: [UNVERIFIED], website: "" },
  { img: "jiang-lai", nameJp: "ジャンライ", nameEn: "Jiang Lai", cuisine: "Uyghur cuisine", location: "Ikebukuro, Tokyo", tags: [UNVERIFIED], website: "" },
  { img: "great-kebab", nameJp: "", nameEn: "GREAT! KEBAB!", location: "Ikebukuro, Tokyo", tags: [UNVERIFIED], website: "" },
  { img: "omers", nameJp: "オメルズレストラン", nameEn: "Omer's Restaurant", cuisine: "Turkish", location: "Ikebukuro, Tokyo", tags: [UNVERIFIED], website: "" }
];

const grid = document.getElementById("cardGrid");
const areaCount = document.getElementById("areaCount");

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tagIcon = (type) => ({ halal: "✓", prayer: "🕌", warn: "⚠️", unknown: "❔" }[type] || "•");

// ছবি না থাকলে cuisine/নাম অনুযায়ী emoji placeholder
function placeholderEmoji(r) {
  const t = `${r.cuisine || ""} ${r.nameEn} ${r.nameJp}`.toLowerCase();
  if (/kebab|turkish/.test(t)) return "🥙";
  if (/noodle|lamian|ramen|拉麺|chinese|uyghur|新疆|酥肉/.test(t)) return "🍜";
  if (/wagyu|bbq|grill|牛/.test(t)) return "🥩";
  if (/pakistani|saffron|indian|malay/.test(t)) return "🍛";
  return "🍽️";
}

function createCard(r) {
  const title = r.nameJp || r.nameEn;                       // বড় নাম
  const sub = r.nameJp && r.nameEn ? r.nameEn : "";          // ছোট ইংরেজি নাম
  const card = document.createElement("button");
  card.className = "restaurant-card";
  card.type = "button";
  card.setAttribute("aria-label", `${r.nameEn || r.nameJp} — open`);

  card.innerHTML = `
    <div class="card-media"><span class="ph" aria-hidden="true">${placeholderEmoji(r)}</span></div>
    <div class="card-content">
      <h3>${esc(title)}</h3>
      ${sub ? `<span class="name-en">${esc(sub)}</span>` : ""}
      ${r.cuisine ? `<p class="cuisine">${esc(r.cuisine)}</p>` : ""}
      <div class="location">📍 ${esc(r.location)}</div>
      <div class="tags">${r.tags.map((t) => `<span class="tag ${t.type}">${tagIcon(t.type)} ${esc(t.label)}</span>`).join("")}</div>
      ${r.note ? `<p class="card-note">${esc(r.note)}</p>` : ""}
      <div class="visit-hint">${hasSite(r) ? "Visit website →" : "View on map →"}</div>
    </div>`;

  // ছবি: ফাইল থাকলে placeholder-এর ওপরে বসে, না থাকলে লুকিয়ে যায়
  const img = new Image();
  img.src = `./images/${r.img}.jpg`;
  img.alt = r.nameEn || r.nameJp;
  img.loading = "lazy";
  img.onload = () => card.querySelector(".card-media").appendChild(img);

  card.addEventListener("click", () => {
    const url = hasSite(r)
      ? r.website
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((r.nameEn || r.nameJp) + " Ikebukuro Tokyo")}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
  return card;
}

const hasSite = (r) => r.website && r.website !== "#";

grid.innerHTML = "";
restaurants.forEach((r) => grid.appendChild(createCard(r)));
areaCount.textContent = `${restaurants.length} restaurants`;