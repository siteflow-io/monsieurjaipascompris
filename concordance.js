/* ═══ CONCORDANCE — la notion exacte d'une erreur et le profil de l'élève (source unique : concordance.js) ═══
   Ce fichier est LA source. Son contenu est recopié tel quel dans chaque app entre deux marques (aucun <script src>) ;
   un contrôle refuse la mise en ligne si le bloc d'une app diffère de ce fichier.
   Format commun : MANDATS/CONCORDANCE/CONTRAT-DONNEES.md (v1, 25/12/2026).
   Rien ici ne touche au hub ni à l'écran : des fonctions pures, appelées par la page de Paul et par les outils.

   1. notionExacte(description, forme, type) : la notion exacte, d'après le mot attendu À SA PLACE et ce que l'élève a écrit.
   2. Le profil : ce que /profil/<clé> doit contenir pour une dictée et un élève, d'après la copie telle qu'elle est au hub. */
var CONCORDANCE=(function(){
  "use strict";
  var V=3;   /* version de la règle : elle monte quand une règle change, pour recalculer le passé (contrat § 4, notions_v) */

  /* ── Les vingt notions du 23/12 et le type « mot remplacé » (contrat § 1) ── */
  var N={pluriel:"ortho-gram-044",nomverbe:"ortho-gram-045",quand:"ortho-gram-046",qu:"ortho-gram-047",separer:"ortho-lex-030",lettres:"ortho-lex-031",
    ueil:"ortho-lex-032",ai:"ortho-lex-033",sens:"ortho-lex-034",accent:"ortho-lex-035",agrave:"ortho-lex-036",nombre:"ortho-lex-037",famille:"ortho-lex-038",
    ier:"ortho-lex-039",eut:"conj-030",aiais:"conj-031",ir:"conj-032",ppfin:"conj-033",eait:"conj-034",ant:"conj-035",remplace:"err-remplace",
    /* les notions de l'étude de texte (29/12) qu'une dictée peut rencontrer : la même faute porte la même notion dans les deux apps */
    casa:"ortho-gram-051",ma:"ortho-gram-050",pronom:"ortho-gram-052",plurX:"ortho-gram-048",deDes:"gram-048",negation:"gram-049",deuxPoints:"gram-047",
    abrev:"ortho-lex-040",majAccent:"ortho-lex-041",muette:"ortho-lex-042",sonG:"ortho-lex-043",eu:"ortho-lex-044"};
  var NOTIONS_NOUVELLES=[
    {id:N.pluriel,famille:"fam-07",libelleProf:"Mettre le nom au pluriel ou au singulier",libelleEleve:"Le pluriel du nom",exemple:"« trois jours », « une heure »"},
    {id:N.nomverbe,famille:"fam-12",libelleProf:"Distinguer le nom et le verbe de même son (signal / signale)",libelleEleve:"Nom ou verbe",exemple:"« un signal » / « il signale »"},
    {id:N.quand,famille:"fam-12",libelleProf:"Choisir entre quand / quant",libelleEleve:"quand / quant",exemple:"« quand il vient » / « quant à lui »"},
    {id:N.qu,famille:"fam-12",libelleProf:"Choisir entre qu' / c'",libelleEleve:"qu' / c'",exemple:"« qu'il vienne » / « c'est lui »"},
    {id:N.separer,famille:"fam-06",libelleProf:"Séparer les mots (ni couper un mot, ni en coller deux)",libelleEleve:"Séparer les mots",exemple:"« parterre », « décrite » en un seul mot"},
    {id:N.lettres,famille:"fam-04",libelleProf:"Écrire toutes les lettres du mot, dans l'ordre",libelleEleve:"Toutes les lettres, dans l'ordre",exemple:"« magnifique », « substitut »"},
    {id:N.ueil,famille:"fam-04",libelleProf:"Écrire -ueil- après c ou g",libelleEleve:"-ueil- après c ou g",exemple:"« cueillir », « accueil », « orgueil »"},
    {id:N.ai,famille:"fam-04",libelleProf:"Écrire le son [ɛ] : ai, ei, è, ê, e",libelleEleve:"Le son « è »",exemple:"« parterre », « effrayante », « saisir »"},
    {id:N.sens,famille:"fam-04",libelleProf:"Distinguer les mots de même son par leur sens",libelleEleve:"Mots de même son",exemple:"« une fois » / « le foie », « le prix » / « pris »"},
    {id:N.accent,famille:"fam-02",libelleProf:"Mettre ou non l'accent sur le e",libelleEleve:"Accent oublié ou en trop sur e",exemple:"« décrite », « effrayante »"},
    {id:N.agrave,famille:"fam-02",libelleProf:"Mettre l'accent grave sur à, déjà, où",libelleEleve:"à, déjà, où",exemple:"« déjà », « là », « où »"},
    {id:N.nombre,famille:"fam-05",libelleProf:"Écrire les nombres en lettres",libelleEleve:"Les nombres en lettres",exemple:"« trois », « deux »"},
    {id:N.famille,famille:"fam-03",libelleProf:"S'appuyer sur la famille du mot",libelleEleve:"La famille du mot",exemple:"« distinct » → « distinctement »"},
    {id:N.ier,famille:"fam-04",libelleProf:"Écrire les noms en -er / -ier",libelleEleve:"Les noms en -er / -ier",exemple:"« un rosier », « un ouvrier »"},
    {id:N.eut,famille:"fam-26",libelleProf:"Écrire « eût » (subjonctif imparfait d'avoir)",libelleEleve:"eût",exemple:"« on eût dit »"},
    {id:N.aiais,famille:"fam-21",libelleProf:"Distinguer -ai (passé simple) et -ais (imparfait) à la 1re personne",libelleEleve:"-ai / -ais",exemple:"« je trouvai » / « je trouvais »"},
    {id:N.ir,famille:"fam-28",libelleProf:"Écrire l'infinitif en -ir",libelleEleve:"L'infinitif en -ir",exemple:"« surgir », « fleurir »"},
    {id:N.ppfin,famille:"fam-28",libelleProf:"Écrire la fin du participe passé en -i, -u, -it",libelleEleve:"La fin du participe : -i, -u, -it",exemple:"« cueilli », « disparu », « décrit »"},
    {id:N.eait,famille:"fam-20",libelleProf:"Distinguer -ait, -é et -er",libelleEleve:"-ait / -é / -er",exemple:"« il débordait » / « débordé » / « déborder »"},
    {id:N.ant,famille:"fam-28",libelleProf:"Distinguer -ant (participe présent) et -ent (verbe conjugué)",libelleEleve:"-ant / -ent",exemple:"« suivant » / « ils suivent »"}];
  var TYPE_REMPLACE={code:"remplace",id:N.remplace,libelleProf:"Mot remplacé par un autre",libelleEleve:"Un autre mot à la place"};

  /* ── Outils de lettres ── */
  function sansAccent(s){return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
  function bas(s){return String(s==null?"":s).toLowerCase().replace(/[\u2019\u2018]/g,"'").replace(/\u0153/g,"oe").trim();}
  function ecart(a,b){var n=a.length,m=b.length,d=[],i,j;for(i=0;i<=n;i++){d[i]=[i];}for(j=0;j<=m;j++)d[0][j]=j;
    for(i=1;i<=n;i++)for(j=1;j<=m;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a.charAt(i-1)===b.charAt(j-1)?0:1));return d[n][m];}
  function sansNombre(s){return s.replace(/[sx]$/,"");}
  function uniques(l){var o=[];l.forEach(function(x){if(x&&o.indexOf(x)<0)o.push(x);});return o;}

  /* ── Les paires d'homophones : valables partout, quel que soit le texte ── */
  var HOMOPHONES={};
  (function(){function h(id,l){l.split(" ").forEach(function(p){HOMOPHONES[p.split("/").sort().join("/")]=id;});}
    h("ortho-gram-025","a/à");h("ortho-gram-026","et/est");h("ortho-gram-027","son/sont");h("ortho-gram-028","on/ont");h("ortho-gram-029","ou/où");h("ortho-gram-030","ce/se çe/se");
    h("ortho-gram-031","ces/ses");h("ortho-gram-032","c'est/ces c'est/s'est c'est/ses s'est/ses s'est/ces sait/c'est sais/c'est");h("ortho-gram-034","mais/mes mes/mets mais/mets mais/met mes/met");
    h("ortho-gram-035","leur/leurs");h("ortho-gram-036","quel/qu'elle quelle/qu'elle quels/qu'elles quelles/qu'elles");h("ortho-gram-037","la/là l'a/la l'a/là");
    h("ortho-gram-038","ci/si çi/si s'y/si");h("ortho-gram-039","sans/sens s'en/sans sans/sent");h("ortho-gram-040","d'en/dans");h("ortho-gram-041","peu/peut peu/peux peut/peux");
    h("ortho-gram-042","près/prêt");h("ortho-gram-043","plutôt/plus tôt");h("ortho-gram-005","tout/tous toute/tout toutes/toute toutes/tout touts/tout tous/toutes");
    h(N.casa,"ça/sa");h(N.ma,"m'a/ma t'a/ta m'ont/mon t'ont/ton");h(N.pronom,"il/ils elle/elles celui/ceux celle/celles");h(N.quand,"quand/quant");h(N.sens,"tache/tâche");h(N.nomverbe,"aller/allée");h(N.qu,"c/qu c'/qu'");})();

  /* ── Un pronom d'un autre genre que ce qu'il reprend : l'accord du pronom, et c'est aussi un autre mot (cela s'entend) ── */
  var PRONOMS={};"elle/il elles/ils elles/il elle/ils celle/celui celles/ceux celle/ceux celles/celui".split(" ").forEach(function(p){PRONOMS[p]=1;});
  var ABREGES=/^(m\.|mm\.|mme|mmes|mlle|mlles|dr|etc\.?|p\.-s\.|1er|1re|km|kg)$/;   /* « Mme », « etc. », « P.-S. » */

  /* ── Les mots-outils : si l'élève en a écrit un AUTRE, sans parenté de lettres, c'est un mot remplacé ── */
  var OUTILS={};"a à au aux avec ce ces cet cette chez comme dans de des donc du elle elles en est et eux il ils je la le les leur leurs lui ma mais me mes moi mon ne ni nous on ou où par pas plus pour que qui sa sans se ses si son sous sur ta te tes toi ton tous tout très tu un une vers vous y".split(" ").forEach(function(m){OUTILS[m]=1;});

  /* ── Les noms qui finissent par s, x ou z au singulier : leur dernière lettre n'est pas une marque du pluriel ── */
  var FIN_SX=/(^|[^a-zà-ÿ])(pas|repas|voix|prix|bras|fois|temps|corps|dos|bois|mois|pays|fils|cours|secours|discours|puits|souris|croix|noix|choix|toux|nez|gaz|riz|tas|cas|avis|tapis|héros|propos|repos|dessus|dessous|poids|pois|mets|printemps|univers|vers|travers|envers|sens|os|bus|jus|refus|abus|obus|talus|palais|marais|relais|progrès|succès|accès|procès|excès|époux|houx|taux|faux|flux|lynx|index)$/;

  /* ── Les adjectifs dont le s ou le x final est au singulier aussi : l'oublier est une lettre muette, pas un accord (doux, heureux, gros, mauvais) ── */
  var ADJ_SX=/((^|[^a-zà-ÿ])(doux|roux|faux|bas|gras|las|ras|gros|gris|épais|mauvais|frais|divers|pervers|confus|diffus|obtus|inclus|exclus|précis|concis|indécis|compris|surpris|assis|permis|exquis)|[a-zà-ÿ]{2}(eux|oux|ais|ois))$/;
  var ADJ_VARIE=/(^|[^a-zà-ÿ])(vrais|gais|bleus|seuls|lais)$/;   /* ceux-là prennent bien un s au pluriel */

  /* ── Un AUTRE mot que celui attendu. Deux preuves demandées ensemble : les lettres ET le son sont loin (odeur / puanteur, semble / sans).
     Sans cette règle, l'écart passait pour une faute sur un son : le bilan annonçait une difficulté que l'élève n'a pas (28/12). ── */
  function auSon(s){return sansAccent(s).replace(/ph/g,"f").replace(/(ain|ein|aim|yn|ym|in|im|un)(?![aeiouynm])/g,"I").replace(/(an|am|en|em)(?![aeiouynm])/g,"A").replace(/(on|om)(?![aeiouynm])/g,"O")
    .replace(/eau|au/g,"o").replace(/oeu|eu/g,"e").replace(/qu|k|c(?![eiyh])/g,"k").replace(/ge(?=[ao])|j/g,"j").replace(/g(?=[eiy])/g,"j").replace(/ss|c(?=[eiy])|z/g,"s").replace(/ai|ei/g,"e").replace(/y/g,"i").replace(/h/g,"").replace(/(.)\1+/g,"$1").replace(/(es|e|s|t|d|p|x)$/,"");}
  var VOISINS=[[/^emm?[eè]n/,/^am?m[eè]n/],[/^infect/,/^affect/],[/^emport/,/^apport/]];   /* deux mots proches par les lettres, différents par le sens */
  function autreMot(f,w,nat){
    if(VOISINS.some(function(v){return (v[0].test(f)&&v[1].test(w))||(v[1].test(f)&&v[0].test(w));}))return true;
    if(nat==="adjectif"&&/[ea]nces?$/.test(f)&&/[ea]nte?s?$/.test(w)&&f.replace(/ces?$/,"")===w.replace(/te?s?$/,""))return true;   /* le nom à la place de l'adjectif : éloquence / éloquent */
    if(Math.max(f.length,w.length)<5||(nat==="verbe"&&(w.length<7||f.slice(0,2)===w.slice(0,2))))return false;   /* un verbe change de forme : on demande un autre début de mot */
    var a=sansAccent(f),b=sansAccent(w),x=auSon(f),y=auSon(w);
    return ecart(a,b)/Math.max(a.length,b.length)>=0.55&&ecart(x,y)/Math.max(x.length,y.length,1)>=0.5;}

  /* ── Les sons : une graphie ramenée à son son. Si deux mots se rapprochent une fois ramenés au son, l'écart est là. ── */
  var SONS=[
    [N.muette,function(s){return s.replace(/([^cp])h/g,"$1").replace(/compt/g,"cont").replace(/comt/g,"cont").replace(/sculpt/g,"scult").replace(/bapt/g,"bat").replace(/^sept/,"set").replace(/automn/g,"auton").replace(/damn/g,"dan");}],   /* théâtre, compter, automne */
    [N.sonG,function(s){return s.replace(/gu(?=[eiyao])/g,"g");}],   /* fatigue, guérir */
    [N.eu,function(s){return s.replace(/oeu|oe(?=il)|eu/g,"E");}],   /* cœur, œil, peur */
    ["ortho-lex-019",function(s){return s.replace(/(an|am|en|em)(?![aeiouy])/g,"A");}],
    ["ortho-lex-018",function(s){return s.replace(/(ain|aim|ein|in|im)(?![aeiouy])/g,"I");}],
    ["ortho-lex-016",function(s){return s.replace(/qu|k|c(?![eiy])/g,"K");}],
    ["ortho-lex-021",function(s){return s.replace(/eau|au|o/g,"O");}],
    ["ortho-lex-013",function(s){return s.replace(/ss|sc(?=[eiy])|c(?=[eiy])|ç|s|z|t(?=i[aeo])/g,"S");}],
    ["ortho-lex-015",function(s){return s.replace(/gu(?=[eiy])|ge(?=[aou])|g|j/g,"J");}],
    [N.ai,function(s){return s.replace(/ai|ei|ay|ey|e(?=rr|ll|tt|ss|nn|[rpn][^aeiouy]|x)|e$/g,"E").replace(/EE/g,"E");}],
    ["ortho-lex-022",function(s){return s.replace(/ill|il$|y|i/g,"Y");}]];

  /* L'écart de lettres dans le mot (f : écrit, w : attendu), hors accord et hors terminaison du verbe.
     o.rf, o.rw : les radicaux d'un verbe (écrit, attendu), pour les verbes en -eter et -eler (jeter, appeler). Rend une liste de notions ; « lettres » est la réponse par défaut. */
  function lettres(f,w,o){
    var r=[],a=sansAccent(f).replace(/ç/g,"c"),b=sansAccent(w).replace(/ç/g,"c"),af=sansAccent(f),bw=sansAccent(w);
    if(/[\s'\-]/.test(f)&&!/[\s'\-]/.test(w))return [N.separer];
    if(/ueil/.test(w)&&!/ueil/.test(f))r.push(N.ueil);
    if(o&&o.rw&&/(et|el)$/.test(o.rw)&&o.rf===o.rw+o.rw.slice(-1))return ["ortho-lex-002"];
    if(/^(imm|inn|irr|ill)/.test(bw)&&af.indexOf(bw.slice(0,2))===0&&af.charAt(2)!==bw.charAt(2)){if(af.slice(2)===bw.slice(3))return ["ortho-lex-003"];r.push("ortho-lex-003");}
    var simple=function(s){return s.replace(/([bcdfglmnprst])\1/g,"$1");};
    if(af!==bw&&simple(af)===simple(bw))return r.concat("ortho-lex-004");
    if(af===bw&&f!==w){var x=Array.from(f.normalize("NFC")),y=Array.from(w.normalize("NFC"));
      for(var i=0;i<y.length;i++)if(x[i]!==y[i]){var p=(x[i]||"")+y[i];
        if(y[i]==="à"||y[i]==="ù")r.push(N.agrave);else if(/ç/.test(p))r.push("ortho-lex-008");else if(/[âêîôû]/.test(p))r.push("ortho-lex-006");
        else if(/[ëïü]/.test(p))r.push("ortho-lex-007");else if(/^(éè|èé)$/.test(p))r.push("ortho-lex-005");else r.push(N.accent);break;}
      return r.length?r:[N.accent];}
    if(bw===af.replace(/e$/,"")||af===bw.replace(/e$/,""))return r.concat("ortho-lex-012");
    if(/^h/.test(bw)!==/^h/.test(af))r.push("ortho-lex-011");
    if(bw.replace(/[stdpxgz]$/,"")===af||af.replace(/[stdpxgz]$/,"")===bw||(af!==bw&&/[stdpxgz]$/.test(af)&&/[stdpxgz]$/.test(bw)&&af.slice(0,-1)===bw.slice(0,-1)))return ["ortho-lex-010"];
    var d0=ecart(a,b);
    SONS.forEach(function(s){if((s[0]===N.ai||s[0]===N.eu||s[0]===N.sonG||s[0]==="ortho-lex-015")&&r.indexOf(N.ueil)>=0||s[0]==="ortho-lex-015"&&r.indexOf(N.sonG)>=0)return;var na=s[1](a),nb=s[1](b);if(na===a&&nb===b)return;if(s[0]===N.sonG&&!/gu[eiy]/.test(b)&&!/gu[ao]/.test(a))return;if(s[0]===N.eu&&na.split("E").length!==nb.split("E").length)return;if(ecart(na,nb)<d0&&r.indexOf(s[0])<0)r.push(s[0]);});
    if(!r.length)r.push(N.lettres);return r;}

  /* ── Le vocabulaire de la description (contrat § 2) ──
     nature : « verbe », « nom », « adjectif », « determinant », « invariable » (adverbe, préposition, conjonction, pronom qui ne varie pas).
     sorte, pour un verbe : un code de SORTES, suivi de « qui » si son sujet est le pronom relatif qui (« pr3p qui »).
     sorte, pour un participe passé : « pp » ; la notion dit l'accord (ortho-gram-013 à 017).
     notion : celle de la fin du mot à cette place. */
  var SORTES=(function(){var o={},t={pr:"présent",imp:"imparfait",ps:"passé simple",fut:"futur",cond:"conditionnel présent"},p={"1":"1re personne du singulier","2":"2e personne du singulier","3":"3e personne du singulier","1p":"1re personne du pluriel","2p":"2e personne du pluriel","3p":"3e personne du pluriel"};
    Object.keys(t).forEach(function(k){Object.keys(p).forEach(function(q){o[k+q]=t[k]+", "+p[q];});});
    o.cond="conditionnel présent";o.subj="subjonctif";o.imper="impératif";o.inf1="infinitif en -er";o.inf2="infinitif en -ir";o.inf3="infinitif en -re ou -oir";o.pp="participe passé";o.ppr="participe présent";return o;})();
  var FIN=/(aient|èrent|erent|irent|urent|ures|ais|ait|ées|ée|ez|er|és|é|ai|ants|ant|ent|ires|ire|ir|ies|ie|it|is|i|ues|ue|ut|us|u|es|e|as|at|a|s)$/;
  function nature(d){var n=sansAccent(bas(d&&d.nature));if(/^verb/.test(n)||/^participe/.test(n))return "verbe";if(/^adj/.test(n))return "adjectif";if(/^det/.test(n))return "determinant";
    if(/^(inv|adv|prep|conj|pron)/.test(n))return "invariable";if(/^nom/.test(n))return "nom";return "";}
  function pluriel3(s){return /3p$/.test(s);}
  function accordSujet(d){return /\bqui\b/.test(bas(d.sorte))?"ortho-gram-012":"ortho-gram-007";}

  /* L'élève a-t-il écrit le verbe à l'autre nombre (singulier pour pluriel ou l'inverse), au même temps ? */
  function autreNombre(s,f,w){
    var plur=/(aient|èrent|erent|irent|urent|ent)$/,sing=/^imp/.test(s)?/(ait|ais)$/:/^ps/.test(s)?/(a|as|it|is|ut|us)$/:/^(pr|fut|cond)/.test(s)?/(e|es|t|d|a|as|ait|ais)$/:null;
    if(!sing||!/[123]p?$/.test(s))return false;
    var rad=function(x){return sansAccent(x.replace(plur,"").replace(sing,""));};
    var lr=rad(w).length;if(ecart(rad(f),rad(w))>(lr>=6?2:lr>=4?1:0))return false;
    return pluriel3(s)?(!plur.test(f)&&sing.test(f)):plur.test(f);}
  function verbe(d,f,w){
    var s=bas(d.sorte).split(/\s+/)[0],n=d.notion||"",o=[];
    if(s==="subj")return n?[n]:[];
    var ef=(f.match(FIN)||[""])[0],ew=(w.match(FIN)||[""])[0];
    if(s==="pp"){var nu=function(x){return x.replace(/e?s?$/,"");},mf=f.slice(nu(f).length),mw=w.slice(nu(w).length);   /* le participe sans ses marques d'accord */
      if(sansAccent(nu(f))===sansAccent(nu(w)))return uniques((mf!==mw&&n?[n]:[]).concat(nu(f)!==nu(w)?lettres(nu(f),nu(w)):[]));
      if(/é/.test(ew)&&/er$/.test(f))o.push("conj-023");
      else if(/(it|ut|ir|uent)$/.test(f)&&!/(it|ut)$/.test(nu(w)))o.push(N.ppfin);
      else if(mf!==mw||ef!==ew)o.push(n);}
    else if(ef!==ew&&sansAccent(ef)!==sansAccent(ew)){
      if(s==="ps1"&&/ai[st]$/.test(f)||s==="imp1"&&/ai$/.test(f))o.push(/ait$/.test(f)?n:N.aiais);
      else if(/^imp/.test(s)&&/(é|ée|és|er|è)$/.test(f)||s==="inf1"&&/ai(s|t|ent)$/.test(f))o.push(N.eait);
      else if(s==="inf1")o.push("conj-023");
      else if(s==="inf2"||s==="inf3")o.push(/r(e|ent|s)$/.test(f)?N.ir:"");
      else if(s==="ppr")o.push(/ent$/.test(f)?N.ant:"ortho-lex-010");
      else if(autreNombre(s,f,w))o.push(accordSujet(d));   /* singulier pour pluriel, ou l'inverse : l'accord avec le sujet */
      else o.push(n);}
    else if(s==="inf2"&&/ire$/.test(f))o.push(N.ir);
    else if(/^(pr|fut)2p$/.test(s)&&/iez$/.test(f)&&!/iez$/.test(w)&&f.replace(/iez$/,"")===w.replace(/ez$/,""))o.push(n);
    var rf=f.slice(0,f.length-ef.length),rw=w.slice(0,w.length-ew.length);if(!ef&&rw&&f.indexOf(rw)===0)rf=rw;
    if(rf!==rw)lettres(rf+ew,w,{rf:rf,rw:rw}).forEach(function(x){o.push(x);});   /* le radical de l'élève, avec la bonne terminaison : seul l'écart du radical est jugé */
    o=uniques(o);return o.length?o:lettres(f,w);}

  /* LA NOTION EXACTE. description : le mot attendu à sa place (contrat § 2), ou {mot} seul quand la place n'est pas décrite ;
     forme : ce que l'élève a écrit ; type : le type posé par Paul (G, L, C, M, I, P, E).
     Rend {ids, raison, etat} ; etat = « exacte », « sans_forme », « sans_description » ou « inconnue ». Jamais une notion inventée. */
  function notionExacte(description,forme,type){
    var d=description||{},w0=d.mot==null?"":String(d.mot),w=bas(w0),f=bas(forme),ids=[];
    function rend(l,etat){l=uniques(l||[]);var r={ids:l,raison:"",etat:etat||(l.length?"exacte":"inconnue")};
      if(d.raisons&&forme!=null){var k=Object.keys(d.raisons).filter(function(x){return bas(x)===f;})[0];if(k)r.raison=String(d.raisons[k]);}return r;}
    if(type==="M")return rend(["err-omission"].concat(/^(ne|n')$/.test(w)?[N.negation]:[]));   /* le « ne » oublié : la négation incomplète */
    if(type==="E")return rend(["ortho-lex-025"]);
    if(type==="P"){if(/^,+$/.test(w))return rend(["gram-039"]);if(/^[.!?\u2026]+$/.test(w))return rend(["gram-040"]);if(/^[:;]$/.test(w))return rend([N.deuxPoints]);if(/^[\u00ab\u00bb\u201c\u201d"\u2013\u2014]+$/.test(w))return rend(["gram-041"]);return rend([]);}
    if(/^[\-\u2013\u2014]$/.test(w))return rend(["ortho-lex-023"]);
    if(type==="I"&&!f)return rend(["err-illisible"]);
    if(!f)return rend([],"sans_forme");
    if(!w)return rend([],"sans_description");
    var f0=String(forme).trim().normalize("NFC"),w1=w0.trim().normalize("NFC");
    if(/^[ÀÂÇÈÉÊËÎÏÔÙÛ]/.test(w1)&&f0.charAt(0)===sansAccent(w1.charAt(0))&&bas(f0.slice(1))===bas(w1.slice(1)))return rend([N.majAccent]);   /* « Ecole » pour « École », « A » pour « À » */
    if(f===w&&/\u0153/i.test(w1)&&!/\u0153/i.test(f0)&&f0.charAt(0)===w1.charAt(0))return rend([N.eu]);   /* « coeur » : le o et le e collés */
    if(f===w)return rend(String(forme).trim()!==w0.trim()?["ortho-lex-029"]:[]);
    if(/^\d+$/.test(f))return rend([N.nombre]);
    if(/^(c|d|j|l|m|n|s|t|qu|jusqu|lorsqu|puisqu|quoiqu)$/.test(w)&&(f===w+"e"||f===w+"a"))return rend(["ortho-lex-025"]);   /* « que on » pour « qu'on » : l'apostrophe */
    var paire=[f,w].sort().join("/");if(HOMOPHONES[paire])return rend([HOMOPHONES[paire]]);
    if(PRONOMS[paire])return rend([N.pronom,N.remplace]);
    if(/^(de|d')$/.test(w)&&/^(des|du)$/.test(f))return rend([N.deDes]);
    if(ABREGES.test(w))return rend([N.abrev]);
    var nat=nature(d);
    if((nat==="nom"||nat==="adjectif")&&/(eaux|eux|[uo]yaux)$/.test(w)&&!(nat==="adjectif"&&!/eaux$/.test(w))&&!FIN_SX.test(w)&&f===w.slice(0,-1)+"s")return rend([N.plurX]);   /* « gâteaus » : le pluriel est vu, sa lettre est fausse */
    if(nat==="verbe"&&bas(d.sorte).split(/\s+/)[0]==="subj"&&d.notion)return rend([d.notion]);
    if(/[\s'\-]/.test(f)&&!/[\s'\-]/.test(w))return rend([N.separer]);
    if(OUTILS[f]&&ecart(sansAccent(f),sansAccent(w))*2>=Math.max(f.length,w.length))return rend([N.remplace]);
    if(autreMot(f,w,nat)){var ac=[];   /* un type d'erreur ne remplace pas une notion (taxonomie) : l'accord manqué reste compté (emmené / amenés, infections / affection) */
      if(VOISINS.some(function(v){return (v[0].test(f)&&v[1].test(w))||(v[1].test(f)&&v[0].test(w));})){
        if(nat==="nom"&&/[sx]$/.test(f)!==/[sx]$/.test(w))ac=[N.pluriel];
        else if(nat==="verbe"&&/^pp/.test(bas(d.sorte))&&/ée?s?$/.test(f)&&f.match(/ée?s?$/)[0]!==(w.match(/ée?s?$/)||[""])[0]&&d.notion)ac=[d.notion];}
      return rend(ac.concat(N.remplace));}
    if(!nat)return rend([],"sans_description");
    if(nat==="verbe")ids=verbe(d,f,w);
    else if(nat==="adjectif"&&ADJ_SX.test(w)&&!ADJ_VARIE.test(w)&&!/[sx]$/.test(f)&&!/(s|ss|c)e$/.test(f)&&sansAccent(f).replace(/e$/,"")===sansAccent(w).slice(0,-1))ids=["ortho-lex-010"];
    else if(nat==="adjectif"&&/[eo]ux$/.test(w)&&/(ses?|sses?|ces?)$/.test(f)&&sansAccent(f).replace(/(ses?|sses?|ces?)$/,"")===sansAccent(w).slice(0,-1))ids=["ortho-gram-002"];   /* heureuse / heureux : l'accord */
    else if(nat==="adjectif"){var g=function(s){return sansAccent(sansNombre(s)).replace(/(ll|nn|tt|ss)e$/,function(m){return m.charAt(0);}).replace(/e$/,"");};
      if(g(f)===g(w)&&sansAccent(f)!==sansAccent(w))ids=["ortho-gram-002"];
      else{var la=lettres(sansNombre(f),/x$/.test(w)&&!/x$/.test(f)?w:sansNombre(w));ids=(/[sx]$/.test(f)!==/[sx]$/.test(w)&&!/x$/.test(w)?["ortho-gram-002"]:[]).concat(la);if(g(f)===g(w))ids=la;}}
    else if(nat==="determinant"){var gd=function(s){return sansAccent(sansNombre(s)).replace(/tte$/,"t").replace(/e$/,"");};ids=gd(f)===gd(w)?["ortho-gram-001"]:lettres(f,w);}
    else if(nat==="invariable"){var li=sansNombre(f)===w?[]:lettres(f,w);ids=(!li.length||li[0]===N.lettres||li[0]==="ortho-lex-010")?[d.notion||"ortho-lex-027"]:li;}
    else{var sing=FIN_SX.test(w);
      if(/i?ers?$/.test(w)&&/(i?[éè]e?s?|ill[éè]e?s?)$/.test(f)&&!/i?ers?$/.test(f))ids=[N.ier];
      else if(d.notion===N.nomverbe&&/(e|es|ent)$/.test(f)&&sansNombre(f)!==sansNombre(w)&&f.replace(/(ent|es|e)$/,"").slice(0,3)===w.slice(0,3)&&!/(ent|es)$/.test(w))ids=[N.nomverbe];
      else if(/[tdpg]$/.test(w)&&f===w.slice(0,-1)+"s")ids=["ortho-lex-010"];   /* « substitus » : le t muet est devenu un s, le nom n'est pas mis au pluriel */
      else if(!sing&&sansNombre(f)===sansNombre(w))ids=[N.pluriel];
      else{var ln=lettres(sing?f:sansNombre(f),sing?w:sansNombre(w));
        if(d.notion&&d.notion!==N.nomverbe&&ln.length===1&&(ln[0]===N.lettres||ln[0]==="ortho-lex-010"||ln[0]==="ortho-lex-012"))ln=[d.notion];
        ids=(!sing&&/[sx]$/.test(f)!==/[sx]$/.test(w)?[N.pluriel]:[]).concat(ln);}}
    ids=uniques(ids);
    if(d.notion===N.famille&&nat!=="verbe"&&ids.some(function(x){return /^ortho-lex-0(1[3-9]|2[0-2]|31|33|4[234])$/.test(x);}))ids=[N.famille];
    if(ids.length>1){var accords=ids.filter(function(x){return x!==N.lettres;}).every(function(x){return x==="ortho-gram-002"||x===N.pluriel;});if(!accords)ids=ids.filter(function(x){return x!==N.lettres;});}
    return rend(ids);}

  /* ── La description d'une dictée (contrat § 2) ── */
  /* Rend {etat, mots} ; etat = « valide », « absente » ou « perimee » (le texte a changé depuis la description : elle n'est pas utilisée). */
  function lireAnalyse(analyse,empreinteDuTexte){
    if(!analyse||typeof analyse!=="object"||!analyse.mots)return {etat:"absente",mots:{}};
    if(String(analyse.empreinteTexte||"")!==String(empreinteDuTexte||""))return {etat:"perimee",mots:{}};
    var m={},src=analyse.mots;Object.keys(src).forEach(function(k){if(src[k]&&typeof src[k]==="object")m[String(k)]=src[k];});   /* objet ou tableau à trous : les deux formes du hub */
    return {etat:"valide",mots:m,version:analyse.version||0};}
  /* La notion d'une erreur de copie : {ids, etat, v, raison}. La description n'est prise que si son mot est bien celui de la place. */
  function notionsDeLErreur(lue,erreur){
    var e=erreur||{},d=lue&&lue.mots?lue.mots[String(e.idx)]:null;
    if(d&&d.mot!=null&&bas(d.mot)!==bas(e.word))d=null;
    var r=notionExacte(d||{mot:e.word},e.fautif,e.type);
    return {ids:r.ids,etat:r.etat,v:V,raison:r.raison};}
  /* Les erreurs d'une copie, chacune avec sa notion (errors[].notions = {ids, etat, v}, contrat § 3). Ne change rien d'autre. */
  function poserNotions(erreurs,lue){
    return (erreurs||[]).map(function(e){if(!e||e.type==="A")return e;var n=notionsDeLErreur(lue,e),x={etat:n.etat,v:n.v};if(n.ids.length)x.ids=n.ids;
      if(e.notions&&memeValeur(e.notions,x))return e;var c={};Object.keys(e).forEach(function(k){c[k]=e[k];});c.notions=x;return c;});}
  /* Le compte pour Paul : erreurs sans notion exacte, par raison. */
  function compterSansNotion(copies,lue){
    var r={erreurs:0,exactes:0,sansDescription:0,inconnues:0,sansForme:0};
    Object.keys(copies||{}).forEach(function(k){var c=copies[k];if(!c||typeof c!=="object")return;liste(c.errors).forEach(function(e){if(!e||e.type==="A")return;r.erreurs++;
      var n=notionsDeLErreur(lue,e);if(n.etat==="exacte")r.exactes++;else if(n.etat==="sans_description")r.sansDescription++;else if(n.etat==="sans_forme")r.sansForme++;else r.inconnues++;});});
    return r;}

  /* ── Le hub rend un objet ou un tableau à trous : une seule fonction pour le lire ── */
  function liste(v){if(!v)return [];if(Array.isArray(v))return v.filter(function(x){return x!=null;});if(typeof v==="object")return Object.keys(v).sort(function(a,b){return (+a)-(+b);}).map(function(k){return v[k];}).filter(function(x){return x!=null;});return [];}
  function rangs(v){var o={};if(!v)return o;if(Array.isArray(v)){v.forEach(function(x,i){if(x!=null)o[String(i)]=x;});return o;}if(typeof v==="object")Object.keys(v).forEach(function(k){if(v[k]!=null)o[String(k)]=v[k];});return o;}
  /* Ce que le hub garde d'une valeur : ni null, ni liste vide, ni objet vide ; les tableaux deviennent des objets. Sert à comparer sans faux écart. */
  function commeLeHub(v){
    if(v===undefined||v===null)return null;
    if(typeof v==="number")return isFinite(v)?v:null;
    if(typeof v!=="object")return v;
    var o={},n=0;(Array.isArray(v)?v.map(function(_,i){return String(i);}):Object.keys(v)).forEach(function(k){var c=commeLeHub(v[k]);if(c!==null){o[k]=c;n++;}});
    return n?o:null;}
  function trie(v){if(v===null||typeof v!=="object")return v;var o={};Object.keys(v).sort().forEach(function(k){o[k]=trie(v[k]);});return o;}
  function memeValeur(a,b){return JSON.stringify(trie(commeLeHub(a)))===JSON.stringify(trie(commeLeHub(b)));}
  function sauf(o,champs){var c={};Object.keys(o||{}).forEach(function(k){if(champs.indexOf(k)<0)c[k]=o[k];});return c;}

  /* ── L'autocorrection d'une erreur (décision B2 ; contrat § 4) ──
     results et attempts suivent le RANG dans errorRefs, pas la place dans le texte : le lien se fait par errorRefs. */
  function autocorrectionDesErreurs(erreurs,ac){
    var refs=rangs(ac&&ac.errorRefs),res=rangs(ac&&ac.results),att=rangs(ac&&ac.attempts),pris={},out=[];
    var parRang=Object.keys(refs).sort(function(a,b){return (+a)-(+b);});
    (erreurs||[]).forEach(function(e,i){
      var r=null;
      if(parRang.length){for(var j=0;j<parRang.length;j++){var k=parRang[j],x=refs[k];if(!pris[k]&&x&&x.idx===e.idx&&(x.type===e.type||x.word===e.word)){r=k;break;}}
        if(r===null)for(var j2=0;j2<parRang.length;j2++){var k2=parRang[j2];if(!pris[k2]&&refs[k2]&&refs[k2].idx===e.idx){r=k2;break;}}}
      else if(ac)r=String(i);   /* autocorrection d'avant errorRefs : le rang est celui de l'erreur dans la copie */
      if(r!==null)pris[r]=1;
      var n=r===null?0:(+att[r]||0),ok=r!==null&&res[r]===true;
      out.push({resultat:ok?(n<=1?"premier_essai":"plusieurs_essais"):(n>0?"pas_corrigee":"pas_faite"),essais:n});});
    return out;}
  function autocorrectionDeLaCopie(erreurs,parErreur,ac){
    var aFaire=0,faites=0,tentees=0;(erreurs||[]).forEach(function(e,i){if(!e||e.type==="A")return;aFaire++;var a=parErreur[i];if(a.essais>0||a.resultat==="premier_essai"||a.resultat==="plusieurs_essais")tentees++;if(a.resultat==="premier_essai"||a.resultat==="plusieurs_essais")faites++;});
    if(!tentees)return (ac&&ac.status==="done"&&!aFaire)?"faite":"pas_faite";
    return (faites>=aFaire||(ac&&ac.status==="done"))?"faite":"commencee";}

  function estMot(w){return !/^[.,;:!?\u2026\u00ab\u00bb\u201c\u201d\u2018\u2019'"()\-\u2013\u2014]+$/.test(String(w));}
  function cleEvenement(dicteeId,idx,n){var h=5381,s=String(dicteeId);for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return "cd"+h.toString(36)+"_"+String(idx)+(n?"_"+n:"");}

  /* ── LE PROFIL D'UN ÉLÈVE POUR UNE DICTÉE (contrat § 4 et 5) ──
     Entrée : l'état du hub, rien d'autre.
       dicteeId, cle (clé de l'élève) ; config (de la dictée, null si elle n'existe plus) ; tokens (le texte découpé par l'app) ; lue (lireAnalyse) ;
       copie (results/<clé>, null si aucune) ; autocorrection (autocorrection/<clé>) ; absent (absents/<clé>) ; lacunes (places des trous, ou null) ;
       uuid (/eleves_index/<clé>) ; evenements (/profil/<clé>/events) ; ligne (/profil/<clé>/dictees/<id>) ; maintenant.
     Sortie : {maj, n} ; maj = les chemins à écrire (null = à retirer), VIDE si le profil est déjà juste.
     Règles : une erreur = un événement, retrouvé par sa place ; une erreur retirée est marquée « retire » ; rien n'est jamais doublé ;
     une copie partie (échangée, déplacée, supprimée) retire ses événements ; un absent a sa ligne « absent », sans note ni nombre. */
  function profilDeLaCopie(a){
    var maj={},now=a.maintenant||Date.now(),base="profil/"+a.cle+"/",cfg=a.config||null,copie=(a.copie&&typeof a.copie==="object")?a.copie:null,n={ecrits:0,retires:0,inchanges:0,sansNotion:0,ligne:0};
    var ev=a.evenements||{},miens={};Object.keys(ev).forEach(function(k){var e=ev[k];if(e&&typeof e==="object"&&e.app==="correction_dictee"&&e.instance_id===a.dicteeId)miens[k]=e;});
    var pris={},erreurs=copie&&cfg?liste(copie.errors):[],auto=autocorrectionDesErreurs(erreurs,a.autocorrection);
    var dateC=copie?(copie.creeLe||copie.timestamp||null):null,approchee=!!(copie&&!copie.creeLe);
    var uuid=(typeof a.uuid==="string"&&a.uuid)?a.uuid:null,parPlace={},vus={};
    Object.keys(miens).sort().forEach(function(k){var i=miens[k].contexte&&miens[k].contexte.idx;if(i!=null){(parPlace[String(i)]=parPlace[String(i)]||[]).push(k);}});
    erreurs.forEach(function(e,i){
      if(!e||e.type==="A")return;
      var cands=(parPlace[String(e.idx)]||[]).filter(function(k){return !pris[k];}),key=null;
      if(e.evenement&&miens[e.evenement]&&!pris[e.evenement])key=e.evenement;
      else if(cands.length)key=cands.filter(function(k){return !miens[k].retire;})[0]||cands[0];
      else{vus[String(e.idx)]=(vus[String(e.idx)]||0)+1;key=cleEvenement(a.dicteeId,e.idx,vus[String(e.idx)]>1?vus[String(e.idx)]:0);while(pris[key])key+="b";}
      pris[key]=1;
      var ancien=miens[key]||null,nt=notionsDeLErreur(a.lue,e);if(nt.etat!=="exacte")n.sansNotion++;
      var v=sauf(ancien||{},["retire","notion_ids","notions_proposees","uuid","uuid_etat","dateCorrection","dateCorrection_etat","autocorrection","sansCout"]);
      v.eleve_id=a.cle;v.app="correction_dictee";v.instance_id=a.dicteeId;v.nom_lisible=cfg.title||a.dicteeId;v.type="erreur";v.categorie=e.categorie||null;
      if(nt.ids.length)v.notion_ids=nt.ids;v.notions_etat=nt.etat;v.notions_v=nt.v;
      v.detail={mot_fautif:e.fautif||"",mot_correct:e.word||"",type_dictee:e.type};v.contexte={idx:e.idx==null?null:e.idx};
      v.timestamp=(ancien&&ancien.timestamp)||now;
      if(uuid)v.uuid=uuid;else v.uuid_etat="absent";
      if(dateC){v.dateCorrection=dateC;if(approchee)v.dateCorrection_etat="approchee";}
      if(e.sansCout)v.sansCout=true;   /* forme acceptée par Paul, ou hors des trous d'une copie aménagée : gardée, mais ni comptée ni montrée comme une erreur */
      v.autocorrection=auto[i];
      if(ancien&&memeValeur(sauf(ancien,["modifieLe","notions_v"]),sauf(v,["modifieLe","notions_v"]))){n.inchanges++;return;}
      v.modifieLe=now;maj[base+"events/"+key]=commeLeHub(v);n.ecrits++;});
    Object.keys(miens).forEach(function(k){if(pris[k]||miens[k].retire)return;maj[base+"events/"+k+"/retire"]=true;maj[base+"events/"+k+"/modifieLe"]=now;n.retires++;});
    /* la ligne de la dictée */
    var ligne=null;
    if(cfg&&a.absent&&!copie){ligne={titre:cfg.title||a.dicteeId,classe:cfg.classe||"",absent:true};if(uuid)ligne.uuid=uuid;}
    else if(cfg&&copie){
      var lac=(copie.amenagee===true&&a.lacunes)?a.lacunes:null,enJeu={},faux={},tk=a.tokens||[];
      if(lac)lac.forEach(function(i){enJeu[i]=1;});
      erreurs.forEach(function(e){if(!e||e.type==="A"||e.sansCout||e.idx==null)return;if(tk[e.idx]!=null&&!estMot(tk[e.idx]))return;if(lac&&!enJeu[e.idx])return;faux[e.idx]=1;});
      ligne={titre:cfg.title||a.dicteeId,classe:cfg.classe||"",dateCorrection:dateC,note:copie.note==null?null:copie.note,base:(copie.amenagee===true&&copie.base)?copie.base:(cfg.base||20),
        mots:lac?lac.length:tk.filter(estMot).length,motsFaux:Object.keys(faux).length,amenagee:copie.amenagee===true,autocorrection:autocorrectionDeLaCopie(erreurs,auto,a.autocorrection),absent:false};
      if(uuid)ligne.uuid=uuid;if(approchee)ligne.dateCorrection_etat="approchee";}
    var avant=a.ligne||null;
    if(!ligne){if(avant){maj[base+"dictees/"+a.dicteeId]=null;n.ligne=1;}}
    else if(!avant||!memeValeur(sauf(avant,["modifieLe"]),ligne)){ligne.modifieLe=now;maj[base+"dictees/"+a.dicteeId]=commeLeHub(ligne);n.ligne=1;}
    return {maj:maj,n:n};}

  /* Après l'écriture : ce que le hub rend est-il ce qui a été demandé ? relu = fonction(chemin) → valeur relue. Rend la liste des chemins faux. */
  function verifier(maj,relu){var faux=[];Object.keys(maj).forEach(function(c){if(!memeValeur(relu(c),maj[c]))faux.push(c);});return faux;}

  return {V:V,N:N,NOTIONS_NOUVELLES:NOTIONS_NOUVELLES,TYPE_REMPLACE:TYPE_REMPLACE,SORTES:SORTES,
    notionExacte:notionExacte,lireAnalyse:lireAnalyse,notionsDeLErreur:notionsDeLErreur,poserNotions:poserNotions,compterSansNotion:compterSansNotion,
    autocorrectionDesErreurs:autocorrectionDesErreurs,autocorrectionDeLaCopie:autocorrectionDeLaCopie,profilDeLaCopie:profilDeLaCopie,verifier:verifier,
    liste:liste,commeLeHub:commeLeHub,memeValeur:memeValeur,cleEvenement:cleEvenement};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=CONCORDANCE;
/* ═══ fin CONCORDANCE ═══ */
