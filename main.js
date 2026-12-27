const grille = document.getElementById("grille");
const popup = document.getElementById("popup");
const contenu = document.getElementById("popup-contenu");

document.querySelector(".marque").textContent = document.title;

/* ---------- Affichage ---------- */

const STATUTS = { beta: "Bêta", bientot: "Bientôt" };
const COURBE = "cubic-bezier(0.2, 0.8, 0.2, 1)";

const badge = (app) => STATUTS[app.statut] ? `<span class="badge">${STATUTS[app.statut]}</span>` : "";

const icone = (app) => app.icone
  ? `<img class="icone" src="${app.icone}" width="88" height="88" alt="">`
  : `<span class="icone provisoire" aria-hidden="true"></span>`;

const image = (c, differe) =>
  `<img src="${c.src}" width="${c.largeur}" height="${c.hauteur}" alt="${c.alt}"${differe ? ' loading="lazy"' : ""}>`;

// Emplacement neutre tant qu'il n'y a pas de capture : simple contour d'appareil
const provisoire = (app) =>
  `<span class="appareil ${app.plateforme === "iPhone" ? "portrait" : "paysage"}"><span>Capture à venir</span></span>`;

function visuel(app, i) {
  const c = app.captures[0];
  if (!c) return provisoire(app);
  return `<span class="appareil ${c.hauteur > c.largeur ? "portrait" : "paysage"} plein">${image(c, i > 1)}</span>`;
}

grille.innerHTML = APPS.map((app, i) => `
  <li style="--i:${i}">
    <a class="carte" href="#${app.id}" aria-haspopup="dialog">
      <div class="visuel">${visuel(app, i)}</div>
      <div class="infos">
        ${icone(app)}
        <div class="textes">
          <div class="titre"><h2>${app.nom}</h2>${badge(app)}</div>
          <p class="phrase">${app.phrase}</p>
          <p class="plateforme">${app.plateforme}</p>
        </div>
      </div>
    </a>
  </li>`).join("");

// Une app Web marche partout. iPad compris côté iPhone, car il lance les apps iPhone.
function compatible(app) {
  const tactile = navigator.maxTouchPoints > 1;
  if (app.plateforme === "Mac") return /Macintosh/.test(navigator.userAgent) && !tactile;
  if (app.plateforme === "iPhone") return /iPhone|iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && tactile);
  return true;
}

function installation(app) {
  if (app.statut === "bientot") return `<p class="note">Bientôt disponible.</p>`;
  if (!compatible(app)) return `<p class="note">${app.nom} est une app pour ${app.plateforme}. Ouvrez cette page sur votre ${app.plateforme} pour l'installer.</p>`;
  const { texte, lien } = app.action;
  if (lien) return `<a class="bouton" href="${lien}">${texte}</a>`;
  return `<button class="bouton" type="button" data-copier>${texte}</button><p class="note" role="status"></p>`;
}

const section = (titre, html) => `<section><h3>${titre}</h3>${html}</section>`;

function details(app) {
  const captures = app.captures.length
    ? `<div class="captures" tabindex="0" role="region" aria-label="Captures d'écran">${app.captures.map((c) => image(c)).join("")}</div>`
    : `<div class="captures vide">${provisoire(app)}</div>`;
  return `
    <header class="entete">
      ${icone(app)}
      <div>
        <div class="titre"><h2 id="popup-nom">${app.nom}</h2>${badge(app)}</div>
        <p class="plateforme">${app.plateforme}${app.version ? `, version ${app.version}` : ""}</p>
      </div>
    </header>
    <div class="installer">${installation(app)}</div>
    ${captures}
    <div class="corps">
      <p class="description">${app.description}</p>
      ${app.mention ? `<p class="mention">${app.mention}</p>` : ""}
      ${app.fonctions ? section("Fonctions clés", `<ul>${app.fonctions.map((f) => `<li>${f}</li>`).join("")}</ul>`) : ""}
      ${app.etapes ? section("Installation", `<ol>${app.etapes.map((e) => `<li>${e}</li>`).join("")}</ol>${app.action.copie ? `<code>${app.action.copie.replace(/&/g, "&amp;")}</code>` : ""}`) : ""}
      ${app.configuration ? section("Configuration requise", `<p>${app.configuration}</p>`) : ""}
      ${app.code ? `<a class="lien souligne" href="${app.code}">Voir le code sur GitHub</a>` : ""}
    </div>`;
}

/* ---------- Ouverture et fermeture : l'adresse (#mydock) décide de ce qui est affiché ---------- */

let ouverte = null; // app affichée dans le popup
let retourEnCours = false;

const appDeLAdresse = () => APPS.find((a) => a.id === location.hash.slice(1)) || null;
const carteDe = (app) => grille.querySelector(`[href="#${app.id}"]`);
const reduit = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const telephone = () => matchMedia("(max-width: 640px)").matches;

function afficher(app) {
  contenu.innerHTML = details(app);
  if (!popup.open) popup.showModal();
  popup.focus();
  contenu.scrollTop = 0;
}

function masquer(app) {
  popup.close();
  carteDe(app).focus({ preventScroll: true });
}

function synchroniser() {
  retourEnCours = false;
  const app = appDeLAdresse();
  const avant = ouverte;
  if (app === avant) return;
  ouverte = app;
  if (app && avant) afficher(app);
  else if (app) animer(carteDe(app), true, () => afficher(app));
  else animer(carteDe(avant), false, () => masquer(avant));
}

function fermer() {
  if (!ouverte || retourEnCours) return;
  if (history.state?.popup) {
    retourEnCours = true;
    history.back(); // déclenche popstate, donc synchroniser()
  } else {
    history.replaceState(null, "", location.pathname + location.search);
    synchroniser();
  }
}

/* ---------- Animation ---------- */

function animer(carte, ouvre, changer) {
  const duree = reduit() ? 150 : ouvre ? 400 : 250;

  // Animation signature : la carte devient le popup
  if (document.startViewTransition && !reduit() && !telephone()) {
    const nommer = (el, actif) => {
      el.style.viewTransitionName = actif ? "app" : "";
      el.querySelector(".icone").style.viewTransitionName = actif ? "app-icone" : "";
    };
    const racine = document.documentElement;
    racine.style.setProperty("--duree", `${duree}ms`);
    nommer(ouvre ? carte : popup, true);
    const transition = document.startViewTransition(() => {
      nommer(ouvre ? carte : popup, false);
      changer();
      nommer(ouvre ? popup : carte, true);
    });
    transition.finished.finally(() => {
      nommer(carte, false);
      if (popup.querySelector(".icone")) nommer(popup, false);
    });
    return;
  }

  // Sinon : panneau qui monte sur téléphone, fondu avec léger zoom ailleurs
  const cache = reduit() ? { opacity: 0 }
    : telephone() ? { transform: "translateY(100%)" }
    : { opacity: 0, transform: "scale(0.96)" };
  const visible = { opacity: 1, transform: "none" };
  const options = { duration: duree, easing: COURBE, fill: "backwards" };

  if (ouvre) {
    changer();
    popup.animate([cache, visible], options);
    popup.animate([{ opacity: 0 }, { opacity: 1 }], { ...options, pseudoElement: "::backdrop" });
  } else {
    const app = ouverte;
    popup.animate([{ opacity: 0 }], { ...options, fill: "forwards", pseudoElement: "::backdrop" });
    const sortie = popup.animate([visible, cache], { ...options, fill: "forwards" });
    sortie.finished.then(() => {
      if (ouverte === app) changer();
      popup.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    });
  }
}

/* ---------- Interactions ---------- */

grille.addEventListener("click", (e) => {
  const carte = e.target.closest(".carte");
  if (!carte || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  history.pushState({ popup: true }, "", carte.getAttribute("href"));
  synchroniser();
});

popup.querySelector(".fermer").addEventListener("click", fermer);
popup.addEventListener("cancel", (e) => { e.preventDefault(); fermer(); });
popup.addEventListener("close", fermer); // si le navigateur ferme de lui-même

// Clic à côté, sans fermer quand on sélectionne du texte en débordant du popup
let appuiDehors = false;
popup.addEventListener("pointerdown", (e) => { appuiDehors = e.target === popup; });
popup.addEventListener("click", (e) => { if (e.target === popup && appuiDehors) fermer(); });

contenu.addEventListener("click", async (e) => {
  if (!e.target.closest("[data-copier]")) return;
  const { copie, copieFaite } = ouverte.action;
  const note = contenu.querySelector("[role=status]");
  try {
    await navigator.clipboard.writeText(copie);
    note.textContent = copieFaite;
  } catch {
    note.textContent = "Copie impossible. Le texte à copier est plus bas, dans « Installation ».";
  }
});

addEventListener("popstate", synchroniser);

// Lien direct : on ajoute une étape à l'historique pour que Retour ferme le popup
if (appDeLAdresse() && !history.state?.popup) {
  const adresse = location.hash;
  history.replaceState(null, "", location.pathname + location.search);
  history.pushState({ popup: true }, "", adresse);
}
if (appDeLAdresse()) {
  ouverte = appDeLAdresse();
  afficher(ouverte);
}
