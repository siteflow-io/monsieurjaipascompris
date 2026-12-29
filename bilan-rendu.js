/* ══ BILAN-RENDU v1.1.0 — le dessin du bilan de dictée, une seule source pour la page du professeur (index.html) et « Mon bilan progressif » (correction_dictee.html).
   Demande : PROFIL-REGLES (pr…), sanMJPC, et chez l'hôte PFB.classe = {profils, analyses, taxo, conseils, cahiers, eleve} et pfbHote = {classes(), niveau(classe), annee()}.
   PFB.classe.eleve (la clé de l'élève) : posé sur l'écran de l'élève seulement ; les mots pas encore retrouvés y restent cachés. ══ */
var PFB_MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
var PFB_MAX_MOTS=8;       /* mots montrés par difficulté ; les autres sont comptés (« et N autres ») et tous dans la partie repliée */
var PFB_CSS='.pfb-zone{margin-top:8px}.pfb-attente{color:rgba(255,255,255,.7);font-size:.9rem;padding:8px 0}'
 +'.pfb-echec{border:1px solid rgba(252,165,165,.6);background:rgba(252,165,165,.08);color:#fecaca;border-radius:10px;padding:10px 12px;font-size:.9rem;line-height:1.5;margin-bottom:10px}'
 +'.pfb-carte{background:#fdfcf8;color:#1d1a26;border-radius:14px;padding:16px 22px 18px}'
 +'.pfb-barre{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:6px}'
 +'.pfb-btn{background:#1e3a8a;color:#fff;border:1px solid #1e3a8a;border-radius:8px;padding:8px 14px;font-weight:700;font-size:.9rem;cursor:pointer;min-height:40px}'
 +'.pfb-btn2{background:none;color:#1d1a26;border:1px solid #b9b4a6;border-radius:8px;padding:8px 12px;font-size:.86rem;cursor:pointer;min-height:40px}'
 +'.pfb-etat{color:#14532d;font-size:.86rem;font-family:system-ui,sans-serif}.pfb-aide{color:#5b5670;font-size:.8rem;font-family:system-ui,sans-serif;margin-bottom:10px}'
 +'.pfb{font-family:Georgia,"Times New Roman",serif;font-size:15px;line-height:1.55;color:#1d1a26;background:#fdfcf8;outline:none}'
 +'.pfb-qui{color:#5b5670;font-size:.92em}.pfb-tete{font-size:1.3em;font-weight:700;line-height:1.35;margin:4px 0 12px}'
 +'.pfb-st{font-weight:700;font-size:.82em;letter-spacing:.06em;text-transform:uppercase;color:#5b5670;border-top:1px solid #dcd8cc;padding-top:10px;margin-top:12px}'
 +'.pfb-d{display:grid;grid-template-columns:minmax(150px,26%) 1fr;gap:4px 22px;padding:9px 0}.pfb-dt{font-weight:700;font-size:1.08em;line-height:1.3}'
 +'.pfb-faux{color:#b42318}.pfb-juste{color:#14532d}.pfb-petit{color:#5b5670;font-size:.86em}'
 +'.pfb-prog{background:#e8f3ea;border-radius:10px;padding:12px 18px 14px;margin-top:14px}.pfb-pt{color:#14532d;font-weight:700;font-size:1.15em}'
 +'.pfb-ex{font-weight:700}.pfb-ct{font-weight:700;margin-top:8px}.pfb-cc{color:#14532d;font-weight:700;font-size:.92em}'
 +'.pfb-paul{font-family:system-ui,sans-serif;font-size:.82rem;color:#92400e;background:#fef3c7;border-radius:6px;padding:4px 8px;margin:6px 0}'
 +'.pfb-detail{margin-top:14px;border-top:1px solid #dcd8cc;padding-top:10px;font-family:system-ui,sans-serif;font-size:.86rem;color:#1d1a26}.pfb-detail summary{cursor:pointer;color:#1d4ed8;font-size:.95rem}'
 +'.pfb-detail table{border-collapse:collapse;margin:10px 0;width:100%}.pfb-detail th,.pfb-detail td{border:1px solid #dcd8cc;padding:5px 8px;text-align:left;vertical-align:top}.pfb-detail th{background:#f1eee4}'
 +'.pfb-dh{font-weight:700;margin:12px 0 4px}.pfb-dn{margin:3px 0}'
 +'@media (max-width:700px){.pfb-carte{padding:12px 12px 14px}.pfb-d{grid-template-columns:1fr}.pfb-detail table{font-size:.78rem}}';
function pfbCss(){ if(document.getElementById('pfb-css'))return; var s=document.createElement('style'); s.id='pfb-css'; s.textContent=PFB_CSS; document.head.appendChild(s); }
/* Deux homonymes de deux classes partagent /profil/<clé> : une dictée dont la classe est UNE AUTRE classe connue du site n'entre pas dans ce bilan. */
function pfbProfilDeClasse(profil,slug){
  if(!profil||typeof profil!=='object')return {};
  var classes=pfbHote.classes()||{},autres={},moi=classes[slug]||{};
  Object.keys(classes).forEach(function(s){ var c=classes[s]; if(s===slug||!c||typeof c!=='object')return; autres[s]=1; if(c.nom)autres[c.nom]=1; });
  delete autres[slug]; if(moi.nom)delete autres[moi.nom];
  var hors={},n=0; prPaires(profil.dictees).forEach(function(p){ var d=p[1]; if(d&&typeof d==='object'&&d.classe&&autres[d.classe]){hors[p[0]]=1;n++;} });
  return n?pfbSansDictees(profil,hors):profil;
}
/* Le même profil, sans certaines dictées. */
function pfbSansDictees(profil,hors){
  var out={dictees:{},events:{}};
  prPaires(profil.dictees).forEach(function(p){ if(!hors[p[0]])out.dictees[p[0]]=p[1]; });
  prPaires(profil.events).forEach(function(p){ var ev=p[1]; if(!(ev&&typeof ev==='object'&&hors[ev.instance_id]))out.events[p[0]]=ev; });
  return out;
}
/* ── les mots ── */
function pfbEsc(s){ return s?String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'):''; }
/* « NOM Prénom » → le prénom (la règle de dr_nomPrenom, index.html). */
function pfbPrenom(nom){ var m=String(nom||'').trim().split(/\s+/).filter(Boolean),cap=function(w){ return w===w.toUpperCase()&&w!==w.toLowerCase(); },pre=m.filter(function(w){ return !cap(w); });
  if(!pre.length||pre.length===m.length)pre=m.slice(1); return pre.join(' ')||m[m.length-1]||''; }
function pfbDe(mot){ return (/^[aeiouyhàâéèêîôûœ]/i.test(mot)?'d’':'de ')+mot; }
function pfbMin(t){ t=String(t||''); return t.charAt(0).toLowerCase()+t.slice(1); }
function pfbNb(n,un,plusieurs){ return n+' '+(n>1?plusieurs:un); }
function pfbEt(l){ return l.length<2?l.join(''):l.slice(0,-1).join(', ')+' et '+l[l.length-1]; }
function pfbSansNom(id){ var C=PFB.classe,l=C&&C.taxo.libelles[id]; return !(l&&(l.eleve||l.prof)); }
function pfbLibelle(id){ if(pfbSansNom(id))return 'Autre erreur'; var l=PFB.classe.taxo.libelles[id]; return String(l.eleve||l.prof).replace(/« /g,'«\u00a0').replace(/ »/g,'\u00a0»'); }   /* jamais un identifiant dans un bilan ; un guillemet ne reste pas seul en bout de ligne */
/* Comment nommer chaque dictée : par son mois s'il ne désigne qu'elle, sinon par son titre. */
function pfbNoms(faites){
  var mois={},compte={},out={};
  faites.forEach(function(d){ var m=d.date!==null?PFB_MOIS[new Date(d.date).getMonth()]:null; mois[d.id]=m; if(m)compte[m]=(compte[m]||0)+1; });
  faites.forEach(function(d){ var m=mois[d.id],t='« '+d.titre+' »';
    out[d.id]=(m&&compte[m]===1)?{en:'en '+m,que:'qu’en '+m,la:'la dictée '+pfbDe(m)}:{en:'dans '+t,que:'que dans '+t,la:'la dictée '+t}; });
  return out;
}
/* Un signe qui manque a un nom : l'élève doit savoir lequel chercher. */
function pfbSigne(t){ t=String(t||'').trim(); if(!t||/[0-9A-Za-zÀ-ÿŒœ]/.test(t))return '';
  if(/^[\-‐‑–—]$/.test(t))return 'trait d’union oublié'; if(/^['’‘]$/.test(t))return 'apostrophe oubliée'; if(t===',')return 'virgule oubliée'; if(t==='.')return 'point oublié'; if(t===';')return 'point-virgule oublié';
  if(t===':')return 'deux-points oubliés'; if(t==='?')return 'point d’interrogation oublié'; if(t==='!')return 'point d’exclamation oublié'; if(t==='…'||t==='...')return 'points de suspension oubliés'; if(/^[«»“”"]$/.test(t))return 'guillemets oubliés'; return 'signe de ponctuation oublié'; }
/* Sur l'écran de l'élève, un mot qu'il n'a pas encore retrouvé à l'autocorrection reste « à retrouver » : le bilan ne donne jamais la réponse. */
function pfbCache(ev){
  var C=PFB.classe; if(!C.eleve)return false;
  var a=ev.autocorrection&&ev.autocorrection.resultat; if(a==='premier_essai'||a==='plusieurs_essais')return false;
  var l=prPaires((C.profils[C.eleve]||{}).dictees).filter(function(p){ return p[0]===ev.instance_id; })[0]; return !(l&&l[1]&&l[1].autocorrection==='faite');
}
/* Un mot faux n'est jamais montré seul (contrat § 8) : dans son groupe s'il est décrit, sinon « forme écrite → mot juste ». */
function pfbMotHtml(ev){
  var esc=pfbEsc,det=ev.detail||{},faux=String(det.mot_fautif||''),juste=String(det.mot_correct||''),idx=prIdx(ev);
  var A=PFB.classe.analyses[ev.instance_id],desc=(A&&idx!==null)?A[idx]:null;
  var ok=!!(desc&&typeof desc==='object'&&typeof desc.mot==='string'&&desc.mot.toLowerCase()===juste.toLowerCase());
  var g=(ok&&typeof desc.groupe==='string'&&desc.groupe.indexOf('_')>=0)?desc.groupe.split('_'):null;
  var raison=(ok&&faux&&desc.raisons&&typeof desc.raisons==='object'&&typeof desc.raisons[faux]==='string')?desc.raisons[faux]:'';
  if(pfbCache(ev))return faux?(g?esc(g[0]):'')+'<b class="pfb-faux">'+esc(faux)+'</b>'+(g?esc(g.slice(1).join('_')):'')+' → à retrouver':(pfbSigne(juste)?'un signe oublié':prNotionsDe(ev).indexOf('err-illisible')>=0?'un mot illisible':'un mot oublié')+' → à retrouver';
  var tt=raison?' title="'+esc(raison)+'"':'';
  if(faux&&g)return esc(g[0])+'<b class="pfb-faux"'+tt+'>'+esc(faux)+'</b>'+esc(g.slice(1).join('_'))+' → '+esc(juste);
  if(faux)return '<b class="pfb-faux"'+tt+'>'+esc(faux)+'</b> → '+esc(juste);
  /* Rien d'écrit par l'élève : on dit ce qui manque, dans son groupe. Jamais « mot attendu : - » (28/12). */
  var signe=pfbSigne(juste),quoi=signe||(prNotionsDe(ev).indexOf('err-omission')>=0?'mot oublié':prNotionsDe(ev).indexOf('err-illisible')>=0?'mot illisible':'mot à revoir'),gras='<b class="pfb-juste">'+esc(juste)+'</b>';
  if(signe){ var n=Number(idx),mot=function(i){ var x=A&&idx!==null?A[i]:null; return x&&typeof x==='object'&&typeof x.mot==='string'?x.mot:''; },av=mot(n-1),ap=mot(n+1),colle=/^(trait|apostrophe)/.test(signe);
    if(!av&&!ap)return signe;
    return esc(av)+gras+(ap?(colle?'':' ')+esc(ap):'')+' → '+signe; }
  return (g?esc(g[0])+gras+esc(g.slice(1).join('_')):gras)+' → '+quoi;
}
function pfbMotsHtml(evs,max){
  var vu={},l=[]; evs.forEach(function(ev){ var h=pfbMotHtml(ev); if(!vu[h]){vu[h]=1;l.push(h);} });
  var reste=(max&&l.length>max)?l.length-max:0; if(reste)l=l.slice(0,max);
  return l.join(' · ')+(reste?' · et '+pfbNb(reste,'autre','autres'):'');
}
/* Le point est-il absent de la dernière dictée ? Oui si aucun mot décrit de cette dictée ne porte une de ces notions et si aucun élève de la classe ne s'y est trompé ainsi. */
function pfbPointAbsent(notions,idDictee){
  var C=PFB.classe,la=false,dans=function(n){ return notions.indexOf(n)>=0; };
  prListe(C.analyses[idDictee]).forEach(function(d){ if(!d||typeof d!=='object')return; (typeof d.notion==='string'?[d.notion]:prListe(d.notion)).forEach(function(n){ if(dans(n))la=true; }); });
  if(!la)prPaires(C.profils).forEach(function(p){ if(la)return; prErreurs(p[1],idDictee).forEach(function(ev){ if(prNotionsDe(ev).some(dans))la=true; }); });
  return !la;
}

/* ── le bilan d'un élève : ce que les règles disent (aucun texte ici) ── */
function pfbModele(slug,nom){
  var C=PFB.classe,cl=(pfbHote.classes()||{})[slug]||{},profil=C.profils[sanMJPC(nom)]||{},D=prDictees(profil),f=D.faites;
  var progres=prProgres(profil,C.profils),atr=prATravailler(profil,C.taxo.familles,progres.map(function(x){return x.id;}));
  var deux=f.slice(-2),total=0; deux.forEach(function(d){ total+=prErreurs(profil,d.id).length; });
  return {slug:slug,nom:nom,prenom:pfbPrenom(nom),classe:cl.nom||slug,niveau:pfbHote.niveau(cl),annee:cl.annee||pfbHote.annee(),profil:profil,faites:f,absences:D.absences,deux:deux,total:total,noms:pfbNoms(f),progres:progres,atr:atr};
}
/* Au professeur : « Camille fait… ». À l'élève, sur son écran : « Camille, tu fais… » (Paul, 29/12). */
function pfbPhraseTete(M){ var t=pfbTete(M); return PFB.classe.eleve?M.prenom+', '+pfbMin(t):t; }
function pfbTete(M){
  var tu=!!PFB.classe.eleve,fait=tu?'Tu fais':M.prenom+' fait',La=tu?'Ta':'La',des=tu?'tes':'les';
  var f=M.faites,n=f.length,d1=M.atr.length?pfbMin(pfbLibelle(M.atr[0].id)):'',ph=[];
  if(n===1)return 'D’après une seule dictée, '+(d1?(tu?'ta':'la')+' difficulté principale : '+d1+'.':'aucune difficulté ne revient trois fois.');
  var A=f[n-2],B=f[n-1],a=prFauxPour100(M.profil,A.id),b=prFauxPour100(M.profil,B.id);
  if(A.amenagee||B.amenagee)ph.push('Une de'+(tu?' tes':'s')+' deux dernières dictées était aménagée : elles ne se comparent pas.');
  else if(a!==null&&b!==null){ var x=Math.round(a),y=Math.round(b),mf=function(v){ return v+(v>1?' mots faux':' mot faux')+' pour 100 mots'; };
    if(y===x)ph.push(fait+' autant d’erreurs '+M.noms[A.id].que+' : '+mf(x)+' dans les deux dictées.');
    else if(Math.abs(y-x)<3)ph.push(fait+' à peu près autant d’erreurs '+M.noms[A.id].que+' : '+mf(x)+', puis '+y+'.');   /* moins de 3 mots faux d'écart pour 100 mots : ni progrès ni recul */
    else ph.push(fait+' '+(y<x?'moins':'plus')+' d’erreurs '+M.noms[A.id].que+' : '+mf(x)+', puis '+y+'.'); }
  ph.push(d1?La+' difficulté principale : '+d1+'.':'Aucune difficulté ne revient trois fois dans '+des+' deux dernières dictées.');
  return ph.join(' ');
}
function pfbCompteHtml(M,df){
  var n=df.erreurs.length,d=M.deux;
  if(d.length<2)return pfbNb(n,'erreur','erreurs')+' sur '+M.total+' '+M.noms[d[0].id].en;
  var part=function(dc){ var k=df.parDictee[dc.id]||0; return (k?String(k):'aucune')+' '+M.noms[dc.id].en; };
  return pfbNb(n,'erreur','erreurs')+' sur '+M.total+' dans '+(PFB.classe.eleve?'tes':'les')+' deux dernières dictées : '+part(d[0])+', '+part(d[1]);
}
function pfbAutoHtml(evs){
  var c=prAutocorrection(evs),faites=c.premier+c.plusieurs+c.pasCorrigee,l=[];
  if(!faites)return '';   /* autocorrection pas encore faite : elle ne dit rien ici (dite dans la partie repliée) */
  if(c.premier)l.push(pfbNb(c.premier,'retrouvée','retrouvées')+' au premier essai');
  if(c.plusieurs)l.push(pfbNb(c.plusieurs,'retrouvée','retrouvées')+' après plusieurs essais');
  if(c.pasCorrigee)l.push(pfbNb(c.pasCorrigee,'pas retrouvée','pas retrouvées'));
  if(c.pasFaite)l.push('autocorrection pas encore faite pour '+c.pasFaite);
  return 'À l’autocorrection : '+l.join(', ')+'.';
}
function pfbPaul(t){ return PFB.classe.eleve?'':'<div class="pfb-paul dr-pour-paul" contenteditable="false">'+pfbEsc(t)+'</div>'; }   /* jamais sur l'écran de l'élève */
/* Le texte du bilan (ce qui se retouche, se copie et s'imprime) : ni note ni points. Les lignes .dr-pour-paul ne se voient qu'à l'écran. */
function pfbBilanHtml(M){ return pfbHautHtml(M)+pfbProgresserHtml(M,'detaillee'); }
function pfbHautHtml(M){
  var esc=pfbEsc,C=PFB.classe,f=M.faites,n=f.length,h='';
  var mois=[]; f.forEach(function(d){ if(d.date===null)return; var m=PFB_MOIS[new Date(d.date).getMonth()]; if(mois.indexOf(m)<0)mois.push(m); });
  h+='<div class="pfb-qui"><b>'+esc(M.nom)+'</b> · '+esc(M.classe)+' · bilan d’après '+(n===1?'une seule dictée':n+' dictées')+(mois.length?', '+pfbEt(mois):'')+'</div>';
  h+='<div class="pfb-tete">'+esc(pfbPhraseTete(M))+'</div>';
  var paul=pfbPaul;
  var derniere=n?f[n-1].id:null;
  if(M.atr.length){
    h+='<div class="pfb-s"><div class="pfb-st">À travailler</div>';
    M.atr.forEach(function(df){
      var lib=pfbLibelle(df.id),auto=pfbAutoHtml(df.erreurs),absent=n>1&&!(df.parDictee[derniere])&&pfbPointAbsent(df.notions,derniere);
      var evs=df.erreurs.slice().sort(function(a,b){ return (a.instance_id===derniere?0:1)-(b.instance_id===derniere?0:1); });
      h+='<div class="pfb-d"><div class="pfb-dt">'+esc(lib)+'</div><div class="pfb-dc">';
      if(df.genre==='famille')h+='<div>Plus précisément : '+esc(df.notions.map(function(x){return pfbMin(pfbLibelle(x));}).join(', '))+'.</div>';
      if(absent)h+='<div>Des dictées ultérieures travailleront ce point, '+(C.eleve?'tu peux t’entraîner':esc(M.prenom)+' peut s’entraîner')+' dès maintenant sur ce point de langue.</div>';
      if(auto)h+='<div>'+esc(auto)+'</div>';
      h+='<div class="pfb-mots">'+pfbMotsHtml(evs,PFB_MAX_MOTS)+'</div>';
      h+='<div class="pfb-petit">'+esc(pfbCompteHtml(M,df))+(absent?' ; point absent de '+esc(M.noms[derniere].la):'')+'</div>';
      h+='</div></div>';
      [df.id].concat(df.notions||[]).filter(function(x,i,l){return l.indexOf(x)===i&&pfbSansNom(x);}).forEach(function(x){ h+=paul('À vérifier avant de distribuer : la taxonomie n’a pas de nom pour « '+x+' ». Le bilan écrit « Autre erreur ».'); });
    });
    h+='</div>';
  }
  if(M.progres.length){
    h+='<div class="pfb-s"><div class="pfb-st">En progrès</div>';
    M.progres.forEach(function(p){
      h+='<div class="pfb-d"><div class="pfb-dt">'+esc(pfbLibelle(p.id))+'</div><div class="pfb-dc"><div>Mots pièges ratés : '+p.avant.rates+' sur '+p.avant.pieges+' '+esc(M.noms[p.avant.dictee].en)+', '+(p.apres.rates?String(p.apres.rates):'aucun')+' sur '+p.apres.pieges+' '+esc(M.noms[p.apres.dictee].en)+'.</div></div></div>';
    });
    h+='</div>';
  }
  return h;
}
/* « Pour progresser » : regle vaut « detaillee » (la page du professeur, la copie, le PDF) ou « simple » (le choix de l'élève : un exemple, puis ce qu'il fait). */
function pfbProgresserHtml(M,regle){
  if(!M.atr.length)return '';
  var esc=pfbEsc,C=PFB.classe,h='',paul=pfbPaul;
  var cah=(C.cahiers[M.niveau]&&typeof C.cahiers[M.niveau]==='object')?C.cahiers[M.niveau][M.annee]:null,pages=(cah&&typeof cah==='object'&&cah.pages&&typeof cah.pages==='object')?cah.pages:{},corps='',rang=0,manque=[];
  M.atr.forEach(function(df){
    var c=C.conseils[df.id],pg=(typeof pages[df.id]==='string')?pages[df.id]:'',lib=pfbLibelle(df.id),aConseil=!!(c&&typeof c==='object'&&(c.titre||c.texte));
    if(!aConseil)manque.push(lib);
    if(!aConseil&&!pg)return;
    rang++; var si=(aConseil&&regle==='simple'&&c.simple&&typeof c.simple==='object'&&c.simple.texte)?c.simple:null;   /* pas de règle simple : la détaillée, jamais un trou */
    corps+='<div class="pfb-ct">'+rang+'. '+esc(!si&&aConseil&&c.titre?c.titre:lib)+'</div>'+(si?(si.exemple?'<div class="pfb-ex">'+esc(si.exemple)+'</div>':'')+'<div>'+esc(si.texte)+'</div>':aConseil&&c.texte?'<div>'+esc(c.texte)+'</div>':'')+(pg?'<div class="pfb-cc">'+esc((cah.titre||'Cahier')+' : '+pg)+'</div>':'');
  });
  if(corps)h+='<div class="pfb-prog"><div class="pfb-pt">Pour progresser</div>'+corps+'</div>';
  manque.forEach(function(lib){ h+=paul('Aucun conseil n’est encore écrit pour « '+lib+' » : rien n’est inventé, le bilan copié ou imprimé n’en dit rien.'); });
  return h;
}
/* ══ fin BILAN-RENDU ══ */
