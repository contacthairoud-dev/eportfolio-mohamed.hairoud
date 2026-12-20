/* Application : routeur par hash (#/page/sous-page) et rendu des vues à partir des données (data/*.js). */
(() => {
  "use strict";
  const C = CONFIG, S = SESSIONS, P = PROFILE, app = document.querySelector("#app");
  if (/brouillon/.test(location.search)) C.showDrafts = true; // mode relecture : index.html?brouillon
  const avatar = (cls) => (C.photo ? `<img class="${cls}" src="${C.photo}" alt="Portrait de ${C.nom}" width="104" height="136">` : "");

  /* Couche personnelle (data/perso.js) : remplace les textes par défaut par votre rédaction. */
  const O = window.PERSO || {};
  S.forEach((s) => {
    const p = (O.sessions || {})[s.id];
    if (!p) return;
    if (p.ref) s.ref = p.ref;
    if (p.x) s.notions.forEach((n, i) => { if (p.x[i]) n.x = p.x[i]; });
  });
  ["presentation", "bilan", "perspectives"].forEach((k) => { if (O[k]) P[k] = O[k]; });
  if (O.transparence) C.transparence = O.transparence;
  const ST = { fait: "Terminée", encours: "En cours" };

  /* ---------- Utilitaires ---------- */
  const ph = (t) => (!C.showDrafts && /à renseigner/i.test(t) ? "En cours de rédaction" : t);
  const draft = (t) => (C.showDrafts ? `<p class="draft">${t}</p>` : "");
  const fmt = (d) => new Date(d + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  const dateOf = (s) => (s.date ? fmt(s.date) : s.statut === "fait" ? (C.showDrafts ? "Date à renseigner" : "") : "Sans date · séance à venir");
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tag = (s) => `<span class="tag ${s}">${ST[s]}</span>`;
  const proof = (p) => (/^https?:\/\//.test(p) ? `<a href="${esc(p)}" target="_blank" rel="noopener">Voir la preuve</a>` : ph(p));
  const tabs = (base, list, cur) => `<div class="tabs" role="tablist">${list.map(([k, l]) => `<a role="tab" aria-selected="${k === cur}" class="${k === cur ? "on" : ""}" href="#/${base}/${k}">${l}</a>`).join("")}</div>`;
  const table = (head, rows) => `<div class="tw"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const notion = (x) => `<b>${x.t}</b> <small>${x.a}</small><p>${x.i}</p><p><em>Limite :</em> ${x.l}</p><p><em>Mon application :</em> ${x.x}</p>`;

  /* ---------- Vues ---------- */
  const home = () => {
    const ok = S.filter((s) => s.statut === "fait"), nb = ok.reduce((a, s) => a + s.notions.length, 0);
    const pts = S.map((s, i) => [75 + i * 92, 150 + Math.sin(i * 1.3) * 38]);
    const tiles = [["Profil et projets", "#/profil", "Parcours, compétences, huit projets"], ["Les huit séances", "#/seances", "Comptes rendus, tableaux, cartes mentales"], ["Productions et preuves", "#/productions", "Travaux et traces d’apprentissage"], ["Évolution", "#/evolution", "Du point de départ à aujourd’hui"], ["Réviser", "#/reviser", "Cartes de révision interactives"], ["Bilan et perspectives", "#/bilan", "Valeur ajoutée du module"]];
    return `<section class="hero"><div class="hh">${avatar("avatar")}<div><h1>${C.nom}</h1><p>${C.titre}</p></div></div>
<svg viewBox="0 0 800 250" role="img" aria-label="Parcours en huit séances"><path class="h1" d="M0 205C150 160 280 200 420 170S680 140 800 180V250H0z"/><path class="h2" d="M0 235C200 205 400 240 600 220S760 215 800 225V250H0z"/><polyline class="trail" points="${pts.map((p) => p.join(",")).join(" ")}"/>${pts.map((p, i) => `<a href="#/seance/${i + 1}" aria-label="Séance ${i + 1}"><circle class="n ${S[i].statut}" cx="${p[0]}" cy="${p[1]}" r="17"/><text x="${p[0]}" y="${p[1] + 5}" text-anchor="middle">${i + 1}</text></a>`).join("")}</svg></section>
<div class="stats"><div class="stat"><b>${ok.length}/8</b>séances rédigées</div><div class="stat"><b>${nb}</b>notions analysées</div><div class="stat"><b>${S.length}</b>cartes mentales</div><div class="stat"><b>${P.projets.length}</b>projets</div></div>
<p class="lead">Portfolio du module <b>${C.module}</b> — ${C.master}, encadré par ${C.enseignante} (${C.annee}).</p>
<div class="grid">${tiles.map((t) => `<a class="card tile" href="${t[1]}"><b>${t[0]}</b><span>${t[2]}</span></a>`).join("")}</div>
<div class="card"><b>Transparence</b><p>${C.transparence}</p></div>`;
  };

  const profil = (t = "presentation") => {
    const T = [["presentation", "Présentation"], ["parcours", "Parcours"], ["competences", "Compétences"], ["projets", "Projets"], ["objectifs", "Objectifs"]];
    let b = "";
    if (t === "presentation") b = `<div class="card pres">${avatar("avatar big")}<div>${P.presentation.map((p) => `<p>${p}</p>`).join("")}</div></div>`;
    if (t === "parcours") b = `<ol class="tl">${P.parcours.map((x) => `<li><b>${x.t}</b><small>${ph(x.d)}</small>${x.pts.length ? `<ul>${x.pts.map((p) => `<li>${p}</li>`).join("")}</ul>` : ""}</li>`).join("")}</ol>` + `<h2>Formation universitaire</h2>${table(["Diplôme", "Établissement", "Période"], P.formation)}<h2>Attestations et certifications</h2>${table(["Titre", "Organisme", "Année"], P.certifs)}`;
    if (t === "competences") b = `<div class="grid">${P.competences.map((c) => `<div class="card"><b>${c.t}</b><ul>${c.f.map((f) => `<li>${f}</li>`).join("")}</ul>${c.p.map((l) => `<a class="chip" href="${l[1]}">${l[0]}</a>`).join("")}</div>`).join("")}</div>`;
    if (t === "projets") b = P.projets.map((p, i) => `<details class="card"${i ? "" : " open"}><summary><b>${p.n}</b> <span class="tag ${p.s === "Réalisé" ? "fait" : "encours"}">${p.s}</span></summary><dl><dt>Contexte</dt><dd>${p.c}</dd><dt>Démarche</dt><dd><ol>${p.d.map((d) => `<li>${d}</li>`).join("")}</ol></dd><dt>Outils</dt><dd>${p.o}</dd><dt>Résultats</dt><dd>${ph(p.r)}</dd><dt>Lien avec le module</dt><dd>${p.l}</dd></dl></details>`).join("");
    if (t === "objectifs") b = P.objectifs.map((o) => `<div class="card"><b>${o.t}</b><p>${o.d}</p></div>`).join("") + `<h2>Ce que le module m’apporte</h2>` + table(["Objectif", "Séances", "Ce que j’en retire"], P.lienObjectifs);
    return `<h1>Mon profil</h1>${tabs("profil", T, t)}${b}`;
  };

  const seances = () => `<h1>Les huit séances</h1><p class="lead">Une séance par partie du support de cours. Les séances 1 à 5 sont rédigées avec leur date ; les séances 6 à 8 sont en cours, sans date.</p><ol class="tl">${S.map((s) => `<li><a href="#/seance/${s.id}"><b>Séance ${s.id} · ${s.partie}</b></a> ${tag(s.statut)}<small>${dateOf(s)} · support de cours ${s.pages}</small></li>`).join("")}</ol>`;

  const flash = (s) => `<div class="fc" data-s="${s.id}" data-i="0"><button type="button" class="card3"></button><div class="fcb"><button type="button" data-a="-1">Précédente</button><span></span><button type="button" data-a="1">Suivante</button><button type="button" data-a="r">Au hasard</button></div></div>`;

  const seance = (n, t = "compte-rendu") => {
    const s = S[n - 1] || S[0];
    const T = [["compte-rendu", "Compte rendu"], ["tableau", "Tableau des notions"], ["carte", "Carte mentale"], ["reflexion", "Réflexion"], ["reviser", "Réviser"]];
    const R = [["decouvert", "Ce que j’ai découvert"], ["appris", "Ce que j’ai appris"], ["critique", "Mon point de vue critique"], ["application", "Applications dans mon parcours"], ["ameliorer", "Ce que je souhaite améliorer"]];
    let b = "";
    if (t === "compte-rendu") b = `<div class="card"><b>Objectif de la séance</b><p>${s.objectif}</p></div>${s.livrable ? `<div class="card"><b>Livrable</b><p>${s.livrable}</p></div>` : ""}<div class="card"><b>Notions abordées</b><ul>${s.notions.map((x) => `<li>${x.t} <small>${x.a}</small></li>`).join("")}</ul></div>${s.statut !== "fait" ? draft("Séance en cours : ces notes viennent du support de cours et seront confirmées après la séance.") : ""}`;
    if (t === "tableau") b = table(["Notion", "Auteurs", "Idée clé", "Limite", "Mon application"], s.notions.map((x) => [`<b>${x.t}</b>`, x.a, x.i, x.l, x.x]));
    if (t === "carte") b = `<p class="lead">Touchez une branche pour lire la notion.</p>${mindmap(s)}<div class="card" id="mmp" aria-live="polite">${notion(s.notions[0])}</div>`;
    if (t === "reflexion") b = `${draft("Brouillon à personnaliser : remplacez chaque phrase par votre propre vécu de la séance.")}<div class="grid">${R.map(([k, l]) => `<div class="card"><b>${l}</b><p>${s.ref[k]}</p></div>`).join("")}</div>`;
    if (t === "reviser") b = flash(s);
    return `<h1>Séance ${s.id} · ${s.partie}</h1><p class="meta">${tag(s.statut)} ${dateOf(s)} · support de cours ${s.pages}</p><div class="tabs sess">${S.map((x) => `<a class="${x.id === s.id ? "on" : ""}" href="#/seance/${x.id}/${t}">S${x.id}</a>`).join("")}</div>${tabs("seance/" + s.id, T, t)}${b}`;
  };

  const reviser = (n) => `<h1>Réviser</h1><div class="tabs sess">${S.map((x) => `<a class="${x.id === n ? "on" : ""}" href="#/reviser/${x.id}">S${x.id}</a>`).join("")}</div>${flash(S[n - 1] || S[0])}<h2>Repères chiffrés</h2>${table(["Notion", "Repères"], REPERES)}`;

  const productions = () => `<h1>Productions et preuves</h1>${table(["Production", "Séance", "Objectif", "Intérêt", "Preuve"], P.productions.map((p) => [`<b>${p.n}</b>`, p.s ? `<a href="#/seance/${p.s}">S${p.s}</a>` : "—", p.o, p.i, proof(p.p)]))}<p class="lead">Chaque preuve (capture, lien Drive, badge) se renseigne dans <code>data/profile.js</code>.</p>`;

  const evolution = () => {
    const pct = Math.round((S.filter((s) => s.statut === "fait").length / S.length) * 100);
    return `<h1>Mon évolution</h1><div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><p class="meta">${pct} % du module rédigé</p><ol class="tl">${S.map((s) => `<li><a href="#/seance/${s.id}"><b>Séance ${s.id}</b></a> ${tag(s.statut)}<small>${dateOf(s)}</small>${s.partie}<br><em>${s.ref.appris}</em></li>`).join("")}</ol><h2>Mes pratiques, avant et maintenant</h2>${table(["Domaine", "Avant", "Maintenant"], P.avantMaintenant.map((r) => [`<b>${r[0]}</b>`, ph(r[1]), r[2]]))}`;
  };

  const bilan = () => `<h1>Bilan et perspectives</h1>${draft("Bilan provisoire après cinq séances ; à finaliser après les séances 6 à 8.")}<div class="grid">${P.bilan.map((x) => `<div class="card"><b>${x[0]}</b><p>${ph(x[1])}</p></div>`).join("")}</div><h2>Perspectives</h2><div class="grid">${P.perspectives.map((x) => `<div class="card"><b>${x[0]}</b><p>${x[1]}</p></div>`).join("")}</div>`;

  const references = () => `<h1>Références</h1><ul class="refs">${REFS.map((r) => `<li>${r}</li>`).join("")}</ul><p class="meta">Bibliographie complète : support de cours, p. 25 à 27. Vérifiez chaque référence sur la source originale.</p>`;

  const search = (q) => {
    const k = q.trim().toLowerCase();
    const hits = k ? S.flatMap((s) => s.notions.filter((x) => [x.t, x.a, x.i, x.k.join(" ")].join(" ").toLowerCase().includes(k)).map((x) => ({ s, x }))) : [];
    return `<h1>Recherche</h1><p class="lead">${k ? `${hits.length} résultat(s) pour « ${esc(q)} »` : "Saisissez un mot dans la barre de recherche."}</p>${hits.map(({ s, x }) => `<div class="card"><a href="#/seance/${s.id}/tableau"><b>${x.t}</b></a> <small>Séance ${s.id}</small><p>${x.i}</p></div>`).join("")}`;
  };

  /* ---------- Routeur ---------- */
  const NAV = [["#/", "Accueil", ""], ["#/profil", "Profil", "profil"], ["#/seances", "Séances", "seances seance"], ["#/productions", "Productions", "productions"], ["#/evolution", "Évolution", "evolution"], ["#/reviser", "Réviser", "reviser"], ["#/bilan", "Bilan", "bilan"], ["#/references", "Références", "references"]];
  const route = () => {
    const [a = "", b, c] = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    const views = { seance: () => seance(+b || 1, c), seances, profil: () => profil(b), productions, evolution, bilan, references, reviser: () => reviser(+b || 1), recherche: () => search(b || "") };
    app.dataset.s = a === "seance" ? +b || 1 : "";
    app.innerHTML = (views[a] || home)();
    document.title = `${C.nom} · E-portfolio M232`;
    document.querySelector("#nav").innerHTML = NAV.map(([h, l, k]) => `<a href="${h}" ${k.split(" ").includes(a) || (!a && !k) ? 'aria-current="page"' : ""}>${l}</a>`).join("");
    app.querySelectorAll(".fc").forEach((fc) => paint(fc, false));
    window.scrollTo(0, 0);
  };

  /* ---------- Interactions ---------- */
  const paint = (fc, back) => {
    const x = S[fc.dataset.s - 1].notions[+fc.dataset.i], c = fc.querySelector(".card3");
    c.dataset.back = back ? 1 : 0;
    c.innerHTML = back ? `<b>${x.a}</b><span>${x.i}</span>` : `<small>Notion</small><b>${x.t}</b><span>Touchez pour retourner la carte</span>`;
    fc.querySelector(".fcb span").textContent = `${+fc.dataset.i + 1} / ${S[fc.dataset.s - 1].notions.length}`;
  };
  const pick = (g) => {
    document.querySelectorAll(".mm-b").forEach((n) => n.classList.toggle("on", n === g));
    document.querySelector("#mmp").innerHTML = notion(S[app.dataset.s - 1].notions[+g.dataset.i]);
  };
  document.addEventListener("click", (e) => {
    const fc = e.target.closest(".fc");
    if (fc) {
      const card = e.target.closest(".card3"), btn = e.target.closest("[data-a]");
      if (card) paint(fc, card.dataset.back !== "1");
      if (btn) {
        const n = S[fc.dataset.s - 1].notions.length;
        fc.dataset.i = btn.dataset.a === "r" ? Math.floor(Math.random() * n) : (+fc.dataset.i + +btn.dataset.a + n) % n;
        paint(fc, false);
      }
    }
    const g = e.target.closest(".mm-b");
    if (g) pick(g);
  });
  document.addEventListener("keydown", (e) => {
    const g = e.target.closest && e.target.closest(".mm-b");
    if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pick(g); }
  });
  document.querySelector("#q").addEventListener("input", (e) => {
    history.replaceState(null, "", "#/recherche/" + encodeURIComponent(e.target.value));
    route();
  });
  const root = document.documentElement;
  try { if (localStorage.getItem("theme")) root.dataset.theme = localStorage.getItem("theme"); } catch (e) { /* stockage indisponible */ }
  document.querySelector("#theme").addEventListener("click", () => {
    const dark = (root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { /* ignoré */ }
  });
  document.querySelector("#foot").textContent = `${C.enseignante} · ${C.annee}`;
  addEventListener("hashchange", route);
  route();
})();
