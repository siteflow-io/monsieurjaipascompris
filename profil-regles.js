/* ══ PROFIL-REGLES v1.0.1 — les règles du bilan de dictée, une seule source (contrat de données § 7).
   Injecté tel quel, entre deux marques, dans index.html (lot 2) et dans correction_dictee.html (lot 4).
   Ne se modifie qu'ICI, puis se réinjecte : le bloc injecté doit rester identique à ce fichier.
   Fonctions pures : ni hub, ni écran, ni horloge. Aucun texte montré à l'écran n'est fabriqué ici.
   `profil`   = le contenu de /profil/<clé> : {events:{…}, dictees:{…}}.
   `profils`  = {<clé>: profil} pour les élèves d'une classe.
   `familles` = {<id de notion>: <id de famille>}, tiré de /taxonomie (prTaxonomie).
   Une erreur ne compte pour une notion que si son `notions_etat` vaut "exacte" (contrat § 3). ══ */
var PR_VERSION = '1.0.1';
var PR_SEUIL_ERREURS = 3;   /* « à travailler » : au moins 3 erreurs dans les deux dernières dictées faites (Paul, 23/12, Q3) */
var PR_MAX_DIFFICULTES = 2; /* deux difficultés au plus (Q3) */
var PR_SEUIL_ELEVES = 3;    /* mot piège : au moins 3 élèves s'y sont trompés de cette façon (Q4) */
var PR_SEUIL_PIEGES = 5;    /* « en progrès » : au moins 5 mots pièges de la notion dans chacune des deux dictées (Q4) */

/* Toute liste relue du hub passe par ici : objet ou tableau acceptés, places vides ignorées. Rend [[clé, valeur], …]. */
function prPaires(x) {
  var out = [], i, k;
  if (!x || typeof x !== 'object') return out;
  if (Array.isArray(x)) { for (i = 0; i < x.length; i++) if (x[i] !== null && x[i] !== undefined) out.push([String(i), x[i]]); return out; }
  for (k in x) if (Object.prototype.hasOwnProperty.call(x, k) && x[k] !== null && x[k] !== undefined) out.push([k, x[k]]);
  return out;
}
function prListe(x) { return prPaires(x).map(function (p) { return p[1]; }); }
/* Une date du profil (nombre de millisecondes, nombre en texte, ou date ISO) → millisecondes ; illisible → null. */
function prDate(v) {
  if (typeof v === 'number' && isFinite(v) && v > 0) return v;
  if (typeof v === 'string' && v) {
    if (/^\d+$/.test(v)) return +v;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3], 12).getTime();   /* un jour seul : midi, heure locale — jamais la veille par le fuseau */
    var t = Date.parse(v); if (!isNaN(t)) return t;
  }
  return null;
}
function prEstErreur(ev) { return !!ev && typeof ev === 'object' && ev.app === 'correction_dictee' && ev.retire !== true && ev.sansCout !== true && (ev.type === undefined || ev.type === 'erreur'); }
/* Les notions exactes d'un événement : rien si l'état n'est pas "exacte" (jamais une notion pour remplir une case). */
function prNotionsDe(ev) {
  if (!ev || ev.notions_etat !== 'exacte') return [];
  var vu = {}, out = [];
  prListe(ev.notion_ids).forEach(function (id) { if (typeof id === 'string' && id && !vu[id]) { vu[id] = 1; out.push(id); } });
  return out;
}
function prIdx(ev) { var c = ev && ev.contexte, i = c ? c.idx : null; return (i === null || i === undefined || i === '') ? null : String(i); }

/* ── prDictees(profil) → {faites:[…], absences:[…]}
   faites : les dictées faites, de la plus ancienne à la plus récente par dateCorrection ; chacune
   {id, titre, classe, date (ms ou null), note, base, mots, motsFaux, amenagee, autocorrection, reconstituee}.
   absences : {id, titre, classe}, à part — une absence n'est jamais une dictée à zéro erreur.
   Un profil d'avant le lot 1 n'a pas de nœud `dictees` : la dictée est alors reconstituée depuis ses erreurs
   (reconstituee:true, mots et motsFaux inconnus : aucune part de mots faux ne peut en être tirée). */
function prDictees(profil) {
  var faites = [], absences = [], connues = {}, parId = {};
  prPaires(profil && profil.dictees).forEach(function (p) {
    var id = p[0], d = p[1]; if (!d || typeof d !== 'object') return;
    connues[id] = 1;
    if (d.absent === true) { absences.push({ id: id, titre: d.titre || id, classe: d.classe || '' }); return; }
    faites.push({ id: id, titre: d.titre || id, classe: d.classe || '', date: prDate(d.dateCorrection),
      note: (typeof d.note === 'number') ? d.note : null, base: (typeof d.base === 'number') ? d.base : null,
      mots: (typeof d.mots === 'number' && d.mots > 0) ? d.mots : null, motsFaux: (typeof d.motsFaux === 'number' && d.motsFaux >= 0) ? d.motsFaux : null,
      amenagee: d.amenagee === true, autocorrection: d.autocorrection || null, reconstituee: false });
  });
  prListe(profil && profil.events).forEach(function (ev) {
    if (!prEstErreur(ev)) return; var id = ev.instance_id; if (!id || connues[id]) return;
    var t = prDate(ev.dateCorrection) || prDate(ev.timestamp), r = parId[id];
    if (!r) { r = parId[id] = { id: id, titre: ev.nom_lisible || id, classe: '', date: t, note: null, base: null, mots: null, motsFaux: null, amenagee: false, autocorrection: null, reconstituee: true }; faites.push(r); }
    else if (t !== null && (r.date === null || t < r.date)) r.date = t;
  });
  faites.sort(function (a, b) { var x = a.date === null ? 0 : a.date, y = b.date === null ? 0 : b.date; return x !== y ? x - y : (a.id < b.id ? -1 : a.id > b.id ? 1 : 0); });
  absences.sort(function (a, b) { return a.id < b.id ? -1 : a.id > b.id ? 1 : 0; });
  return { faites: faites, absences: absences };
}

/* ── prErreurs(profil, idDictee) → les événements d'erreur de correction_dictee, non retirés, de cette dictée (tels qu'au hub). */
function prErreurs(profil, idDictee) {
  return prListe(profil && profil.events).filter(function (ev) { return prEstErreur(ev) && String(ev.instance_id) === String(idDictee); });
}

function prHorsPieges(profil, idDictee) {   /* copie aménagée ou absence déclarée : non comptée pour les pièges */
  var d = profil && profil.dictees && profil.dictees[idDictee];
  return !!(d && typeof d === 'object' && (d.amenagee === true || d.absent === true));
}
/* ── prPieges(profils, idDictee) → {<notion>: [idx, …]} : les places du texte ratées de cette façon (même notion exacte)
   par au moins 3 élèves. Copies aménagées et absents non comptés. Les idx sont des textes, rangés par ordre du texte. */
function prPieges(profils, idDictee) {
  var compte = {}, out = {};
  prPaires(profils).forEach(function (p) {
    var profil = p[1]; if (!profil || typeof profil !== 'object' || prHorsPieges(profil, idDictee)) return;
    var vu = {};
    prErreurs(profil, idDictee).forEach(function (ev) {
      var idx = prIdx(ev); if (idx === null) return;
      prNotionsDe(ev).forEach(function (n) { var k = n + '\n' + idx; if (vu[k]) return; vu[k] = 1; compte[k] = (compte[k] || 0) + 1; });
    });
  });
  Object.keys(compte).forEach(function (k) { if (compte[k] < PR_SEUIL_ELEVES) return; var q = k.split('\n'); (out[q[0]] = out[q[0]] || []).push(q[1]); });
  Object.keys(out).forEach(function (n) { out[n].sort(function (a, b) { return (+a) - (+b); }); });
  return out;
}

/* ── prATravailler(profil, familles, sauf) → deux difficultés au plus :
   {genre:"notion"|"famille", id, notions:[ids], erreurs:[événements], parDictee:{<id de dictée>: nombre}}.
   Dans les deux dernières dictées faites : d'abord les notions exactes qui atteignent 3 erreurs, la plus fréquente d'abord ;
   s'il reste de la place, une famille qui atteint 3 erreurs sans qu'aucune de ses notions ne les atteigne, ses notions nommées.
   Une erreur ne se montre que dans une seule difficulté. `sauf` (facultatif) : les notions « en progrès », qui ne sont pas « à travailler ». */
function prATravailler(profil, familles, sauf) {
  familles = familles || {};
  var exclues = {}; prListe(sauf).forEach(function (id) { exclues[typeof id === 'string' ? id : (id && id.id)] = 1; });
  var d = prDictees(profil).faites, deux = d.slice(-2), derniere = deux.length ? deux[deux.length - 1].id : null, pool = [];
  deux.forEach(function (dc) {
    prErreurs(profil, dc.id).forEach(function (ev) {
      var ns = prNotionsDe(ev).filter(function (n) { return !exclues[n]; });
      if (ns.length) pool.push({ ev: ev, ns: ns, dictee: dc.id });
    });
  });
  function grouper(cleDe) {
    var g = {};
    pool.forEach(function (x) { cleDe(x).forEach(function (k) { (g[k] = g[k] || []).push(x); }); });
    return g;
  }
  function ordre(g) {
    return Object.keys(g).filter(function (k) { return g[k].length >= PR_SEUIL_ERREURS; }).sort(function (a, b) {
      var da = g[a].length, db = g[b].length; if (da !== db) return db - da;
      var la = g[a].filter(function (x) { return x.dictee === derniere; }).length, lb = g[b].filter(function (x) { return x.dictee === derniere; }).length;
      if (la !== lb) return lb - la;
      return a < b ? -1 : a > b ? 1 : 0;
    });
  }
  function fiche(genre, id, xs, notions) {
    var par = {}; xs.forEach(function (x) { par[x.dictee] = (par[x.dictee] || 0) + 1; });
    return { genre: genre, id: id, notions: notions, erreurs: xs.map(function (x) { return x.ev; }), parDictee: par };
  }
  function retirer(xs) { pool = pool.filter(function (x) { return xs.indexOf(x) < 0; }); }
  var out = [], parNotion0 = grouper(function (x) { return x.ns; }), atteint = {};
  Object.keys(parNotion0).forEach(function (n) { if (parNotion0[n].length >= PR_SEUIL_ERREURS) atteint[n] = 1; });
  while (out.length < PR_MAX_DIFFICULTES) {
    var g = grouper(function (x) { return x.ns; }), o = ordre(g); if (!o.length) break;
    out.push(fiche('notion', o[0], g[o[0]], [o[0]])); retirer(g[o[0]]);
  }
  var famInterdite = {}; Object.keys(atteint).forEach(function (n) { if (familles[n]) famInterdite[familles[n]] = 1; });
  while (out.length < PR_MAX_DIFFICULTES) {
    var gf = grouper(function (x) { var vu = {}, fs = []; x.ns.forEach(function (n) { var f = familles[n]; if (f && !famInterdite[f] && !vu[f]) { vu[f] = 1; fs.push(f); } }); return fs; });
    var of = ordre(gf); if (!of.length) break;
    var f = of[0], xs = gf[f], cn = {};
    xs.forEach(function (x) { x.ns.forEach(function (n) { if (familles[n] === f) cn[n] = (cn[n] || 0) + 1; }); });
    var noms = Object.keys(cn).sort(function (a, b) { return cn[b] - cn[a] || (a < b ? -1 : 1); });
    out.push(fiche('famille', f, xs, noms)); retirer(xs); famInterdite[f] = 1;
  }
  return out;
}

function prProgresAvec(profil, piegesDe) {
  var d = prDictees(profil).faites; if (d.length < 2) return [];
  var A = d[d.length - 2], B = d[d.length - 1]; if (A.amenagee || B.amenagee) return [];
  var pA = piegesDe(A.id), pB = piegesDe(B.id), out = [];
  function rates(idDictee, notion, places) {
    var mes = {}; prErreurs(profil, idDictee).forEach(function (ev) { var i = prIdx(ev); if (i !== null && prNotionsDe(ev).indexOf(notion) >= 0) mes[i] = 1; });
    return places.filter(function (i) { return mes[i]; }).length;
  }
  Object.keys(pB).sort().forEach(function (n) {
    var a = pA[n] || [], b = pB[n];
    if (a.length < PR_SEUIL_PIEGES || b.length < PR_SEUIL_PIEGES) return;
    var ra = rates(A.id, n, a), rb = rates(B.id, n, b);
    if (ra > 0 && (rb / b.length) * 2 <= (ra / a.length)) out.push({ id: n, avant: { rates: ra, pieges: a.length, dictee: A.id }, apres: { rates: rb, pieges: b.length, dictee: B.id } });
  });
  return out;
}
/* ── prProgres(profil, profils) → [{id, avant:{rates,pieges,dictee}, apres:{rates,pieges,dictee}}]
   Entre les deux dernières dictées faites de l'élève : la part des mots pièges ratés divisée par deux au moins,
   avec au moins 5 mots pièges de cette notion dans chacune des deux. Rien pour une notion sans piège dans la dernière dictée,
   rien si l'une des deux copies est aménagée. Les homophones se jugent par notion : une notion par paire dans /taxonomie. */
function prProgres(profil, profils) {
  var cache = {};
  return prProgresAvec(profil, function (id) { return cache[id] || (cache[id] = prPieges(profils, id)); });
}

/* ── prBesoinsClasse(profils, familles) → [{genre, id, nbEleves, mots:[{mot, n}]}], aucun nom d'élève.
   Pour chaque élève, ses difficultés « à travailler » (les notions en progrès ôtées) ; nbEleves = combien d'élèves ont cette difficulté ;
   mots = les mots attendus qu'ils y ont ratés, n = le nombre d'erreurs. La difficulté la plus partagée d'abord. */
function prBesoinsClasse(profils, familles) {
  var cache = {}, g = {};
  function piegesDe(id) { return cache[id] || (cache[id] = prPieges(profils, id)); }
  prPaires(profils).forEach(function (p) {
    var profil = p[1]; if (!profil || typeof profil !== 'object') return;
    var prog = prProgresAvec(profil, piegesDe).map(function (x) { return x.id; });
    prATravailler(profil, familles, prog).forEach(function (df) {
      var k = df.genre + '\n' + df.id, r = g[k] || (g[k] = { genre: df.genre, id: df.id, nbEleves: 0, m: {} });
      r.nbEleves++;
      df.erreurs.forEach(function (ev) { var mot = String((ev.detail && ev.detail.mot_correct) || '').toLowerCase(); if (mot) r.m[mot] = (r.m[mot] || 0) + 1; });
    });
  });
  return Object.keys(g).map(function (k) {
    var r = g[k];
    return { genre: r.genre, id: r.id, nbEleves: r.nbEleves, mots: Object.keys(r.m).map(function (mot) { return { mot: mot, n: r.m[mot] }; }).sort(function (a, b) { return b.n - a.n || (a.mot < b.mot ? -1 : 1); }) };
  }).sort(function (a, b) { return b.nbEleves - a.nbEleves || (a.id < b.id ? -1 : 1); });
}

/* ── prFauxPour100(profil, idDictee) → nombre de mots faux pour 100 mots (une décimale) ; null si la dictée est absente,
   manquée, ou si son nombre de mots n'est pas connu. Deux dictées ne se comparent jamais en nombre d'erreurs. */
function prFauxPour100(profil, idDictee) {
  var d = profil && profil.dictees && profil.dictees[idDictee];
  if (!d || typeof d !== 'object' || d.absent === true) return null;
  if (!(typeof d.mots === 'number' && d.mots > 0) || !(typeof d.motsFaux === 'number' && d.motsFaux >= 0)) return null;
  return Math.round(d.motsFaux / d.mots * 1000) / 10;
}

/* ── prTaxonomie(taxonomie) → {familles:{<notion>:<famille>}, libelles:{<id>:{prof, eleve}}} depuis le contenu de /taxonomie
   (domaines → familles → notions ; listes du hub : objets ou tableaux à trous). */
function prTaxonomie(taxonomie) {
  var familles = {}, libelles = {};
  prListe(taxonomie && taxonomie.domaines).forEach(function (dom) {
    prListe(dom && dom.familles).forEach(function (fam) {
      if (!fam || !fam.id) return;
      libelles[fam.id] = { prof: fam.libelleProf || '', eleve: fam.libelleEleve || '' };
      prListe(fam.notions).forEach(function (n) { if (!n || !n.id) return; familles[n.id] = fam.id; libelles[n.id] = { prof: n.libelleProf || '', eleve: n.libelleEleve || '' }; });
    });
  });
  prListe(taxonomie && taxonomie.typesErreur).forEach(function (t) { if (t && t.id && !libelles[t.id]) libelles[t.id] = { prof: t.libelleProf || '', eleve: t.libelleEleve || '' }; });   /* mot oublié, illisible, remplacé : des types d'erreur, pas des notions (28/12) */
  return { familles: familles, libelles: libelles };
}

/* ── prAutocorrection(evenements) → {premier, plusieurs, pasCorrigee, pasFaite} : le résultat à l'autocorrection de ces erreurs (contrat § 4). */
function prAutocorrection(evenements) {
  var c = { premier: 0, plusieurs: 0, pasCorrigee: 0, pasFaite: 0 };
  prListe(evenements).forEach(function (ev) {
    var r = ev && ev.autocorrection && ev.autocorrection.resultat;
    if (r === 'premier_essai') c.premier++; else if (r === 'plusieurs_essais') c.plusieurs++; else if (r === 'pas_corrigee') c.pasCorrigee++; else c.pasFaite++;
  });
  return c;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { PR_VERSION: PR_VERSION, prPaires: prPaires, prListe: prListe, prDate: prDate, prNotionsDe: prNotionsDe, prDictees: prDictees, prErreurs: prErreurs, prPieges: prPieges, prATravailler: prATravailler, prProgres: prProgres, prBesoinsClasse: prBesoinsClasse, prFauxPour100: prFauxPour100, prTaxonomie: prTaxonomie, prAutocorrection: prAutocorrection };
/* ══ fin PROFIL-REGLES ══ */
