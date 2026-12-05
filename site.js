/* Éléments communs : en-tête, pied de page, utilitaires */
const PAGES = [
  ["index.html", "Accueil"],
  ["actualites.html", "Actualités"],
  ["calendriers.html", "Calendriers"],
  ["resultats.html", "Résultats"],
  ["tournois.html", "Tournois"],
  ["club.html", "Le club"],
  ["galerie.html", "Galerie"],
  ["flyer.html", "Flyer"],
  ["archives.html", "Archives"],
  ["contact.html", "Contact"],
];
/* La rubrique Vidéos n'apparaît dans le menu que lorsqu'il y a au moins une vidéo */
if (typeof VIDEOS !== "undefined" && VIDEOS.length) PAGES.splice(7, 0, ["videos.html", "Vidéos"]);

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
/* Affiche en surbrillance jaune les valeurs [à compléter] */
function ph(s) {
  s = esc(s);
  return /^\[.*\]$/.test(s) ? `<span class="placeholder">${s}</span>` : s;
}
function fmtDate(iso, long) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("fr-FR", long
    ? { weekday: "long", day: "numeric", month: "long", year: "numeric" }
    : { weekday: "short", day: "2-digit", month: "2-digit", year: "numeric" });
}
/* Identifiant YouTube (11 caractères) à partir d'un lien watch / youtu.be / embed / shorts, ou d'un identifiant seul */
function idYoutube(v) {
  const m = String(v || "").trim().match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})|^([\w-]{11})$/);
  return m ? (m[1] || m[2]) : null;
}
/* Texte en plusieurs paragraphes : une ligne du texte (séparée par \n) = un paragraphe */
/* Mise en forme simple dans les actualités : **gras** et *italique* (le reste du texte est échappé) */
const mef = p => esc(p).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
const paragraphes = t => String(t || "").split("\n").map(p => p.trim()).filter(Boolean).map(p => `<p>${mef(p)}</p>`).join("");
/* Photos d'une actualité : renvoie le HTML des vignettes, en reprenant légende et texte alternatif de la galerie */
function photosActu(fichiers) {
  if (!fichiers || !fichiers.length || typeof GALERIE === "undefined") return "";
  return `<div class="photos-actu">` + fichiers.map(f => {
    const p = GALERIE.find(g => g.fichier === f);
    if (!p) return "";
    return `<a href="images/galerie/${esc(f)}.jpg" target="_blank" rel="noopener"><img src="images/galerie/${esc(f)}-mini.jpg" alt="${esc(p.alt)}" loading="lazy"></a>`;
  }).join("") + `</div>`;
}
/* Bandeau / affiche en tête d'une actualité (champs bandeau = chemin de l'image, bandeauAlt = texte alternatif) */
const bandeauActu = a => a.bandeau
  ? `<a class="bandeau-actu" href="${esc(a.bandeau)}" target="_blank" rel="noopener"><img src="${esc(a.bandeau)}" alt="${esc(a.bandeauAlt || "Affiche : " + a.titre)}" loading="lazy"></a>`
  : "";
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const todayISO = () => new Date().toISOString().slice(0, 10);

/* Matchs d'une équipe : [{ronde, date, heure, blancs, noirs, lieu, dom}] ou repos */
function matchsEquipe(nom, rondes = RONDES, resultats = RESULTATS) {
  return rondes.map(r => {
    const m = r.matchs.find(x => x[0] === nom || x[1] === nom);
    if (!m) return { ronde: r.n, date: r.date, heure: r.heure, repos: true };
    return {
      ronde: r.n, date: r.date, heure: r.heure,
      blancs: m[0], noirs: m[1], lieu: m[2],
      dom: /^doudeville$/i.test(m[2].trim()),   // match joué à Doudeville (le lieu, pas la couleur)
      blancsNous: m[0] === nom,                  // l'équipe a les blancs : sert à orienter le score
      res: resultats[`${r.n}-${m[0]}-${m[1]}`] || "",
    };
  });
}
/* Résultats de l'équipe jeunes : scores FFE, complétés par les scores provisoires du club (JEUNES_PROVISOIRE) tant que la FFE ne les a pas saisis */
function resultatsJeunes() {
  return { ...(typeof JEUNES_PROVISOIRE !== "undefined" ? JEUNES_PROVISOIRE : {}), ...JEUNES.resultats };
}
function provisoireJeunes() {
  const ffe = JEUNES.resultats, prov = typeof JEUNES_PROVISOIRE !== "undefined" ? JEUNES_PROVISOIRE : {};
  return Object.keys(prov).some(k => !scoreNum(ffe[k]));
}
/* Score FFE "2.5-1.5" -> [2.5, 1.5], ou null s'il n'y a pas (encore) de résultat lisible */
function scoreNum(res) {
  const s = (res || "").split("-").map(x => parseFloat(x.replace(",", ".")));
  return s.length === 2 && !s.some(isNaN) ? s : null;
}
const fmtNum = x => String(x).replace(".", ",");
function fmtScore(res) {
  const s = scoreNum(res);
  return s ? `${fmtNum(s[0])} – ${fmtNum(s[1])}` : esc(res || "");
}
/* Victoires / nuls / défaites et parties, du point de vue de l'équipe (ms = matchsEquipe) */
function stats(ms) {
  const t = { v: 0, n: 0, d: 0, pour: 0, contre: 0, joues: 0 };
  ms.forEach(m => {
    const s = scoreNum(m.res);
    if (!s) return;
    const [a, b] = m.blancsNous ? s : [s[1], s[0]];
    t.joues++; t.pour += a; t.contre += b;
    if (a > b) t.v++; else if (a < b) t.d++; else t.n++;
  });
  return t;
}
function prochainMatch(nom) {
  return matchsEquipe(nom).find(m => !m.repos && m.date >= todayISO());
}

(function () {
  document.head.insertAdjacentHTML("beforeend", '<link rel="icon" type="image/png" href="favicon.png">');
  const here = location.pathname.split("/").pop() || "index.html";
  const nav = PAGES.map(([h, l]) =>
    `<a href="${h}"${h === here ? ' aria-current="page"' : ""}>${l}</a>`).join("");
  document.body.insertAdjacentHTML("afterbegin", `
    <header class="site"><div class="wrap">
      <a class="brand" href="index.html"><img src="logo.png" alt="" width="44" height="44">${esc(CLUB.nom)}</a>
      <nav class="main" aria-label="Navigation principale">${nav}</nav>
    </div></header>`);
  document.body.insertAdjacentHTML("beforeend", `
    <footer class="site"><div class="wrap">
      <span>© ${new Date().getFullYear()} ${esc(CLUB.nom)}</span>
      <span>Club affilié à la <a href="${CLUB.ffe}" rel="noopener">Fédération Française des Échecs</a></span>
    </div></footer>`);
})();

/* Composition de l'équipe : nom, prénom et Elo seulement (repris de LICENCIES) */
function composition(e, parElo) {
  const js = (e.joueurs || []).map(n => LICENCIES.find(l => l.licence === n)).filter(Boolean);
  if (parElo) js.sort((a, b) => (parseInt(b.elo, 10) || 0) - (parseInt(a.elo, 10) || 0)); /* Elo standard décroissant, ex æquo : ordre alphabétique conservé */
  if (!js.length) return "";
  return `<h4 style="margin:16px 0 6px">Composition</h4><ul class="compo" style="list-style:none;padding:0;margin:0">` +
    js.map(j => `<li style="display:flex;justify-content:space-between;gap:12px;padding:3px 0;border-top:1px solid var(--line)"><span>${esc(j.prenom)} ${esc(j.nom)}${j.licence === e.capitaine ? ' <span class="meta" style="color:var(--muted)">(capitaine)</span>' : ""}</span><span class="meta">${esc(j.elo)}</span></li>`).join("") + `</ul>`;
}
