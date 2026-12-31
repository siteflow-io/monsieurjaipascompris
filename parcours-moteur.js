/* Le parcours d'autocorrection de l'élève (maquette C20-étude, 28/12/2026, points 819 à 822 ; 863 à 866 et 917 le 29/12).
   Tout se vérifie seul, dans le fichier : rien ne part au site. La progression se garde dans le navigateur. */
/* [C20-étude PA, 1.5.0-RU] Le moteur de la maquette validée (MAQUETTES/PARCOURS-ELEVE/moteur.js, sas), avec ses retouches (cinq au complément 1, deux phrases au complément 2, une au complément 3), toutes marquées « [1.5.0] » :
   le malus des réponses non rédigées retiré de la note de fin (complément 1, point 3) ; le commentaire découpé s'il porte ses cinq intitulés, sinon d'un bloc, rien s'il est
   vide (point 4) ; une faute sans bonne forme : « Réécris ce mot lisiblement, en vert, sur ta copie » (point 5) ; « Le corrigé » seulement s'il y en a un (point 1) ;
   l'exercice « Oui / Non » passe par le cadre vert et sa phrase « sur ta copie », comme les autres (point 7 : chaque exercice a sa phrase).
   Complément 2, point 3 : deux phrases du diagnostic que l'élève lisait reviennent, mot pour mot : « Tu as donné plus de bonnes réponses que le barème n'en compte… », au même
   cas (q.depasse), et « Voici le détail de ta note pour ce brevet blanc : », au-dessus du détail de la note.
   Complément 3 : « Tes points », en haut, et la note de fin disent le même nombre ; s'il y a un malus, l'élève le voit retiré, avec sa raison, dans les mots du diagnostic. */
(function () {
  "use strict";
  var Q = D.questions, NQ = Q.length, S;
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fr(x) { return String(Math.round(x * 100) / 100).replace(".", ","); }
  function h32(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function melange(n, graine) { var o = [], i, h = h32(graine); for (i = 0; i < n; i++) o.push(i); for (i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; var r = h % (i + 1), t = o[i]; o[i] = o[r]; o[r] = t; } return o; }
  function norm(s, casse) { s = String(s || "").normalize("NFC").replace(/[’ʼ`]/g, "'").replace(/œ/g, "oe").replace(/Œ/g, "Oe").replace(/\s*'\s*/g, "'").replace(/\s+/g, " ").trim(); return casse ? s : s.toLowerCase(); }
  /* ── la mémoire du fichier : reprise exacte à la réouverture (544) ── */
  function charger() { try { S = JSON.parse(localStorage.getItem(D.cle)); } catch (e) { S = null; } if (!S || typeof S !== "object") S = { entree: false, vue: 0, max: 0, q: {} }; }
  function garder() { try { localStorage.setItem(D.cle, JSON.stringify(S)); } catch (e) { /* le navigateur refuse de garder : le parcours continue, sans reprise */ } }
  function E(i) { var id = Q[i].id; if (!S.q[id]) S.q[id] = { f: 0, x: 0, vu: false, n: {} }; return S.q[id]; }
  function points() { var t = 0; Q.forEach(function (q, i) { if (S.q[q.id] && S.q[q.id].vu) t += q.pts; }); return t; }
  function nVues() { return Q.filter(function (q) { return S.q[q.id] && S.q[q.id].vu; }).length; }
  /* [1.5.0, complément 3] « Tes points » compte les points des questions dont l'élève a ouvert la correction : à la fin du parcours, c'est le total avant le malus des réponses non
     rédigées, et la note de fin est après. Sur l'écran de la note, s'il y a un malus, « Tes points » le montre retiré (29 − 1 = 28), avec la phrase qui en donne la raison : le haut et
     la fin disent le même nombre. [complément 4] Sur une question, même la dernière, il montre le total des questions vues : le « − 1 » ne paraît jamais sans sa raison. */
  function malusFin() { return S.vue > NQ && nVues() >= NQ && D.malus && D.malus.points > 0 ? D.malus : null; }
  function tesPoints() { var p = points(), M = malusFin(); return fr(p) + (M ? " − " + fr(M.points) + " = " + fr(Math.max(0, p - M.points)) : ""); }
  /* ── l'écran ── */
  function barre(titre) {
    return '<div class="pa-barre"><div class="pa-barre-l"><span class="pa-titre">' + esc(titre) + '</span>' + (S.entree ? '<span class="pa-points">Tes points : ' + tesPoints() + '</span>' : '') +
      '</div><div class="pa-prog"><i style="width:' + Math.round(100 * nVues() / NQ) + '%"></i></div></div>';
  }
  function bas() {
    var v = S.vue, prec = v > 1 ? '<button class="pa-btn sec" id="paPrec">←</button>' : '<span></span>';
    var suivOk = v >= 1 && v <= NQ && E(v - 1).vu, lib = !suivOk ? "Finis cette question" : v === NQ ? "Voir ma note →" : "Question suivante →";
    var suiv = v >= 1 && v <= NQ ? '<button class="pa-btn" id="paSuiv"' + (suivOk ? '' : ' disabled') + '>' + lib + '</button>' : '<span></span>';
    return '<div class="pa-bas"><div>' + prec + suiv + '</div></div>';
  }
  function rendre() {
    var v = S.vue, h;
    if (v === 0) h = barre(D.titre) + entree();
    else if (v > NQ) h = barre("Ta note") + fin();
    else h = barre("Question " + Q[v - 1].num + " · " + v + " sur " + NQ) + question(v - 1);
    $("app").innerHTML = h + (v > 0 ? bas() : "");
    brancher();
  }
  function aller(v) { S.vue = v; garder(); rendre(); window.scrollTo(0, 0); }
  function brancher() {
    var p = $("paPrec"), s = $("paSuiv");
    if (p) p.onclick = function () { aller(S.vue - 1); };
    if (s) s.onclick = function () { if (!s.disabled) { S.max = Math.max(S.max, S.vue + 1); aller(S.vue + 1); } };
    var c = $("paCase"), b = $("paCommencer");
    if (c) c.onchange = function () { b.disabled = !c.checked; };
    if (b) b.onclick = function () { if (!c.checked) return; S.entree = true; S.max = Math.max(S.max, 1); aller(S.max); };
    var a = document.querySelector("[data-actif]"); if (a) monter(a);
    var vo = $("paVoir"); if (vo) vo.onclick = function () { E(S.vue - 1).vu = true; garder(); rendre(); var r = $("paCorrection"); if (r) r.scrollIntoView({ block: "start" }); };
  }
  /* ── l'entrée (540) ── */
  function entree() {
    return '<div class="pa-corps"><header style="border:none;margin:0"><div style="font-size:14px">' + esc(D.nom) + " " + esc(D.prenom) + " — " + esc(D.classe) + '</div><div style="font-size:13px;color:#666">' + esc(D.oeuvre) + '</div></header>' +
      '<div class="pa-carte" style="margin-top:16px"><div style="font-weight:700;font-size:18px;margin-bottom:8px">Avant de commencer, ' + esc(D.prenom) + '</div>' +
      '<div>Voici ta copie corrigée. Tu vas effectuer un parcours d’autocorrection afin de comprendre tes erreurs et de t’améliorer en étude de texte.</div>' +
      '<div style="margin-top:10px;font-size:15px">• Pour chaque question, tu corriges d’abord tes fautes, puis tu fais quelques exercices sur ta réponse.<br>• Chaque exercice réussi ouvre la suite. Tu peux t’arrêter et reprendre plus tard.<br>• À la fin de chaque question, tu corriges ta copie en vert. Ta note apparaît à la fin.</div>' +
      '<label style="display:flex;align-items:center;gap:9px;margin:16px 0 8px;font-weight:700;font-size:17px"><input type="checkbox" id="paCase" style="width:22px;height:22px"' + (S.entree ? ' checked' : '') + '> J’ai compris</label>' +
      '<button class="pa-btn" id="paCommencer"' + (S.entree ? '' : ' disabled') + '>' + (S.entree ? 'Reprendre mon autocorrection' : 'Commencer mon autocorrection') + '</button></div></div>';
  }
  /* ── une question (541, 820 à 822) ── */
  function bandes(q) {
    return q.bandes.map(function (b) {
      var pg = document.querySelectorAll("#pages .et-pg")[b[0]]; if (!pg) return "";
      var R = 1782 / 1260, hgt = (b[2] - b[1]) * R * 100;
      return '<div class="pa-bande" style="padding-top:' + hgt.toFixed(2) + '%"><div style="position:absolute;left:0;right:0;top:' + (-b[1] * R * 100 / hgt * 100).toFixed(2) + '%">' + pg.outerHTML + '</div></div>';
    }).join("");
  }
  function lettre(f) { return f.type; }
  function repEnCours(q, e, corr) {
    if (q.vide) return '<div class="pa-rep"><i>Pas de réponse sous cette question.</i></div>';
    var d = document.createElement("div"); d.innerHTML = "<p>" + q.paras.join(" ") + "</p>";
    d.querySelectorAll(".et-f").forEach(function (s) {
      var k = +s.getAttribute("data-k"), f = q.fautes[k];
      if (corr) return;
      if (k < e.f) { s.classList.add("ok"); s.removeAttribute("style"); var c = s.nextElementSibling; if (c && c.classList.contains("et-c")) { c.className = "vert"; c.removeAttribute("style"); } else if (f.bonne) s.insertAdjacentHTML("afterend", ' <span class="vert">' + esc(f.bonne) + "</span>"); }
      else { if (k === e.f) s.classList.add("cour"); s.insertAdjacentHTML("beforeend", '<span class="lettre">' + lettre(f) + "</span>"); }
    });
    return '<div class="pa-rep' + (corr ? " corr" : "") + '">' + d.innerHTML + "</div>";
  }
  function question(i) {
    var q = Q[i], e = E(i), h = '<div class="pa-corps"><div class="q-head"><span class="q-num">' + esc(q.num) + '.</span> <span style="font-variant:small-caps;color:#8a6a3b;font-size:14px">' + (q.section === "comprehension" ? "Compréhension et interprétation" : "Grammaire et compétences linguistiques") + " · " + fr(q.bareme) + " pt" + (q.bareme > 1 ? "s" : "") + "</span></div>";
    h += '<div class="q-enonce" style="margin:4px 0 8px">' + esc(q.enonce) + "</div>";
    if (q.id === "Q6") h += '<img class="pa-img" alt="Honoré Daumier, Les Gens de justice" src="' + $("daumier").src + '">';
    if (q.bandes.length) h += '<div class="pa-h">Ta copie</div>' + bandes(q);
    h += '<details class="pa-det"><summary>📖 Le texte</summary>' + texte(null) + "</details>";
    var nf = q.fautes.length, ne = q.ex.length;
    if (e.vu) return h + '<div class="pa-fait">✓ Tu as corrigé tes fautes et fait les exercices de cette question.</div>' + correction(q) + "</div>";
    if (nf) {
      h += '<div class="pa-h">1. Tes fautes (' + Math.min(e.f, nf) + " sur " + nf + ")</div>";
      h += repEnCours(q, e, false);
      if (e.f < nf) h += '<div class="pa-actif" data-actif="f" data-q="' + i + '"></div>';
      else if (!e.vu) h += '<div class="pa-fait">✓ Tu as corrigé toutes tes fautes de cette question.</div>';
    }
    if (e.f >= nf) {
      if (ne) {
        h += '<div class="pa-h">' + (nf ? "2" : "1") + ". Ce qui manque à ta réponse (" + Math.min(e.x, ne) + " sur " + ne + ")</div>";
        var acq = q.crit.filter(function (c) { return c.ok; }), manque = q.bareme - q.pts;   // les ✗ donneraient la réponse des exercices : ils viennent avec la correction
        h += '<div style="margin:2px 0 4px">À cette question, tu as <b>' + fr(q.pts) + " pt" + (q.pts > 1 ? "s" : "") + " sur " + fr(q.bareme) + "</b>." + (acq.length ? " Ce que ta réponse a déjà :" : "") + "</div>" +
          (acq.length ? '<ul class="pa-crit">' + acq.map(function (c) { return '<li class="ok">' + esc(c.t) + "<b>" + fr(c.pts) + " pt</b></li>"; }).join("") + "</ul>" : "") +
          '<div style="margin:8px 0 4px">Il te manque ' + fr(manque) + " point" + (manque > 1 ? "s" : "") + ". Ces exercices t’aident à trouver ce qui te manque.</div>";
        if (nf === 0) h += repEnCours(q, e, false);
        for (var x = 0; x < Math.min(e.x, ne); x++) h += '<div class="pa-fait">✓ ' + esc(resume(q.ex[x])) + "</div>";
        if (e.x < ne) h += '<div class="pa-actif" data-actif="x" data-q="' + i + '"></div>';
      }
      if (!ne && !nf) h += '<div class="pa-h">Ta réponse</div>' + repEnCours(q, e, false);
      if (!ne) h += '<div class="pa-fait" style="margin-top:12px">✓ Ta réponse a tous les points de cette question.</div>';
      if (e.x >= ne) h += '<button class="pa-btn" id="paVoir" style="margin-top:14px">Voir la correction de cette question</button>';
    }
    return h + "</div>";
  }
  function resume(x) {
    if (x.type === "trous") return x.consigne + " C’est juste.";
    if (x.type === "selection") return x.consigne.split(".")[0] + " : c’est juste.";
    if (x.type === "decoupe") return "« impassible » = « im » (préfixe) + « pass » (radical) + « ible » (suffixe).";
    if (x.type === "qcm" && x.choix) return x.consigne + " " + x.choix[x.bon] + (/[.!?»)]$/.test(x.choix[x.bon]) ? "" : ".");
    if (x.type === "vf") return "Tu as trouvé ce que ta réponse fait et ce qui lui manque.";
    if (x.type === "ligne") return x.consigne.replace(" n’a pas son numéro de ligne. À quelle ligne du texte commence-t-elle ?", " : ligne " + x.de + ".");
    if (x.type === "qcm") return x.consigne + " " + x.choix[x.bon] + ".";
    if (x.type === "saisie") return x.consigne + " " + x.champs.map(function (c) { return c[1][0]; }).join(" / ");
    return x.consigne || "";
  }
  function correction(q) {
    var h = '<div id="paCorrection"><div class="pa-h">Ta réponse corrigée</div>' + repEnCours(q, null, true);
    h += '<div class="pa-h">Tes points sur cette question</div><ul class="pa-crit">' + q.crit.map(function (c) { return '<li class="' + (c.ok ? "ok" : "ko") + '">' + esc(c.t) + (c.ok ? "<b>" + fr(c.pts) + " pt</b>" : "") + "</li>"; }).join("") + "</ul>";
    if (q.err.length) h += '<ul class="pa-crit">' + q.err.map(function (c) { return '<li class="ko">' + esc(c.t) + "<b>" + fr(c.pts) + " pt</b></li>"; }).join("") + "</ul>";
    if (q.nr) h += '<div class="pa-fait" style="color:#a93226">Réponse non rédigée.</div>';
    if (q.depasse) h += '<div class="plafond-info">Tu as donné plus de bonnes réponses que le barème n\'en compte : le total de la question est ramené à son maximum. Total retenu : <strong>' + fr(q.pts) + " pt</strong> sur " + fr(q.bareme) + " pt.</div>";   /* [1.5.0, complément 2] la phrase du diagnostic, au même cas */
    h += '<div style="text-align:right;font-weight:700;color:#2d6a2d">' + fr(q.pts) + " pt" + (q.pts > 1 ? "s" : "") + " sur " + fr(q.bareme) + "</div>";
    if (String(q.corrige || "").trim()) h += '<div class="pa-h">Le corrigé</div><div class="pa-carte" style="font-size:15px">' + esc(q.corrige) + "</div>";   /* [1.5.0] une question sans corrigé validé ne montre que ses critères */
    var P = ["Tu as réussi : ", "Ce qui manque : ", "En classe : ", "Ce que tu aurais dû écrire : ", "À travailler : "];
    var cm = commentaire(q.comm, P);   /* [1.5.0] ses cinq parties s'il les porte, sinon d'un bloc ; vide : rien */
    if (cm) h += '<div class="pa-h">Le commentaire</div><div class="pa-comm">' + cm + "</div>";
    var nb = q.fautes.length + q.ex.length;
    h += '<div class="pa-vert">' + (nb ? "<b>Sur ta copie :</b> tu as corrigé en vert " + (q.fautes.length ? q.fautes.length + " faute" + (q.fautes.length > 1 ? "s" : "") : "") + (q.fautes.length && q.ex.length ? " et " : "") + (q.ex.length ? "ce qui manquait à ta réponse" : "") + "." : "Rien à corriger en vert sur cette question.") + "</div>";
    return h + "</div>";
  }
  /* [1.5.0] le commentaire : une liste de cinq textes (la maquette), ou le texte de l'appli ; s'il porte ses cinq intitulés, dans l'ordre, il est découpé comme dans la maquette */
  function commentaire(c, P) {
    if (Array.isArray(c)) return c.some(function (t) { return String(t || "").trim(); }) ? c.map(function (t, k) { return "<p><b>" + (P[k] || "") + "</b>" + esc(t) + "</p>"; }).join("") : "";
    var t = String(c || "").trim(); if (!t) return "";
    var I = P.map(function (p) { return p.trim(); }), pos = [], p0 = -1;
    for (var k = 0; k < I.length; k++) { var i = t.indexOf(I[k], p0 + 1); if (i < 0) { pos = null; break; } pos.push(i); p0 = i; }
    if (!pos || pos[0] !== 0) return t.split(/\n+/).map(function (l) { return "<p>" + esc(l) + "</p>"; }).join("");
    return I.map(function (m, k) { return "<p><b>" + P[k] + "</b>" + esc(t.slice(pos[k] + m.length, k + 1 < pos.length ? pos[k + 1] : t.length).trim()) + "</p>"; }).join("");
  }
  function texte(cliquable) {
    var h = '<div class="pa-texte">';
    Object.keys(D.lignes).map(Number).sort(function (a, b) { return a - b; }).forEach(function (n) {
      var t = D.lignes[n], k = 0;
      h += '<div><span class="n">' + n + "</span>" + (cliquable ? esc(t).replace(/[\wÀ-ÿœŒ]+/g, function (w) { return '<span class="w" data-l="' + n + '" data-i="' + (k++) + '">' + w + "</span>"; }) : esc(t)) + "</div>";
    });
    return h + "</div>";
  }
  /* ── l'élément actif : une faute ou un exercice ── */
  function monter(el) {
    var i = +el.getAttribute("data-q"), q = Q[i], e = E(i), quoi = el.getAttribute("data-actif");
    if (e.att && e.att.c === quoi && e.att.i === e[quoi]) { montrerAtt(el, e); return; }
    if (quoi === "f") faute(el, q, e); else exercice(el, q, e);
  }
  function fini(e, cle) { e[cle]++; garder(); var y = window.scrollY; rendre(); window.scrollTo(0, y); var a = document.querySelector("[data-actif]") || $("paVoir"); if (a) a.scrollIntoView({ block: "center", behavior: "smooth" }); }
  /* Paul, 28/12 16:48 : chaque réussite se dit franchement (l'erreur réglée), puis l'élève corrige sa copie en vert avant la suite */
  var OUV = ["C’est juste.", "Bien vu.", "Exact.", "Bonne correction.", "C’est bien ça.", "Oui."];
  function ouv() { S.nbOk = (S.nbOk || 0) + 1; return OUV[(S.nbOk - 1) % OUV.length]; }
  function panneau(el, e, champ, titre, texte, vert) { e.att = { c: champ, i: e[champ], t: titre, x: texte || "", v: vert || "" }; garder(); montrerAtt(el, e); }
  function montrerAtt(el, e) {
    var a = e.att;
    el.innerHTML = '<div class="pa-bravo"><div class="pa-bravo-t">✓ ' + esc(a.t) + "</div>" + (a.x ? "<div>" + esc(a.x) + "</div>" : "") + "</div>" +
      (a.v ? '<div class="pa-vert"><b>Maintenant, sur ta copie :</b> ' + esc(a.v) + "</div>" : "") +
      '<button class="pa-btn" id="paCopie">' + (a.v ? "C’est corrigé en vert sur ma copie" : "Continuer") + "</button>";
    $("paCopie").onclick = function () { var c = a.c; delete e.att; fini(e, c); };
    setTimeout(function () { el.scrollIntoView({ block: "center", behavior: "smooth" }); }, 30);
  }
  function essais(e, k) { return e.n[k] || 0; }
  function rate(e, k) { e.n[k] = (e.n[k] || 0) + 1; garder(); return e.n[k]; }
  /* 863 (Paul, 28/12 17:42) : la règle vient de l'appli, jamais de l'IA. La faute ne porte que le numéro de sa notion ;
     la règle lue à chaque réussite est celle de la notion (917), la question d'aide est prise dans la banque de cette notion. */
  function regleDe(f) { return f.notion && D.regles[f.notion] ? D.regles[f.notion] : (f.e || ""); }
  function aide(el, q, e, f, graine) {
    var msg = el.querySelector("#paMsg"), suite = function () { var b = document.createElement("button"); b.className = "pa-btn"; b.textContent = "Réessayer"; b.onclick = function () { faute(el, q, e); }; el.appendChild(b); };
    var c = D.banque.filter(function (x) { return x.notion === f.notion; });
    if (!c.length) { msg.innerHTML = "Ce n’est pas encore ça. <b>La règle :</b> " + esc(regleDe(f)) + " Réessaie."; msg.className = "pa-msg"; suite(); return; }
    var deja = S.deja || (S.deja = []), libres = c.filter(function (x) { return deja.indexOf(x.id) < 0; }), qq = (libres.length ? libres : c)[h32(graine) % (libres.length || c.length)];
    if (qq.id) { deja.push(qq.id); garder(); }
    msg.className = "pa-msg"; msg.innerHTML = '<span style="color:#b42318">Ce n’est pas encore ça.</span><br>Pour t’aider, réponds d’abord à une question sur la même règle : <b>' + esc(D.notions[f.notion]) + "</b>.";
    var box = document.createElement("div"); box.className = "pa-banque"; box.setAttribute("data-q", qq.id); el.appendChild(box); setTimeout(function () { box.scrollIntoView({ block: "center", behavior: "smooth" }); }, 50);
    var tour = 0;
    (function poser() {
      var o = melange(qq.choix.length, graine + tour);
      box.innerHTML = "<div>" + esc(qq.q) + "</div>" + o.map(function (j) { return '<button class="pa-btn choix" data-j="' + j + '">' + esc(qq.choix[j]) + "</button>"; }).join("") + '<div class="pa-msg ko" id="paBqMsg"></div>';
      box.querySelectorAll("button").forEach(function (bt) {
        bt.onclick = function () {
          if (+bt.getAttribute("data-j") === qq.rep) { box.innerHTML = '<div class="pa-msg ok">' + esc(ouv() + " " + regleDe(f)) + " Applique maintenant cette règle à ton mot.</div>"; suite(); }
          else { tour++; poser(); box.querySelector("#paBqMsg").textContent = "Non. Relis la phrase, puis choisis encore."; }
        };
      });
    })();
  }
  function faute(el, q, e) {
    var k = e.f, f = q.fautes[k], cle = "f" + k, n = essais(e, cle);
    var manque = String(f.faux).trim() === "∧", plusieurs = /\s/.test(String(f.faux).trim());
    var tete = '<div style="font-size:13px;color:#8a6a3b;font-weight:700">Faute ' + (k + 1) + " sur " + q.fautes.length + " · " + esc(f.lib) + "</div>" +
      '<div style="margin:6px 0">' + (manque ? "À l’endroit marqué ∧ dans ta réponse, il manque " + (f.type === "P" ? "un signe." : "un ou plusieurs mots.") :
        (plusieurs ? "Le passage entouré dans ta réponse : « <b>" : "Le mot entouré dans ta réponse : « <b>") + esc(f.faux) + "</b> ».") + "</div>";
    if (f.type === "X" || (f.type === "P" && !String(f.bonne).trim())) {
      el.innerHTML = tete + "<div>Ce " + (f.type === "P" ? "signe" : "mot") + " est en trop dans ta phrase.</div>" + '<button class="pa-btn" id="paOk">Je l’enlève</button>';
      $("paOk").onclick = function () { panneau(el, e, "f", ouv() + " « " + f.faux + " » est en trop.", regleDe(f), "barre « " + f.faux + " » en vert."); }; return;
    }
    /* [1.5.0] une faute sans bonne forme (un mot illisible, par exemple) : l'élève la réécrit lisiblement sur sa copie ; il n'est jamais bloqué */
    if (f.type === "I" || f.type === "A" || !String(f.bonne == null ? "" : f.bonne).trim()) {
      el.innerHTML = tete + '<div class="pa-vert"><b>Réécris ce mot lisiblement, en vert, sur ta copie.</b></div><button class="pa-btn" id="paOk">C’est corrigé en vert sur ma copie</button>';
      $("paOk").onclick = function () { fini(e, "f"); }; return;
    }
    if ((f.type === "B" || f.type === "U" || f.type === "R" || f.type === "M") && f.choix) {
      var oc = melange(f.choix.length, cle + n);
      el.innerHTML = tete + (f.e ? '<div class="pa-carte" style="margin:6px 0"><b>Pourquoi :</b> ' + esc(f.e) + "</div>" : "") +
        "<div>Quelle version est juste ?</div>" + oc.map(function (j) { return '<button class="pa-btn choix' + (n >= 3 && j === 0 ? " on" : "") + '" data-j="' + j + '">' + esc(f.choix[j]) + "</button>"; }).join("") +
        (n >= 3 ? '<div class="pa-msg">La bonne version est encadrée. Clique-la.</div>' : "") + '<div class="pa-msg ko" id="paMsg"></div>';
      el.querySelectorAll(".choix").forEach(function (bt) {
        bt.onclick = function () { if (+bt.getAttribute("data-j") === 0) { panneau(el, e, "f", (n >= 3 ? "Voilà la bonne version" : ouv() + " La bonne version") + " : « " + f.choix[0] + " ».", regleDe(f), manque ? "ajoute « " + f.bonne + " » en vert, à l’endroit marqué ∧." : "barre « " + f.faux + " » et écris « " + f.bonne + " » en vert."); return; } rate(e, cle); faute(el, q, e); $("paMsg").textContent = "Non. Relis le « pourquoi », puis choisis encore."; };
      });
      return;
    }
    if (f.type === "B" || f.type === "U" || f.type === "R" || f.type === "M") {
      var dem = manque ? "Écris ce qu’il faut ajouter :" : f.type === "U" ? "Écris un mot plus juste à la place :" : f.type === "R" ? "Écris un mot qui évite la répétition :" : "Récris ce passage pour que la phrase soit bien bâtie :";
      el.innerHTML = tete + (f.e ? '<div class="pa-carte" style="margin:6px 0"><b>Pourquoi :</b> ' + esc(f.e) + "</div>" : "") +
        "<div>" + dem + '</div><input class="pa-in" id="paIn" autocomplete="off" autocapitalize="off" spellcheck="false"> <button class="pa-btn" id="paOk">Vérifier</button><div id="paCorr"></div>';
      var vb = function () {
        var v = $("paIn").value; if (!v.trim()) { $("paCorr").innerHTML = '<div class="pa-msg ko">Écris d’abord ta proposition.</div>'; return; }
        if (norm(v) === norm(f.bonne)) { fini(e, "f"); return; }
        $("paIn").disabled = true; $("paOk").disabled = true;
        $("paCorr").innerHTML = '<div class="pa-msg">Ta proposition : « ' + esc(v) + " ». La correction : « <b>" + esc(f.bonne) + '</b> ». Compare-les, puis recopie la correction :</div><input class="pa-in" id="paIn2" autocomplete="off" autocapitalize="off" spellcheck="false"> <button class="pa-btn" id="paOk2">Vérifier</button><div class="pa-msg ko" id="paMsg"></div>';
        setTimeout(function () { var z = $("paIn2"); if (z) { z.scrollIntoView({ block: "center", behavior: "smooth" }); z.focus({ preventScroll: true }); } }, 50);
        var v2 = function () { if (norm($("paIn2").value) === norm(f.bonne)) fini(e, "f"); else $("paMsg").textContent = "Recopie la correction telle qu’elle est écrite."; };
        $("paOk2").onclick = v2; $("paIn2").onkeydown = function (ev) { if (ev.key === "Enter") v2(); };
      };
      $("paOk").onclick = vb; $("paIn").onkeydown = function (ev) { if (ev.key === "Enter") vb(); };
      return;
    }
    var montre = n >= 3;
    if (f.type === "P") {
      var signes = [f.bonne, ",", ".", ";", ":", "«", "»", "?", "!"].filter(function (s, j, a) { return a.indexOf(s) === j; });
      var o = melange(signes.length, cle + n);
      el.innerHTML = tete + (montre ? '<div class="pa-msg">Le bon signe est « ' + esc(f.bonne) + " ». Choisis-le.</div>" : "<div>Choisis le bon signe :</div>") +
        "<div>" + o.map(function (j) { return '<button class="pa-btn signe" data-s="' + esc(signes[j]) + '">' + esc(signes[j]) + "</button>"; }).join("") + '</div><div class="pa-msg ko" id="paMsg"></div>';
      el.querySelectorAll(".signe").forEach(function (bt) {
        bt.onclick = function () {
          if (bt.getAttribute("data-s") === f.bonne) { panneau(el, e, "f", (montre ? "Voilà le bon signe : « " : ouv() + (manque ? " Il manquait « " : " Le bon signe est « ")) + f.bonne + " ».", regleDe(f), manque ? "ajoute « " + f.bonne + " » en vert, à l’endroit marqué ∧." : "barre « " + f.faux + " » et écris « " + f.bonne + " » en vert."); return; }
          var r = rate(e, cle);
          el.querySelectorAll(".signe").forEach(function (x) { x.disabled = true; });
          aide(el, q, e, f, q.id + cle + r);
        };
      });
      return;
    }
    el.innerHTML = tete + (montre ? '<div class="pa-msg">La bonne forme est « ' + esc(f.bonne) + " ». Recopie-la :</div>" : "<div>Écris le bon mot :</div>") +
      '<input class="pa-in" id="paIn" autocomplete="off" autocapitalize="off" spellcheck="false"> <button class="pa-btn" id="paOk">Vérifier</button><div class="pa-msg ko" id="paMsg"></div>';
    var inp = $("paIn"); inp.focus({ preventScroll: true });
    var verif = function () {
      if (!inp.value.trim()) { $("paMsg").textContent = "Écris d’abord le mot."; return; }
      if (norm(inp.value, f.type === "C") === norm(f.bonne, f.type === "C")) { panneau(el, e, "f", montre ? "Voilà la bonne forme : « " + f.faux + " » s’écrit « " + f.bonne + " »." : ouv() + " « " + f.faux + " » devient « " + f.bonne + " ».", regleDe(f), manque ? "ajoute « " + f.bonne + " » en vert, à l’endroit marqué ∧." : "barre « " + f.faux + " » et écris « " + f.bonne + " » en vert."); return; }
      var r = rate(e, cle); inp.disabled = true; $("paOk").disabled = true;
      if (r >= 3) { $("paMsg").textContent = "Ce n’est toujours pas ça."; var b0 = document.createElement("button"); b0.className = "pa-btn"; b0.textContent = "Voir la bonne forme"; b0.onclick = function () { faute(el, q, e); }; el.appendChild(b0); return; }
      aide(el, q, e, f, q.id + cle + r);
    };
    $("paOk").onclick = verif; inp.onkeydown = function (ev) { if (ev.key === "Enter") verif(); };
  }
  function exercice(el, q, e) {
    var x = q.ex[e.x], cle = "x" + e.x, n = essais(e, cle);
    var bravo = function (titre, texte) { panneau(el, e, "x", n >= 3 ? "Voilà la bonne réponse." : titre, texte, x.vert); };
    if (x.type === "vf") {
      var o = melange(x.items.length, q.id + cle + n), choix = {};
      el.innerHTML = '<div style="font-weight:700">Relis ta réponse. Pour chaque phrase, ta réponse le fait-elle ?</div>' +
        o.map(function (j) { return '<div class="pa-vf"><span>« ' + esc(x.items[j].t) + ' »</span><button class="pa-btn sec" data-j="' + j + '" data-v="1">Oui</button><button class="pa-btn sec" data-j="' + j + '" data-v="0">Non</button></div>'; }).join("") +
        '<button class="pa-btn" id="paOk">Vérifier</button><div class="pa-msg ko" id="paMsg"></div>';
      el.querySelectorAll(".pa-vf .pa-btn").forEach(function (bt) {
        bt.onclick = function () { var j = bt.getAttribute("data-j"); choix[j] = bt.getAttribute("data-v") === "1"; bt.parentNode.querySelectorAll(".pa-btn").forEach(function (b) { b.classList.toggle("on", b === bt); }); };
      });
      $("paOk").onclick = function () {
        if (Object.keys(choix).length < x.items.length) { $("paMsg").textContent = "Réponds d’abord à chaque phrase."; return; }
        if (x.items.every(function (it, j) { return choix[j] === it.v; })) { bravo(ouv() + " Tu as trouvé ce que ta réponse fait et ce qui lui manque.", ""); return; }   /* [1.5.0] comme les autres exercices : le cadre vert, puis sa phrase « sur ta copie » */
        rate(e, cle); exercice(el, q, e); $("paMsg").textContent = "Pas tout juste. Relis ta réponse, puis recommence : les phrases reviennent dans un autre ordre.";
      };
      return;
    }
    if (x.type === "cit") {
      var ok = {}; x.ok.forEach(function (p) { ok[p[0] + ":" + p[1]] = 1; });
      var lig = x.ok.length ? x.ok[0][0] : null;
      el.innerHTML = '<div style="font-weight:700">' + esc(x.consigne) + "</div>" + (n >= 3 && lig ? '<div class="pa-msg">Aide : c’est à partir de la ligne ' + lig + ".</div>" : "") + texte(true) + '<div class="pa-msg ko" id="paMsg"></div>';
      el.querySelectorAll(".w").forEach(function (w) {
        w.onclick = function () {
          if (ok[w.getAttribute("data-l") + ":" + w.getAttribute("data-i")]) { w.classList.add("bon"); var lw = w.getAttribute("data-l"); setTimeout(function () { bravo(ouv() + " C’est ce passage, à la ligne " + lw + ".", x.explication); }, 450); return; }
          w.classList.add("mal"); var r = rate(e, cle); $("paMsg").textContent = "Ce n’est pas ce passage. Relis la consigne." + (r >= 3 && lig ? " Aide : c’est à partir de la ligne " + lig + "." : "");
          setTimeout(function () { w.classList.remove("mal"); }, 900);
        };
      });
      var bx = el.querySelector(".pa-texte"), cible = n >= 3 && lig ? Math.max(1, lig - 1) : x.depuis;
      if (bx && cible) { var t = bx.querySelector('.w[data-l="' + cible + '"]'); if (t) bx.scrollTop += t.parentNode.getBoundingClientRect().top - bx.getBoundingClientRect().top - 4; }   /* [1.5.1] l'écart à l'écran entre la ligne et la case : la case s'ouvre à la ligne prévue (avant : la position de la case dans la page était retirée de celle de la ligne dans la case) */
      return;
    }
    if (x.type === "ligne") {
      el.innerHTML = '<div style="font-weight:700">' + esc(x.consigne) + "</div>" + (n >= 3 ? '<div class="pa-msg">C’est la ligne ' + x.de + ". Écris-la :</div>" : "") + texte(false) +
        '<div style="margin-top:8px">Ligne : <input class="pa-in num" id="paIn" inputmode="numeric"> <button class="pa-btn" id="paOk">Vérifier</button></div><div class="pa-msg ko" id="paMsg"></div>';
      var vl = function () { var v = parseInt($("paIn").value, 10); if (!isFinite(v)) { $("paMsg").textContent = "Écris un numéro de ligne."; return; } if (Math.abs(v - x.de) <= 1) { bravo(ouv() + " C’est la ligne " + x.de + ".", x.explication); return; } var r = rate(e, cle); if (r >= 3) { exercice(el, q, e); return; } $("paMsg").textContent = "Ce n’est pas cette ligne. Cherche les mots de ta citation dans le texte."; };
      $("paOk").onclick = vl; $("paIn").onkeydown = function (ev) { if (ev.key === "Enter") vl(); };
      return;
    }
    if (x.type === "qcm") {
      var oq = melange(x.choix.length, q.id + cle + n);
      el.innerHTML = '<div style="font-weight:700">' + esc(x.consigne) + "</div>" + oq.map(function (j) { return '<button class="pa-btn choix' + (n >= 3 && j === x.bon ? " on" : "") + '" data-j="' + j + '">' + esc(x.choix[j]) + "</button>"; }).join("") +
        (n >= 3 ? '<div class="pa-msg">La bonne réponse est encadrée. Clique-la.</div>' : "") + '<div class="pa-msg ko" id="paMsg"></div>';
      el.querySelectorAll(".choix").forEach(function (bt) {
        bt.onclick = function () {
          if (+bt.getAttribute("data-j") === x.bon) { bravo(ouv(), x.choix[x.bon] + (x.explication ? " " + x.explication : "")); return; }
          rate(e, cle); exercice(el, q, e); $("paMsg").textContent = "Non. Relis le texte : les réponses reviennent dans un autre ordre.";
        };
      });
      return;
    }
    if (x.type === "selection") {
      var os = melange(x.choix.length, q.id + cle + n), pris = {};
      el.innerHTML = '<div style="font-weight:700">' + esc(x.consigne) + "</div>" + os.map(function (j) { return '<button class="pa-btn choix" data-j="' + j + '">' + esc(x.choix[j]) + "</button>"; }).join("") +
        (n >= 3 ? '<div class="pa-msg">Les bonnes réponses : ' + x.bons.map(function (j) { return esc(x.choix[j]); }).join(" ; ") + "</div>" : "") +
        '<button class="pa-btn" id="paOk">Vérifier</button><div class="pa-msg ko" id="paMsg"></div>';
      el.querySelectorAll(".choix").forEach(function (bt) { bt.onclick = function () { var j = bt.getAttribute("data-j"); pris[j] = !pris[j]; bt.classList.toggle("on", !!pris[j]); }; });
      $("paOk").onclick = function () {
        var juste = x.choix.every(function (c, j) { return !!pris[j] === (x.bons.indexOf(j) >= 0); });
        if (juste) { bravo(ouv() + " Tu as trouvé tous les bons passages.", x.explication); return; }
        rate(e, cle); exercice(el, q, e); $("paMsg").textContent = "Pas encore : il faut sélectionner toutes les bonnes, et seulement elles.";
      };
      return;
    }
    if (x.type === "trous") {
      var k2 = 0, html = x.morceaux.map(function (m) {
        if (typeof m === "string") return esc(m);
        var o = melange(m.choix.length, q.id + cle + n + (k2)), j0 = k2++;
        return '<select class="pa-trou" data-t="' + j0 + '"><option value="">…</option>' + o.map(function (j) { return '<option value="' + j + '"' + (n >= 3 && j === m.bon ? " selected" : "") + ">" + esc(m.choix[j]) + "</option>"; }).join("") + "</select>";
      }).join("");
      el.innerHTML = '<div style="font-weight:700">' + esc(x.consigne) + '</div><div class="pa-trous">' + html + "</div>" +
        (n >= 3 ? '<div class="pa-msg">Les bonnes réponses sont choisies : vérifie.</div>' : "") + '<button class="pa-btn" id="paOk">Vérifier</button><div class="pa-msg ko" id="paMsg"></div>';
      var trous = x.morceaux.filter(function (m) { return typeof m !== "string"; });
      $("paOk").onclick = function () {
        var sels = el.querySelectorAll(".pa-trou"), tout = true, vide = false;
        sels.forEach(function (sl, j) { if (sl.value === "") vide = true; var ok = sl.value !== "" && +sl.value === trous[j].bon; sl.style.borderColor = ok ? "#2d6a2d" : "#b42318"; if (!ok) tout = false; });
        if (vide) { $("paMsg").textContent = "Choisis d’abord un mot dans chaque trou."; return; }
        if (tout) { bravo(ouv() + " Toute la phrase est juste.", x.morceaux.map(function (m) { return typeof m === "string" ? m : m.choix[m.bon]; }).join("") + (x.explication ? " " + x.explication : "")); return; }
        var r = rate(e, cle); if (r >= 3) { exercice(el, q, e); return; }
        $("paMsg").textContent = "Pas encore : regarde les trous en rouge.";
      };
      return;
    }
    if (x.type === "decoupe") {
      var coupes = {};
      var dess = function () {
        var w = x.mot, h2 = '<div class="pa-decoupe">';
        for (var i = 0; i < w.length; i++) { h2 += '<span class="lt">' + esc(w[i]) + "</span>"; if (i < w.length - 1) h2 += '<span class="cp' + (coupes[i + 1] ? " on" : "") + '" data-i="' + (i + 1) + '"></span>'; }
        h2 += "</div>";
        var bornes = [0].concat(Object.keys(coupes).filter(function (k) { return coupes[k]; }).map(Number).sort(function (a, b) { return a - b; })).concat([w.length]), parts = "";
        for (var p = 0; p < bornes.length - 1; p++) parts += '<div style="margin:6px 0">« <b>' + esc(w.slice(bornes[p], bornes[p + 1])) + '</b> » est : <select class="pa-trou" data-p="' + p + '"><option value="">…</option>' + ["préfixe", "radical", "suffixe", "terminaison"].map(function (nm) { return "<option>" + nm + "</option>"; }).join("") + "</select></div>";
        el.querySelector("#paDec").innerHTML = h2 + parts;
        el.querySelectorAll(".cp").forEach(function (c) { c.onclick = function () { var i = c.getAttribute("data-i"); coupes[i] = !coupes[i]; dess(); }; });
      };
      el.innerHTML = '<div style="font-weight:700">' + esc(x.consigne) + "</div>" + (n >= 3 ? '<div class="pa-msg">Aide : « im » / « pass » / « ible ».</div>' : "") + '<div id="paDec"></div><button class="pa-btn" id="paOk">Vérifier</button><div class="pa-msg ko" id="paMsg"></div>';
      dess();
      $("paOk").onclick = function () {
        var cs = Object.keys(coupes).filter(function (k) { return coupes[k]; }).map(Number).sort(function (a, b) { return a - b; });
        var noms = [].map.call(el.querySelectorAll("#paDec select"), function (sl) { return sl.value; });
        if (cs.join() === x.coupes.join() && noms.join() === x.noms.join()) { bravo(ouv() + " « im » est le préfixe, « pass » le radical, « ible » le suffixe.", x.explication); return; }
        rate(e, cle); $("paMsg").textContent = cs.join() !== x.coupes.join() ? "Les coupes ne sont pas encore au bon endroit." : "Les coupes sont justes : vérifie le nom de chaque morceau.";
      };
      return;
    }
    if (x.type === "saisie") {
      el.innerHTML = '<div style="font-weight:700">' + esc(x.consigne) + "</div>" + x.champs.map(function (c, j) { return '<div style="margin:6px 0">' + (c[0] ? esc(c[0]) + " : " : "") + '<input class="pa-in" data-j="' + j + '" autocomplete="off" autocapitalize="off" spellcheck="false">' + (n >= 3 ? ' <span class="pa-msg">→ « ' + esc(c[1][0]) + " »</span>" : "") + "</div>"; }).join("") +
        '<button class="pa-btn" id="paOk">Vérifier</button><div class="pa-msg ko" id="paMsg"></div>';
      var vs = function () {
        var ins = el.querySelectorAll(".pa-in"), tout = true;
        ins.forEach(function (inp, j) { var bon = x.champs[j][1].some(function (a) { return norm(a) === norm(inp.value); }); inp.style.borderColor = bon ? "#2d6a2d" : "#b42318"; if (!bon) tout = false; });
        if (tout) { fini(e, "x"); return; }
        var r = rate(e, cle); if (r >= 3) { var garde = [].map.call(ins, function (i) { return i.value; }); exercice(el, q, e); el.querySelectorAll(".pa-in").forEach(function (i, j) { i.value = garde[j]; }); return; }
        $("paMsg").textContent = "Pas encore : regarde les cases en rouge.";
      };
      $("paOk").onclick = vs; el.querySelectorAll(".pa-in").forEach(function (i) { i.onkeydown = function (ev) { if (ev.key === "Enter") vs(); }; });
    }
  }
  /* 970 (Paul, 29/12 13:50 « Il faut faire la correction ») : le cadre « Maîtrise de la langue » se choisit dans l'appli, d'après le
     nombre de fautes de la copie et la règle de plafond du sujet (plafondLangue), comme dans l'étude en ligne (simulationDnb) ;
     les deux cadres sont ceux de l'étude ; « Quelques » est retiré ; 991 (« Ok », 16:15) : la phrase de la note de service du 11/09/2026, seulement sous un plafond de 10/20 ; « selon le barème de ce brevet blanc ». */
  function nFautes() { return Q.reduce(function (s, q) { return s + q.fautes.length; }, 0); }
  function cadreLangue(note, nL, nI, regle) {
    var tot = nL + nI; if (!tot) return "";
    var P = (regle || D.plafondLangue || []).slice().sort(function (a, b) { return b.fautes - a.fautes; }).filter(function (p) { return tot >= p.fautes; })[0];
    var pl = P ? Math.round(D.total * P.sur20 / 20 * 100) / 100 : null;
    if (P && note > pl) return '<div class="bandeau-langue" style="margin-top:12px"><h3>Maîtrise de la langue</h3>' +
      "<p>Ta copie présente trop de fautes d’orthographe, de grammaire, de syntaxe ou de lisibilité (" + tot + " signalements).</p>" +
      (P.sur20 < 10 ? "<p>Au <strong>DNB</strong>, selon la note de service du 11 septembre 2026, dans le cas des épreuves dont la dimension rédactionnelle est majeure, une copie défaillante sur la plupart des aspects relatifs à la maîtrise de la langue ne peut avoir la moyenne.</p>" : "") +
      '<table class="notes-comparees"><tr><td>Note conservée pour ce brevet blanc :</td><td class="note-val">' + fr(note) + " / " + D.total + "</td></tr>" +
      '<tr><td>Note plafonnée selon le barème de ce brevet blanc :</td><td class="note-val note-dnb">' + fr(pl) + " / " + D.total + " (soit " + fr(P.sur20) + "/20)</td></tr></table></div>";
    return '<div class="bandeau-langue info" style="margin-top:12px"><h3>Maîtrise de la langue</h3><p>Fautes signalées : ' + nL + " en langue, " + nI + " en lisibilité. Reste vigilant pour le DNB officiel.</p></div>";
  }
  window.paCadreLangue = cadreLangue;   /* pour le banc seulement : invisible à l'élève */
  /* ── la fin : la note, seulement quand tout est débloqué (543) ── */
  function fin() {
    if (nVues() < NQ) return '<div class="pa-corps"><p>Ta note apparaîtra quand tu auras fini toutes les questions.</p></div>';
    var parts = { c: 0, g: 0, r: 0 }, bar = { c: 0, g: 0, r: 0 };
    Q.forEach(function (q) { var k = q.id === "Q10" ? "r" : q.section === "comprehension" ? "c" : "g"; parts[k] += q.pts; bar[k] += q.bareme; });
    var brut = parts.c + parts.g + parts.r, M = D.malus && D.malus.points > 0 ? D.malus : null, t = M ? Math.max(0, brut - M.points) : brut;   /* [1.5.0] le malus des réponses non rédigées, comme l'appli (totalScore) */
    var pages = [].map.call(document.querySelectorAll("#pages .et-pg"), function (p) { return p.outerHTML; }).join("");
    return '<div class="pa-corps pa-fin"><div class="bilan-perso" style="padding:12px 14px"><div class="pa-h" style="margin-top:0">Ta note</div><div class="pa-note">Note finale : <b>' + fr(t) + "</b> / " + D.total + "</div>" +
      (M ? '<p class="malus-info">Attention : ' + M.nb + " réponses non rédigées → malus de −" + fr(M.points) + " point" + (M.points > 1 ? "s" : "") + ", retiré de tes points : " + fr(brut) + " − " + fr(M.points) + " = " + fr(t) + ".</p>" : "") +   /* [1.5.0, complément 3] le point retiré et sa raison, dans les mots du diagnostic */
      "<p>Voici le détail de ta note pour ce brevet blanc :</p>" +   /* [1.5.0, complément 2] la phrase du diagnostic */
      '<table class="pa-tab"><tr><td>Compréhension et interprétation</td><td><b>' + fr(parts.c) + "</b> / " + bar.c + "</td></tr><tr><td>Grammaire et compétences linguistiques</td><td><b>" + fr(parts.g) + "</b> / " + bar.g + "</td></tr><tr><td>Réécriture</td><td><b>" + fr(parts.r) + "</b> / " + bar.r + "</td></tr>" +
      (M ? "<tr><td>" + M.nb + " réponses non rédigées : malus</td><td><b>−" + fr(M.points) + "</b></td></tr>" : "") + "</table></div>" +
      cadreLangue(t, nFautes(), D.lisibilite || 0) +
      '<div class="pa-h">Ta copie</div>' + pages + "</div>";
  }
  charger(); if (S.vue > S.max) S.vue = S.max; rendre();
})();
