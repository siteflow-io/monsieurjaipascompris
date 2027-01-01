/* ═══ L'ÉTUDE DE TEXTE — etude-de-texte.js, à côté de redaction.html (C20-étude, mandat du 13/12/2026, morceau E1 + E2)
   Cadrage `MANDATS/ETUDE-TEXTE/CADRAGE-28-11.md` : une seule appli, deux onglets (97 à 101) ; le code propre à l'étude dans ce fichier, chargé avec la version
   dans l'adresse ; versions différentes = onglet fermé, raison dite en clair ; les deux fichiers se promeuvent ensemble.
   Ce fichier apporte : le modèle d'un sujet d'étude (celui d'etude_dugain.html, `QUESTIONS`), les deux sujets prêts (Dugain mot pour mot, le DNB blanc de
   décembre 2026), « Vérifier » / « Créer » / le prompt étude de texte, « Préparer le sujet » question par question, le genre dans ✏️ (un sujet d'avant devient
   une étude sans rien perdre), et dans « ✍ Recopier » la rangée « Réponse à la question » avec les débuts proposés par les numéros recopiés (242, 263, 273).
   Rien ici ne part à l'IA (E3) ; rien ne compte pour une note (E3, E4). ═══ */
var ET = { version: "1.6.1-RU" };
const ET_FORMAT = "mjpc-etude-sujet/1";
const ET_TIP_RANGEE = "Clique le numéro écrit en marge quand une réponse commence : elle démarre à la ligne en cours, et les lignes suivantes lui appartiennent.";   // Paul, 08/12 (images du 106)
/* les sujets prêts (MANDATS/ETUDE-TEXTE/sujets/…/sujet-etude.json, posés ici par le générateur) */
const ET_SUJETS_PRETS = [{"format": "mjpc-etude-sujet/1", "id": "dnb-blanc-12-2026-monte-cristo", "titre": "DNB blanc de décembre 2026 — Étude de texte", "niveau": "3e", "total": 50, "oeuvre": "Alexandre Dumas, Le Comte de Monte-Cristo (1844) ; Honoré Daumier, Les Gens de justice", "nonRedigees": [{"nombre": 2, "malus": 1}, {"nombre": 3, "malus": 2}], "plafondLangue": [{"fautes": 10, "sur20": 14}, {"fautes": 20, "sur20": 10}], "questions": [{"id": "Q1a", "num": "1a", "section": "comprehension", "bareme": 2, "enonce": "Présentez les deux personnages de cette scène. Vous rédigerez une ou deux phrases pour chacun d’eux.", "criteres": [{"id": "q1a_c1", "label": "Edmond Dantès présenté", "labelTu": "Tu présentes Edmond Dantès : un jeune marin de dix-neuf ans, second à bord du Pharaon, arrêté pendant ses fiançailles.", "pts": 1, "competence": "c4-lire-01"}, {"id": "q1a_c2", "label": "Villefort présenté", "labelTu": "Tu présentes Villefort : un jeune magistrat, substitut du procureur, chargé d’interroger Dantès.", "pts": 1, "competence": "c4-lire-01"}], "erreurs": []}, {"id": "Q1b", "num": "1b", "section": "comprehension", "bareme": 4, "enonce": "Pour chacun des deux personnages, identifiez deux sentiments ou émotions qu’il ressent au cours de cette scène. Justifiez chacune de vos réponses en vous appuyant sur le texte.", "criteres": [{"id": "q1b_c1", "label": "Dantès : un premier sentiment, identifié et justifié", "labelTu": "Tu identifies un premier sentiment de Dantès (par exemple sa sérénité, « calme et souriant ») et tu le justifies par le texte.", "pts": 1, "competence": "c4-lire-01"}, {"id": "q1b_c2", "label": "Dantès : un second sentiment, identifié et justifié", "labelTu": "Tu identifies un second sentiment de Dantès (par exemple sa tristesse, « d’une voix légèrement émue ») et tu le justifies par le texte.", "pts": 1, "competence": "c4-lire-01"}, {"id": "q1b_c3", "label": "Villefort : un premier sentiment, identifié et justifié", "labelTu": "Tu identifies un premier sentiment de Villefort (par exemple sa sympathie, « la première impression avait été favorable à Dantès ») et tu le justifies par le texte.", "pts": 1, "competence": "c4-lire-01"}, {"id": "q1b_c4", "label": "Villefort : un second sentiment, identifié et justifié", "labelTu": "Tu identifies un second sentiment de Villefort (par exemple sa compassion, « éveiller une fibre sympathique au fond de son âme ») et tu le justifies par le texte.", "pts": 1, "competence": "c4-lire-01"}], "erreurs": []}, {"id": "Q2", "num": "2", "section": "comprehension", "bareme": 4, "enonce": "Du début du texte jusqu’à la ligne 15, Villefort regarde deux éléments différents. Pour chacun de ces deux éléments, précisez ce qu’il regarde et expliquez comment il réagit à ce qu’il voit.", "criteres": [{"id": "q2_c1", "label": "Premier élément regardé : le visage de Dantès", "labelTu": "Tu précises que Villefort regarde d’abord le visage de Dantès.", "pts": 1, "competence": "c4-lire-01"}, {"id": "q2_c2", "label": "Sa réaction au visage de Dantès", "labelTu": "Tu expliques sa réaction : il y reconnaît « l’intelligence », « le courage » et « la franchise », et sa première impression est favorable.", "pts": 1, "competence": "c4-lire-01"}, {"id": "q2_c3", "label": "Second élément regardé : son reflet dans la glace", "labelTu": "Tu précises que Villefort regarde ensuite son propre reflet dans la glace.", "pts": 1, "competence": "c4-lire-01"}, {"id": "q2_c4", "label": "Sa réaction devant la glace", "labelTu": "Tu expliques sa réaction : il arrange « sa figure des grands jours » pour paraître « sombre et menaçant » et fait passer son rôle de juge avant ses sentiments.", "pts": 1, "competence": "c4-lire-01"}], "erreurs": []}, {"id": "Q3", "num": "3", "section": "comprehension", "bareme": 4, "enonce": "De la ligne 24 à la ligne 39, comment Dantès se comporte-t-il pendant l’interrogatoire ? Deux éléments de réponse sont attendus, justifiés chacun par une citation du texte.", "criteres": [{"id": "q3_c1", "label": "Premier comportement : calme et respectueux", "labelTu": "Tu identifies un premier comportement de Dantès : il reste calme et respectueux.", "pts": 1, "competence": "c4-lire-01"}, {"id": "q3_c2", "label": "Une citation pour le premier comportement", "labelTu": "Tu justifies ce comportement par une citation (par exemple « d’une voix calme et sonore »).", "pts": 1, "competence": "c4-lire-01"}, {"id": "q3_c3", "label": "Second comportement : ému", "labelTu": "Tu identifies un second comportement de Dantès : il se montre ému quand il parle de ses fiançailles.", "pts": 1, "competence": "c4-lire-01"}, {"id": "q3_c4", "label": "Une citation pour le second comportement", "labelTu": "Tu justifies ce comportement par une citation (par exemple « d’une voix légèrement émue »).", "pts": 1, "competence": "c4-lire-01"}], "erreurs": []}, {"id": "Q4a", "num": "4a", "section": "comprehension", "bareme": 3, "enonce": "Lignes 33 à 36 : De quel « contraste […] douloureux » le narrateur parle-t-il ? Expliquez avec vos propres mots.", "criteres": [{"id": "q4a_c1", "label": "Le bonheur d’avant identifié", "labelTu": "Tu identifies le bonheur que vivait Dantès : il célébrait ses fiançailles avec la femme qu’il aime.", "pts": 1, "competence": "c4-lire-01"}, {"id": "q4a_c2", "label": "Le malheur présent identifié", "labelTu": "Tu identifies le malheur qui le frappe : il est séparé de sa fiancée, accusé et interrogé par un magistrat.", "pts": 1, "competence": "c4-lire-01"}, {"id": "q4a_c3", "label": "Le contraste douloureux expliqué", "labelTu": "Tu expliques avec tes mots pourquoi ce contraste est douloureux : Dantès passe brutalement d’un grand bonheur à une situation malheureuse et inquiétante.", "pts": 1, "competence": "c4-lire-01"}], "erreurs": []}, {"id": "Q4b", "num": "4b", "section": "comprehension", "bareme": 3, "enonce": "Lignes 33 à 36 : Relevez les mots et expressions qui mettent en évidence ce contraste. Expliquez en quoi ils s’opposent.", "criteres": [{"id": "q4b_c1", "label": "Une première opposition relevée", "labelTu": "Tu relèves une première opposition (par exemple « moments de joie » et « lugubre cérémonie »).", "pts": 1, "competence": "c4-lire-04"}, {"id": "q4b_c2", "label": "Une seconde opposition relevée", "labelTu": "Tu relèves une seconde opposition (par exemple « le visage sombre de M. de Villefort » et « la rayonnante figure de Mercédès »).", "pts": 1, "competence": "c4-lire-04"}, {"id": "q4b_c3", "label": "Ce qui les oppose expliqué", "labelTu": "Tu expliques en quoi ces expressions s’opposent : la joie et la tristesse, l’ombre et la lumière, le bonheur passé et le malheur présent.", "pts": 1, "competence": "c4-lire-04"}], "erreurs": []}, {"id": "Q5", "num": "5", "section": "comprehension", "bareme": 6, "enonce": "Dans l’ensemble du texte, le narrateur insiste-t-il davantage sur ce qui rapproche les deux personnages ou sur ce qui les sépare ? Justifiez votre réponse en vous appuyant sur au moins trois éléments précis du texte que vous expliquerez.", "criteres": [{"id": "q5_c1", "label": "Premier élément : l’argument", "labelTu": "Tu donnes un premier élément du texte qui rapproche ou sépare les deux personnages, et tu l’expliques.", "pts": 1, "competence": "c4-lire-04"}, {"id": "q5_c2", "label": "Premier élément : une citation ou une reformulation", "labelTu": "Tu appuies ce premier élément sur une citation ou une reformulation précise du texte.", "pts": 1, "competence": "c4-lire-04"}, {"id": "q5_c3", "label": "Deuxième élément : l’argument", "labelTu": "Tu donnes un deuxième élément du texte, et tu l’expliques.", "pts": 1, "competence": "c4-lire-04"}, {"id": "q5_c4", "label": "Deuxième élément : une citation ou une reformulation", "labelTu": "Tu appuies ce deuxième élément sur une citation ou une reformulation précise du texte.", "pts": 1, "competence": "c4-lire-04"}, {"id": "q5_c5", "label": "Troisième élément : l’argument", "labelTu": "Tu donnes un troisième élément du texte, et tu l’expliques.", "pts": 1, "competence": "c4-lire-04"}, {"id": "q5_c6", "label": "Troisième élément : une citation ou une reformulation", "labelTu": "Tu appuies ce troisième élément sur une citation ou une reformulation précise du texte.", "pts": 1, "competence": "c4-lire-04"}], "erreurs": []}, {"id": "Q6", "num": "6", "section": "comprehension", "bareme": 6, "enonce": "Texte et image. Quel paragraphe du texte vous semble pouvoir être associé à cette illustration d’Honoré Daumier ? Justifiez votre choix en vous fondant sur une analyse de l’image et sur votre lecture du texte.", "criteres": [{"id": "q6_c1", "label": "Le paragraphe associé identifié", "labelTu": "Tu identifies le paragraphe associé à l’illustration : les lignes 20 à 23, le regard de Villefort et des hommes de justice.", "pts": 1, "competence": "c4-lire-02"}, {"id": "q6_c2", "label": "Premier argument : une référence au texte", "labelTu": "Tu appuies ton premier argument sur le texte.", "pts": 1, "competence": "c4-lire-02"}, {"id": "q6_c3", "label": "Premier argument : une description de l’image", "labelTu": "Tu appuies ton premier argument sur une description précise de l’image.", "pts": 1, "competence": "c4-lire-02"}, {"id": "q6_c4", "label": "Second argument : une référence au texte", "labelTu": "Tu appuies ton second argument sur le texte.", "pts": 1, "competence": "c4-lire-02"}, {"id": "q6_c5", "label": "Second argument : une description de l’image", "labelTu": "Tu appuies ton second argument sur une description précise de l’image.", "pts": 1, "competence": "c4-lire-02"}, {"id": "q6_c6", "label": "Une réponse organisée", "labelTu": "Tu organises ta réponse : tu présentes les deux œuvres, puis un paragraphe par argument.", "pts": 1, "competence": "c4-lire-02"}], "erreurs": []}, {"id": "Q7", "num": "7", "section": "grammaire", "bareme": 2, "enonce": "« il avait reconnu l’intelligence dans ce front large et ouvert, le courage dans cet œil fixe et ce sourcil froncé, et la franchise dans ces lèvres épaisses et à demi ouvertes […] » Donnez la classe grammaticale (nature) des quatre mots soulignés.", "criteres": [{"id": "q7_c1", "label": "« dans » : préposition", "labelTu": "Tu donnes la classe grammaticale de « dans » : une préposition.", "pts": 0.5, "competence": "c4-langue-04"}, {"id": "q7_c2", "label": "« ouvert » : adjectif qualificatif", "labelTu": "Tu donnes la classe grammaticale de « ouvert » : un adjectif qualificatif.", "pts": 0.5, "competence": "c4-langue-04"}, {"id": "q7_c3", "label": "« cet » : déterminant démonstratif", "labelTu": "Tu donnes la classe grammaticale de « cet » : un déterminant démonstratif.", "pts": 0.5, "competence": "c4-langue-04"}, {"id": "q7_c4", "label": "« et » : conjonction de coordination", "labelTu": "Tu donnes la classe grammaticale de « et » : une conjonction de coordination.", "pts": 0.5, "competence": "c4-langue-04"}], "erreurs": []}, {"id": "Q8a", "num": "8a", "section": "grammaire", "bareme": 1, "enonce": "« Ce fut alors seulement qu’il rencontra ce regard terne de Villefort, ce regard particulier aux hommes de palais, qui ne veulent pas qu’on lise dans leur pensée, et qui font de leur œil un verre dépoli. Ce regard lui apprit qu’il était devant la justice, figure aux sombres façons. — Qui êtes-vous et comment vous nommez-vous, demanda Villefort en feuilletant ces notes que l’agent lui avait remises en entrant […]. » Relevez dans cet extrait deux propositions subordonnées relatives et citez-les.", "criteres": [{"id": "q8a_c1", "label": "Une première relative relevée", "labelTu": "Tu relèves une proposition subordonnée relative du passage : « qui ne veulent pas qu’on lise dans leur pensée », « qui font de leur œil un verre dépoli » ou « que l’agent lui avait remises en entrant ».", "pts": 0.5, "competence": "c4-langue-04"}, {"id": "q8a_c2", "label": "Une seconde relative relevée", "labelTu": "Tu relèves une seconde proposition subordonnée relative du passage.", "pts": 0.5, "competence": "c4-langue-04"}], "erreurs": []}, {"id": "Q8b", "num": "8b", "section": "grammaire", "bareme": 3, "enonce": "Pour chacune de ces propositions, indiquez le mot ou le groupe de mots qu’elles complètent.", "criteres": [{"id": "q8b_c1", "label": "Le mot complété par la première relative", "labelTu": "Tu indiques le mot ou le groupe de mots que complète ta première relative (« hommes de palais » ou « ces notes »).", "pts": 1.5, "competence": "c4-langue-04"}, {"id": "q8b_c2", "label": "Le mot complété par la seconde relative", "labelTu": "Tu indiques le mot ou le groupe de mots que complète ta seconde relative.", "pts": 1.5, "competence": "c4-langue-04"}], "erreurs": []}, {"id": "Q9a", "num": "9a", "section": "grammaire", "bareme": 1, "enonce": "« Villefort, tout impassible qu’il était d’ordinaire, fut cependant frappé de cette coïncidence » Identifiez et nommez les trois éléments qui composent le mot souligné.", "criteres": [{"id": "q9a_c1", "label": "Le découpage : im / pass / ible", "labelTu": "Tu découpes le mot en trois éléments : im / pass / ible.", "pts": 0.25, "competence": "c4-langue-03"}, {"id": "q9a_c2", "label": "Le préfixe nommé : im-", "labelTu": "Tu nommes le préfixe : « im- ».", "pts": 0.25, "competence": "c4-langue-03"}, {"id": "q9a_c3", "label": "Le radical nommé : pass", "labelTu": "Tu nommes le radical : « pass ».", "pts": 0.25, "competence": "c4-langue-03"}, {"id": "q9a_c4", "label": "Le suffixe nommé : -ible", "labelTu": "Tu nommes le suffixe : « -ible ».", "pts": 0.25, "competence": "c4-langue-03"}], "erreurs": []}, {"id": "Q9b", "num": "9b", "section": "grammaire", "bareme": 1, "enonce": "En vous aidant du contexte, expliquez ou faites des hypothèses sur le sens de ce mot.", "criteres": [{"id": "q9b_c1", "label": "Le sens d’« impassible » expliqué", "labelTu": "Tu expliques le sens d’« impassible » : qui ne laisse pas paraître ses émotions ou ses sentiments.", "pts": 1, "competence": "c4-langue-03"}], "erreurs": []}, {"id": "Q10", "num": "10", "section": "grammaire", "type": "reecriture", "bareme": 10, "enonce": "Réécrivez le passage suivant en remplaçant « Il » par « Elles ». Faites toutes les modifications nécessaires.", "original": "Il étouffa donc les bons instincts qui voulaient envahir son cœur pour livrer de là assaut à son esprit, arrangea devant la glace sa figure des grands jours et s’assit, sombre et menaçant, devant son bureau.", "attendu": "Elles étouffèrent donc les bons instincts qui voulaient envahir leur cœur pour livrer de là assaut à leur esprit, arrangèrent devant la glace leur figure des grands jours et s’assirent, sombres et menaçantes, devant leur bureau.", "modifs": [{"num": 1, "original": "Il", "attendu": "Elles", "categorie": "Pronom sujet (féminin pluriel)", "bareme": 1}, {"num": 2, "original": "étouffa", "attendu": "étouffèrent", "categorie": "Verbe (passé simple pluriel)", "bareme": 1}, {"num": 3, "original": "son cœur", "attendu": "leur cœur", "categorie": "Possessif (pluriel)", "bareme": 1}, {"num": 4, "original": "son esprit", "attendu": "leur esprit", "categorie": "Possessif (pluriel)", "bareme": 1}, {"num": 5, "original": "arrangea", "attendu": "arrangèrent", "categorie": "Verbe (passé simple pluriel)", "bareme": 1}, {"num": 6, "original": "sa figure", "attendu": "leur figure", "categorie": "Possessif (pluriel)", "bareme": 1}, {"num": 7, "original": "s’assit", "attendu": "s’assirent", "categorie": "Verbe (passé simple pluriel)", "bareme": 1}, {"num": 8, "original": "sombre", "attendu": "sombres", "categorie": "Adjectif (accord pluriel)", "bareme": 1}, {"num": 9, "original": "menaçant", "attendu": "menaçantes", "categorie": "Adjectif (accord féminin pluriel)", "bareme": 1}, {"num": 10, "original": "son bureau", "attendu": "leur bureau", "categorie": "Possessif (pluriel)", "bareme": 1}], "erreurCopie": {"bareme": 0.5, "plafond": 2}, "criteres": [], "erreurs": [], "competence": "c4-langue-01"}], "texte": "A- TEXTE LITTÉRAIRE\nL’action se déroule en 1815. Le jeune magistrat Villefort, substitut du procureur¹, est chargé d’interroger Edmond Dantès, marin âgé de dix-neuf ans, qui vient d’être arrêté car il est accusé de participer à un complot politique.\n1 Villefort traversa l’antichambre, jeta un regard oblique sur Dantès, et, après\n2 avoir pris une liasse que lui remit un agent, disparut en disant :\n3 — Qu’on amène le prisonnier.\n4 Si rapide qu’eût été ce regard, il avait suffi à Villefort pour se faire une idée\n5 de l’homme qu’il allait avoir à interroger : il avait reconnu l’intelligence dans ce\n6 front large et ouvert, le courage dans cet œil fixe et ce sourcil froncé, et la\n7 franchise dans ces lèvres épaisses et à demi ouvertes, qui laissaient voir une\n8 double rangée de dents blanches comme l’ivoire.\n9 La première impression avait été favorable à Dantès ; mais Villefort avait\n10 entendu dire si souvent, comme un mot de profonde politique, qu’il fallait se défier\n11 de son premier mouvement, attendu que c’était le bon, qu’il appliqua la maxime à\n12 l’impression, sans tenir compte de la différence qu’il y a entre les deux mots.\n13 Il étouffa donc les bons instincts qui voulaient envahir son cœur pour livrer\n14 de là assaut à son esprit, arrangea devant la glace sa figure des grands jours et\n15 s’assit, sombre et menaçant, devant son bureau.\n16 Un instant après lui, Dantès entra.\n17 Le jeune homme était toujours pâle mais calme et souriant ; il salua son juge\n18 avec une politesse aisée, puis chercha des yeux un siège, comme s’il eût été dans\n19 le salon de l’armateur Morrel.\n20 Ce fut alors seulement qu’il rencontra ce regard terne de Villefort, ce regard\n21 particulier aux hommes de palais², qui ne veulent pas qu’on lise dans leur pensée,\n22 et qui font de leur œil un verre dépoli³. Ce regard lui apprit qu’il était devant la\n23 justice, figure aux sombres façons.\n24 — Qui êtes-vous et comment vous nommez-vous, demanda Villefort en\n25 feuilletant ces notes que l’agent lui avait remises en entrant, et qui depuis une\n26 heure étaient déjà devenues volumineuses, tant la corruption des espionnages\n27 s’attache vite à ce corps malheureux qu’on nomme les prévenus⁴.\n28 — Je m’appelle Edmond Dantès, Monsieur, répondit le jeune homme d’une\n29 voix calme et sonore ; je suis second à bord du navire le Pharaon, qui appartient à\n30 MM. Morrel et fils.\n31 — Votre âge ? continua Villefort.\n32 — Dix-neuf ans, répondit Dantès.\n33 — Que faisiez-vous au moment où vous avez été arrêté ?\n34 — J’assistais au repas de mes propres fiançailles, Monsieur, dit Dantès d’une\n35 voix légèrement émue, tant le contraste était douloureux de ces moments de joie\n36 avec la lugubre cérémonie qui s’accomplissait, tant le visage sombre de M. de\n37 Villefort faisait briller de toute sa lumière la rayonnante figure de Mercédès⁵.\n38 — Vous assistiez au repas de vos fiançailles ? dit le substitut en tressaillant\n39 malgré lui.\n40 — Oui, Monsieur, je suis sur le point d’épouser une femme que j’aime depuis\n41 trois ans.\n42 Villefort, tout impassible qu’il était d’ordinaire, fut cependant frappé de cette\n43 coïncidence, et cette voix émue de Dantès surpris au milieu de son bonheur alla\n44 éveiller une fibre sympathique au fond de son âme : lui aussi se mariait, lui aussi\n45 était heureux, et on venait troubler son bonheur pour qu’il contribuât à détruire la\n46 joie d’un homme qui, comme lui, touchait déjà au bonheur.\nAlexandre Dumas, Le Comte de Monte-Cristo, 1844\n1. substitut du procureur : magistrat chargé de représenter la justice.\n2. hommes de palais : hommes qui travaillent au Palais de justice.\n3. dépoli : verre qui laisse passer la lumière mais qui ne permet pas de voir clairement à travers.\n4. prévenus : les accusés.\n5. Mercédès : prénom de la fiancée d’Edmond Dantès.\nB- IMAGE : Honoré Daumier, Les Gens de justice, caricature parue entre 1845 et 1848 dans le journal quotidien illustré Le Charivari.", "images": [{"fichier": "image-1.jpg", "legende": "Honoré Daumier, Les Gens de justice, caricature parue entre 1845 et 1848 dans le journal quotidien illustré Le Charivari", "questions": ["Q6"]}], "dossier": "dnb-blanc-12-2026"},
{"format": "mjpc-etude-sujet/1", "id": "dugain-chambre-des-officiers-3e", "titre": "Brevet blanc 3e — Étude de texte", "niveau": "3e", "total": 40, "oeuvre": "Marc Dugain, La Chambre des officiers (1999)", "nonRedigees": [{"nombre": 2, "malus": 1}, {"nombre": 3, "malus": 2}], "plafondLangue": [{"fautes": 10, "sur20": 14}, {"fautes": 20, "sur20": 10}], "questions": [{"id": "Q1", "num": "1", "section": "comprehension", "bareme": 2, "enonce": "Qui sont les différents personnages de ce texte ?", "criteres": [{"id": "q1_c1", "label": "Adrien Fournier (narrateur) identifié", "labelTu": "Tu identifies Adrien Fournier, le narrateur.", "pts": 0.5, "competence": "c4-lire-01"}, {"id": "q1_c2", "label": "Penanster identifié", "labelTu": "Tu identifies Penanster.", "pts": 0.5, "competence": "c4-lire-01"}, {"id": "q1_c3", "label": "Weil identifié", "labelTu": "Tu identifies Weil.", "pts": 0.5, "competence": "c4-lire-01"}, {"id": "q1_c4", "label": "Marguerite identifiée", "labelTu": "Tu identifies Marguerite.", "pts": 0.5, "competence": "c4-lire-01"}], "erreurs": [{"id": "q1_e1", "categorie": "contre-sens", "sousCategorie": "confusion", "label": "Cite Marc Dugain parmi les personnages", "labelTu": "Tu cites Marc Dugain parmi les personnages : c’est l’auteur du roman, pas un personnage.", "pts": -0.25}, {"id": "q1_e2", "categorie": "hors-sujet", "sousCategorie": "descriptif-au-lieu-d-analytique", "label": "Décrit au lieu de nommer", "labelTu": "Tu décris les personnages au lieu de simplement les nommer.", "pts": -0.25}]}, {"id": "Q2", "num": "2", "section": "comprehension", "bareme": 2, "enonce": "Qu’ont-ils en commun ? Deux éléments attendus.", "criteres": [{"id": "q2_c1", "label": "Ont participé à la Grande Guerre", "labelTu": "Tu identifies qu’ils ont tous participé à la Grande Guerre.", "pts": 1, "competence": "c4-lire-01"}, {"id": "q2_c2", "label": "Tous blessés au visage", "labelTu": "Tu identifies qu’ils ont tous été blessés au visage.", "pts": 1, "competence": "c4-lire-01"}, {"id": "q2_c3", "label": "Soignés dans le même hôpital", "labelTu": "Tu identifies qu’ils sont soignés dans le même hôpital (le Val-de-Grâce).", "pts": 1, "competence": "c4-lire-01"}, {"id": "q2_c4", "label": "Souhait de recréer une communauté (valorisation)", "labelTu": "Tu identifies leur souhait commun de recréer une communauté (le « club d’officiers »).", "pts": 1, "competence": "c4-lire-01"}], "erreurs": [{"id": "q2_e2", "categorie": "hors-sujet", "sousCategorie": "réponse-partielle-considérée-complète", "label": "Un seul élément donné", "labelTu": "Tu donnes un seul élément alors que la question en demande deux.", "pts": -0.25}]}, {"id": "Q3", "num": "3", "section": "comprehension", "bareme": 4, "enonce": "Lignes 7 à 22 : Peut-on dire que tous les personnages arrivent à communiquer facilement ? Justifier par des citations.", "criteres": [{"id": "q3_c1", "label": "Surdité de Marguerite identifiée", "labelTu": "Tu identifies la surdité de Marguerite.", "pts": 0.5, "competence": "c4-lire-01"}, {"id": "q3_c2", "label": "Citation pour la surdité", "labelTu": "Tu prélèves un passage qui montre la surdité de Marguerite.", "pts": 0.5, "competence": "c4-lire-01"}, {"id": "q3_c3", "label": "Bouches abîmées identifiées", "labelTu": "Tu identifies les bouches abîmées du narrateur et de Weil.", "pts": 0.5, "competence": "c4-lire-01"}, {"id": "q3_c4", "label": "Citation pour les bouches abîmées", "labelTu": "Tu prélèves un passage qui évoque les bouches abîmées.", "pts": 0.5, "competence": "c4-lire-01"}, {"id": "q3_c5", "label": "Rôle d’intermédiaire de Penanster nommé", "labelTu": "Tu identifies le rôle d’intermédiaire de Penanster.", "pts": 1, "competence": "c4-lire-01"}, {"id": "q3_c6", "label": "Citation pour Penanster intermédiaire", "labelTu": "Tu donnes un extrait qui montre Penanster en train de faire l’intermédiaire.", "pts": 1, "competence": "c4-lire-01"}], "erreurs": [{"id": "q3_e1", "categorie": "contre-sens", "sousCategorie": "inversion", "label": "Répond \"oui\" (les personnages communiquent facilement)", "labelTu": "Tu réponds que les personnages arrivent à communiquer facilement : c’est l’inverse, le texte montre qu’il faut un intermédiaire pour qu’ils se comprennent.", "pts": -0.25}, {"id": "q3_e2", "categorie": "contre-sens", "sousCategorie": "sur-interprétation", "label": "Penanster présenté comme soignant", "labelTu": "Tu présentes Penanster comme un médecin ou un soignant : c’est un patient comme les autres qui sert d’intermédiaire.", "pts": -0.25}, {"id": "q3_e3", "categorie": "hors-sujet", "sousCategorie": "réponse-partielle-considérée-complète", "label": "Une seule difficulté identifiée", "labelTu": "Tu identifies seulement une des difficultés de communication (par exemple seulement la surdité) au lieu de toutes les évoquer.", "pts": -0.25}]}, {"id": "Q4", "num": "4", "section": "comprehension", "bareme": 5, "enonce": "Lignes 23 à 30 : Pour quelles raisons Marguerite souhaitait-elle s’engager comme infirmière ? Deux éléments justifiés par des citations.", "criteres": [{"id": "q4_c1", "label": "Raison : se sentir utile", "labelTu": "Tu identifies que Marguerite veut se sentir utile (au lieu d’être « belle qu’inutile »).", "pts": 1.5, "competence": "c4-lire-01"}, {"id": "q4_c2", "label": "Citation pour l’utilité", "labelTu": "Tu cites un passage qui montre ce désir d’être utile (par exemple : « on manquait d’infirmières » ou « aussi belle qu’inutile »).", "pts": 1, "competence": "c4-lire-01"}, {"id": "q4_c3", "label": "Raison : trouver l’homme idéal", "labelTu": "Tu identifies que Marguerite cherche à trouver un homme qui corresponde à son idéal.", "pts": 1.5, "competence": "c4-lire-01"}, {"id": "q4_c4", "label": "Citation pour l’homme idéal", "labelTu": "Tu cites le passage qui le montre : « Elle rêvait de s’éprendre d’un homme courageux ».", "pts": 1, "competence": "c4-lire-01"}, {"id": "q4_c5", "label": "Raison : fuir le harcèlement", "labelTu": "Tu identifies que Marguerite cherche à s’éloigner des hommes qui la harcèlent.", "pts": 1.5, "competence": "c4-lire-01"}, {"id": "q4_c6", "label": "Citation pour le harcèlement", "labelTu": "Tu cites le passage qui le montre (par exemple : « sa beauté créa un tel trouble » ou « la situation devint insupportable »).", "pts": 1, "competence": "c4-lire-01"}, {"id": "q4_c7", "label": "Raison : prendre des risques au front", "labelTu": "Tu identifies que Marguerite veut prendre des risques en allant au front (au plus près du danger).", "pts": 1.5, "competence": "c4-lire-01"}, {"id": "q4_c8", "label": "Citation pour le courage", "labelTu": "Tu cites le passage qui le montre : « elle persuada un officier […] de l’envoyer dans une antenne de secours à l’avant ».", "pts": 1, "competence": "c4-lire-01"}], "erreurs": [{"id": "q4_e1", "categorie": "contre-sens", "sousCategorie": "inversion", "label": "Engagement présenté comme imposé", "labelTu": "Tu présentes l’engagement comme imposé par sa famille : c’est Marguerite qui le veut, contre sa famille.", "pts": -0.25}, {"id": "q4_e2", "categorie": "hors-sujet", "sousCategorie": "paraphrase", "label": "Paraphrase sans formuler les raisons", "labelTu": "Tu paraphrases le texte sans formuler clairement les raisons de son engagement.", "pts": -0.25}, {"id": "q4_e3", "categorie": "contre-sens", "sousCategorie": "sur-interprétation", "label": "Motivations religieuses ou patriotiques prêtées", "labelTu": "Tu prêtes à Marguerite des motivations religieuses ou patriotiques qui ne sont pas dans le texte.", "pts": -0.25}]}, {"id": "Q5a", "num": "5a", "section": "comprehension", "bareme": 3, "enonce": "« Elle était comme un parterre de roses saccagé par le milieu. » Quelle figure de style ? Pourquoi adaptée ?", "criteres": [{"id": "q5a_c1", "label": "Figure de style identifiée (comparaison ou image)", "labelTu": "Tu identifies la figure de style (comparaison ou image).", "pts": 1, "competence": "c4-lire-04"}, {"id": "q5a_c2", "label": "Élément de réponse pertinent", "labelTu": "Tu expliques pourquoi cette image est adaptée (haut et bas préservés, milieu mutilé, roses = beauté).", "pts": 1, "competence": "c4-lire-04"}, {"id": "q5a_c3", "label": "Citation à l’appui", "labelTu": "Tu cites l’image entre guillemets dans ta réponse.", "pts": 1, "competence": "c4-lire-04"}], "erreurs": [{"id": "q5a_e1", "categorie": "contre-sens", "sousCategorie": "sur-interprétation", "label": "Image prise au sens littéral", "labelTu": "Tu prends l’image au sens littéral (un vrai parterre de roses) au lieu d’y voir une image du visage mutilé.", "pts": -0.25}, {"id": "q5a_e2", "categorie": "hors-sujet", "sousCategorie": "réponse-partielle-considérée-complète", "label": "Nomme la figure sans expliquer", "labelTu": "Tu nommes la figure sans expliquer en quoi elle est adaptée au visage de Marguerite.", "pts": -0.25}]}, {"id": "Q5b", "num": "5b", "section": "comprehension", "bareme": 4, "enonce": "Portrait moral de Marguerite : deux traits de caractère justifiés par le texte.", "criteres": [{"id": "q5b_c1", "label": "Trait : bienveillante / chaleureuse", "labelTu": "Tu identifies Marguerite comme bienveillante, chaleureuse, tournée vers autrui.", "pts": 1, "competence": "c4-lire-04"}, {"id": "q5b_c2", "label": "Citation pour bienveillance", "labelTu": "Tu cites un passage qui le montre, par exemple « D’une voix à la douceur tiède » ou « un sourire chaleureux ».", "pts": 1, "competence": "c4-lire-04"}, {"id": "q5b_c3", "label": "Trait : courageuse", "labelTu": "Tu identifies Marguerite comme courageuse (elle renonce à son confort pour gagner le front).", "pts": 1, "competence": "c4-lire-04"}, {"id": "q5b_c4", "label": "Citation pour le courage", "labelTu": "Tu cites un passage qui le montre, par exemple « dans une antenne de secours à l’avant ».", "pts": 1, "competence": "c4-lire-04"}, {"id": "q5b_c5", "label": "Trait : déterminée / active", "labelTu": "Tu identifies Marguerite comme déterminée, dans l’action.", "pts": 1, "competence": "c4-lire-04"}, {"id": "q5b_c6", "label": "Citation pour la détermination", "labelTu": "Tu cites un passage qui le montre, par exemple « s’était portée volontaire » ou « elle persuada un officier ».", "pts": 1, "competence": "c4-lire-04"}, {"id": "q5b_c7", "label": "Trait : charismatique", "labelTu": "Tu identifies Marguerite comme charismatique, fascinant ses interlocuteurs.", "pts": 1, "competence": "c4-lire-04"}, {"id": "q5b_c8", "label": "Citation pour le charisme", "labelTu": "Tu cites un passage qui le montre, par exemple « intimidés par cette grande femme au charisme inaltéré ».", "pts": 1, "competence": "c4-lire-04"}], "erreurs": [{"id": "q5b_e1", "categorie": "hors-sujet", "sousCategorie": "descriptif-au-lieu-d-analytique", "label": "Décrit l’apparence physique", "labelTu": "Tu décris l’apparence physique de Marguerite au lieu de son caractère.", "pts": -0.25}, {"id": "q5b_e2", "categorie": "hors-sujet", "sousCategorie": "analyse-sans-justification", "label": "Traits sans appui textuel", "labelTu": "Tu donnes des traits de caractère sans les rattacher à des passages précis du texte.", "pts": -0.25}]}, {"id": "Q6", "num": "6", "section": "comprehension", "bareme": 6, "enonce": "Quelles réflexions sur la Grande Guerre peut inspirer l’expérience des personnages ? Deux éléments justifiés par des citations.", "criteres": [{"id": "q6_c1", "label": "Réflexion : une guerre destructrice qui mutile", "labelTu": "Tu identifies que la Grande Guerre est destructrice : elle inflige aux hommes d’horribles blessures.", "pts": 2, "competence": "c4-lire-04"}, {"id": "q6_c2", "label": "Citation pour la guerre destructrice", "labelTu": "Tu cites un passage qui le montre, par exemple « un parterre de roses saccagé par le milieu » ou « la déflagration lui avait crevé les tympans ».", "pts": 1, "competence": "c4-lire-04"}, {"id": "q6_c3", "label": "Réflexion : une guerre qui crée de la solidarité", "labelTu": "Tu identifies que la guerre crée des liens de solidarité entre ceux qui en sont victimes.", "pts": 2, "competence": "c4-lire-04"}, {"id": "q6_c4", "label": "Citation pour la solidarité", "labelTu": "Tu cites un passage qui le montre, par exemple « miroirs de son infortune », « club d’officiers », ou « appuyés les uns sur les autres ».", "pts": 1, "competence": "c4-lire-04"}, {"id": "q6_c5", "label": "Réflexion : une guerre qui révèle des courages", "labelTu": "Tu identifies que la guerre permet à certains de s’illustrer par leur courage (par exemple Marguerite).", "pts": 2, "competence": "c4-lire-04"}, {"id": "q6_c6", "label": "Citation pour les courages révélés", "labelTu": "Tu cites un passage qui le montre, par exemple « Marguerite s’était portée volontaire » ou « antenne de secours à l’avant ».", "pts": 1, "competence": "c4-lire-04"}, {"id": "q6_c7", "label": "Réflexion : une guerre où les femmes ont un rôle", "labelTu": "Tu identifies que dans cette guerre, les femmes prennent une part active (au front comme à l’arrière).", "pts": 2, "competence": "c4-lire-04"}, {"id": "q6_c8", "label": "Citation pour le rôle des femmes", "labelTu": "Tu cites un passage qui le montre, par exemple « Marguerite s’était portée volontaire » ou « elle persuada un officier de l’envoyer à l’avant ».", "pts": 1, "competence": "c4-lire-04"}], "erreurs": [{"id": "q6_e1", "categorie": "hors-sujet", "sousCategorie": "répond-à-côté", "label": "Raconte l’histoire de la Grande Guerre", "labelTu": "Tu racontes des faits historiques sur la Première Guerre mondiale au lieu de réfléchir à partir de l’expérience des personnages.", "pts": -0.25}, {"id": "q6_e2", "categorie": "contre-sens", "sousCategorie": "inversion", "label": "Guerre présentée comme glorieuse", "labelTu": "Tu présentes la Grande Guerre comme une expérience glorieuse pour les soldats : le texte montre au contraire une expérience traumatique.", "pts": -0.25}, {"id": "q6_e3", "categorie": "hors-sujet", "sousCategorie": "paraphrase", "label": "Paraphrase sans réflexion personnelle", "labelTu": "Tu paraphrases le texte sans en tirer de réflexion personnelle.", "pts": -0.25}]}, {"id": "Q7", "num": "7", "section": "comprehension", "bareme": 6, "enonce": "L’affiche est-elle une bonne illustration du texte ? Deux arguments justifiés par le texte ET par l’image.", "criteres": [{"id": "q7_c1", "label": "1er argument formulé (prise de position claire)", "labelTu": "Tu formules un premier argument clair en réponse à la question (par exemple : « l’affiche illustre bien parce que le soldat aux bandages rappelle les gueules cassées du texte »).", "pts": 1, "competence": "c4-lire-02"}, {"id": "q7_c2", "label": "1er argument : référence au texte", "labelTu": "Tu rattaches ce premier argument à un élément précis du texte (par exemple les bouches abîmées des officiers, la blessure de Marguerite, ou le club de solidarité).", "pts": 1, "competence": "c4-lire-02"}, {"id": "q7_c3", "label": "1er argument : référence à l’image", "labelTu": "Tu rattaches ce premier argument à un élément précis de l’image (par exemple les bandages, l’infirmière, l’inscription « Union des blessés de la face »).", "pts": 1, "competence": "c4-lire-02"}, {"id": "q7_c4", "label": "2e argument formulé (différent du 1er)", "labelTu": "Tu formules un second argument différent du premier (par exemple sur la posture de l’infirmière, le décor de l’affiche, ou les différences entre texte et image).", "pts": 1, "competence": "c4-lire-02"}, {"id": "q7_c5", "label": "2e argument : référence au texte", "labelTu": "Tu rattaches ce second argument à un autre élément du texte.", "pts": 1, "competence": "c4-lire-02"}, {"id": "q7_c6", "label": "2e argument : référence à l’image", "labelTu": "Tu rattaches ce second argument à un autre élément de l’image.", "pts": 1, "competence": "c4-lire-02"}], "erreurs": [{"id": "q7_e1", "categorie": "hors-sujet", "sousCategorie": "descriptif-au-lieu-d-analytique", "label": "Décrit l’affiche sans lien au texte", "labelTu": "Tu décris l’affiche sans la mettre en relation avec le texte.", "pts": -0.25}, {"id": "q7_e2", "categorie": "hors-sujet", "sousCategorie": "répond-à-côté", "label": "Ne se positionne pas", "labelTu": "Tu ne te positionnes pas : la question demande de dire si l’affiche illustre bien le texte ou non.", "pts": -0.25}, {"id": "q7_e4", "categorie": "contre-sens", "sousCategorie": "sur-interprétation", "label": "Interprétation erronée d’un élément de l’image", "labelTu": "Tu interprètes mal un élément de l’image (couleur, posture, regard…) qui modifie le sens de ton argument.", "pts": -0.25}]}, {"id": "Q8", "num": "8", "section": "grammaire", "bareme": 2, "enonce": "Relevez les expansions du nom « club » et indiquez la classe grammaticale de chacune.", "criteres": [{"id": "q8_c1", "label": "« d’officiers » relevé", "labelTu": "Tu relèves « d’officiers ».", "pts": 0.5, "competence": "c4-langue-04"}, {"id": "q8_c2", "label": "« d’officiers » : GN prépositionnel", "labelTu": "Tu identifies « d’officiers » comme un groupe nominal prépositionnel (ou complément du nom).", "pts": 0.5, "competence": "c4-langue-04"}, {"id": "q8_c3", "label": "Subordonnée relative relevée", "labelTu": "Tu relèves la subordonnée relative « qui compte parmi ses bienfaiteurs… ».", "pts": 0.5, "competence": "c4-langue-04"}, {"id": "q8_c4", "label": "Classe : subordonnée relative", "labelTu": "Tu identifies cette subordonnée comme une proposition subordonnée relative.", "pts": 0.5, "competence": "c4-langue-04"}], "erreurs": [{"id": "q8_e1", "categorie": "hors-sujet", "sousCategorie": "réponse-partielle-considérée-complète", "label": "Relevé sans classe ou classe sans relevé", "labelTu": "Tu relèves les expansions sans donner leur classe grammaticale, OU tu donnes la classe sans relever l’expansion.", "pts": -0.25}, {"id": "q8_e2", "categorie": "contre-sens", "sousCategorie": "confusion", "label": "Confond expansion et nom-noyau", "labelTu": "Tu confonds l’expansion avec le nom-noyau lui-même (« club »).", "pts": -0.25}]}, {"id": "Q9a", "num": "9a", "section": "grammaire", "bareme": 1, "enonce": "Recopier la phrase, mettre la subordonnée entre crochets, entourer le subordonnant.", "criteres": [{"id": "q9a_c1", "label": "Crochets correctement placés", "labelTu": "Tu places correctement les crochets autour de la subordonnée.", "pts": 0.5, "competence": "c4-langue-04"}, {"id": "q9a_c2", "label": "Subordonnant « que » entouré", "labelTu": "Tu entoures correctement le subordonnant « que ».", "pts": 0.5, "competence": "c4-langue-04"}], "erreurs": [{"id": "q9a_e1", "categorie": "contre-sens", "sousCategorie": "confusion", "label": "Subordonnant faux entouré", "labelTu": "Tu entoures « qui » ou un autre mot au lieu de « que » : ce n’est pas le bon subordonnant.", "pts": -0.25}]}, {"id": "Q9b", "num": "9b", "section": "grammaire", "bareme": 2, "enonce": "Préciser la fonction grammaticale de la subordonnée et mentionner une manipulation.", "criteres": [{"id": "q9b_c1", "label": "Fonction correcte (COD)", "labelTu": "Tu identifies la fonction de la subordonnée comme COD du verbe « compris ».", "pts": 1, "competence": "c4-langue-04"}, {"id": "q9b_c2", "label": "Manipulation décrite", "labelTu": "Tu décris une manipulation valide (pronominalisation, suppression, déplacement).", "pts": 1, "competence": "c4-langue-04"}], "erreurs": [{"id": "q9b_e1", "categorie": "contre-sens", "sousCategorie": "confusion", "label": "Fonction fausse (sujet ou COI)", "labelTu": "Tu identifies la subordonnée comme sujet ou COI : c’est en réalité un COD.", "pts": -0.25}, {"id": "q9b_e2", "categorie": "hors-sujet", "sousCategorie": "réponse-partielle-considérée-complète", "label": "Fonction sans manipulation", "labelTu": "Tu donnes la fonction sans décrire la manipulation qui le prouve.", "pts": -0.25}]}, {"id": "Q10a", "num": "10a", "section": "grammaire", "bareme": 1.5, "enonce": "Identifier et nommer les trois éléments qui composent « insupportable ».", "criteres": [{"id": "q10a_c1", "label": "Préfixe in- identifié", "labelTu": "Tu identifies le préfixe « in- ».", "pts": 0.5, "competence": "c4-langue-03"}, {"id": "q10a_c2", "label": "Radical -support- identifié", "labelTu": "Tu identifies le radical « -support- ».", "pts": 0.5, "competence": "c4-langue-03"}, {"id": "q10a_c3", "label": "Suffixe -able identifié", "labelTu": "Tu identifies le suffixe « -able ».", "pts": 0.5, "competence": "c4-langue-03"}], "erreurs": []}, {"id": "Q10b", "num": "10b", "section": "grammaire", "bareme": 1.5, "enonce": "Expliquer le sens du mot puis trouver un synonyme.", "criteres": [{"id": "q10b_c1", "label": "Sens correct donné", "labelTu": "Tu donnes le sens correct du mot « insupportable ».", "pts": 0.5, "competence": "c4-langue-03"}, {"id": "q10b_c2", "label": "Synonyme acceptable proposé", "labelTu": "Tu proposes un synonyme acceptable (intolérable, insoutenable…).", "pts": 1, "competence": "c4-langue-03"}], "erreurs": [{"id": "q10b_e1", "categorie": "contre-sens", "sousCategorie": "confusion", "label": "Synonyme inadapté au contexte", "labelTu": "Tu proposes un synonyme qui ne correspond pas au sens du mot dans le contexte.", "pts": -0.25}, {"id": "q10b_e2", "categorie": "hors-sujet", "sousCategorie": "réponse-partielle-considérée-complète", "label": "Sens OU synonyme, pas les deux", "labelTu": "Tu donnes seulement le sens OU seulement le synonyme : la question demande les deux.", "pts": -0.25}]}]}];
/* etude_dugain.html, repris tel quel : le malus des réponses non rédigées (totalScore) et le plafond DNB 2026 de la langue (simulationDnb) */
const ET_NR_DEFAUT = [{ nombre: 2, malus: 1 }, { nombre: 3, malus: 2 }];
const ET_PLAFOND_DEFAUT = [{ fautes: 10, sur20: 14 }, { fautes: 20, sur20: 10 }];
/* [C20-étude 1.6.0-RU] le brevet strict : la règle officielle des réponses non rédigées (corrigés nationaux du DNB, 2020 à 2025 : « On enlèvera 1 point pour une ou deux réponses
   non rédigées, 2 points au-delà de deux ») ; la valorisation (« à hauteur de 1 point par question dans la limite de 4 points au total ») */
const ET_NR_BREVET = [{ nombre: 1, malus: 1 }, { nombre: 3, malus: 2 }], ET_VALO_PAR_QUESTION = 1, ET_VALO_PAR_COPIE = 4;
function etMode(cfg) { const e = ((cfg || (typeof SUJET === "object" && SUJET) || {}).etude) || {}; return e.mode === "cc" ? "cc" : "brevet"; }   // un sujet sans mode : brevet strict

/* ── le modèle : une liste relue du hub passe par une seule fonction (objet ou tableau, places vides ignorées) ── */
function etListe(v) { return (Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : []).filter(x => x != null); }
function etQuestions(cfg) { const e = cfg && cfg.etude; return etListe(e && e.questions).map(q => Object.assign({}, q, { criteres: etListe(q.criteres), erreurs: etListe(q.erreurs) }, q.type === "reecriture" ? { modifs: etListe(q.modifs) } : {})); }
/* une question de réécriture (la Q10 du DNB blanc) : sur le modèle de reecriture.html — le texte d’origine, le texte attendu, les modifications {num, original, attendu,
   categorie, bareme} comme BB4E_MODIFS ; la note, comme computeReecritureNote : le barème moins les erreurs (une modification ratée coûte son barème ; une erreur de copie
   ou un mot en trop, erreurCopie.bareme, dans la limite d’erreurCopie.plafond). Sa correction dans la bande (la comparaison de l’appli de réécriture) : E3. */
function etReecriture(q) { return !!q && q.type === "reecriture"; }
function etTotal(cfg) { const e = cfg && cfg.etude; return e && typeof e.total === "number" ? e.total : etQuestions(cfg).reduce((s, q) => s + (+q.bareme || 0), 0); }
function etActif() { return typeof SUJET === "object" && !!SUJET && SUJET.genre === "etude" && etQuestions(SUJET).length > 0; }
const ET_ID_Q = /^[A-Za-z0-9_-]{1,24}$/;

/* ── « Vérifier » : chaque refus est une phrase, qui cite l'élément fautif ── */
function etValiderSujet(o, existants) {
  const V = mjpcValidation(12);
  if (!o || typeof o !== "object" || Array.isArray(o)) { V.exige(false, "La réponse doit être un sujet (un objet JSON entre accolades), pas une liste ni un texte."); return V; }
  if (o.format !== ET_FORMAT) V.exige(false, o.format === "mjpc-redaction-sujet/1" || Array.isArray(o.criteres) || Array.isArray(o.variantes) ? "C’est un sujet de rédaction : crée-le dans l’onglet « Rédaction »." : "« format » doit être « " + ET_FORMAT + " » : c’est le format d’un sujet d’étude de texte.");
  if ("published" in o) V.exige(false, "La réponse contient « published » : un sujet ne se publie pas en le collant. Retire ce champ.");
  V.exige(typeof o.id === "string" && RU_ID_OK.test(o.id), "« id » manque ou n’est pas un identifiant simple (lettres minuscules sans accent, chiffres, tirets : par exemple « dnb-blanc-decembre-3e »).");
  if (typeof o.id === "string" && existants && (existants[o.id] || Object.keys(existants).some(k => existants[k] && existants[k].config && existants[k].config.nomCourt === o.id))) V.exige(false, "Un sujet porte déjà l’identifiant « " + o.id + " » : change « id » dans la réponse (pour corriger ce sujet-là, ouvre « Préparer le sujet »).");
  V.exige(typeof o.titre === "string" && o.titre.trim(), "Il manque le titre du sujet (« titre »).");
  V.exige(typeof o.total === "number" && o.total > 0, "Il manque le total des points (« total », un nombre, par exemple 50).");
  if (!Array.isArray(o.questions) || !o.questions.length) { V.exige(false, "Il manque les questions (« questions », une liste)."); return V; }
  const ids = {}, nums = {}, cids = {}; let somme = 0;
  o.questions.forEach((q, i) => {
    if (!q || typeof q !== "object") { V.exige(false, "La question n° " + (i + 1) + " n’est pas un objet."); return; }
    const nom = "la question « " + (q.num || q.id || i + 1) + " »";
    V.exige(typeof q.id === "string" && ET_ID_Q.test(q.id) && !ids[q.id], "Chaque question doit avoir un « id » unique, sans espace ni accent (" + nom + ")."); ids[q.id] = 1;
    V.exige(typeof q.num === "string" && q.num.trim() && !nums[q.num], "Chaque question doit avoir son numéro « num », tel qu’écrit sur le sujet, et différent des autres (" + nom + ")."); nums[q.num] = 1;
    V.exige(typeof q.enonce === "string" && q.enonce.trim(), "Il manque l’énoncé de " + nom + " (« enonce »).");
    V.exige(typeof q.bareme === "number" && q.bareme > 0, "Il manque le barème de " + nom + " (« bareme », un nombre de points).");
    somme += +q.bareme || 0;
    if (q.corrige != null) V.exige(typeof q.corrige === "string", "« corrige » de " + nom + " doit être un texte : le corrigé de la question, que l’élève lira.");   // [C20-étude PA, 1.5.0] facultatif
    if (etReecriture(q)) {
      V.exige(typeof q.original === "string" && q.original.trim() && typeof q.attendu === "string" && q.attendu.trim(), nom[0].toUpperCase() + nom.slice(1) + " est une réécriture : il lui faut le texte d’origine (« original ») et le texte attendu (« attendu »).");
      if (!Array.isArray(q.modifs) || !q.modifs.length) { V.exige(false, nom[0].toUpperCase() + nom.slice(1) + " est une réécriture : il lui faut ses modifications (« modifs »)."); return; }
      let sm = 0; q.modifs.forEach((m, k) => { if (!m) return; const mn = "la modification " + (m.num || k + 1) + " de " + nom;
        V.exige(typeof m.original === "string" && m.original.trim() && typeof m.attendu === "string" && m.attendu.trim() && typeof m.categorie === "string" && m.categorie.trim(), "Il manque « original », « attendu » ou « categorie » à " + mn + ".");
        if (typeof m.original === "string" && typeof q.original === "string" && q.original.indexOf(m.original) < 0) V.exige(false, "« " + m.original + " » (" + mn + ") n’est pas dans le texte d’origine.");
        if (typeof m.attendu === "string" && typeof q.attendu === "string" && q.attendu.indexOf(m.attendu) < 0) V.exige(false, "« " + m.attendu + " » (" + mn + ") n’est pas dans le texte attendu.");
        V.exige(typeof m.bareme === "number" && m.bareme > 0, "Il manque les points de " + mn + " (« bareme », un nombre positif)."); sm += +m.bareme || 0; });
      if (typeof q.bareme === "number" && sm + 1e-9 < q.bareme) V.exige(false, "Les modifications de " + nom + " font " + sm + " points, et la question en vaut " + q.bareme + ".");
      if (q.erreurCopie != null) V.exige(q.erreurCopie && typeof q.erreurCopie.bareme === "number" && q.erreurCopie.bareme > 0 && (q.erreurCopie.plafond == null || (typeof q.erreurCopie.plafond === "number" && q.erreurCopie.plafond >= 0)), "« erreurCopie » de " + nom + " : { bareme (ce que coûte une erreur de copie ou un mot en trop), plafond (au plus combien de points) }.");
      return;
    }
    if (!Array.isArray(q.criteres) || !q.criteres.length) { V.exige(false, nom[0].toUpperCase() + nom.slice(1) + " n’a aucun critère (« criteres ») : un critère par point du barème."); return; }
    let sc = 0;
    q.criteres.forEach(c => { if (!c) return; const cn = "« " + (c.label || c.id || "?") + " »";
      V.exige(typeof c.id === "string" && ET_ID_Q.test(c.id) && !cids[c.id], "Chaque critère doit avoir un « id » unique dans le sujet (" + cn + ", " + nom + ")."); cids[c.id] = 1;
      V.exige(typeof c.label === "string" && c.label.trim() && typeof c.labelTu === "string" && c.labelTu.trim(), "Le critère " + cn + " de " + nom + " doit avoir « label » (pour toi) et « labelTu » (la phrase à l’élève, au tutoiement).");
      V.exige(typeof c.pts === "number" && c.pts > 0, "Le critère " + cn + " de " + nom + " n’a pas de points (« pts », un nombre positif)."); sc += +c.pts || 0; });
    if (typeof q.bareme === "number" && sc + 1e-9 < q.bareme) V.exige(false, "Les critères de " + nom + " font " + sc + " points, et la question en vaut " + q.bareme + " : elle ne pourrait jamais avoir tous ses points.");
    if (q.erreurs != null && !Array.isArray(q.erreurs)) V.exige(false, "« erreurs » de " + nom + " doit être une liste.");
    (Array.isArray(q.erreurs) ? q.erreurs : []).forEach(e => { if (!e) return; const en = "« " + (e.label || e.id || "?") + " »";
      V.exige(typeof e.id === "string" && ET_ID_Q.test(e.id) && !cids[e.id], "Chaque erreur doit avoir un « id » unique dans le sujet (" + en + ", " + nom + ")."); cids[e.id] = 1;
      V.exige(typeof e.label === "string" && e.label.trim() && typeof e.labelTu === "string" && e.labelTu.trim(), "L’erreur " + en + " de " + nom + " doit avoir « label » et « labelTu ».");
      V.exige(typeof e.pts === "number" && e.pts < 0, "L’erreur " + en + " de " + nom + " doit retirer des points (« pts », un nombre négatif, par exemple -0.25).");
      if (e.maxFois != null) V.exige(Number.isInteger(e.maxFois) && e.maxFois >= 1, "« maxFois » de l’erreur " + en + " doit être un nombre entier (combien de fois elle peut compter)."); });
  });
  if (typeof o.total === "number" && Math.abs(somme - o.total) > 1e-9) V.exige(false, "Les barèmes des questions font " + somme + " points, et le total est " + o.total + " : la somme des barèmes doit faire le total.");
  if (o.nonRedigees != null) V.exige(Array.isArray(o.nonRedigees) && o.nonRedigees.every(x => x && Number.isInteger(x.nombre) && typeof x.malus === "number"), "« nonRedigees » doit être une liste de { nombre, malus } (à partir de combien de réponses non rédigées, combien de points en moins).");
  if (o.plafondLangue != null) V.exige(Array.isArray(o.plafondLangue) && o.plafondLangue.every(x => x && Number.isInteger(x.fautes) && typeof x.sur20 === "number"), "« plafondLangue » doit être une liste de { fautes, sur20 } (à partir de combien de fautes, la note plafonnée sur 20).");
  return V;
}
/* la forme rangée au hub : config.genre = "etude", config.etude = le sujet d'étude ; config.total et config.titre comme une rédaction */
function etRanger(o) {
  const e = { format: ET_FORMAT, total: o.total, questions: JSON.parse(JSON.stringify(o.questions)), nonRedigees: o.nonRedigees || ET_NR_DEFAUT, plafondLangue: o.plafondLangue || ET_PLAFOND_DEFAUT };
  if (o.oeuvre) e.oeuvre = o.oeuvre; if (o.texte) e.texte = o.texte;
  const c = { genre: "etude", id: o.id, titre: o.titre, total: o.total, etude: e }; if (o.niveau) c.niveau = o.niveau;
  return c;
}

/* ── ＋ Nouvelle étude de texte : la même fenêtre que « Nouvelle rédaction », ses mots et son prompt ── */
const ET_NV_TEXTES = { titre: "＋ Nouvelle étude de texte", aide: "Colle ici la réponse de Claude (le JSON du sujet, préparé avec le « prompt étude de texte »), ou prends un sujet prêt. « Vérifier » dit en clair ce qui ne va pas ; « Créer » range le sujet au site, « à relire » question par question.", classe: "La classe de cette étude de texte" };
function etNouveauMode(etude) {
  const m = document.getElementById("modalNouveau"); if (!m) return; const h = m.querySelector("h2"), p = m.querySelector("h2 + p"), lab = m.querySelector("label[for=ruNvClasse]");
  if (!m.dataset.etAvant) m.dataset.etAvant = JSON.stringify({ titre: h.textContent, aide: p.textContent, classe: lab ? lab.textContent : "" });
  const T = etude ? ET_NV_TEXTES : JSON.parse(m.dataset.etAvant);
  h.textContent = T.titre; p.textContent = T.aide; if (lab) lab.textContent = T.classe;
  let z = document.getElementById("etNvPrets");
  if (etude && !z) { z = document.createElement("div"); z.id = "etNvPrets"; z.className = "et-prets";
    z.innerHTML = '<span>Un sujet prêt :</span>' + ET_SUJETS_PRETS.map((s, i) => '<button type="button" class="et-pret" data-i="' + i + '" title="Met dans la case le JSON de ce sujet, tel qu’il est rangé dans l’appli ; puis « Vérifier » et « Créer ». Tu pourras tout changer dans « Préparer le sujet ».">' + escapeHtml(s.titre) + " · sur " + s.total + "</button>").join("");
    z.onclick = ev => { const b = ev.target.closest("button[data-i]"); if (!b) return; const t = document.getElementById("ruNvColler"); t.value = JSON.stringify(ET_SUJETS_PRETS[+b.dataset.i], null, 1); document.getElementById("ruNvMsg").innerHTML = ""; document.getElementById("ruNvInv").innerHTML = ""; document.getElementById("ruNvCreer").disabled = true; t.focus(); };
    document.getElementById("ruNvColler").insertAdjacentElement("beforebegin", z); }
  if (z) z.hidden = !etude;
  const pr = document.getElementById("ruNvPrompt"); if (pr) pr.title = etude ? "Copie le « prompt étude de texte », à coller dans une conversation avec Claude : il cadre d’abord le sujet avec toi (le texte, les questions, ton barème), un point à la fois ; quand tu lui écris « produis le JSON », il donne le JSON, à coller ici, puis « Vérifier ». Rien n’est écrit au site." : (pr.dataset.etTitre || pr.title);
  if (pr && !pr.dataset.etTitre && !etude) pr.dataset.etTitre = pr.title;
}
function etVerifierNouveau() {
  const msg = document.getElementById("ruNvMsg"), inv = document.getElementById("ruNvInv"), b = document.getElementById("ruNvCreer");
  RU.nouveau = null; inv.innerHTML = ""; b.disabled = true;
  const t = String(document.getElementById("ruNvColler").value || "").trim().replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
  if (!t) { msg.className = "ru-msg ko"; msg.textContent = RU_SUJET_MSG_VIDE; return Promise.resolve(false); }
  let o; try { o = JSON.parse(t); } catch (e) { msg.className = "ru-msg ko"; msg.innerHTML = "Je ne peux pas lire cette réponse : elle est incomplète ou mal fermée (" + escapeHtml(String(e.message)) + "). Demande à l’IA de redonner le résultat en entier, sans rien autour."; return Promise.resolve(false); }
  msg.className = "ru-msg"; msg.textContent = "Vérification…";
  return ruLire(["redactions"]).then(ex => {
    const V = etValiderSujet(o, ex || {});
    if (!V.ok()) { msg.className = "ru-msg ko"; msg.innerHTML = "Je ne peux pas utiliser cette réponse :<ul>" + V.motifs().map(x => "<li>" + escapeHtml(x) + "</li>").join("") + "</ul>"; return false; }
    const c = etRanger(o); RU.nouveau = c; const Q = etQuestions(c), nc = Q.reduce((s, q) => s + q.criteres.length, 0), ne = Q.reduce((s, q) => s + q.erreurs.length, 0), QR = Q.filter(etReecriture), nm = QR.reduce((s, q) => s + q.modifs.length, 0), pl = (n, m) => n + " " + m + (n > 1 ? "s" : "");
    msg.className = "ru-msg ok"; msg.textContent = "Réponse comprise. Voici le sujet qu’elle apporte.";
    inv.innerHTML = `<p><strong>${escapeHtml(c.titre)}</strong> — ${escapeHtml(c.niveau || "")} · sur ${c.total}</p><ul>` + Q.map(q => `<li>${escapeHtml(q.num)} — ${q.bareme} pt${q.bareme > 1 ? "s" : ""} : ${etReecriture(q) ? "réécriture, " + pl(q.modifs.length, "modification") : pl(q.criteres.length, "critère")}${q.erreurs.length ? " · " + q.erreurs.length + " erreur" + (q.erreurs.length > 1 ? "s" : "") + " typée" + (q.erreurs.length > 1 ? "s" : "") : ""}</li>`).join("") + "</ul>" +
      `<p>${Q.length} questions, ${pl(nc, "critère")}, ${pl(ne, "erreur typée").replace("erreurs typée", "erreurs typées")}${QR.length ? ", " + pl(QR.length, "réécriture") + " (" + pl(nm, "modification") + ")" : ""}. À la création, le sujet arrive « à relire » : tu le relis question par question dans « Préparer le sujet » (« ✓ Je valide cette question »).</p>`;
    const sc = document.getElementById("ruNvClasse"); sc.innerHTML = '<option value="">— la classe —</option>' + ruClassesProposees().map(k => `<option value="${escapeAttr(k)}">${escapeHtml(ruNomClasse(k))}</option>`).join(""); document.getElementById("ruNvClasseZone").hidden = false;
    b.disabled = false; b.title = "Créer cette étude de texte au site pour la classe choisie"; return true;
  }, () => { msg.className = "ru-msg ko"; msg.textContent = "Le site ne répond pas : la vérification n’a pas pu lire les sujets. Réessaie dans un instant."; return false; });
}

/* ── le prompt étude de texte (sur le modèle du prompt rédaction, point 11) : la tâche, le cadrage du canon, le format que « Vérifier » accepte ── */
const ET_PROMPT_TACHE = "# LE PROMPT ÉTUDE DE TEXTE — un sujet d'étude de texte pour l'app « Rédaction et étude de texte » de MJPC\n\n## CE QUE TU FAIS, ET POUR QUI\n\nTu travailles avec Paul, professeur de français au collège. Il fait passer des **études de texte** (un texte, parfois une image, des questions de compréhension et de grammaire, comme au brevet) et il corrige les copies avec l'app. L'app a besoin du **sujet** que tu écris maintenant : pour chaque question, son numéro tel qu'il est écrit sur le sujet, son énoncé, son barème, ses **critères** (ce qu'il faut trouver ; un critère par point du barème) et ses **erreurs typées** (contre-sens, hors-sujet…, qui retirent des points).\n\n**Chaque « labelTu » sera lu par un élève de 11 à 15 ans, sous le nom de son professeur** : une phrase de Paul, juste, précise, au tutoiement (« Tu identifies… », « Tu relèves… »).\n\n**La règle qui prime sur toutes les autres : tu n'inventes rien sur le sujet.** Les attentes viennent du sujet, du texte et du barème-corrigé que Paul te donne ; si une attente n'est pas claire (une question dont le corrigé ne correspond pas, un barème qui ne tombe pas juste), tu poses la question **avant** d'écrire le JSON, tu ne la devines pas.\n\n**Le modèle** : l'étude de texte Dugain (brevet blanc 3e, *La Chambre des officiers*, 13 questions sur 40). Imite sa précision : un critère court pour Paul (« label »), une phrase à l'élève (« labelTu »), des points par critère.";
const ET_PROMPT_FORMAT = "## 1 · LE FICHIER\n\n```json\n{\n  \"format\": \"mjpc-etude-sujet/1\",\n  \"id\": \"dnb-blanc-decembre-3e\",\n  \"titre\": \"DNB blanc de décembre — Étude de texte\",\n  \"niveau\": \"3e\",\n  \"total\": 50,\n  \"oeuvre\": \"Auteur, Titre (année)\",\n  \"questions\": [\n    { \"id\": \"Q2\", \"num\": \"2\", \"section\": \"comprehension\", \"bareme\": 4,\n      \"enonce\": \"L'énoncé de la question, tel que distribué.\",\n      \"corrige\": \"Le corrigé de la question : ce qu'il fallait répondre.\",\n      \"criteres\": [\n        { \"id\": \"q2_c1\", \"label\": \"Premier élément identifié\", \"labelTu\": \"Tu identifies …\", \"pts\": 1 },\n        { \"id\": \"q2_c2\", \"label\": \"…\", \"labelTu\": \"Tu …\", \"pts\": 1 }\n      ],\n      \"erreurs\": [\n        { \"id\": \"q2_e1\", \"categorie\": \"contre-sens\", \"sousCategorie\": \"confusion\", \"label\": \"…\", \"labelTu\": \"Tu … : c’est …\", \"pts\": -0.25 }\n      ] }\n  ],\n  \"nonRedigees\": [ { \"nombre\": 2, \"malus\": 1 }, { \"nombre\": 3, \"malus\": 2 } ],\n  \"plafondLangue\": [ { \"fautes\": 10, \"sur20\": 14 }, { \"fautes\": 20, \"sur20\": 10 } ]\n}\n```\n\n- `format` : toujours `\"mjpc-etude-sujet/1\"`.\n- `id` : l'identifiant du sujet — lettres minuscules sans accent, chiffres, tirets, 2 à 61 signes. Il doit être **nouveau**.\n- `titre`, `niveau` (`6e`, `5e`, `4e`, `3e`), `total` : la note sur combien ; **la somme des barèmes des questions fait le total**.\n- `questions` : dans l'ordre du sujet. `num` est le numéro **tel qu'il est écrit sur le sujet** (`1a`, `1b`, `2`, `4a`…) : c'est lui que l'élève écrit en marge. `id` : `Q` suivi du numéro (`Q1a`). `section` : `comprehension` ou `grammaire`.\n- `criteres` : **un critère par point du barème** (« 2 points par élément : identification + réaction » → deux critères d'un point par élément). Les points des critères font au moins le barème de la question (s'ils font plus, la note de la question s'arrête à son barème). Les `id` des critères et des erreurs sont uniques dans tout le sujet.\n- `erreurs` : des points en moins (`pts` négatif). `maxFois` (facultatif) : combien de fois une même erreur peut compter (« −0,5 par erreur de copie, dans la limite de 2 points » → `\"pts\": -0.5, \"maxFois\": 4`). Une question sans erreur typée : `[]`.\n- **Une question de réécriture** (« Réécrivez le passage en remplaçant… ») n'a pas de critères : `\"type\": \"reecriture\"`, `\"original\"` (le texte à réécrire), `\"attendu\"` (le corrigé), `\"modifs\"` : une entrée par transformation, `{ \"num\": 1, \"original\": \"Il\", \"attendu\": \"Elles\", \"categorie\": \"Pronom sujet (féminin pluriel)\", \"bareme\": 1 }` (chaque `original` est dans le texte d'origine, chaque `attendu` dans le corrigé), et `\"erreurCopie\": { \"bareme\": 0.5, \"plafond\": 2 }` (une erreur de copie ou un mot en trop, et au plus combien de points) ; `\"criteres\": []`.\n- `corrige` : **le corrigé de chaque question**, y compris la réécriture : ce qu'il fallait répondre, en quelques phrases, tiré du corrigé officiel ou de celui du professeur. L'élève le lira dans son fichier d'autocorrection, après avoir corrigé sa copie. Tu ne l'inventes pas : si Paul ne t'a pas donné de corrigé pour une question, demande-le avant d'écrire le JSON.\n- `nonRedigees` et `plafondLangue` : laisse ceux du modèle, sauf si Paul te dit autre chose (réponses non rédigées : 2 → −1 point, 3 et plus → −2 ; langue et lisibilité : 10 fautes et plus → note plafonnée à 14 sur 20, 20 et plus → 10 sur 20).\n- `published` : **jamais**.\n\nQuand Paul écrit « produis le JSON », tu donnes **le JSON seul**, en entier, dans un bloc.";
function etPrompt() { return mjpcPromptComposer({ presentation: { breve: true }, directives: ET_PROMPT_TACHE, format: ET_PROMPT_FORMAT }); }
function etPromptCopier() {
  const t = etPrompt(), dit = () => ruPromptSujetMsg(true, "Le prompt étude de texte est copié (" + t.length + " signes) : colle-le dans une conversation avec Claude. Quand il te donne le JSON, colle-le ici, puis « Vérifier ».");
  const ancien = () => { let ok = false; try { const a = document.createElement("textarea"); a.value = t; a.setAttribute("readonly", ""); a.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0"; document.body.appendChild(a); a.select(); ok = document.execCommand("copy"); document.body.removeChild(a); } catch (e) { ok = false; } return ok; };
  const refus = () => { ruPromptSujetMsg(false, "Ton navigateur refuse la copie : le prompt est ci-dessous, déjà sélectionné ; copie-le (Ctrl + C)."); const z = document.getElementById("ruNvInv"); if (z) { z.innerHTML = '<textarea id="ruNvPromptTexte" readonly rows="8" style="width:100%;font-family:monospace;font-size:0.85em" title="Le prompt, à copier à la main (Ctrl + C)."></textarea>'; const a = document.getElementById("ruNvPromptTexte"); a.value = t; a.focus(); a.select(); } };
  const fin = ok => { if (ok) dit(); else refus(); return ok; };
  if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) return navigator.clipboard.writeText(t).then(() => fin(true), () => fin(ancien()));
  return Promise.resolve(fin(ancien()));
}

/* ── ✏️ le genre : un sujet d'avant devient une étude sans rien perdre (notes du 09/12, 261, 266) ──
   Seuls config/genre et config/etude s'écrivent : les pages, les élèves des pages, les photos (mjpc_scans, dans ce navigateur), les recopies et la grille
   de la rédaction restent tels quels. Revenir à « Rédaction » garde les questions dans le sujet. */
function etCrayonPreparer(n) {
  const z = document.getElementById("ruCrGenreZone"); if (!z) return; const c = (n && n.config) || {};
  const g = document.getElementById("ruCrGenre"), mz = document.getElementById("ruCrModeleZone"), md = document.getElementById("ruCrModele"), note = document.getElementById("ruCrGenreNote");
  const a = etQuestions(c).length, h2 = document.querySelector("#modalCrayon h2"); if (h2) { if (!h2.dataset.etAvant) h2.dataset.etAvant = h2.textContent; h2.textContent = c.genre === "etude" ? "✏️ L’étude de texte" : h2.dataset.etAvant; }
  md.innerHTML = (a ? '<option value="garder">les questions déjà dans ce sujet (' + a + ")</option>" : "") + ET_SUJETS_PRETS.map((s, i) => '<option value="' + i + '">' + escapeHtml(s.titre) + " · " + s.questions.length + " questions · sur " + s.total + "</option>").join("");
  g.value = c.genre === "etude" ? "etude" : "redaction"; if (typeof etCrayonTitres === "function") etCrayonTitres(c.genre === "etude");   // [C20-étude N4] le titre et la classe d’une étude
  const dire = () => { const e = g.value === "etude"; mz.hidden = !e; mz.style.display = e ? "block" : "none"; note.className = "ru-msg ok";
    note.textContent = e && c.genre !== "etude" ? "Ce sujet passera dans l’onglet « Étude de texte », avec les questions choisies. Ses pages, ses élèves, les photos et les recopies restent tels quels ; sa grille de rédaction reste rangée dans le sujet." : !e && c.genre === "etude" ? "Ce sujet repassera dans l’onglet « Rédaction » ; ses questions restent rangées dans le sujet." : ""; };
  g.onchange = dire; md.onchange = dire; z.hidden = false; dire();
}
function etCrayonEcrire(id, n) {
  const g = document.getElementById("ruCrGenre"); if (!g || !n || !n.config) return [];
  const c = n.config, veut = g.value, P = [];
  if (veut === "etude") {
    const m = document.getElementById("ruCrModele").value;
    if (m !== "garder" && ET_SUJETS_PRETS[+m]) { const e = etRanger(ET_SUJETS_PRETS[+m]).etude; e.depuis = ET_SUJETS_PRETS[+m].id; P.push(ruEcrire(["redactions", id, "config", "etude"], e, "les questions de l’étude de texte")); }
    if (c.genre !== "etude") P.push(ruEcrire(["redactions", id, "config", "genre"], "etude", "le genre : étude de texte"));
  } else if (c.genre === "etude") P.push(ruEcrire(["redactions", id, "config", "genre"], "redaction", "le genre : rédaction"));
  return P;
}

/* ── « Préparer le sujet » d'une étude : une question par écran ; corriger dans la case ; « ✓ Je valide cette question » (point 11) ──
   Au hub : /redactions/<id>/validations/q~<id de la question> = { le, par: "question" } ; une correction réécrit la liste des questions (jamais une question par son rang). */
function etCleQ(qid) { return "q~" + qid; }
/* le « ? » de chaque écran de l'étude (un « ? » d'aide par écran) */
function etAides() {
  if (typeof RU_AIDES !== "object" || !RU_AIDES || RU_AIDES.preparerEtude) return;
  RU_AIDES.preparerEtude = { ou: "Préparer le sujet — étude de texte", l: [["une case", "corriger l’énoncé, un critère, une erreur ou des points : en sortant de la case, c’est enregistré au site"], ["« ✓ Je valide cette question »", "tu as lu l’énoncé, les critères, le corrigé et les erreurs de la question"], ["la case « Corrigé »", "ce qu’il fallait répondre : l’élève le lit dans son fichier d’autocorrection, seulement si la question est validée ; case vide : il ne voit que ses critères"], ["« Mode de correction : »", "« Brevet strict » : comme au brevet (1 ou 2 réponses non rédigées : −1 ; plus de 2 : −2 ; le plafond de la langue s’applique à la note) ; « Contrôle continu » : la règle du sujet pour les réponses non rédigées, le plafond seulement montré à l’élève, avec la note du brevet à côté ; un clic enregistre au site, les notes de toutes les copies du sujet suivent ; la ligne sous la barre dit ce que fait le mode choisi"], ["« 🤖 Corrigés : prompt pour l’IA »", "télécharge un fichier pour l’IA : le sujet et une consigne ; donne-le à l’IA avec ton barème corrigé, elle rend les corrigés"], ["« 📥 Importer les corrigés de l’IA »", "remplit les cases « Corrigé » ; un fichier qui porte une seule erreur est refusé en entier ; une question dont le corrigé change redevient à valider"], ["à gauche", "les questions : ✓ validée, ○ à relire ; clic pour y aller"], ["« … pts pour un barème de … »", "les points des critères, contre le barème : la note de la question s’arrête à son barème"]] };
  if (RU_AIDES.recopie && Array.isArray(RU_AIDES.recopie.l)) RU_AIDES.recopie.l = RU_AIDES.recopie.l.concat([["« Réponse à la question » (étude de texte)", "clic sur un numéro : la réponse à cette question commence à la ligne en cours ; un second clic sur la même ligne : ce n’est plus un début ; « ✓ Garder les débuts proposés » : les numéros recopiés en tête de ligne (ronds en pointillé) deviennent les débuts"], ["un second numéro sur une ligne qui commence une réponse", "une réponse commune, « 4a + 4b », corrigée pour les deux questions"], ["le numéro d’une question déjà commencée ailleurs", "« Déplacer le début » ou « Ajouter une suite » : la suite part à l’IA et paraît dans la bande avec le reste de la réponse"], ["double clic sur un mot de la ligne, puis le numéro", "la réponse commence à ce mot, au milieu de la ligne (« › » sur le rond)"]]);
}
function etPreparer() {
  etAides(); ruEcran("ruPrep"); aidePoser("preparerEtude"); document.title = "Préparer — " + (SUJET.titre || "");
  document.getElementById("ruPrepTitre").textContent = "Préparer le sujet — " + (SUJET.titre || "");
  const sh = document.querySelector("#ruPrep .subhead"); if (sh) sh.textContent = "Une question par écran : lis, corrige dans la case, puis valide. Rien ne part sur une fiche sans avoir été lu.";
  document.getElementById("ruPrepPrec").onclick = () => { RU.prep.k--; etPrepRendre(); };
  document.getElementById("ruPrepSuiv").onclick = () => { RU.prep.k++; etPrepRendre(); };
  document.getElementById("ruPrepValider").onclick = etPrepValider;
  etModeBoutons();   // [1.6.0] « Mode de correction : » Brevet strict / Contrôle continu, et la ligne qui dit ce que fait le mode choisi
  coBoutons();   // [C20-étude PA, 1.5.0] « 🤖 Corrigés : prompt pour l'IA » et « 📥 Importer les corrigés de l'IA »
  ruChargerValidations().then(() => { RU.prep = RU.prep || { k: 0 }; etPrepRendre(); });
}
/* ══ [C20-étude 1.6.0-RU, mandat du 31/12/2026] LE MODE DE CORRECTION DU SUJET : SUJET.etude.mode, « brevet » (par défaut, aussi quand le champ manque) ou « cc ».
   La trame du sujet (config/etude/mode), jamais une copie. Qui l'écrit : etModeChoisir (les deux boutons de « Préparer le sujet »), et lui seul. Qui le lit : etMode, donc
   etContexteBloc et etBilanDonnees (la note), paCopie (le fichier de l'élève). Le bouton ne se dit choisi qu'après la réponse du site, relue. ══ */
function etNrPhrase(regle) {   // « 1 ou 2 réponses non rédigées : −1 point ; plus de 2 : −2. » : la règle telle qu'elle compte (malusNonRedigees : le plus grand malus atteint)
  const P = etListe(regle).filter(r => r && r.nombre >= 1).sort((a, b) => a.nombre - b.nombre), S = []; if (!P.length) return "Les réponses non rédigées ne coûtent rien.";
  if (P[0].nombre > 1) S.push([1, P[0].nombre - 1, 0]); P.forEach((r, i) => S.push([r.nombre, i + 1 < P.length ? P[i + 1].nombre - 1 : Infinity, r.malus]));
  let dit = false; const pts = m => { if (!m) return "0"; const t = "−" + etPts(m) + (dit ? "" : " point" + (m > 1 ? "s" : "")); dit = true; return t; };
  return S.map(([a, b, m], i) => (b === Infinity ? (a === 1 ? "1 ou plus" : "plus de " + (a - 1)) : a === b ? String(a) : b === a + 1 ? a + " ou " + b : a + " à " + b) + (i === 0 ? " réponse" + (b > 1 ? "s" : "") + " non rédigée" + (b > 1 ? "s" : "") : "") + " : " + pts(m)).join(" ; ") + ".";
}
function etModeTexte(m) { const e = SUJET.etude || {}, valo = " La valorisation : jusqu’à +" + ET_VALO_PAR_QUESTION + " par question, +" + ET_VALO_PAR_COPIE + " en tout.";
  return m === "cc" ? "<b>Contrôle continu</b> : plus souple. " + escapeHtml(etNrPhrase(etListe(e.nonRedigees).length ? etListe(e.nonRedigees) : ET_NR_DEFAUT)) + " Le plafond de la langue est seulement montré à l’élève, à côté de sa note." + valo
    : "<b>Brevet strict</b> : comme au brevet. " + escapeHtml(etNrPhrase(ET_NR_BREVET)) + " Le plafond de la langue s’applique à la note." + valo; }
function etModeBoutons() {
  const tb = document.querySelector("#ruPrep .toolbar"); if (!tb) return;
  if (!document.getElementById("etModeZone")) { const z = document.createElement("span"); z.id = "etModeZone"; z.innerHTML = '<span class="sep"></span><span class="et-mode"><span class="et-mode-t">Mode de correction :</span><button id="etModeBrevet" data-mode="brevet"></button><button id="etModeCc" data-mode="cc"></button></span>';
    tb.appendChild(z); const l = document.createElement("div"); l.id = "etModeLigne"; l.className = "et-mode-ligne"; tb.insertAdjacentElement("afterend", l);
    z.querySelectorAll("button[data-mode]").forEach(b => { b.onclick = () => etModeChoisir(b.dataset.mode); }); }
  etModeRendre();
}
function etModeRendre(enCours) {
  const m = etMode(SUJET), B = { brevet: ["Brevet strict", "Corriger comme au brevet : " + etNrPhrase(ET_NR_BREVET) + " Le plafond de la langue s’applique à la note de chaque copie. Un clic enregistre le mode au site ; les notes de toutes les copies de ce sujet le suivent aussitôt, et le fichier de chaque élève le dit."], cc: ["Contrôle continu", "Corriger plus souplement : les réponses non rédigées suivent la règle du sujet, et le plafond de la langue est seulement montré à l’élève, avec la note qu’il aurait eue au brevet à côté. Un clic enregistre le mode au site ; les notes de toutes les copies de ce sujet le suivent aussitôt, et le fichier de chaque élève le dit."] };
  Object.keys(B).forEach(c => { const b = document.getElementById(c === "brevet" ? "etModeBrevet" : "etModeCc"); if (!b) return; b.textContent = (c === m ? "● " : "○ ") + B[c][0]; b.classList.toggle("on", c === m); b.disabled = !!enCours; b.setAttribute("aria-pressed", c === m ? "true" : "false");
    b.title = enCours ? "Grisé : le mode s’enregistre au site…" : (c === m ? "Le mode de ce sujet. " : "") + B[c][1]; });
  const l = document.getElementById("etModeLigne"); if (l) { l.innerHTML = etModeTexte(m) + (enCours ? ' <span class="et-mode-etat">Enregistrement…</span>' : ""); l.title = "Ce que fait le mode choisi, avec les chiffres de ce sujet. Il vaut pour toutes ses copies, dans toutes les classes."; }
}
function etModeChoisir(m) {
  if (m !== "cc" && m !== "brevet") return Promise.resolve(false); if (etMode(SUJET) === m) return Promise.resolve(true);
  const ch = ["redactions", RU.id, "config", "etude", "mode"], le = new Date().toISOString(); etModeRendre(true);
  return ruEcrire(ch, m, "le mode de correction").then(i => { if (i.etat !== MJPC_ISSUE.ACCEPTEE) throw new Error(i.etat === MJPC_ISSUE.REFUSEE ? "le site a refusé l’enregistrement" : "le site ne répond pas"); return ruLire(ch); })
    .then(lu => { if (lu !== m) throw new Error("relu au site, le mode n’est pas celui que tu viens de choisir");
      SUJET.etude = SUJET.etude || {}; SUJET.etude.mode = m; SUJET.modifieLe = le; ruEcrire(["redactions", RU.id, "config", "modifieLe"], le, "l'heure du sujet"); etModeRendre(); return true; })
    .catch(e => { etModeRendre(); toast("⚠ Le mode n’a pas changé : " + String((e && e.message) || e) + ". Clique de nouveau."); return false; });
}
function etPrepRendre() {
  const Q = etQuestions(SUJET); if (!Q.length) return; const k = Math.max(0, Math.min(RU.prep.k, Q.length - 1)); RU.prep.k = k; const q = Q[k];
  const nv = Q.filter(x => RU_VALID[etCleQ(x.id)]).length;
  document.getElementById("ruPrepCompteur").textContent = nv + " question" + (nv > 1 ? "s" : "") + " validée" + (nv > 1 ? "s" : "") + " sur " + Q.length;
  document.getElementById("ruPrepNav").innerHTML = Q.map((x, i) => { const ok = !!RU_VALID[etCleQ(x.id)];
    return (i === 0 || Q[i - 1].section !== x.section ? `<div class="ru-prep-cr">${x.section === "grammaire" ? "Grammaire et compétences linguistiques" : "Compréhension et interprétation"}</div>` : "") +
      `<button class="ru-prep-i${i === k ? " cour" : ""}${ok ? " ok" : ""}" data-k="${i}" title="${ok ? "Validée" : "À relire"}">${ok ? "✓ " : "○ "}Question ${escapeHtml(x.num)} · ${x.bareme} pt${x.bareme > 1 ? "s" : ""}</button>`; }).join("");
  document.querySelectorAll("#ruPrepNav button[data-k]").forEach(b => { b.onclick = () => { RU.prep.k = +b.dataset.k; etPrepRendre(); }; });
  const champ = (cle, v, titre, grand) => grand ? `<textarea class="ru-case et-case" data-cle="${cle}" rows="2" title="${escapeAttr(titre)}">${escapeHtml(v == null ? "" : String(v))}</textarea>` : `<input class="et-case et-pts" data-cle="${cle}" type="number" step="0.25" value="${escapeAttr(v == null ? "" : String(v))}" title="${escapeAttr(titre)}">`;
  const sc = etReecriture(q) ? q.modifs.reduce((s, m) => s + (+m.bareme || 0), 0) : q.criteres.reduce((s, c) => s + (+c.pts || 0), 0);
  let h = `<div class="ru-prep-tete"><div class="ru-prep-crit">Question ${escapeHtml(q.num)} — barème ${champ("bareme", q.bareme, "Le barème de la question : sa note s’arrête là.")}</div><h2>Question ${escapeHtml(q.num)}</h2></div>
    <label>L’énoncé</label>${champ("enonce", q.enonce, "L’énoncé de la question, tel que distribué : en sortant de la case, il est enregistré au site.", true)}
    ${etReecriture(q) ? etPrepReecriture(q, sc, champ) : `<h3 class="et-h3">Les critères <span class="et-somme${sc + 1e-9 < q.bareme ? " ko" : ""}" title="Les points des critères, contre le barème : la note de la question s’arrête à son barème.">${sc} pt${sc > 1 ? "s" : ""} pour un barème de ${q.bareme}</span></h3>` +
    q.criteres.map((c, i) => `<div class="et-ligne"><div class="et-l-g"><label>Pour toi</label>${champ("criteres." + i + ".label", c.label, "Le critère, pour toi.", true)}<label>Pour l’élève</label>${champ("criteres." + i + ".labelTu", c.labelTu, "La phrase que l’élève lira, au tutoiement.", true)}</div><div class="et-l-d"><label>Points</label>${champ("criteres." + i + ".pts", c.pts, "Les points de ce critère.")}</div></div>`).join("") +
    `<h3 class="et-h3">Corrigé</h3>${champ("corrige", q.corrige, ET_CORRIGE_TIP, true)}` +
    `<h3 class="et-h3">Les erreurs typées</h3>` + (q.erreurs.length ? q.erreurs.map((e, i) => `<div class="et-ligne"><div class="et-l-g"><label>Pour toi</label>${champ("erreurs." + i + ".label", e.label, "L’erreur, pour toi.", true)}<label>Pour l’élève</label>${champ("erreurs." + i + ".labelTu", e.labelTu, "La phrase que l’élève lira, au tutoiement.", true)}</div><div class="et-l-d"><label>Points</label>${champ("erreurs." + i + ".pts", e.pts, "Les points retirés (un nombre négatif).")}${e.maxFois != null ? `<label>Au plus</label>${champ("erreurs." + i + ".maxFois", e.maxFois, "Combien de fois cette erreur peut compter.")}` : ""}</div></div>`).join("") : `<p class="ru-aide">Aucune erreur typée pour cette question.</p>`)}`;
  /* [C20-nuit N2, E3] la compétence de chaque critère (la taxonomie de l'appli, sa phrase pour l'élève) et le texte support, tels qu'ils partent à l'IA et aux fiches ; à lire seulement */
  { const T = typeof ST === "object" && ST && ST.taxo; if (!T && typeof stTaxo === "function") { stTaxo().then(() => { if (document.getElementById("ruPrepCorps")) etPrepRendre(); }); }
    const lib = id => { const c = T && (T.comp || []).find(x => x.id === id); return c ? (c.eleve || c.prof) + " (" + id + ")" : id; }, comp = typeof etCompetence === "function" ? etCompetence(q, null) : null;
    const cs = etReecriture(q) ? (comp ? [comp] : []) : q.criteres.map(c => (typeof etCompetence === "function" && etCompetence(q, c)) || null);
    h += '<h3 class="et-h3">La compétence</h3><p class="et-comp">' + (cs.length && cs.every(Boolean) && new Set(cs).size === 1 ? "Ses critères : " + escapeHtml(lib(cs[0])) + "." : cs.length ? cs.map((c, i) => (etReecriture(q) ? "La réécriture" : "Critère " + (i + 1)) + " : " + (c ? escapeHtml(lib(c)) : "sans compétence")).join(" · ") : "sans compétence") + "</p>";
    const tx = typeof etTexteSupport === "function" ? etTexteSupport() : ""; if (tx) h += '<details class="et-texte-support"><summary>Le texte support (' + tx.split("\n").filter(l => /^\d+ /.test(l)).length + " lignes numérotées) : il part à l’IA avec les questions</summary><pre>" + escapeHtml(tx) + "</pre></details>"; }
  const corps = document.getElementById("ruPrepCorps"); corps.innerHTML = h; corps.scrollTop = 0;
  corps.querySelectorAll(".et-case").forEach(t => { if (t.tagName === "TEXTAREA") { const aj = () => { t.style.height = "auto"; t.style.height = (t.scrollHeight + 2) + "px"; }; aj(); t.addEventListener("input", aj); } t.addEventListener("change", () => etPrepCase(q.id, t)); });
  const b = document.getElementById("ruPrepValider"), fait = !!RU_VALID[etCleQ(q.id)];
  b.textContent = fait ? "✓ Validée" : "✓ Je valide cette question"; b.disabled = fait;
  b.title = fait ? "Déjà validée — une correction dans une case reste enregistrée" : "Tu as lu l’énoncé, les critères, le corrigé et les erreurs de cette question : elle peut servir à corriger et partir sur les fiches";
  document.getElementById("ruPrepPrec").disabled = k === 0; document.getElementById("ruPrepSuiv").disabled = k === Q.length - 1;
}
/* [C20-étude PA, 1.5.0-RU, complément 1, point 1 (Paul 30/12 20:30, 1063)] la case « Corrigé » : le geste des autres cases (on corrige dans la case, c'est enregistré au site en
   sortant) ; le corrigé est rangé dans la question du sujet ; l'élève ne le lit que si la question est validée */
const ET_CORRIGE_TIP = "Le corrigé de la question : l’élève le lira dans son fichier d’autocorrection, après avoir corrigé sa copie. En sortant de la case, il est enregistré au site. Il ne part chez l’élève que si la question est validée ; case vide : l’élève ne voit que ses critères.";
function etPrepReecriture(q, sm, champ) {
  const ec = q.erreurCopie || {};
  return `<p class="ru-aide">Une réécriture : la note est le barème moins les erreurs. Une modification ratée coûte ses points ; une erreur de copie ou un mot en trop coûte ce qui est écrit dessous.</p>
    <label>Le texte d’origine</label>${champ("original", q.original, "Le texte à réécrire, tel que distribué.", true)}<label>Le texte attendu (le corrigé)</label>${champ("attendu", q.attendu, "Le texte réécrit sans faute.", true)}
    <h3 class="et-h3">Les modifications <span class="et-somme${sm + 1e-9 < q.bareme ? " ko" : ""}" title="Les points des modifications, contre le barème.">${sm} pt${sm > 1 ? "s" : ""} pour un barème de ${q.bareme}</span></h3>` +
    `<div class="et-modif et-modif-t"><span></span><label>Dans le texte d’origine</label><label>Attendu</label><label>Catégorie</label><label>Points</label></div>` +
    q.modifs.map((m, i) => { const t = (cle, v, titre) => `<input class="et-case et-texte" data-cle="${cle}" type="text" value="${escapeAttr(v == null ? "" : String(v))}" title="${escapeAttr(titre)}">`;
      return `<div class="et-modif"><b>${escapeHtml(String(m.num || i + 1))}.</b>${t("modifs." + i + ".original", m.original, "Les mots à changer, tels qu’ils sont dans le texte d’origine.")}${t("modifs." + i + ".attendu", m.attendu, "Les mots réécrits.")}${t("modifs." + i + ".categorie", m.categorie, "Ce que l’élève doit transformer.")}${champ("modifs." + i + ".bareme", m.bareme, "Ce que coûte cette modification ratée.")}</div>`; }).join("") +
    `<h3 class="et-h3">Corrigé</h3>${champ("corrige", q.corrige, ET_CORRIGE_TIP, true)}` +
    `<h3 class="et-h3">Une erreur de copie ou un mot en trop</h3><div class="et-ligne"><div class="et-l-g"><p class="ru-aide">Un mot hors des modifications mal recopié, changé à tort, oublié, ou un mot ajouté.</p></div><div class="et-l-d"><label>Points</label>${champ("erreurCopie.bareme", ec.bareme, "Ce que coûte chaque erreur de copie ou mot en trop.")}<label>Au plus</label>${champ("erreurCopie.plafond", ec.plafond, "Au plus combien de points pour les erreurs de copie.")}</div></div>`;
}
function etPrepCase(qid, t) {
  const Q = etQuestions(SUJET), q = Q.find(x => x.id === qid); if (!q) return;
  const ch = t.dataset.cle.split("."), num = t.type === "number", v = num ? Number(t.value) : t.value;
  if (num && !(isFinite(v) && t.value !== "")) { toast("Un nombre, s’il te plaît : rien n’est changé."); etPrepRendre(); return; }
  let n = q; for (const c of ch.slice(0, -1)) { if (n[c] == null) n[c] = {}; n = n[c]; } const der = ch[ch.length - 1];
  if (String(n[der]) === String(v)) return; n[der] = v;
  SUJET.etude.questions = Q; SUJET.modifieLe = new Date().toISOString();
  ruEcrire(["redactions", RU.id, "config", "etude", "questions"], JSON.parse(JSON.stringify(Q)), "une question corrigée"); ruEcrire(["redactions", RU.id, "config", "modifieLe"], SUJET.modifieLe, "l'heure du sujet");
  etPrepRendre();
}
function etPrepValider() {
  const Q = etQuestions(SUJET), q = Q[RU.prep.k]; if (!q) return; const cle = etCleQ(q.id), v = { le: new Date().toISOString(), par: "question" };
  RU_VALID[cle] = v; ruEcrire(["redactions", RU.id, "validations", cle], v, "une question validée");
  const suiv = Q.findIndex((x, i) => i > RU.prep.k && !RU_VALID[etCleQ(x.id)]); if (suiv >= 0) RU.prep.k = suiv; etPrepRendre();
}

/* ══ « ✍ Recopier » : la rangée « Réponse à la question » (12, 96, 242) et les débuts proposés par les numéros recopiés (263, 273) ══
   Un début de réponse est gardé sur sa ligne (son identité) : ligne.q = l'id de la question ; ligne.q = false : « pas un début » (une proposition refusée).
   Les lignes suivantes appartiennent à la réponse jusqu'au début suivant. Une proposition n'est que montrée : rien ne s'écrit avant le geste de Paul. */
/* le repère recopié en tête de ligne : « 1 a) », « 1a- », « 4b. », « 1.a) », « 8ab », « Q2 : », « 10 », « b) » ;
   [C20-nuit N1] (registre « ÉTUDE DE TEXTE — LES NUMÉROS EN CHIFFRES ROMAINS… », Paul 13/12 20:59, copie n°2 des Dylan) : un chiffre romain suivi d'un point ou d'une
   parenthèse (« II. », « IX.A) », « [IX.A)] ») vaut le numéro de la question quand le sujet n'a aucune partie numérotée en chiffres romains (romains = true ; le DNB blanc
   n'en a pas) ; sa lettre suit (« IX.A) » → 9a), comme celle d'un numéro en chiffres (« 1.a) », « 1.b) »). Sinon, un chiffre romain (une partie) n'est pas une question.
   m : la longueur du repère dans la ligne. */
const ET_LETTRE_APRES = /^\s*([a-hA-H])(?:\s*[).\-–—:\/]|\s+(?=[A-ZÀ-ÖØ-Þ«"“'])|\s*$)/;   // « 1.b) », « 1.b Le… », « 1.b » en fin de ligne
/* [C20-nuit N1, ajout de la conscience] un numéro souligné ou barré par la recopie (« I̲X̲.̲a̲)̲ », « 1̲0̲)̲ ») : ses traits (des signes qui se combinent) ne comptent pas
   pour lire le numéro ; la longueur rendue (m) reste celle de la ligne recopiée */
const ET_SOULIGNE = /[\u0330-\u0333\u0335-\u0338]/;
function etTete(t) { const s = [], map = []; for (let i = 0; i < t.length; i++) { if (ET_SOULIGNE.test(t[i])) continue; s.push(t[i]); map.push(i); } return { s: s.join(""), map }; }
/* [C20-nuit N1, point 79] ce qui est placé devant le numéro ne l'empêche plus d'être lu : un astérisque, un guillemet, un tiret, une marque de relecture du professeur
   (✓ ✗ ? ! → #…), un mot barré entre crochets (« [Il] 3. Dantès… ») ; un numéro barré (« [IX.A)] ») n'est donc jamais lu */
const ET_DEVANT = /^(?:\s|[*•·«»"“”„'‘’\-–—_~✓✔✗✘×?!¿¡→⇒↱↳➝#+|]|\[[^\]\n]{0,40}\])+/;
function etDevant(t) { const m = ET_DEVANT.exec(t); return m ? m[0].length : 0; }
function etRepere(t, romains) {
  t = String(t || ""); const U = ET_SOULIGNE.test(t), T = U ? etTete(t) : { s: t, map: null }, h = etDevant(T.s), r = etRepere0(T.s.slice(h), romains); if (!r) return r;
  let m = h + r.m; if (U) { m = m ? T.map[m - 1] + 1 : 0; while (m < t.length && ET_SOULIGNE.test(t[m])) m++; }
  return Object.assign({}, r, { m });
}
function etRomain(s) { const v = { I: 1, V: 5, X: 10 }; let n = 0; for (let i = 0; i < s.length; i++) { const a = v[s[i]], b = v[s[i + 1]] || 0; n += a < b ? -a : a; } return n; }
function etRepere0(t, romains) {
  let m = /^\s*(?:[*•]\s*)?[(\[]?\s*(?:Q(?:uestion)?\s*)?(\d{1,2})\s*([a-hA-H]{1,2})?\s*(?:[).\-–—:°\/]|$|\s+(?=[A-ZÀ-ÖØ-Þ«"“'0-9(]|$))/.exec(t);
  if (m && /[.\-–—\/:]$/.test(m[0]) && /^\d/.test(t.slice(m[0].length))) m = null;   // [N3, mesuré au hub] « 1-2 et 1-3 » (des lignes du texte), « 1.5 » : un renvoi, pas un numéro de question
  if (m) { const l = (m[2] || "").toLowerCase(), apres = !l && /[).]$/.test(m[0]) ? ET_LETTRE_APRES.exec(t.slice(m[0].length)) : null;
    return apres ? { n: m[1], l: apres[1].toLowerCase(), m: m[0].length + apres[0].length } : { n: m[1], l, m: m[0].length }; }
  if (romains) { m = /^\s*[(\[]?\s*(?:Q(?:uestion)?\s*)?(?=[IVX])(X{0,2}(?:IX|IV|V?I{0,3}))\s*[.)]/.exec(t);
    if (m && m[1]) { const apres = ET_LETTRE_APRES.exec(t.slice(m[0].length)); return { n: String(etRomain(m[1])), l: apres ? apres[1].toLowerCase() : "", m: m[0].length + (apres ? apres[0].length : 0), romain: true }; } }
  m = /^\s*[(\[]?\s*([a-hA-H])\s*[).\-–—:\/]/.exec(t); if (m) return { n: null, l: m[1].toLowerCase(), m: m[0].length };
  return null;
}
/* le sujet a-t-il une partie numérotée en chiffres romains (un numéro ou une partie de question qui commence par « I », « II. », « IV - »…) ? */
function etPartiesRomaines(Q) { const R = /^\s*(?:Partie\s+)?(?=[IVX])X{0,3}(?:IX|IV|V?I{0,3})\s*(?:[.)\-–—:]|$)/; return Q.some(q => [q.num, q.section].some(s => typeof s === "string" && R.test(s))); }
/* [C20-nuit N1] mesuré au vrai hub (lecture seule, 13/12 nuit) : 13 copies sur 54 écrivent les parties du DNB en chiffres romains, alors que le sujet n'en a pas
   (« I. Compréhension et… », « II. Grammaire… », « I. » ou « II) » seuls sur leur ligne, « I. 1. a) », « II. 7) dans ») ; une seule (la copie n°2 des Dylan) numérote
   ses réponses en chiffres romains (« II.Villefort… », « III. », « IV. », « V. », « VI. », « X. »). Un chiffre romain en tête de ligne est donc :
   - suivi d'un numéro de question (« I. 1. a) ») : la partie, puis la question ; c'est ce numéro qui compte ;
   - suivi du nom d'une partie du sujet (sa « section » : « I. Compréhension », « II. Grammaire ») : une partie ;
   - seul sur sa ligne : une question si la copie numérote ses réponses en chiffres romains (un chiffre romain au-delà du nombre de parties du sujet, « III. »),
     sinon une partie ;
   - suivi d'une lettre (« IX.A) ») ou du texte de la réponse : une question.
   R = { romains (le sujet n'a pas de partie en chiffres romains), sections (leurs noms, sans accents), copieRomaine } */
function etSansAccents(t) { return String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
function etContexteRomains(Q, textes) {
  const sections = Array.from(new Set(Q.map(q => etSansAccents(q.section).trim()).filter(Boolean))), R = { romains: !etPartiesRomaines(Q), sections, copieRomaine: false };
  textes.forEach(t => { const r = etRepere(t, true); if (r && r.romain && +r.n > sections.length && etRomainSuite(t, r, R) === "question") R.copieRomaine = true; });
  return R;
}
function etRomainSuite(t, r, R) {
  const reste = t.slice(r.m).replace(/^\s*\]/, ""), suite = etRepere(reste, false);
  if (suite && suite.n) return "numero";
  if (r.l) return "question";
  const mot = etSansAccents(reste).trim(); if (!mot) return "seul";
  return R.sections.some(s => mot.indexOf(s) === 0) ? "partie" : "question";
}
function etRepereLigne(t, R) {
  const r = etRepere(t, true);
  if (!r) { t = String(t || ""); const h = etDevant(t), m = /^(?=[IVX])(?:X{0,2}(?:IX|IV|V?I{0,3}))\s+(?=\d)/.exec(t.slice(h)); if (!m) return r;   // [C20-nuit N1] « II 8 Les deux » : la partie, sans ponctuation, puis la question
    const s = etRepere(t.slice(h + m[0].length), false); return s && s.n ? Object.assign({}, s, { m: h + m[0].length + s.m }) : null; }
  if (/^\s*\[/.test(t.slice(0, r.m)) && /^\s*\]/.test(t.slice(r.m))) return null;   // [C20-nuit N1] « [IX.A) » non refermé avant : un numéro barré par l'élève (entre crochets, comme en rédaction) ne propose rien
  if (!r.romain) return r;
  const quoi = etRomainSuite(t, r, R);
  if (quoi === "numero") { const reste = t.slice(r.m).replace(/^\s*\]/, ""), s = etRepere(reste, false); return Object.assign({}, s, { m: t.length - reste.length + s.m }); }   // « I. 1. a) » : la question 1a
  if (!R.romains || quoi === "partie" || (quoi === "seul" && !R.copieRomaine)) return null;
  return r;
}
function etQuestionDuRepere(r, base, Q) {
  const par = {}; Q.forEach(q => { par[String(q.num).toLowerCase().replace(/\s+/g, "")] = q.id; });
  const n = r.n || base; if (!n && !(r.l && !r.n)) return null;
  if (r.l && par[n + r.l[0]]) return par[n + r.l[0]];
  if (!r.n) { const s = String(+(n || 0) + 1); return r.l && par[s + r.l[0]] ? par[s + r.l[0]] : null; }   // [C20-nuit N1] « a) », « b) » juste après la 7, qui n'a ni a ni b : la 8a, la 8b (la question suivante qui a ces lettres) ; sinon rien ; sans question d'avant, « a) » en tête de copie vaut la 1a
  if (par[n]) return par[n];
  const sous = Q.find(q => new RegExp("^" + n + "[a-h]$", "i").test(String(q.num))); return sous ? sous.id : null;
}
/* [C20-nuit N1, ajout de la conscience : la mesure de l'extension sur la 3e Franklin] les débuts sans ponctuation : un chiffre, sa lettre s'il y en a une, puis un mot en
   minuscule (« 4 a le contraste… », « 9 le Préfixe… », « 8a b Les deux… », « 7 dans est un… ») ; une lettre seule de b à h (« b Ils complètent… », « b qu'on… ») ;
   dans une copie qui numérote ses réponses en chiffres romains, un chiffre romain sans ponctuation (« VII ouvert », « VIII a) »). Ils ne proposent qu'en second, et seulement
   si la question existe au sujet, n'a pas encore de début, et si l'ordre reste plausible : après le début de la question d'avant de la même partie, avant celui de la
   question d'après. « 3 jours plus tard », « 2 ans plus tard », « a été » ne proposent donc rien quand la question a déjà son début ou que l'ordre ne va pas ; « a » seul
   n'est jamais un repère sans ponctuation (c'est un mot). */
function etRepereLache(t, CR) {
  let T = ET_SOULIGNE.test(t) ? etTete(t).s : String(t || ""); T = T.slice(etDevant(T));   // [point 79] ce qui est devant le numéro
  let m = /^\s*(\d{1,2})(?:\s*([a-hA-H])(?![\p{L}'’]))?\s+(?=\p{Ll})/u.exec(T); if (m) return { n: m[1], l: (m[2] || "").toLowerCase(), lache: true };
  m = /^\s*([b-h])\s+(?=\S)/.exec(T); if (m) return { n: null, l: m[1], lache: true };
  if (CR && CR.romains && CR.copieRomaine) { m = /^\s*(?=[IVX])(X{0,2}(?:IX|IV|V?I{0,3}))\s+(?=\S)/.exec(T);
    if (m && m[1]) { const a = ET_LETTRE_APRES.exec(T.slice(m[0].length)); return { n: String(etRomain(m[1])), l: a ? a[1].toLowerCase() : "", lache: true, romain: true }; } }
  return null;
}
/* [C20-nuit N2, point 410] la place d'un début posé au milieu d'une ligne : là où est son mot ; si tu as retapé la ligne, le même mot le plus proche ; sinon, nulle part (0) */
function etMilieuPlace(t, M) { const de = +M.de || 0, mot = String(M.mot || ""); if (!mot) return de > 0 && de < t.length ? de : 0; if (t.slice(de, de + mot.length) === mot) return de;
  let best = -1; for (let i = t.indexOf(mot); i >= 0; i = t.indexOf(mot, i + 1)) if (best < 0 || Math.abs(i - de) < Math.abs(best - de)) best = i; return best > 0 ? best : 0; }
/* le mot choisi dans la ligne en cours (double clic sur le mot : il est sélectionné), s'il n'est pas le premier : un début posé au milieu (0 sinon : en tête de ligne).
   Un simple curseur dans la ligne ne compte pas : cliquer la ligne puis le numéro pose toujours le début en tête de ligne, comme avant. */
function etMotSousCurseur(l) {
  const inp = RC.ui && RC.ui.querySelector('.rc-saisie[data-ligne="' + CSS.escape(RC.ligne) + '"]'), t = l.texte || ""; if (!inp || document.activeElement !== inp) return 0;
  let c = inp.selectionStart; if (c == null || inp.selectionEnd == null || inp.selectionEnd <= c || c <= 0 || c >= t.trimEnd().length) return 0;
  while (c > 0 && !/\s/.test(t[c - 1])) c--; const tete = etPrefixeTete(t); return c > tete && /\S/.test(t.slice(0, c)) ? c : 0;
}
function etPrefixeTete(t) { const r = etRepere(t, true); return r ? r.m : 0; }
function etNumDe(Q, qid) { const q = Q.find(x => x.id === qid); const m = q && /^(\d+)/.exec(String(q.num)); return m ? m[1] : null; }
/* toute la copie, dans l'ordre (les pages, puis les lignes de haut en bas) : les débuts gardés, les débuts proposés, la réponse de chaque ligne */
function etAnalyse(k, docs) {
  const Q = etQuestions(SUJET), ids = new Set(Q.map(q => q.id)), lignes = [];
  scPagesDe(k).forEach(p => { const d = docs ? docs(p.id) : null; if (!d) return; rcListe(d.ordre).forEach(id => { const l = d.lignes[id]; if (l && !l.retiree) lignes.push({ id, pid: p.id, l }); }); });
  const gardes = {}; lignes.forEach(x => { if (typeof x.l.q === "string" && ids.has(x.l.q) && !gardes[x.l.q]) gardes[x.l.q] = x.id; });
  /* [C20-nuit N2, points 408 à 410] une ligne qui commence une réponse peut aussi commencer celle d'une autre question (une réponse commune, « 4a + 4b » : ligne.qAussi) ;
     une ligne peut commencer la suite d'une réponse placée ailleurs (ligne.qSuite) ; un début, ou une suite, peut se poser sur un mot au milieu d'une ligne (ligne.qMilieu :
     { q, de : la place du mot dans la ligne, mot, suite }). Une question n'a toujours qu'un début. */
  const communes = {}, suites = {}, milieux = {};
  lignes.forEach(x => { const l = x.l;
    if (typeof l.q === "string" && gardes[l.q] === x.id && l.qAussi) Object.keys(l.qAussi).forEach(q => { if (l.qAussi[q] && ids.has(q) && !gardes[q]) { gardes[q] = x.id; (communes[x.id] = communes[x.id] || [l.q]).push(q); } });
    if (typeof l.qSuite === "string" && ids.has(l.qSuite)) suites[x.id] = l.qSuite;
    const M = l.qMilieu; if (M && typeof M.q === "string" && ids.has(M.q)) { const de = etMilieuPlace(l.texte || "", M); if (de > 0 && (M.suite || !gardes[M.q])) { milieux[x.id] = { q: M.q, de, suite: !!M.suite }; if (!M.suite) gardes[M.q] = x.id; } } });
  const props = {}, propLigne = {}, doubles = [], CR = etContexteRomains(Q, lignes.map(x => x.l.texte || "")); let base = null;
  lignes.forEach(x => {
    if (typeof x.l.q === "string" && gardes[x.l.q] === x.id) { base = etNumDe(Q, x.l.q); return; }
    if (x.l.q === false || !(x.l.texte || "").trim() || suites[x.id]) return;   // [N2] une suite posée par toi ne propose rien
    const r = etRepereLigne(x.l.texte, CR); if (!r) return; const qid = etQuestionDuRepere(r, base, Q); if (!qid) return;
    if (r.n && (props[qid] || gardes[qid]) && (props[qid] || gardes[qid]) !== x.id) doubles.push({ q: qid, id: x.id, pid: x.pid, de: props[qid] || gardes[qid] });   // [N3, 78] le même numéro, une seconde fois
    base = etNumDe(Q, qid); if (!gardes[qid] && !props[qid]) { props[qid] = x.id; propLigne[x.id] = qid; }
  });
  /* [C20-nuit N1] en second, les débuts sans ponctuation (etRepereLache), dans l'ordre de la copie, la question d'avant connue par les débuts déjà trouvés */
  { const rang = {}, pos = {}; Q.forEach((q, i) => { rang[q.id] = i; }); lignes.forEach((x, i) => { pos[x.id] = i; });
    const debut = q => gardes[q] || props[q], memePartie = (a, b) => !a.section || !b.section || a.section === b.section;
    const plausible = (qid, i) => { const r = rang[qid], q = Q[r];
      for (let j = r - 1; j >= 0 && memePartie(Q[j], q); j--) { const d = debut(Q[j].id); if (d) { if (pos[d] >= i) return false; break; } }
      for (let j = r + 1; j < Q.length && memePartie(Q[j], q); j++) { const d = debut(Q[j].id); if (d) { if (pos[d] <= i) return false; break; } }
      return true; };
    base = null; lignes.forEach((x, i) => { const q0 = gardes[x.l.q] === x.id ? x.l.q : propLigne[x.id]; if (q0) { base = etNumDe(Q, q0); return; }
      if (x.l.q === false || !(x.l.texte || "").trim()) return;
      const r0 = etRepereLigne(x.l.texte, CR), r = r0 ? (r0.n ? null : r0) : etRepereLache(x.l.texte, CR); if (!r) return; const qid = etQuestionDuRepere(r, base, Q); if (!qid || gardes[qid] || props[qid] || !plausible(qid, i)) return;
      props[qid] = x.id; propLigne[x.id] = qid; base = etNumDe(Q, qid); }); }   // une lettre seule (« b) ») s'y relit aussi, avec la question d'avant trouvée en second
  const de = {}; let cur = null; lignes.forEach(x => { const q = gardes[x.l.q] === x.id ? x.l.q : suites[x.id] || propLigne[x.id]; if (q) cur = q; de[x.id] = cur; if (milieux[x.id]) cur = milieux[x.id].q; });
  /* [N3, 76] un début proposé hors de l'ordre de la copie (une 8a entre la 2 et la 3, un numéro de renvoi ou de liste) : entre ses deux voisins (les débuts d'avant et
     d'après, dans l'ordre de la copie), qui se suivent dans l'ordre du sujet, il n'est pas à sa place ; « ✓ Garder » ne le garde pas, il se montre à part */
  const rang = {}; Q.forEach((q, i) => { rang[q.id] = i; }); const pos = {}; lignes.forEach((x, i) => { pos[x.id] = i; });
  const suite = Object.keys(gardes).map(q => [q, gardes[q]]).concat(Object.keys(props).map(q => [q, props[q]])).sort((a, b) => pos[a[1]] - pos[b[1]] || rang[a[0]] - rang[b[0]]), horsOrdre = {};
  suite.forEach(([q], i) => { if (!props[q] || etReecriture(Q[rang[q]]) || i === 0 || i === suite.length - 1) return; const p = rang[suite[i - 1][0]], n = rang[suite[i + 1][0]]; if (p < n && !(p < rang[q] && rang[q] < n)) horsOrdre[q] = { avant: suite[i - 1][0], apres: suite[i + 1][0] }; });
  return { Q, lignes, gardes, props, propLigne, de, communes, suites, milieux, doubles, horsOrdre };
}
function etDocsCopie(pid) { return rcDocument(pid); }
function etRecopieRendre() {
  if (typeof dtRendre === "function") dtRendre();   // [C20-étude DT] les doutes de l’extension, ses deux boutons
  if (!RC.ui || !RC.ouvert) return; let r = RC.ui.querySelector("#etRangee"); if (typeof etN4Ui === "function") etN4Ui();   // [C20-étude N4] les textes de la recopie d’une étude
  if (!etActif() || !RC.copie) { if (r) r.hidden = true; RC.ui.querySelectorAll(".et-num").forEach(x => x.remove()); RC.ui.querySelectorAll(".rc-ligne.et-rep").forEach(x => x.classList.remove("et-rep")); return; }
  if (!r) { r = document.createElement("div"); r.id = "etRangee"; r.className = "et-rangee"; r.title = ET_TIP_RANGEE;
    r.innerHTML = '<span id="etRangeeTitre">Réponse à la question</span><span id="etNums" class="et-nums"></span><button id="etGarder" class="sc-btn et-garder" hidden></button><button id="etSansRep" class="sc-btn et-garder" hidden>Pas de réponse…</button><span id="etDouble" class="et-double" hidden></span>';
    const ap = RC.ui.querySelector(".rc-apercu"); ap.insertAdjacentElement("beforebegin", r);   // [C20-nuit N1] au-dessus de la ligne en grand : elle ne la sépare plus de la ligne en cours
    r.addEventListener("mousedown", ev => { if (ev.target.closest("button")) ev.preventDefault(); });   // la ligne en cours garde le curseur
    r.querySelector("#etNums").addEventListener("click", ev => { const b = ev.target.closest("button[data-q]"); if (b) etPoser(b.dataset.q); });
    r.querySelector("#etGarder").onclick = etGarderPropositions; r.querySelector("#etSansRep").onclick = etSansReponseOuvrir; }
  r.hidden = false; etAides();
  const A = etAnalyse(RC.copie, etDocsCopie), enCours = RC.ligne ? A.de[RC.ligne] : null, np = Object.keys(A.props).filter(q => !A.horsOrdre[q]).length, SR = etSansReponse(RC.copie), V = etReponsesVides(A);
  const num = qid => (A.Q.find(x => x.id === qid) || {}).num || "", nums = r.querySelector("#etNums"), sig = JSON.stringify([A.Q.map(q => q.id + q.num), A.gardes, A.props, enCours, SR, V, A.horsOrdre]);
  if (nums.dataset.sig !== sig) { nums.dataset.sig = sig;
    nums.innerHTML = A.Q.map(q => { const H = A.horsOrdre[q.id], etat = q.id === enCours ? "encours" : A.gardes[q.id] ? (V[q.id] ? "repvide" : "faite") : A.props[q.id] ? (H ? "horsordre" : "proposee") : SR[q.id] ? "sansrep" : "averifier";
      const tip = { repvide: "Réponse vide : le numéro seul, sans texte jusqu’au début suivant.", horsordre: H ? "Proposé hors de l’ordre de la copie, entre la " + num(H.avant) + " et la " + num(H.apres) + " (un numéro de renvoi ou de liste ?) : « ✓ Garder les débuts proposés » ne le garde pas. Si c’est bien le début, clique ce numéro sur sa ligne." : "", sansrep: "Pas de réponse : tu l’as dit (« Pas de réponse… »).", averifier: "À vérifier : aucun début de réponse sur cette copie. Si l’élève n’y a pas répondu : « Pas de réponse… »." }[etat];   // [N3, 74, 76, 77]
      return '<button type="button" class="sc-btn et-num-b" data-q="' + escapeAttr(q.id) + '" data-etat="' + etat + '"' + (tip ? ' title="' + escapeAttr(tip) + '"' : "") + ">" + escapeHtml(q.num) + "</button>"; }).join(""); }
  { const sr = r.querySelector("#etSansRep"), n = A.Q.filter(q => !A.gardes[q.id] && !A.props[q.id]).length; sr.hidden = !n && !Object.keys(SR).length; sr.title = "Les questions sans début de réponse sur cette copie : dis lesquelles l’élève n’a pas faites (« Pas de réponse »). Tant que tu ne l’as pas dit, elles restent « à vérifier »."; }
  { const dd = r.querySelector("#etDouble"), D = A.doubles; dd.hidden = !D.length;   // [N3, 78]
    if (D.length) { const pg = id => { const x = A.lignes.find(y => y.id === id); return x ? scPagesDe(RC.copie).findIndex(p => p.id === x.pid) + 1 : "?"; };
      dd.textContent = "⚠ " + D.map(d => "la " + num(d.q)).filter((v, i, a) => a.indexOf(v) === i).join(", ") + " deux fois";
      dd.title = D.map(d => "La question " + num(d.q) + " est numérotée deux fois sur cette copie (page " + pg(d.de) + ", puis page " + pg(d.id) + ")").join(" ; ") + " : c’est sans doute une page d’un autre élève. Pour la déplacer : « La donner à … »."; } }
  const g = r.querySelector("#etGarder"); g.hidden = !np;
  g.textContent = "✓ Garder les débuts proposés (" + np + ")";
  g.title = "Les numéros que tu as recopiés en tête de ligne proposent " + np + " début" + (np > 1 ? "s" : "") + " de réponse sur cette copie (ronds en pointillé) : un clic les garde tous. Un numéro faux : place-toi sur la bonne ligne et clique le bon numéro.";
  /* la rangée s'aligne sur la feuille (images du 106) quand elle y tient ; sinon elle part plus à gauche, jamais coupée */
  const fe = RC.ui.querySelector("#rcFeuille"); r.style.paddingLeft = "14px"; const libre = r.clientWidth - r.scrollWidth;
  if (fe && libre > 0) r.style.paddingLeft = Math.max(14, Math.min(14 + libre, Math.round(fe.getBoundingClientRect().left - r.getBoundingClientRect().left))) + "px";
  /* la feuille : un rond porte le numéro de la question à gauche de la première ligne de chaque réponse ; la réponse en cours est mise en évidence */
  const debuts = {}; Object.keys(A.gardes).forEach(q => { if (!debuts[A.gardes[q]]) debuts[A.gardes[q]] = { q, garde: true }; }); Object.keys(A.props).forEach(q => { debuts[A.props[q]] = { q, garde: false }; });
  Object.keys(A.suites).forEach(id => { if (!debuts[id]) debuts[id] = { q: A.suites[id], garde: true, suite: true }; }); Object.keys(A.milieux).forEach(id => { const M = A.milieux[id]; if (!debuts[id]) debuts[id] = { q: M.q, garde: true, suite: M.suite, milieu: M }; else debuts[id].milieu = M; });
  // num : plus haut (la rangée)
  RC.ui.querySelectorAll("#rcPages .rc-ligne").forEach(row => { const id = row.dataset.ligne, D = debuts[id]; let s = row.querySelector(":scope > .et-num");
    if (D) { if (!s) { s = document.createElement("span"); s.className = "et-num"; row.insertBefore(s, row.firstChild); } const C = A.communes[id], M = D.milieu, t0 = (A.lignes.find(x => x.id === id) || { l: {} }).l.texte || "";
      const seulMilieu = M && D.q === M.q && D.milieu === M && !(A.suites[id] || A.gardes[D.q] === id && !M), tete = C ? C.map(num).join(" + ") : D.suite ? num(D.q) + " suite" : num(D.q);
      s.textContent = M ? (seulMilieu ? "" : tete + " · ") + num(M.q) + (M.suite ? " suite" : "") + " ›" : tete; s.dataset.etat = D.garde ? (D.q === enCours ? "encours" : "faite") : "proposee";
      s.title = M ? "La réponse à la question " + num(M.q) + (M.suite ? " continue" : " commence") + " au mot « " + t0.slice(M.de).split(/\s+/)[0] + " », au milieu de la ligne." : C ? "Une réponse commune aux questions " + C.map(num).join(" et ") + " commence ici : elle est corrigée pour chacune." : D.suite ? "La suite de la réponse à la question " + num(D.q) + " commence ici." : D.garde ? "La réponse à la question " + num(D.q) + " commence ici." : "Proposé par le numéro recopié : la réponse à la question " + num(D.q) + " commencerait ici. « ✓ Garder les débuts proposés », ou clique le bon numéro sur la bonne ligne."; }
    else if (s) s.remove();
    row.classList.toggle("et-rep", !!enCours && A.de[id] === enCours); });
}
/* la photo : la réponse en cours mise en évidence (fond vert pâle et trait vert à gauche), sur la page de la ligne en cours */
function etMarquesPhoto(d, H) {
  if (!etActif() || !RC.copie || !RC.ligne || !d.ordre.includes(RC.ligne)) return "";
  const A = etAnalyse(RC.copie, etDocsCopie), q = A.de[RC.ligne]; if (!q) return "";
  const L = d.ordre.filter(id => A.de[id] === q).map(id => d.lignes[id]); if (!L.length) return "";
  const y0 = Math.min(...L.map(l => Math.min(l.y0, l.y1))) * H - 22, y1 = Math.max(...L.map(l => Math.max(l.y0, l.y1))) * H + 10;
  return '<rect class="et-rep-photo" x="0" y="' + y0 + '" width="1000" height="' + (y1 - y0) + '"/><line class="et-rep-trait" x1="2.5" y1="' + y0 + '" x2="2.5" y2="' + y1 + '"/>';
}
/* garder les pages touchées : la page en cours par rcGarder (sa reprise, son heure), les autres pages de la copie telles quelles */
function etGarderPages(pids) {
  const s = scCopie(RC.copie); s.recopie = s.recopie || {}; s.recopie.schema = 1; s.recopie.pages = s.recopie.pages || {};
  pids.forEach(pid => { if (pid === RC.page || !RC.documents[pid]) return; const d = RC.documents[pid]; d.modifieLe = new Date().toISOString(); s.recopie.pages[pid] = JSON.parse(JSON.stringify(d)); });
  if (pids.includes(RC.page)) rcGarder(); else saveState();
}
function etPoser(qid) {
  if (!etActif() || !RC.page || !RC.ligne) { toast("Place-toi d’abord sur la ligne où la réponse commence."); return; }
  const d = rcDocument(RC.page), l = d.lignes[RC.ligne]; if (!l) return; const off = etMotSousCurseur(l), A = etAnalyse(RC.copie, etDocsCopie), ailleurs = A.gardes[qid] && A.gardes[qid] !== RC.ligne;
  const num = q => (A.Q.find(x => x.id === q) || {}).num || "";
  /* les seconds clics, sur cette ligne : ce n'est plus un début, plus une réponse commune, plus une suite */
  if (l.q === qid && !off) { etVuOter(l, qid); l.q = false; const au = Object.keys(l.qAussi || {}).filter(q => l.qAussi[q]); if (au.length) { l.q = au[0]; l.qAussi = Object.assign({}, l.qAussi); delete l.qAussi[au[0]]; } return etPoserFin([RC.page]); }
  if (l.qAussi && l.qAussi[qid]) { l.qAussi = Object.assign({}, l.qAussi); delete l.qAussi[qid]; return etPoserFin([RC.page]); }
  if (l.qMilieu && l.qMilieu.q === qid) { etVuOter(l, qid); delete l.qMilieu; return etPoserFin([RC.page]); }
  if (l.qSuite === qid && !off) { delete l.qSuite; return etPoserFin([RC.page]); }
  /* [409] la question a déjà son début ailleurs : la suite de sa réponse, ou son début déplacé ici */
  if (ailleurs) { const commence = typeof l.q === "string" && A.gardes[l.q] === RC.ligne && !off, ligne = RC.ligne;
    scModale('<h3>La question ' + escapeHtml(num(qid)) + ' a déjà son début</h3><p>Sa réponse commence plus ' + (rcLignesEcrites(RC.copie).findIndex(x => x.id === A.gardes[qid]) < rcLignesEcrites(RC.copie).findIndex(x => x.id === ligne) ? "haut" : "bas") + " dans la copie. Ici" + (off ? ", au mot « " + escapeHtml((l.texte || "").slice(off).split(/\s+/)[0]) + " »" : "") + ", tu peux :</p>"
      + '<p><button class="sc-btn" id="etDeplacer" title="Le début de la question ' + escapeAttr(num(qid)) + ' quitte sa ligne et vient ici.' + (commence ? " Cette ligne commence déjà la réponse à la question " + escapeAttr(num(l.q)) + " : la réponse devient commune aux deux questions." : "") + '">Déplacer le début</button> '
      + '<button class="sc-btn" id="etSuite"' + (commence ? ' disabled title="Grisé : cette ligne commence déjà la réponse à la question ' + escapeAttr(num(l.q)) + '."' : ' title="La réponse à la question ' + escapeAttr(num(qid)) + ' continue ici, jusqu’au début suivant : cette suite part à l’IA et paraît dans la bande avec le reste de la réponse."') + '>Ajouter une suite</button> '
      + '<button class="sc-btn" id="etAnnulerDebut" title="Rien ne change.">Annuler</button></p>', true);
    const m = document.getElementById("scModale"), fin = () => { scModaleFermer(); const inp = RC.ui.querySelector('.rc-saisie[data-ligne="' + CSS.escape(ligne) + '"]'); if (inp) inp.focus({ preventScroll: true }); };
    m.querySelector("#etDeplacer").onclick = () => { fin(); etPoserIci(qid, off, ligne); };
    m.querySelector("#etSuite").onclick = () => { fin(); const dd = rcDocument(RC.page), ll = dd.lignes[ligne]; if (!ll) return; if (off) ll.qMilieu = { q: qid, de: off, mot: (ll.texte || "").slice(off).split(/\s+/)[0], suite: true }; else ll.qSuite = qid; etPoserFin([RC.page]); };
    m.querySelector("#etAnnulerDebut").onclick = fin; setTimeout(() => m.querySelector("#etDeplacer").focus(), 0); return; }
  etPoserIci(qid, off, RC.ligne);
}
/* le début de la question posé ici (sur la ligne, ou sur son mot) ; ailleurs, il est retiré (une question n'a qu'un début) ; sur une ligne qui commence déjà une réponse : commune [408] */
function etPoserIci(qid, off, ligne) {
  const d = rcDocument(RC.page), l = d.lignes[ligne]; if (!l) return; const pages = [RC.page];
  scPagesDe(RC.copie).forEach(p => { const dd = rcDocument(p.id); rcListe(dd.ordre).forEach(id => { const x = dd.lignes[id]; if (!x || id === ligne) return; let ch = false;
    if (x.q === qid) { x.q = false; ch = true; } if (x.qAussi && x.qAussi[qid]) { x.qAussi = Object.assign({}, x.qAussi); delete x.qAussi[qid]; ch = true; } if (x.qMilieu && x.qMilieu.q === qid && !x.qMilieu.suite) { delete x.qMilieu; ch = true; }
    if (ch) etVuOter(x, qid);   // [C20-étude F3, 1.4.58] le début déplacé ne laisse pas son « gardé » sur l'ancienne ligne
    if (ch && !pages.includes(p.id)) pages.push(p.id); }); });
  if (off) l.qMilieu = { q: qid, de: off, mot: (l.texte || "").slice(off).split(/\s+/)[0] };
  else if (typeof l.q === "string" && l.q !== qid) l.qAussi = Object.assign({}, l.qAussi, { [qid]: true });
  else l.q = qid;
  etPoserFin(pages);
}
function etPoserFin(pages) { etGarderPages(pages); rcMarques(); etRecopieRendre(); rcSelectionner(RC.ligne, true, false); }
function etGarderPropositions() {
  if (!etActif()) return; const A = etAnalyse(RC.copie, etDocsCopie), pages = [], P = Object.keys(A.props).filter(q => !A.horsOrdre[q]), H = Object.keys(A.horsOrdre), num = q => (A.Q.find(x => x.id === q) || {}).num;
  P.forEach(qid => { const x = A.lignes.find(y => y.id === A.props[qid]); if (!x) return; rcDocument(x.pid).lignes[x.id].q = qid; if (!pages.includes(x.pid)) pages.push(x.pid); });
  if (!pages.length) return; etGarderPages(pages); toast(P.length + " début" + (P.length > 1 ? "s" : "") + " de réponse gardé" + (P.length > 1 ? "s" : "") + " sur cette copie." + (H.length ? " Pas gardé" + (H.length > 1 ? "s" : "") + ", hors de l’ordre de la copie : " + H.map(q => "la " + num(q)).join(", ") + " (en rouge dans la rangée) ; si c’est bien un début, clique son numéro sur sa ligne." : ""));   // [N3, 76]
  rcMarques(); etRecopieRendre(); if (RC.ligne) rcSelectionner(RC.ligne, true, false);
}
/* [N3, 74] « Pas de réponse » : les questions sans début que Paul dit non faites par l'élève (recopie.sansReponse, la copie) ; les autres restent « à vérifier » */
function etSansReponse(k) { const o = (((state.copies[k] || {}).scan || {}).recopie || {}).sansReponse || {}, r = {}; Object.keys(o).forEach(q => { if (o[q]) r[q] = true; }); return r; }
function etSansReponseOuvrir() {
  if (!etActif() || !RC.copie) return; const A = etAnalyse(RC.copie, etDocsCopie), SR = etSansReponse(RC.copie), L = A.Q.filter(q => !A.gardes[q.id] && !A.props[q.id]);
  if (!L.length && !Object.keys(SR).length) { toast("Chaque question a son début de réponse sur cette copie."); return; }
  scModale('<h3>Pas de réponse</h3><p>Les questions sans début de réponse sur cette copie. Coche celles que l’élève n’a pas faites ; les autres restent « à vérifier ».</p>'
    + L.map(q => '<label style="display:block;margin:4px 0"><input type="checkbox" class="et-sr" data-q="' + escapeAttr(q.id) + '"' + (SR[q.id] ? " checked" : "") + "> Question " + escapeHtml(q.num) + " : pas de réponse</label>").join("")
    + '<p style="text-align:right"><button class="sc-btn" id="etSrOk" title="Enregistrer, au site, les questions sans réponse de cette copie.">✓ Enregistrer</button> <button class="sc-btn" onclick="scModaleFermer()" title="Rien ne change.">Annuler</button></p>', true);
  document.getElementById("etSrOk").onclick = () => { const s = scCopie(RC.copie), o = {}; document.querySelectorAll("#scModale .et-sr").forEach(c => { if (c.checked) o[c.dataset.q] = true; });
    s.recopie = s.recopie || {}; if (Object.keys(o).length) s.recopie.sansReponse = o; else delete s.recopie.sansReponse; saveState(); scModaleFermer(); etRecopieRendre(); };
}
/* [N3, 77] une réponse vide : le numéro seul, sans texte jusqu'au début suivant */
function etPartieDe(Q) { const sec = Array.from(new Set(Q.map(q => etSansAccents(q.section).trim()).filter(Boolean))); return s => { const m = /^\s*(?=[IVX])X{0,2}(?:IX|IV|V?I{0,3})[\s.)\-–—:]+/.exec(s); return !!m && sec.some(w => etSansAccents(s.slice(m[0].length)).trim().indexOf(w) === 0); }; }   // une ligne qui annonce une partie du sujet (« II Grammaire… »)
function etReponsesVides(A) {
  const partie = etPartieDe(A.Q);
  const t = {}, vu = {}; A.lignes.forEach(x => { const q = A.de[x.id]; if (!q || !A.gardes[q] || partie(x.l.texte || "")) return; let s = x.l.texte || ""; if (A.gardes[q] === x.id && !vu[q]) { s = s.slice(etPrefixe0(s).length); vu[q] = 1; } t[q] = (t[q] || "") + s; });
  const V = {}; Object.keys(A.gardes).forEach(q => { if (!A.communes[A.gardes[q]] && !A.milieux[A.gardes[q]] && !/[\p{L}\p{N}]/u.test(t[q] || "")) V[q] = true; }); return V;
}
/* (une partie, « II Grammaire… », n'est pas la réponse) */
function etPrefixe0(t) { let n = 0; for (let i = 0; i < 4; i++) { const r = etRepere(t.slice(n), true); if (!r || !r.m) break; n += r.m; } return t.slice(0, n); }
/* [N3, 75] « débuts : 12/14 » sur la carte de l'élève (le tableau des élèves) */
function etDebutsCarte(k) {
  if (!etActif() || !scPagesDe(k).length) return null; const src = (((state.copies[k] || {}).scan || {}).recopie || {}).pages || {}; if (!Object.keys(src).length) return null;
  const A = etAnalyse(k, pid => src[pid] || null), n = A.Q.filter(q => A.gardes[q.id]).length, sr = Object.keys(etSansReponse(k)).filter(q => !A.gardes[q]).length;
  return { n, tot: A.Q.length, sr, fini: n + sr === A.Q.length };
}
/* l'IA : [C20-nuit N2, E3] l'export d'une étude (etExportIA), sa raison quand il attend (etRaisonExport) : etude-e3.js */
/* les débuts gardés et proposés d'une copie, sans l'écran (pour le banc et les mesures en lecture seule) */
function etDebutsCopie(k) {
  const src = (((state.copies[k] || {}).scan || {}).recopie || {}).pages || {};
  const A = etAnalyse(k, pid => (RC.copie === k && RC.documents && RC.documents[pid]) || src[pid] || null);
  return { gardes: A.gardes, proposes: A.props, lignes: A.lignes.length, reponses: A.de };
}
/* ═══ [C20-étude F3, 1.4.58] (MANDAT-NOMS-DOUTES-F3-24-12.md, point 3 ; Paul, 24/12 09:02, « Ok » ; la dette « UNE RÉPONSE COUPÉE EN DEUX PAR LE DÉBUT DE RÉPONSE GARDÉ ») :
   le début gardé d'une réponse, posé là où la phrase de la réponse d'avant continue, coupe cette phrase en deux : sa suite est rangée dans la question d'après (une copie réelle :
   0 aux deux questions). L'appli lève alors un doute dans « ✍ Recopier », avec la mécanique des doutes (doutes.js) : « Le début de la 4b coupe-t-il la phrase de la 4a ? ».
   La règle : le texte qui précède le début (le dernier texte écrit de la réponse d'avant : la ligne écrite d'avant, ou le début de la même ligne pour un début posé sur un mot)
   ne finit pas par . ! ? … ni par un guillemet fermant après l'un d'eux. Rien n'est gardé de ce calcul : il se refait à chaque lecture (la donnée reste les débuts, etAnalyse).
   Sans réponse d'avant, ou si elle n'a que son numéro, ou si la ligne d'avant annonce une partie du sujet : pas de doute. Un début seulement proposé n'est pas posé : pas de doute.
   ET le début n'est pas posé sur un numéro écrit par l'élève (« 5) », « b) », « 4 a … » : etRepereLigne, etRepereLache) : une ligne qui commence par son numéro ne continue pas la
   phrase d'avant. Mesuré sur les 25 copies recopiées d'une classe réelle (315 débuts gardés) : sans cette condition, 91 doutes sur 24 copies, dont 89 sur un numéro écrit par l'élève
   (sa réponse d'avant finit sans point, comme presque toujours) ; avec elle, 2 doutes, dont le cas réel de la dette (la suite de la 4a, qui commence par une virgule).
   Tu lèves le doute : en le gardant (un clic sur le mot rouge : ligne.qVu[question], etCoupeGarder), ou en déplaçant le début (la bonne ligne, puis son numéro : etPoser). ═══ */
function etFinitPhrase(t) { return /[.!?…][\s»”"]*$/.test(String(t || "")); }
function etCoupes(A) {
  const out = [], partie = etPartieDe(A.Q), L = A.lignes, lettres = s => /[\p{L}\p{N}]/u.test(s); let CR = null;
  const mot = s => { const m = /^\s*[^\p{L}\p{N}\s]*\s*[\p{L}\p{N}]\S*/u.exec(s) || /^\s*\S+/.exec(s); return m ? m[0].length : 0; };   // le mot qui porte le doute : le premier mot (avec le signe qui le précède : « , c'est »)
  const numerote = s => { CR = CR || etContexteRomains(A.Q, L.map(x => x.l.texte || "")); return !!(etRepereLigne(s, CR) || etRepereLache(s, CR)); };   // le début est posé sur un numéro écrit par l'élève
  const numero = (x, q) => { const M = A.milieux[x.id]; return q && A.gardes[q] === x.id && !(M && M.q === q && !M.suite) ? etPrefixe0(x.l.texte || "").length : 0; };   // le numéro recopié en tête de la ligne qui commence la réponse : ce n'est pas sa phrase
  L.forEach((x, i) => { const l = x.l, t = l.texte || "", M = A.milieux[x.id], vu = q => !!(l.qVu && l.qVu[q]);
    /* le début posé en tête de ligne (une réponse commune : la première question) */
    if (typeof l.q === "string" && A.gardes[l.q] === x.id && !vu(l.q) && !numerote(t)) {
      let j = i - 1; while (j >= 0 && !(L[j].l.texte || "").trim()) j--;
      if (j >= 0 && !partie(L[j].l.texte || "")) { const y = L[j], My = A.milieux[y.id], qa = My ? My.q : A.de[y.id], avant = My ? (y.l.texte || "").slice(My.de) : (y.l.texte || "").slice(numero(y, qa));
        if (qa && qa !== l.q && lettres(avant) && !etFinitPhrase(avant)) out.push({ id: x.id, pid: x.pid, q: l.q, avant: qa, de: 0, a: mot(t) }); } }
    /* le début posé sur un mot, au milieu de la ligne : ce qui le précède sur la ligne */
    if (M && !M.suite && A.gardes[M.q] === x.id && !vu(M.q) && !numerote(t.slice(M.de))) { const qa = A.de[x.id], avant = qa ? t.slice(Math.min(numero(x, qa), M.de), M.de) : "";
      if (qa && qa !== M.q && lettres(avant) && !etFinitPhrase(avant)) out.push({ id: x.id, pid: x.pid, q: M.q, avant: qa, de: M.de, a: M.de + mot(t.slice(M.de)) }); } });
  return out;
}
function etVuOter(l, q) { if (l && l.qVu && l.qVu[q]) { l.qVu = Object.assign({}, l.qVu); delete l.qVu[q]; if (!Object.keys(l.qVu).length) delete l.qVu; } }   // le début retiré de la ligne : son « gardé » aussi
function etCoupeTexte(A, c) { const num = q => (A.Q.find(x => x.id === q) || {}).num || ""; return "Le début de la " + num(c.q) + " coupe-t-il la phrase de la " + num(c.avant) + " ?"; }
/* les doutes « début qui coupe une phrase » d'une copie, par ligne : { <ligne> : [{ id, de, a, q, avant, texte }] } (pour doutes.js : le compte, le rouge, le doute suivant) */
function etCoupesCopie(k, docs) { const o = {}; if (!etActif() || !k) return o; const A = etAnalyse(k, docs); etCoupes(A).forEach(c => { (o[c.id] = o[c.id] || []).push({ id: "coupe:" + c.q, de: c.de, a: c.a, q: c.q, avant: c.avant, pid: c.pid, texte: etCoupeTexte(A, c) }); }); return o; }
/* « je garde ce début » : le doute est levé pour cette question sur cette ligne (ligne.qVu), la page gardée comme un début posé */
function etCoupeGarder(pid, id, q) {
  if (!etActif() || !RC.copie) return; if (pid !== RC.page) rcActiverPage(pid); const d = rcDocument(pid), l = d && d.lignes[id]; if (!l) return;
  l.qVu = Object.assign({}, l.qVu, { [q]: true }); etGarderPages([pid]);
}
/* ═══ [C20-nuit N2, E3] LE BLOC DE LA QUESTION D’ETUDE_DUGAIN.HTML, REPRIS PAR SON PROPRE CODE ═══
   Produit par etude-dugain-reprendre.py depuis etude_dugain.html en ligne (md5 66cf38bfcfea2007259f2e7752883cba) : ses fonctions et 153 règles de style, mot pour mot,
   sauf : 1. le malus des non rédigées et le plafond de la langue sont ceux du sujet (mêmes valeurs par défaut) ; 2. la note est sur le total du sujet, et rendue ;
   3. « ✏️ Langue » compte les fautes gardées dans la bande, sans + ni − (Paul, 243) ; 4. tout se cherche dans le bloc (une ombre : ses styles ne touchent pas l’appli) ;
   5. la case « Réponse non rédigée » redessine le bloc ; 6. garder = enregistrer la copie au site (CTX.sauver) ;
   7. « Analyser » (les mots-clés de Dugain) ne sert que sur le sujet de Dugain : ailleurs il est grisé et dit pourquoi (N3) ;
   8. le numéro de la question ne promet plus un mode qui n’existe pas ; l’« i » de « ✏️ Langue » ne parle plus de + ni de − ; hors de Dugain, les « i » de Manqué, Réussi et Composer sont sans ses exemples (N4) ;
   9. le bilan (six onglets) et le diagnostic sur le total et les règles du sujet ; la réponse de l’élève sous chaque question et sa copie à la fin du diagnostic ; la compétence de chaque question et les fautes par type au bilan (E4a). Rien d’autre. */
const ETD = (function () {
  let QUESTIONS = [], state = {}, currentEleve = "e", RACINE = null, CTX = null, TOTAL = 40, NR_REGLE = [], PLAFOND_REGLE = [], MOTS_CLES = false, MODE = "brevet";   /* [1.6.0] MODE : le mode de correction du sujet (« brevet » ou « cc ») */
  let ELEVES = [], META = {}, HIDE = false, REPONSE = null, APRES = "", CSS_PLUS = "", BILAN = null, COMPETENCE = null, FAUTES_TYPE = null;   /* [C20-étude E4a] le bilan et le diagnostic */
  const isHideNotesInDiagnostic = () => HIDE;
  function bilanPoser() { if (!BILAN) return; QUESTIONS = BILAN.questions; state = BILAN.etat; ELEVES = BILAN.eleves; TOTAL = BILAN.total; NR_REGLE = BILAN.nonRedigees; PLAFOND_REGLE = BILAN.plafondLangue; MODE = BILAN.mode === "cc" ? "cc" : "brevet"; RACINE = BILAN.racine; COMPETENCE = BILAN.competence || null; FAUTES_TYPE = BILAN.fautesType || null; bilanState.open = true; }
  const INFO_SANS_DUGAIN = { 'champ-manque': 'Tape ici, en télégraphique, ce que l\u2019élève a manqué pour cette question : c\u2019est gardé avec la question. Sur ce sujet, « Analyser » ne sert pas (il est grisé) : tu coches ou décoches les critères à la main.', 'champ-reussi': 'Tape ici ce que l\u2019élève a réussi sur cette question : c\u2019est gardé avec la question. Sur ce sujet, « Analyser » ne sert pas (il est grisé) : tu coches les critères à la main.', composer: 'Génère un commentaire en « tu » prêt à apparaître dans le diagnostic imprimé pour l\u2019élève. L\u2019app prend tous les critères cochés et décochés, plus les erreurs typiques cochées, et compose un texte structuré. Tu peux éditer ensuite à la main.' };   /* [C20-étude N4] hors du sujet de Dugain : sans ses exemples ni le mot magique */
  const SANS_MOTS_CLES = '« Analyser » coche ou décoche des critères d’après des mots-clés écrits pour le sujet de Dugain. Ce sujet n’en a pas : c’est l’IA qui propose les critères atteints (« ⇪ Exporter pour l’IA »), et tu les coches ou décoches ici.';
  const saveState = () => { if (CTX) CTX.sauver(); }, renderProgress = () => {}, renderSelectEleve = () => {};
  const renderNoteBloc = () => { if (CTX) CTX.note(); };
const PATTERNS = {
  // Q1 — Personnages
  q1_c1: { concept: null, positif: ['adrien', 'fournier', 'narrateur'], negatif: ['pas adrien', 'pas le narrateur', 'manque adrien', 'manque le narrateur', 'oublie adrien', 'oublie le narrateur'] },
  q1_c2: { concept: null, positif: ['penanster'], negatif: ['pas penanster', 'manque penanster', 'oublie penanster'] },
  q1_c3: { concept: null, positif: ['weil'], negatif: ['pas weil', 'manque weil', 'oublie weil'] },
  q1_c4: { concept: null, positif: ['marguerite'], negatif: ['pas marguerite', 'manque marguerite', 'oublie marguerite'] },

  // Q2 — Point commun
  q2_c1: { concept: null, positif: ['guerre', 'grande guerre', 'première guerre', 'mondiale', '14-18', '1914'], negatif: ['pas la guerre', 'manque guerre', 'oublie guerre'] },
  q2_c2: { concept: null, positif: ['blessés visage', 'blessures visage', 'gueules cassées', 'défigurés', 'visage abîmé'], negatif: ['pas les blessures', 'manque visage', 'oublie blessures'] },
  q2_c3: { concept: null, positif: ['même hôpital', 'val-de-grâce', 'val de grâce', 'hôpital'], negatif: ['pas hôpital', 'manque hôpital', 'oublie hôpital'] },
  q2_c4: { concept: null, positif: ['communauté', 'club', 'groupe', 'solidarité', 'ensemble', 'amitié'], negatif: ['pas communauté', 'manque club', 'oublie communauté'] },

  // Q3 — Communication
  q3_c1: { concept: null, positif: ['surdité', 'sourde', 'tympans', 'entend pas', 'n\'entend'], negatif: ['pas la surdité', 'manque surdité', 'oublie surdité', 'pas sourde'] },
  q3_c2: { concept: null, positif: ['cite la surdité', 'citation surdité', 'cite sourde', 'cite tympans'], negatif: ['pas de citation surdité', 'manque citation surdité', 'pas cité', 'cite pas'] },
  q3_c3: { concept: null, positif: ['bouches', 'mâchoires', 'abîmées', 'gueules cassées', 'défigurés'], negatif: ['pas bouches', 'manque bouches', 'oublie bouches', 'manque blessures'] },
  q3_c4: { concept: null, positif: ['cite bouches', 'citation bouches', 'cite mâchoires'], negatif: ['pas de citation bouches', 'manque citation bouches'] },
  q3_c5: { concept: null, positif: ['penanster', 'intermédiaire', 'traducteur', 'relais', 'médiateur'], negatif: ['pas penanster', 'manque penanster', 'oublie penanster', 'pas intermédiaire'] },
  q3_c6: { concept: null, positif: ['cite penanster', 'citation penanster', 'cite intermédiaire'], negatif: ['pas de citation penanster', 'manque citation penanster'] },

  // Q4 — Engagement de Marguerite (4 raisons × 2 = 8 critères)
  q4_c1: { concept: null, positif: ['utile', 'utilité', 'sentir utile', 'aider', 'service', 'manquait infirmières', 'belle qu\'inutile'], negatif: ['pas utilité', 'manque utilité', 'oublie utilité'] },
  q4_c2: { concept: null, positif: ['cite utilité', 'cite manquait', 'cite belle qu\'inutile', 'citation utilité'], negatif: ['pas de citation utilité', 'manque citation utilité', 'pas cité'] },
  q4_c3: { concept: null, positif: ['idéal', 'homme idéal', 'amour', 'épris', 'courageux', 'amoureuse'], negatif: ['pas idéal', 'manque idéal', 'oublie idéal'] },
  q4_c4: { concept: null, positif: ['cite idéal', 'cite éprendre', 'cite courageux', 'citation idéal'], negatif: ['pas de citation idéal', 'manque citation idéal'] },
  q4_c5: { concept: null, positif: ['harcèlement', 'harcèlement', 'fuir', 'beauté trouble', 'insupportable', 'convalescents'], negatif: ['pas harcèlement', 'manque harcèlement', 'oublie fuite'] },
  q4_c6: { concept: null, positif: ['cite harcèlement', 'cite beauté trouble', 'cite insupportable', 'citation harcèlement'], negatif: ['pas de citation harcèlement', 'manque citation harcèlement'] },
  q4_c7: { concept: null, positif: ['courage', 'éprouver', 'front', 'défier', 'tester'], negatif: ['pas courage', 'manque courage', 'oublie courage'] },
  q4_c8: { concept: null, positif: ['cite courage', 'cite front', 'cite antenne', 'cite avant', 'citation courage'], negatif: ['pas de citation courage', 'manque citation courage'] },

  // Q5a — Figure de style
  q5a_c1: { concept: null, positif: ['comparaison', 'image', 'métaphore', 'figure'], negatif: ['pas de figure', 'manque figure', 'pas la figure'] },
  q5a_c2: { concept: null, positif: ['haut', 'bas', 'milieu', 'roses', 'beauté', 'contraste', 'fleur'], negatif: ['pas d\'analyse', 'manque analyse', 'pas développé', 'superficiel'] },
  q5a_c3: { concept: null, positif: ['cite', 'citation', 'parterre', 'saccagé'], negatif: ['pas de citation', 'pas cité', 'cite pas', 'manque citation'] },

  // Q5b — Portrait moral (4 traits × 2 = 8 critères)
  q5b_c1: { concept: null, positif: ['bienveillante', 'chaleureuse', 'douce', 'tournée vers autrui', 'attentionnée'], negatif: ['pas bienveillante', 'manque bienveillance', 'oublie bienveillance'] },
  q5b_c2: { concept: null, positif: ['cite bienveillance', 'cite douceur', 'cite chaleureux', 'cite sourire'], negatif: ['pas de citation bienveillance', 'manque citation bienveillance'] },
  q5b_c3: { concept: null, positif: ['courageuse', 'courage', 'brave', 'vaillante'], negatif: ['pas courageuse', 'manque courage', 'oublie courage'] },
  q5b_c4: { concept: null, positif: ['cite courage', 'cite antenne', 'cite front', 'cite avant'], negatif: ['pas de citation courage', 'manque citation courage'] },
  q5b_c5: { concept: null, positif: ['déterminée', 'décidée', 'active', 'volontaire', 'persuade'], negatif: ['pas déterminée', 'manque détermination', 'oublie volonté'] },
  q5b_c6: { concept: null, positif: ['cite détermination', 'cite volontaire', 'cite persuada'], negatif: ['pas de citation détermination', 'manque citation détermination'] },
  q5b_c7: { concept: null, positif: ['charismatique', 'charisme', 'fascine', 'intimidante', 'aura'], negatif: ['pas charismatique', 'manque charisme', 'oublie charisme'] },
  q5b_c8: { concept: null, positif: ['cite charisme', 'cite inaltéré', 'cite intimidés', 'cite grande femme'], negatif: ['pas de citation charisme', 'manque citation charisme'] },

  // Q6 — Réflexions sur la Grande Guerre (4 réflexions × 2 = 8 critères)
  q6_c1: { concept: null, positif: ['destructrice', 'destruction', 'mutile', 'mutilation', 'horreur', 'violente', 'cruelle'], negatif: ['pas destructrice', 'manque destruction', 'oublie violence'] },
  q6_c2: { concept: null, positif: ['cite destruction', 'cite mutilation', 'cite parterre', 'cite saccagé', 'cite déflagration'], negatif: ['pas de citation destruction', 'manque citation destruction'] },
  q6_c3: { concept: null, positif: ['solidarité', 'liens', 'union', 'club', 'entraide', 'communauté', 'miroir'], negatif: ['pas solidarité', 'manque solidarité', 'oublie solidarité'] },
  q6_c4: { concept: null, positif: ['cite solidarité', 'cite club', 'cite miroir', 'cite appuyés', 'cite bienfaiteurs'], negatif: ['pas de citation solidarité', 'manque citation solidarité'] },
  q6_c5: { concept: null, positif: ['courage', 'révéler', 's\'illustrer', 'vaillance', 'héroïsme'], negatif: ['pas courage', 'manque courage', 'oublie courage'] },
  q6_c6: { concept: null, positif: ['cite courage', 'cite volontaire', 'cite avant', 'cite antenne'], negatif: ['pas de citation courage', 'manque citation courage'] },
  q6_c7: { concept: null, positif: ['femmes', 'féminin', 'rôle des femmes', 'engagement féminin', 'infirmière'], negatif: ['pas les femmes', 'manque femmes', 'oublie rôle féminin'] },
  q6_c8: { concept: null, positif: ['cite femmes', 'cite infirmière', 'cite volontaire', 'cite marguerite'], negatif: ['pas de citation femmes', 'manque citation femmes'] },

  // Q7 — Affiche
  q7_c1: { concept: null, positif: ['premier argument', '1er argument', 'argument 1'], negatif: ['pas d\'argument', 'aucun argument', 'manque argument 1', 'pas le premier'] },
  q7_c2: { concept: null, positif: ['justifie argument 1 texte', 'cite texte arg 1', 'appui texte 1'], negatif: ['pas de référence texte 1', 'manque texte 1', 'pas le texte'] },
  q7_c3: { concept: null, positif: ['justifie argument 1 image', 'décrit image 1', 'appui image 1'], negatif: ['pas de référence image 1', 'manque image 1', 'pas l\'image'] },
  q7_c4: { concept: null, positif: ['second argument', '2e argument', 'deuxième argument', 'argument 2'], negatif: ['un seul argument', 'qu\'un argument', 'manque second argument'] },
  q7_c5: { concept: null, positif: ['justifie argument 2 texte', 'cite texte arg 2', 'appui texte 2'], negatif: ['pas de référence texte 2', 'manque texte 2'] },
  q7_c6: { concept: null, positif: ['justifie argument 2 image', 'décrit image 2', 'appui image 2'], negatif: ['pas de référence image 2', 'manque image 2'] },

  // Q8 — Expansions du nom
  q8_c1: { concept: null, positif: ['officiers relevé', 'd\'officiers'], negatif: ['pas officiers', 'manque officiers'] },
  q8_c2: { concept: null, positif: ['gn prépositionnel', 'groupe nominal prép', 'complément du nom'], negatif: ['classe fausse', 'mauvaise classe', 'pas la classe', 'manque classe'] },
  q8_c3: { concept: null, positif: ['subordonnée relevée', 'qui compte', 'relative relevée'], negatif: ['pas la subordonnée', 'manque subordonnée', 'oublie subordonnée'] },
  q8_c4: { concept: null, positif: ['subordonnée relative', 'proposition relative'], negatif: ['pas la classe', 'classe fausse subordonnée', 'mauvaise classe subordonnée'] },

  // Q9a — Crochets + subordonnant
  q9a_c1: { concept: null, positif: ['crochets', 'délimité', 'délimite'], negatif: ['pas de crochets', 'crochets faux', 'mauvaise délimitation', 'mal placés'] },
  q9a_c2: { concept: null, positif: ['que', 'subordonnant', 'entouré'], negatif: ['pas le subordonnant', 'pas que', 'mauvais subordonnant', 'manque subordonnant'] },

  // Q9b — Fonction + manipulation
  q9b_c1: { concept: null, positif: ['cod', 'complément d\'objet direct', 'fonction cod'], negatif: ['pas la fonction', 'fonction fausse', 'pas cod', 'mauvaise fonction'] },
  q9b_c2: { concept: null, positif: ['manipulation', 'pronominalisation', 'remplace par', 'suppression', 'déplacement'], negatif: ['pas de manipulation', 'manque manipulation'] },

  // Q10a — Composition
  q10a_c1: { concept: null, positif: ['préfixe', 'in-'], negatif: ['pas le préfixe', 'manque préfixe'] },
  q10a_c2: { concept: null, positif: ['radical', 'support'], negatif: ['pas le radical', 'manque radical'] },
  q10a_c3: { concept: null, positif: ['suffixe', '-able', 'able'], negatif: ['pas le suffixe', 'manque suffixe'] },

  // Q10b — Sens + synonyme
  q10b_c1: { concept: null, positif: ['sens', 'définition', 'signifie', 'veut dire'], negatif: ['pas le sens', 'sens faux', 'manque sens', 'mauvais sens'] },
  q10b_c2: { concept: null, positif: ['synonyme', 'intolérable', 'insoutenable'], negatif: ['pas de synonyme', 'mauvais synonyme', 'manque synonyme', 'synonyme faux'] }
};

const ERREUR_PATTERNS = {
  // Q1
  q1_e1: { detection: ['cite dugain', 'dugain personnage', 'dugain parmi', 'confond dugain', 'auteur personnage'] },
  q1_e2: { detection: ['décrit personnages', 'description au lieu', 'décrit au lieu'] },
  // Q2
  q2_e2: { detection: ['un seul élément', 'seul point', 'manque le second', 'qu\'un élément'] },
  // Q3
  q3_e1: { detection: ['répond oui', 'dit que oui', 'communiquent facilement', 'arrivent à communiquer', 'aucun problème communication'] },
  q3_e2: { detection: ['penanster médecin', 'penanster soignant', 'penanster docteur'] },
  q3_e3: { detection: ['seule difficulté', 'que la surdité', 'oublie une difficulté', 'incomplet personnages', 'seulement marguerite', 'seulement bouches'] },
  // Q4
  q4_e1: { detection: ['imposé famille', 'engagement imposé', 'famille impose', 'forcée par'] },
  q4_e2: { detection: ['paraphrase q4', 'paraphrase raisons', 'paraphrase engagement'] },
  q4_e3: { detection: ['religieuse', 'patriotique', 'patrie', 'dieu', 'foi'] },
  // Q5a
  q5a_e1: { detection: ['au sens littéral', 'vrai parterre', 'vraies roses', 'jardin réel'] },
  q5a_e2: { detection: ['nomme sans expliquer', 'figure sans explication', 'pas adaptée'] },
  // Q5b
  q5b_e1: { detection: ['apparence physique', 'décrit physique', 'physique au lieu', 'descriptif physique'] },
  q5b_e2: { detection: ['sans justification', 'sans appui', 'pas rattaché', 'sans passage'] },
  // Q6
  q6_e1: { detection: ['histoire guerre', 'faits historiques', 'raconte la guerre', '14-18 raconté'] },
  q6_e2: { detection: ['guerre glorieuse', 'expérience glorieuse', 'soldats héros'] },
  q6_e3: { detection: ['paraphrase q6', 'paraphrase réflexion', 'pas de réflexion'] },
  // Q7
  q7_e1: { detection: ['décrit affiche', 'description affiche', 'sans lien texte'] },
  q7_e2: { detection: ['ne se positionne', 'pas de position', 'sans avis', 'pas tranché'] },
  q7_e4: { detection: ['mal interprété image', 'erreur image', 'mauvaise lecture image'] },
  // Q8
  q8_e1: { detection: ['relevé sans classe', 'classe sans relevé', 'manque classe', 'manque relevé'] },
  q8_e2: { detection: ['confond club', 'club expansion', 'nom-noyau'] },
  // Q9a
  q9a_e1: { detection: ['entoure qui', 'mauvais subordonnant', 'qui au lieu de que'] },
  // Q9b
  q9b_e1: { detection: ['sujet au lieu', 'coi au lieu', 'fonction fausse', 'pas cod'] },
  q9b_e2: { detection: ['fonction sans manipulation', 'sans manipulation'] },
  // Q10b
  q10b_e1: { detection: ['synonyme inadapté', 'synonyme contexte', 'synonyme faux'] },
  q10b_e2: { detection: ['sens ou synonyme', 'manque synonyme', 'que sens', 'que synonyme'] }
};

const MOTS_MAGIQUES = ['valide', 'ok', 'voilà', 'voila'];

function questionTouched(eleveData, q) {
  if (!eleveData) return false;
  // Critère évalué explicitement (true ou false)
  const criteres = eleveData.criteres || {};
  for (const c of q.criteres) {
    const v = criteres[c.id];
    if (v === true || v === false) return true;
  }
  // Erreur typique évaluée explicitement
  const erreurs = eleveData.erreurs || {};
  for (const e of (q.erreurs || [])) {
    const v = erreurs[e.id];
    if (v === true || v === false) return true;
  }
  // Ajustement libre
  const ajusts = (eleveData.ajustementsLibres || {})[q.id];
  if (Array.isArray(ajusts) && ajusts.length > 0) return true;
  // Texte non vide
  const comm = (eleveData.comm || {})[q.id];
  if (comm && comm.trim()) return true;
  const manque = (eleveData.manque || {})[q.id];
  if (manque && manque.trim()) return true;
  const reussi = (eleveData.reussi || {})[q.id];
  if (reussi && reussi.trim()) return true;
  // Compteur > 0
  const langue = (eleveData.langue || {})[q.id];
  if (langue && langue > 0) return true;
  const lisi = (eleveData.lisibilite || {})[q.id];
  if (lisi && lisi > 0) return true;
  // Non rédigée marquée
  if ((eleveData.nonRedigee || {})[q.id]) return true;
  return false;
}

function questionScore(eleveData, q) {
  if (!eleveData) return q.bareme;  // par défaut : tout acquis
  const nonRedigee = eleveData.nonRedigee || {};
  const criteres = eleveData.criteres || {};
  const criteresPartiels = eleveData.criteresPartiels || {};
  const erreurs = eleveData.erreurs || {};
  const ajustementsLibres = eleveData.ajustementsLibres || {};
  if (nonRedigee[q.id]) return 0;
  let s = 0;
  q.criteres.forEach(c => {
    if (criteres[c.id] !== false) {
      s += c.pts;
      // Validation partielle : -0,25 pt fixe sur ce critère
      if (criteresPartiels[c.id]) s -= 0.25;
    }
  });
  (q.erreurs || []).forEach(e => {
    if (erreurs[e.id]) s += e.pts;
  });
  // Ajustements libres (erreurs ajoutées à la main par le prof)
  const ajustsList = ajustementsLibres[q.id] || [];
  ajustsList.forEach(adj => {
    s += (adj.pts || 0);  // pts est négatif (-0.25)
  });
  return Math.max(0, Math.min(s, q.bareme));
}

/* [C20-étude 1.6.0-RU, mandat du 31/12/2026] LA SEULE FONCTION DE NOTE d'une copie d'étude : elle calcule les deux notes, celle du brevet strict et celle du contrôle continu,
   et rend celle du mode du sujet dans « malus » et « finale ». Tout le reste la lit (la bande, la carte, la liste des fichiers, le bilan, le fichier de l'élève) : rien ne recalcule.
   - la valorisation (ed.valorisation : { <question>: 0,5 ou 1 }, seulement ce que Paul a donné) : au plus 1 par question, 4 par copie, la même dans les deux modes ;
   - les réponses non rédigées : au brevet la règle officielle (1 ou 2 : −1 ; plus de 2 : −2), quoi que dise le sujet ; en contrôle continu la règle du sujet (NR_REGLE) ;
   - le plafond de la langue (PLAFOND_REGLE) : au brevet il ramène la note ; en contrôle continu il est seulement montré, avec la note du brevet à côté ;
   - la note ne dépasse jamais le total du sujet, et ne descend jamais sous 0. */
function malusNonRedigees(regle, nbNR) { let m = 0; (regle || []).forEach(r => { if (nbNR >= r.nombre) m = Math.max(m, r.malus); }); return m; }
/* la valorisation vraiment gagnée : au plus 1 par question, 4 par copie, et jamais au-delà de ce qui manque à la copie pour atteindre le total du sujet (une copie à 49,5 sur 50
   valorisée d'un point gagne 0,5 : le compte de l'élève tombe juste, tranché par C20-étude le 31/12 à 15:20) */
function valorisationDonnee(eleveData, brut) { const V = (eleveData && eleveData.valorisation) || {}; const parQ = {}; let tot = 0; const max = Math.min(ET_VALO_PAR_COPIE, Math.max(0, Math.round((TOTAL - brut) * 100) / 100));
  QUESTIONS.forEach(q => { const p = Math.max(0, Math.min(ET_VALO_PAR_QUESTION, +V[q.id] || 0)), pris = Math.round(Math.min(p, max - tot) * 100) / 100; if (pris > 0) { parQ[q.id] = pris; tot += pris; } });
  return { parQ, total: tot }; }
function totalScore(eleveData) {
  if (!eleveData) return { brut: 0, malus: 0, nbNR: 0, finale: 0, valo: 0, valoParQ: {}, avant: 0, mode: MODE, brevet: { malus: 0, total: 0, finale: 0, ramenee: false, plafond: null, sur20: null, fautes: null }, cc: { malus: 0, total: 0, finale: 0 } };
  const nonRedigee = eleveData.nonRedigee || {};
  const brut = QUESTIONS.reduce((acc, q) => acc + questionScore(eleveData, q), 0);
  const nbNR = QUESTIONS.filter(q => nonRedigee[q.id]).length;
  const V = valorisationDonnee(eleveData, brut), de = m => Math.round(Math.min(TOTAL, Math.max(0, brut + V.total - m)) * 100) / 100;
  const mB = malusNonRedigees(ET_NR_BREVET, nbNR), mC = malusNonRedigees(NR_REGLE, nbNR), tB = de(mB), tC = de(mC);
  const ll = totalLangueLisibilite(eleveData), sim = simulationDnb(tB, ll), P = PLAFOND_REGLE.slice().sort((a, b) => b.fautes - a.fautes).find(p => ll.total >= p.fautes) || null;
  const brevet = { malus: mB, total: tB, finale: sim.noteDnb, ramenee: !!sim.applique, plafond: sim.plafondSur40, sur20: sim.plafondSur20, fautes: P ? P.fautes : null }, cc = { malus: mC, total: tC, finale: tC };
  const M = MODE === "cc" ? cc : brevet;
  return { brut, malus: M.malus, nbNR, finale: M.finale, valo: V.total, valoParQ: V.parQ, avant: M.total, mode: MODE, brevet, cc, sim, ll };
}

function totalLangueLisibilite(eleveData) {
  if (!eleveData) return { langue: 0, lisi: 0, total: 0 };
  const langueObj = eleveData.langue || {};
  const lisiObj = eleveData.lisibilite || {};
  let langue = 0, lisi = 0;
  QUESTIONS.forEach(q => {
    langue += (langueObj[q.id] || 0);
    lisi += (lisiObj[q.id] || 0);
  });
  return { langue, lisi, total: langue + lisi };
}

function simulationDnb(noteFinale, ll) {   /* [C20-nuit] le plafond du sujet, sur son total (etude_dugain : 10 fautes → 14/20, 20 → 10/20, sur 40) */
  { const P = PLAFOND_REGLE.slice().sort((a, b) => b.fautes - a.fautes).find(p => ll.total >= p.fautes);
    if (!P) return { applique: false, seuil: null, plafondSur40: null, plafondSur20: null, noteDnb: noteFinale };
    const pl = Math.round(TOTAL * P.sur20 / 20 * 100) / 100; return { applique: noteFinale > pl, seuil: P === PLAFOND_REGLE[PLAFOND_REGLE.length - 1] ? 'haut' : 'bas', plafondSur40: pl, plafondSur20: P.sur20, noteDnb: Math.min(noteFinale, pl) }; }
  // noteFinale est sur 40. Plafond DNB sur 20, qu'on ramène sur 40 pour cohérence.
  // Seuil haut (20+ occurrences) : plafond 10/20 = 20/40
  // Seuil bas (10-19 occurrences) : plafond 14/20 = 28/40
  const total = ll.total;
  if (total >= 20) {
    const plafond40 = 20;
    return {
      applique: noteFinale > plafond40,
      seuil: 'haut',
      plafondSur40: plafond40,
      plafondSur20: 10,
      noteDnb: Math.min(noteFinale, plafond40)
    };
  } else if (total >= 10) {
    const plafond40 = 28;
    return {
      applique: noteFinale > plafond40,
      seuil: 'bas',
      plafondSur40: plafond40,
      plafondSur20: 14,
      noteDnb: Math.min(noteFinale, plafond40)
    };
  }
  return { applique: false, seuil: null, plafondSur40: null, plafondSur20: null, noteDnb: noteFinale };
}

function normalizeText(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function detectMotMagique(text) {
  const normalized = normalizeText(text);
  for (const mot of MOTS_MAGIQUES) {
    const motNorm = normalizeText(mot);
    // Test : se termine par le mot magique (suivi d'éventuels ponctuations)
    const re = new RegExp('\\b' + motNorm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[\\s.,;!?]*$');
    if (re.test(normalized)) {
      // Retirer du texte original (en gardant la casse pour les autres parties)
      const reOrig = new RegExp('\\b' + mot + '[\\s.,;!?]*$', 'i');
      const cleaned = text.replace(reOrig, '').trim();
      return { hasTrigger: true, cleaned };
    }
  }
  return { hasTrigger: false, cleaned: text };
}

function analyzeText(text, mode, qid) {
  const normalized = normalizeText(text);
  if (!normalized) return { toToggle: [], unmatched: [] };

  // Trouver les critères de cette question dans PATTERNS
  const critsDeQ = Object.keys(PATTERNS).filter(cid => cid.startsWith(qid.toLowerCase() + '_c'));
  const toToggle = [];  // [{id, kind: 'critere'|'erreur', action: 'coche'|'decoche'}]

  for (const cid of critsDeQ) {
    const p = PATTERNS[cid];
    if (!p) continue;

    if (mode === 'reussi') {
      // Chercher les patterns positifs
      for (const kw of (p.positif || [])) {
        const kwNorm = normalizeText(kw);
        if (matchKeyword(normalized, kwNorm) && !hasNegationBefore(normalized, kwNorm)) {
          toToggle.push({ id: cid, kind: 'critere', action: 'coche' });
          break;
        }
      }
    } else if (mode === 'manque') {
      // Chercher les patterns négatifs
      let matched = false;
      for (const kw of (p.negatif || [])) {
        const kwNorm = normalizeText(kw);
        if (matchKeyword(normalized, kwNorm)) {
          toToggle.push({ id: cid, kind: 'critere', action: 'decoche' });
          matched = true;
          break;
        }
      }
      // Si aucun pattern négatif explicite, on tente aussi : pattern positif précédé d'une négation simple
      if (!matched) {
        for (const kw of (p.positif || [])) {
          const kwNorm = normalizeText(kw);
          if (matchKeyword(normalized, kwNorm) && hasNegationBefore(normalized, kwNorm)) {
            toToggle.push({ id: cid, kind: 'critere', action: 'decoche' });
            break;
          }
        }
      }
    }
  }

  // Détection des erreurs typiques (uniquement en mode 'manque')
  // En mode reussi, on ne coche pas d'erreur (pas de sens didactique).
  if (mode === 'manque') {
    const errsDeQ = (typeof ERREUR_PATTERNS !== 'undefined')
      ? Object.keys(ERREUR_PATTERNS).filter(eid => eid.startsWith(qid.toLowerCase() + '_e'))
      : [];
    for (const eid of errsDeQ) {
      const p = ERREUR_PATTERNS[eid];
      if (!p) continue;
      for (const kw of (p.detection || [])) {
        const kwNorm = normalizeText(kw);
        if (matchKeyword(normalized, kwNorm)) {
          toToggle.push({ id: eid, kind: 'erreur', action: 'coche' });
          break;
        }
      }
    }
  }

  return { toToggle };
}

function matchKeyword(text, keyword) {
  // Échappement regex
  const esc = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Limite de mot avant et après. Pour les expressions multi-mots, ça marche.
  const re = new RegExp('(^|[^a-z0-9])' + esc + '($|[^a-z0-9])', 'i');
  return re.test(text);
}

function hasNegationBefore(text, keyword) {
  const idx = text.indexOf(keyword);
  if (idx === -1) return false;
  const before = text.slice(0, idx).split(/\s+/).slice(-6).join(' ');
  const negations = ['pas', 'aucun', 'aucune', 'manque', 'oublie', 'sans', 'rien', 'jamais', 'ni', 'absente', 'absent'];
  return negations.some(n => new RegExp('\\b' + n + '\\b', 'i').test(before));
}

function applyAnalysis(eleveName, qid, mode, text) {
  const result = analyzeText(text, mode, qid);
  const coches = [];
  const decoches = [];
  const erreursCochees = [];
  const ed = state[eleveName];
  if (!ed.erreurs) ed.erreurs = {};
  result.toToggle.forEach(({ id, kind, action }) => {
    if (kind === 'erreur') {
      // Cocher une erreur (action toujours 'coche' en mode manque)
      if (!ed.erreurs[id]) {
        ed.erreurs[id] = true;
        erreursCochees.push(id);
      }
    } else {
      // Critère
      if (action === 'coche') {
        if (ed.criteres[id] === false) {
          ed.criteres[id] = true;
          coches.push(id);
        }
      } else if (action === 'decoche') {
        if (ed.criteres[id] !== false) {
          ed.criteres[id] = false;
          decoches.push(id);
        }
      }
    }
  });
  return { coches, decoches, erreursCochees };
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderQuestion(q) {
  const ed = state[currentEleve] || {};
  // Garantir tous les champs (défense)
  if (!ed.criteres) ed.criteres = {};
  if (!ed.comm) ed.comm = {};
  if (!ed.nonRedigee) ed.nonRedigee = {};
  if (!ed.langue) ed.langue = {};
  if (!ed.lisibilite) ed.lisibilite = {};
  if (!ed.manque) ed.manque = {};
  if (!ed.reussi) ed.reussi = {};
  if (!ed.erreurs) ed.erreurs = {};
  const score = questionScore(ed, q);
  const nr = !!ed.nonRedigee[q.id];

  let critsHtml = '';
  q.criteres.forEach(c => {
    // Logique inversée : undefined = acquis par défaut, false = explicitement décoché
    const acquis = ed.criteres[c.id] !== false;
    const partiel = acquis && ed.criteresPartiels && ed.criteresPartiels[c.id];
    const partielTitle = partiel && partiel.manque
      ? ` (partiel : ${partiel.manque})`
      : partiel ? ' (partiel)' : '';
    const cls = acquis ? (partiel ? 'acquis partiel' : 'acquis') : '';
    critsHtml += `
      <li class="critere ${cls}" data-crit="${c.id}" title="${escapeHtml((c.labelTu || c.label) + partielTitle)}">
        <span class="check"></span>
        <span class="label">${escapeHtml(c.label)}${partiel ? ' ◐' : ''}</span>
        <span class="pts">${etPts(c.pts)}${partiel ? ' −0,25' : ''} pt${c.pts > 1 ? 's' : ''}</span>
      </li>`;
  });

  // Rendu des erreurs typiques (contre-sens / hors-sujet)
  let errsHtml = '';
  (q.erreurs || []).forEach(err => {
    const coche = !!ed.erreurs[err.id];
    const tagCls = err.categorie === 'contre-sens' ? 'cs' : 'hs';
    const tagLbl = err.categorie === 'contre-sens' ? 'C.-S.' : 'H.-S.';
    errsHtml += `
      <li class="erreur ${coche ? 'cochee' : ''}" data-err="${err.id}" title="${escapeHtml(err.labelTu || err.label)}">
        <span class="check"></span>
        <span class="tag tag-${tagCls}">${tagLbl}</span>
        <span class="label">${escapeHtml(err.label)}</span>
        <span class="pts">${etPts(err.pts)} pt</span>
      </li>`;
  });

  // Ajustements libres (erreurs ajoutées à la main par le prof)
  const ajustsList = (ed.ajustementsLibres && ed.ajustementsLibres[q.id]) || [];
  let ajustsHtml = '';
  ajustsList.forEach((adj, idx) => {
    ajustsHtml += `
      <li class="erreur ajust-libre" data-ajust-idx="${idx}">
        <span class="check ajust-check">✗</span>
        <span class="label">${escapeHtml(adj.label || '(erreur libre)')}</span>
        <span class="pts">${etPts(adj.pts)} pt</span>
        <button class="ajust-del" data-ajust-del="${idx}" data-qid="${q.id}" title="Retirer cet ajustement">×</button>
      </li>`;
  });

  const erreursSection = (errsHtml || ajustsHtml || true) ? `
    <div class="erreurs-section">
      <div class="erreurs-title">Erreurs typiques (−0,25 pt chacune si cochée)${infoIcon('erreurs-section')}</div>
      <ul class="erreurs">${errsHtml}${ajustsHtml}</ul>
      <div class="ajout-libre">
        <input type="text" class="ajust-input" data-qid="${q.id}" placeholder="Une autre erreur à signaler ? Tape-la ici (−0,25 pt)…" title="Tape une erreur que tu remarques mais qui n'est pas dans la liste ci-dessus. Entrée pour l'ajouter." />
        <button class="ajust-add-btn" data-ajust-add="${q.id}" title="Ajouter cet ajustement (−0,25 pt)">+ Ajouter</button>
      </div>
    </div>` : '';

  const commVal = ed.comm[q.id] || '';
  const manqueVal = ed.manque[q.id] || '';
  const reussiVal = ed.reussi[q.id] || '';
  const langVal = ed.langue[q.id] || 0;
  const lisiVal = ed.lisibilite[q.id] || 0;
  const touched = questionTouched(ed, q);

  return `
    <div class="question ${nr ? 'disabled' : ''} ${touched ? 'touched' : ''}" data-qid="${q.id}">
      <div class="q-head">
        <span class="q-num" data-q-zoom="${q.id}">${escapeHtml(q.num)}.</span>
        <span class="q-score">${etPts(score)} / ${etPts(q.bareme)}</span>
      </div>
      <div class="q-enonce">${escapeHtml(q.enonce)}</div>
      <div class="non-redigee">
        <input type="checkbox" id="nr_${q.id}" ${nr ? 'checked' : ''} data-nr="${q.id}">
        <label for="nr_${q.id}">Réponse non rédigée</label>
      </div>
      <ul class="criteres">${critsHtml}</ul>
      ${CTX && CTX.valo ? CTX.valo(q) : ''}
      ${erreursSection}
      <div class="compteurs">
        <div class="compteur">
          <span class="lbl">✏️ Langue${infoIcon('compteur-langue')}</span>
          <span class="val ${langVal > 0 ? 'has-value' : ''}" data-val="langue-${q.id}" title="Les fautes de langue que tu as gardées dans la bande pour cette réponse">${langVal}</span>
        </div>
        <div class="compteur">
          <span class="lbl">👁 Lisibilité${infoIcon('compteur-lisi')}</span>
          <button type="button" class="btn-cpt" data-cpt-minus="lisibilite" data-qid="${q.id}" ${lisiVal === 0 ? 'disabled' : ''} title="Réduire le compteur de passages illisibles pour cette question">−</button>
          <span class="val ${lisiVal > 0 ? 'has-value' : ''}" data-val="lisibilite-${q.id}">${lisiVal}</span>
          <button type="button" class="btn-cpt" data-cpt-plus="lisibilite" data-qid="${q.id}" title="Ajouter un passage illisible pour cette question">+</button>
        </div>
      </div>
      <div class="auto-fields">
        <div class="auto-field manque-field">
          <div class="af-head">
            <label for="manque_${q.id}">Manqué (décoche)${infoIcon('champ-manque')}</label>
            <button type="button" class="af-btn" data-analyze="manque" data-qid="${q.id}" ${MOTS_CLES ? '' : 'disabled'} title="${MOTS_CLES ? 'Analyser le texte tapé et décocher les critères correspondants' : SANS_MOTS_CLES}">Analyser</button>${MOTS_CLES ? '' : '<span class="af-raison">Grisé : sur ce sujet, c’est l’IA qui propose les critères atteints.</span>'}
            <span class="af-status" data-status="manque-${q.id}"></span>
          </div>
          <textarea id="manque_${q.id}" data-field="manque" data-qid="${q.id}" rows="2" placeholder="ex : manque la citation, pas de penanster, oublie le synonyme…">${escapeHtml(manqueVal)}</textarea>
        </div>
        <div class="auto-field reussi-field">
          <div class="af-head">
            <label for="reussi_${q.id}">Réussi (coche)${infoIcon('champ-reussi')}</label>
            <button type="button" class="af-btn" data-analyze="reussi" data-qid="${q.id}" ${MOTS_CLES ? '' : 'disabled'} title="${MOTS_CLES ? 'Analyser le texte tapé et cocher les critères correspondants' : SANS_MOTS_CLES}">Analyser</button>${MOTS_CLES ? '' : '<span class="af-raison">Grisé : sur ce sujet, c’est l’IA qui propose les critères atteints.</span>'}
            <span class="af-status" data-status="reussi-${q.id}"></span>
          </div>
          <textarea id="reussi_${q.id}" data-field="reussi" data-qid="${q.id}" rows="2" placeholder="ex : identifie surdité bouches, cite penanster…">${escapeHtml(reussiVal)}</textarea>
        </div>
      </div>
      <div class="commentaire">
        <div class="comm-head">
          <label for="comm_${q.id}">Commentaire libre (apparaît dans le diagnostic)</label>
          <button type="button" class="af-btn" data-compose="${q.id}" title="Composer un brouillon en \u00ab\u00a0tu\u00a0\u00bb à partir des critères et erreurs cochés">Composer</button>${infoIcon('composer')}
        </div>
        <textarea id="comm_${q.id}" data-comm="${q.id}" rows="2" placeholder="Tape ou dicte un commentaire…">${escapeHtml(commVal)}</textarea>
      </div>
    </div>`;
}

function renderNoteHtml() {
  /* [1.6.0] la note du bloc, dans le mode du sujet : tout vient de totalScore (la seule fonction de note) */
  const ed = state[currentEleve];
  const T = totalScore(ed), { malus, nbNR, finale } = T, ll = T.ll, B = T.brevet;
  let html = `${etPts(finale)} / ${TOTAL}`;   /* [1.6.0, complément 2] la note s'écrit à la française (« 23,75 ») */
  if (malus > 0) {
    html += `<span class="malus">(−${etPts(malus)} pour ${nbNR} NR)</span>`;
  }
  if (T.valo > 0) html += `<span class="malus et-note-valo" style="color:#2d6a2d">(+${etPts(T.valo)} de valorisation)</span>`;
  const plafond = B.plafond != null ? ` Plafond de la langue : ${etPts(B.sur20)}/20, soit ${etPts(B.plafond)} / ${TOTAL} (${ll.total} fautes signalées).` : '';
  if (T.mode === 'cc') {
    html += `<div class="${B.finale < finale ? 'sim-dnb' : 'sim-dnb-info'} et-note-mode" title="Le sujet est en contrôle continu : la note de la copie suit la règle du sujet pour les réponses non rédigées, et le plafond de la langue ne la ramène pas. À côté, la note que la copie aurait en brevet strict (1 ou 2 réponses non rédigées : −1 ; plus de 2 : −2 ; plafond de la langue appliqué). Le mode se choisit dans « Préparer le sujet ».">Contrôle continu. En brevet strict : <strong>${etPts(B.finale)} / ${TOTAL}</strong>${B.malus !== malus ? ` (non rédigées : −${etPts(B.malus)})` : ''}.${B.ramenee ? plafond : ''}</div>`;
  } else if (B.ramenee) {
    html += `<div class="sim-dnb et-note-mode" title="Le sujet est en brevet strict : le plafond de la langue s’applique à la note. Sans lui, la copie aurait ${etPts(B.total)} / ${TOTAL}. Le mode se choisit dans « Préparer le sujet ».">⚠ Brevet strict : note ramenée de ${etPts(B.total)} à <strong>${etPts(B.finale)} / ${TOTAL}</strong>.${plafond}</div>`;
  } else {
    html += `<div class="sim-dnb-info et-note-mode" title="Le sujet est en brevet strict : 1 ou 2 réponses non rédigées : −1 ; plus de 2 : −2 ; le plafond de la langue s’applique à la note. Le mode se choisit dans « Préparer le sujet ».">Brevet strict.${ll.total > 0 ? ` Langue : ${ll.langue} · Lisibilité : ${ll.lisi}` : ''}</div>`;
  }
  if (CTX && CTX.apresNote) html += CTX.apresNote();
  return html;   /* [C20-nuit] la note rendue ; les boutons « Marquer corrigée » et les diapos d'etude_dugain ne sont pas dans la bande */
}

function bindMain() {
  // Clic sur le numéro d'une question : ouvre la modale diapos sur cette question
  // (sauf si on est déjà dans la diapos)
  RACINE.querySelectorAll('[data-q-zoom]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      // Ne pas déclencher si on est déjà dans la modale diapos (boucle)
      if (el.closest('#diapo-body')) return;
      const qid = el.dataset.qZoom;
      if (typeof openDiapoMode === 'function') openDiapoMode(qid);
    });
  });
  // Toggle critère
  RACINE.querySelectorAll('.critere').forEach(el => {
    el.addEventListener('click', () => {
      const qEl = el.closest('.question');
      if (qEl.classList.contains('disabled')) return;
      const cid = el.dataset.crit;
      const ed = state[currentEleve];
      // Logique inversée : si actuellement acquis (undefined OU true), devient false ; sinon devient true
      const etatActuelAcquis = ed.criteres[cid] !== false;
      ed.criteres[cid] = !etatActuelAcquis;
      el.classList.toggle('acquis', ed.criteres[cid] === true);
      // Recalculer score question
      const qid = qEl.dataset.qid;
      const q = QUESTIONS.find(x => x.id === qid);
      qEl.querySelector('.q-score').textContent = `${etPts(questionScore(ed, q))} / ${etPts(q.bareme)}`;   /* [1.6.0, complément 4] à la française */
      saveState();
      renderNoteBloc();
      renderProgress();
      renderSelectEleve();  // mise à jour pastille
    });
  });
  // Toggle erreur typique
  RACINE.querySelectorAll('.erreur:not(.ajust-libre)').forEach(el => {
    el.addEventListener('click', () => {
      const qEl = el.closest('.question');
      if (qEl.classList.contains('disabled')) return;
      const eid = el.dataset.err;
      if (!eid) return;
      const ed = state[currentEleve];
      if (!ed.erreurs) ed.erreurs = {};
      ed.erreurs[eid] = !ed.erreurs[eid];
      el.classList.toggle('cochee', !!ed.erreurs[eid]);
      const qid = qEl.dataset.qid;
      const q = QUESTIONS.find(x => x.id === qid);
      qEl.querySelector('.q-score').textContent = `${etPts(questionScore(ed, q))} / ${etPts(q.bareme)}`;   /* [1.6.0, complément 4] à la française */
      saveState();
      renderNoteBloc();
      renderProgress();
      renderSelectEleve();
    });
  });
  // Ajout d'un ajustement libre
  RACINE.querySelectorAll('.ajust-add-btn[data-ajust-add]').forEach(btn => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.ajustAdd;
      const input = RACINE.querySelector(`.ajust-input[data-qid="${qid}"]`);
      if (!input) return;
      addAjustementLibre(qid, input.value);
    });
  });
  RACINE.querySelectorAll('.ajust-input[data-qid]').forEach(input => {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addAjustementLibre(input.dataset.qid, input.value);
      }
    });
  });
  // Suppression d'un ajustement libre
  RACINE.querySelectorAll('.ajust-del[data-ajust-del]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.ajustDel, 10);
      const qid = btn.dataset.qid;
      removeAjustementLibre(qid, idx);
    });
  });
  // Commentaires
  RACINE.querySelectorAll('textarea[data-comm]').forEach(ta => {
    ta.addEventListener('input', () => {
      const qid = ta.dataset.comm;
      state[currentEleve].comm[qid] = ta.value;
      saveState();
    });
  });
  // Non rédigée — supporte la vue principale ET la modale diapos.
  // Bug avant correction : RACINE.querySelector(...) prenait le PREMIER élément trouvé,
  // qui pouvait être dans une autre modale, créant des incohérences. Maintenant on scope
  // au container parent de la checkbox pour patcher uniquement le bon élément.
  RACINE.querySelectorAll('input[data-nr]').forEach(cb => {
    cb.addEventListener('change', () => {
      const qid = cb.dataset.nr;
      const ed = state[currentEleve];
      if (!ed.nonRedigee) ed.nonRedigee = {};
      ed.nonRedigee[qid] = cb.checked;
      saveState();
      // Trouver le container parent (#main ou #diapo-body) puis l'élément question
      // dans CE container uniquement, pour éviter de patcher la mauvaise instance
      const container = RACINE;
      if (container) {
        const qEl = container.querySelector(`.question[data-qid="${qid}"]`);
        const q = QUESTIONS.find(x => x.id === qid);
        if (qEl && q) {
          qEl.outerHTML = renderQuestion(q);
        }
      }
      // Rebinder les handlers (scopé par bindMain qui requery le DOM entier — c'est OK
      // car les listeners change/click sont remplacés à chaque outerHTML, pas dupliqués)
      bindMain();
      renderNoteBloc();
      renderProgress();
      renderSelectEleve();
    });
  });
  // Compteurs langue/lisibilité (boutons +)
  RACINE.querySelectorAll('[data-cpt-plus]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cptPlus;  // 'langue' ou 'lisibilite'
      const qid = btn.dataset.qid;
      const ed = state[currentEleve];
      ed[cat][qid] = (ed[cat][qid] || 0) + 1;
      saveState();
      updateCompteurUI(qid, cat);
      renderNoteBloc();
    });
  });
  // Compteurs langue/lisibilité (boutons −)
  RACINE.querySelectorAll('[data-cpt-minus]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cptMinus;
      const qid = btn.dataset.qid;
      const ed = state[currentEleve];
      if ((ed[cat][qid] || 0) > 0) {
        ed[cat][qid] = ed[cat][qid] - 1;
        saveState();
        updateCompteurUI(qid, cat);
        renderNoteBloc();
      }
    });
  });
  // Saisie dans champs manque/reussi (sauvegarde + détection mot magique Enter)
  RACINE.querySelectorAll('textarea[data-field]').forEach(ta => {
    ta.addEventListener('input', () => {
      const qid = ta.dataset.qid;
      const field = ta.dataset.field;  // 'manque' ou 'reussi'
      state[currentEleve][field][qid] = ta.value;
      // Si modification, on retire l'indicateur "analysé"
      const status = RACINE.querySelector(`[data-status="${field}-${qid}"]`);
      if (status) { status.textContent = ''; status.classList.remove('fade'); }
      saveState();
    });
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        // Vérifier si la ligne se termine par un mot magique
        const qid = ta.dataset.qid;
        const field = ta.dataset.field;
        const r = detectMotMagique(ta.value);
        if (r.hasTrigger && MOTS_CLES) {
          e.preventDefault();
          ta.value = r.cleaned;
          state[currentEleve][field][qid] = r.cleaned;
          runAnalysis(qid, field);
        }
      }
    });
  });
  // Boutons Analyser
  RACINE.querySelectorAll('[data-analyze]').forEach(btn => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.qid;
      const mode = btn.dataset.analyze;
      runAnalysis(qid, mode);
    });
  });
  // Bouton Composer (génère un brouillon de commentaire à partir des champs)
  RACINE.querySelectorAll('[data-compose]').forEach(btn => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.compose;
      runCompose(qid);
    });
  });
  if (CTX && CTX.valoBrancher) CTX.valoBrancher(RACINE);   /* [1.6.0] le cadre « ✦ Valorisation » de la question : ses trois boutons */
}

function addAjustementLibre(qid, text) {
  const ed = state[currentEleve];
  if (!ed) return;
  if (!ed.ajustementsLibres) ed.ajustementsLibres = {};
  if (!ed.ajustementsLibres[qid]) ed.ajustementsLibres[qid] = [];
  const label = (text || '').trim();
  if (!label) return;
  ed.ajustementsLibres[qid].push({ label, pts: -0.25 });
  saveState();
  // Re-render la question pour refléter
  const qEl = RACINE.querySelector(`.question[data-qid="${qid}"]`);
  const q = QUESTIONS.find(x => x.id === qid);
  if (qEl && q) {
    qEl.outerHTML = renderQuestion(q);
    bindMain();
    bindInfoTriggers();
  }
  renderNoteBloc();
  renderProgress();
  renderSelectEleve();
}

function removeAjustementLibre(qid, idx) {
  const ed = state[currentEleve];
  if (!ed || !ed.ajustementsLibres || !ed.ajustementsLibres[qid]) return;
  ed.ajustementsLibres[qid].splice(idx, 1);
  saveState();
  const qEl = RACINE.querySelector(`.question[data-qid="${qid}"]`);
  const q = QUESTIONS.find(x => x.id === qid);
  if (qEl && q) {
    qEl.outerHTML = renderQuestion(q);
    bindMain();
    bindInfoTriggers();
  }
  renderNoteBloc();
  renderProgress();
  renderSelectEleve();
}

function runAnalysis(qid, mode) {
  if (!MOTS_CLES) return;   /* [C20-nuit N3] les mots-clés sont ceux de Dugain */
  const ed = state[currentEleve];
  const text = ed[mode][qid] || '';
  if (!text.trim()) {
    const status = RACINE.querySelector(`[data-status="${mode}-${qid}"]`);
    if (status) { status.textContent = '(vide)'; status.classList.add('warn'); }
    return;
  }
  const result = applyAnalysis(currentEleve, qid, mode, text);
  saveState();
  // Re-render la question pour refléter les changements visuellement
  const qEl = RACINE.querySelector(`.question[data-qid="${qid}"]`);
  const q = QUESTIONS.find(x => x.id === qid);
  if (qEl && q) {
    qEl.outerHTML = renderQuestion(q);
    bindMain();
    bindInfoTriggers();
    // Re-appliquer le flash sur les critères modifiés
    const all = [...result.coches, ...result.decoches];
    all.forEach(cid => {
      const el = RACINE.querySelector(`.critere[data-crit="${cid}"]`);
      if (el) {
        el.classList.add('auto-changed');
        // Ajouter le pictogramme temporaire
        const mark = document.createElement('span');
        mark.className = 'auto-mark';
        mark.textContent = ' ✨';
        const labelEl = el.querySelector('.label');
        if (labelEl) labelEl.appendChild(mark);
        setTimeout(() => {
          el.classList.remove('auto-changed');
          if (mark.parentNode) mark.parentNode.removeChild(mark);
        }, 5000);
      }
    });
    // Flash sur les erreurs cochées
    (result.erreursCochees || []).forEach(eid => {
      const el = RACINE.querySelector(`.erreur[data-err="${eid}"]`);
      if (el) {
        el.classList.add('auto-changed');
        const mark = document.createElement('span');
        mark.className = 'auto-mark';
        mark.textContent = ' ✨';
        const labelEl = el.querySelector('.label');
        if (labelEl) labelEl.appendChild(mark);
        setTimeout(() => {
          el.classList.remove('auto-changed');
          if (mark.parentNode) mark.parentNode.removeChild(mark);
        }, 5000);
      }
    });
  }
  renderNoteBloc();
  renderProgress();
  renderSelectEleve();
  // Indicateur de statut
  const status = RACINE.querySelector(`[data-status="${mode}-${qid}"]`);
  if (status) {
    const nb = result.coches.length + result.decoches.length + (result.erreursCochees || []).length;
    status.textContent = nb === 0 ? '✓ rien à modifier' : `✓ ${nb} appliqué${nb > 1 ? 's' : ''}`;
    status.classList.remove('warn');
    status.classList.remove('fade');
    setTimeout(() => status.classList.add('fade'), 2500);
  }
}

function runCompose(qid) {
  const ed = state[currentEleve];
  const q = QUESTIONS.find(x => x.id === qid);
  if (!q) return;
  const criteres = ed.criteres || {};
  const criteresPartiels = ed.criteresPartiels || {};
  const erreurs = ed.erreurs || {};

  // Critères acquis pleinement (cochés ou par défaut, MAIS pas marqués comme partiels)
  const acquisLabels = q.criteres
    .filter(c => criteres[c.id] !== false && !criteresPartiels[c.id])
    .map(c => c.labelTu || c.label);
  // Critères acquis partiellement
  const partielsItems = q.criteres
    .filter(c => criteres[c.id] !== false && criteresPartiels[c.id])
    .map(c => ({
      label: c.labelTu || c.label,
      manque: (criteresPartiels[c.id] && criteresPartiels[c.id].manque) || ''
    }));
  // Critères manqués (explicitement décochés)
  const manquesLabels = q.criteres
    .filter(c => criteres[c.id] === false)
    .map(c => c.labelTu || c.label);
  // Erreurs cochées
  const erreursLabels = (q.erreurs || [])
    .filter(e => erreurs[e.id])
    .map(e => e.labelTu || e.label);

  // Si rien n'est manqué ET aucune erreur ET aucun partiel, copie parfaite : commentaire de félicitations bref
  if (manquesLabels.length === 0 && erreursLabels.length === 0 && partielsItems.length === 0) {
    const draft = pickFelicitation();
    insertIntoComm(qid, draft);
    return;
  }

  // Construire un commentaire structuré
  const parts = [];

  // 1. Ce qui est réussi (max 2 phrases pour rester lisible)
  if (acquisLabels.length > 0 && manquesLabels.length > 0) {
    // Mentionner brièvement les réussites
    if (acquisLabels.length === q.criteres.length) {
      parts.push('Tu as bien traité l\u2019essentiel de la question.');
    } else if (acquisLabels.length >= 2) {
      // Reprendre les 1-2 plus représentatifs
      parts.push(acquisLabels[0]);
    } else if (acquisLabels.length === 1) {
      parts.push(acquisLabels[0]);
    }
  }

  // 2. Ce qui manque (transitions naturelles)
  if (manquesLabels.length > 0) {
    // Pour éviter les transformations mécaniques de négation qui sonnent mal,
    // on convertit "Tu identifies X" en "identifier X" (infinitif) puis on introduit
    // par "Il manque encore" (sans deux-points).
    const infinitives = manquesLabels.map(label => {
      // Retirer "Tu " ou "tu " initial
      let s = label.replace(/^Tu\s+/, '').replace(/^tu\s+/, '');
      // Cas particuliers en premier (verbes irréguliers ou avec accent à corriger)
      const cas = [
        [/^identifies\b/i, 'identifier'],
        [/^donnes\b/i, 'donner'],
        [/^justifies\b/i, 'justifier'],
        [/^cites\b/i, 'citer'],
        [/^places\b/i, 'placer'],
        [/^entoures\b/i, 'entourer'],
        [/^repères\b/i, 'repérer'],
        [/^prélèves\b/i, 'prélever'],
        [/^appuies\b/i, 'appuyer'],
        [/^essuies\b/i, 'essuyer'],
        [/^ennuies\b/i, 'ennuyer'],
        [/^approfondis\b/i, 'approfondir'],
        [/^choisis\b/i, 'choisir'],
        [/^réfléchis\b/i, 'réfléchir'],
        [/^illustres\b/i, 'illustrer'],
        [/^trouves\b/i, 'trouver'],
        [/^formules\b/i, 'formuler'],
        [/^nommes\b/i, 'nommer'],
        [/^décris\b/i, 'décrire'],
        [/^relèves\b/i, 'relever'],
        [/^expliques\b/i, 'expliquer'],
        [/^proposes\b/i, 'proposer'],
        [/^énonces\b/i, 'énoncer'],
        [/^développes\b/i, 'développer'],
        [/^rattaches\b/i, 'rattacher']
      ];
      let transformed = false;
      for (const [re, repl] of cas) {
        if (re.test(s)) {
          s = s.replace(re, repl);
          transformed = true;
          break;
        }
      }
      // Fallback générique pour verbes en -es non listés (1er groupe régulier)
      if (!transformed) {
        s = s.replace(/^([a-zàâéèêëîïôûùüç]+)es\b/i, (m, root) => root + 'er');
      }
      return s;
    });
    // Transition sans deux-points : on construit une phrase coulante
    const liste = infinitives.length === 1
      ? infinitives[0]
      : infinitives.slice(0, -1).join(', ') + ' et ' + infinitives[infinitives.length - 1];
    const intro = parts.length > 0
      ? 'Il manquait encore à '
      : 'Il manquait à ';
    parts.push(intro + liste);
  }

  // 3. Erreurs cochées (alertes, sans deux-points pour l'enchaînement)
  if (erreursLabels.length > 0) {
    erreursLabels.forEach(label => {
      // Le labelTu d'erreur commence souvent par "Tu ..." → mettre minuscule après "attention"
      parts.push('attention, ' + label.charAt(0).toLowerCase() + label.slice(1));
    });
  }

  // 4. Validations partielles : mention du critère partiellement couvert + précision optionnelle
  if (partielsItems.length > 0) {
    partielsItems.forEach(item => {
      // Convertir "Tu identifies X" en "tu identifies X mais de manière partielle [: précision]"
      const labelMin = item.label.charAt(0).toLowerCase() + item.label.slice(1);
      // Retirer le point final éventuel pour pouvoir enchaîner
      const labelClean = labelMin.replace(/\.$/, '');
      const suffix = item.manque
        ? ` : ${item.manque}`
        : '';
      parts.push(labelClean + ', mais seulement en partie' + suffix);
    });
  }

  // Assembler avec ponctuation propre + capitalisation après chaque point
  const draft = parts.map((p, i) => {
    let s = p.trim();
    // Toujours capitaliser la 1re lettre (chaque part devient une phrase indépendante)
    s = s.charAt(0).toUpperCase() + s.slice(1);
    if (!/[.!?]$/.test(s)) s += '.';
    return s;
  }).join(' ');

  insertIntoComm(qid, draft);
}

const FELICITATIONS_VARIANTES = [
  'Très bon travail sur cette question.',
  'Excellent, tu as vu tout ce qu\u2019il fallait voir.',
  'Réponse complète et précise.',
  'Tu maîtrises cette question.',
  'Rien à redire, tout est juste.',
  'C\u2019est exactement ce qu\u2019on attendait.'
];

let lastFelicitationIdx = -1;

function pickFelicitation() {
  let idx;
  do {
    idx = Math.floor(Math.random() * FELICITATIONS_VARIANTES.length);
  } while (idx === lastFelicitationIdx && FELICITATIONS_VARIANTES.length > 1);
  lastFelicitationIdx = idx;
  return FELICITATIONS_VARIANTES[idx];
}

function insertIntoComm(qid, draft) {
  const ed = state[currentEleve];
  if (!ed.commGenere) ed.commGenere = {};
  const existing = (ed.comm[qid] || '').trim();
  const lastGenerated = (ed.commGenere[qid] || '').trim();

  // Détection de texte manuel : commentaire existant ≠ dernier texte généré par Composer
  // Si égal : c'est uniquement du Composer pur, on remplace sans warning
  // Si différent : il y a du texte manuel ajouté par le prof, à protéger
  if (existing && existing !== lastGenerated) {
    // Calculer ce qui n'a pas été généré (différence)
    let textManuel = existing;
    if (lastGenerated && existing.startsWith(lastGenerated)) {
      // Cas typique : ancien Composer + ajout manuel à la suite
      textManuel = existing.slice(lastGenerated.length).trim();
    }
    if (textManuel) {
      const confirmMsg = `Tu vas écraser le commentaire actuel.\n\nTexte personnel que tu as ajouté à la main :\n\u00ab\u00a0${textManuel}\u00a0\u00bb\n\nCe texte sera perdu. Confirmer ?`;
      if (!confirm(confirmMsg)) return;
    }
  }

  ed.comm[qid] = draft;
  ed.commGenere[qid] = draft;
  saveState();
  const ta = RACINE.getElementById(`comm_${qid}`);
  if (ta) ta.value = draft;
}

function updateCompteurUI(qid, cat) {
  const ed = state[currentEleve];
  const v = ed[cat][qid] || 0;
  const valEl = RACINE.querySelector(`[data-val="${cat}-${qid}"]`);
  if (valEl) {
    valEl.textContent = v;
    valEl.classList.toggle('has-value', v > 0);
  }
  // Désactiver le bouton − si v=0
  const minusBtn = RACINE.querySelector(`[data-cpt-minus="${cat}"][data-qid="${qid}"]`);
  if (minusBtn) minusBtn.disabled = (v === 0);
}

const INFO_TEXTS = {
  'champ-manque': 'Tape ici en télégraphique tout ce que l\u2019élève a manqué pour cette question. Termine par « ok », « voilà » ou « valide » et appuie sur Entrée : l\u2019app décoche automatiquement les critères correspondants. Exemple : tape « manque la citation, pas de penanster » → les critères "citer Penanster" et "identifier Penanster" se décochent tout seuls. Si l\u2019élève fait une erreur classique (par exemple confondre Dugain avec un personnage), l\u2019app coche aussi automatiquement l\u2019erreur correspondante.',
  'champ-reussi': 'Tape ici ce que l\u2019élève a réussi sur cette question. Termine par « ok » ou « voilà » et appuie sur Entrée. Utile surtout après avoir cliqué sur "Tout décocher" : l\u2019app re-coche les bons critères à partir de ce que tu tapes. Exemple : tape « identifie surdité bouches penanster » → ces trois critères se cochent automatiquement.',
  'composer': 'Génère un commentaire en "tu" prêt à apparaître dans le diagnostic imprimé pour l\u2019élève. L\u2019app prend tous les critères cochés et décochés, plus les erreurs typiques cochées, et compose un texte structuré. Exemple : tu obtiens « Tu identifies Adrien Fournier. En revanche, il te reste à : identifier Penanster. Attention : tu cites Marc Dugain parmi les personnages, c\u2019est l\u2019auteur du roman. » Tu peux éditer ensuite à la main.',
  'sim-dnb': 'Depuis 2026, au vrai DNB, une copie qui a trop de fautes de langue ou d\u2019écriture ne peut plus dépasser un certain plafond, même si le contenu est bon. Cette ligne montre ce que serait la note de l\u2019élève si on appliquait cette règle. Pour le brevet blanc, on garde la vraie note ; cette ligne sert à le sensibiliser à l\u2019importance de la langue.',
  'validate': 'Quand cette copie est entièrement corrigée, clique ici. Tant que tu n\u2019as pas validé, cette copie ne compte pas dans les statistiques classe (moyenne, médiane, etc.). Comme ça les copies en cours ne polluent pas le bilan général. Tu peux toujours dévalider après pour reprendre une copie.',
  'classer-paquet': 'Sur ton bureau, les copies sont rangées dans un ordre précis (par exemple par ordre de remise, ou alphabétique). L\u2019app, elle, affiche les élèves par ordre alphabétique par défaut. Ce bouton te permet de saisir l\u2019ordre exact de ton paquet : tu tapes les initiales (ex : AE pour Audebert Elise), Entrée, et l\u2019app prend en compte cet ordre. Tu n\u2019auras plus à chercher l\u2019élève à chaque fois.',
  'autosave': 'Quand activé (vert), chaque fois que tu valides une copie, un fichier JSON de sauvegarde est téléchargé automatiquement. Ça crée plein de fichiers, mais ça te protège : si ton navigateur plante, tu retrouves le dernier état exact. Tu peux désactiver si ça pollue trop ton dossier Téléchargements.',
  'erreurs-section': 'Ce sont les erreurs typiques qu\u2019on peut anticiper sur cette question (un contre-sens fréquent, un hors-sujet courant). Tu coches celles que l\u2019élève a effectivement faites. Chaque erreur cochée retire 0,25 pt. Si une erreur n\u2019est jamais cochée par personne, c\u2019est qu\u2019elle ne se présente pas dans cette classe — utile à savoir pour la prochaine évaluation.',
  'compteur-langue': 'Compte les fautes d\u2019orthographe, grammaire ou conjugaison sur cette question : celles que tu as gardées dans la bande pour cette réponse ; le nombre se met à jour seul, sans + ni −. Au total sur la copie, à partir de 10 fautes, l\u2019app simule un plafonnement de la note au DNB.',
  'compteur-lisi': 'Compte les passages illisibles ou les écritures très difficiles à déchiffrer sur cette question. Au total sur la copie, à partir de 10 signalements, l\u2019app simule un plafonnement de la note au DNB.'
};

function attachInfoPopup(triggerEl, key) {
  if (!triggerEl) return;
  triggerEl.addEventListener('click', (e) => {
    e.stopPropagation();
    closeAllInfoPopups();
    const text = (!MOTS_CLES && INFO_SANS_DUGAIN[key]) || INFO_TEXTS[key] || '(texte d\u2019aide manquant)';
    const popup = document.createElement('div');
    popup.className = 'info-popup';
    popup.innerHTML = `<button class="info-popup-close" aria-label="Fermer">×</button>${escapeHtml(text)}`;
    RACINE.appendChild(popup); popup.style.position = 'fixed';   /* [C20-nuit] dans le bloc */
    const rect = triggerEl.getBoundingClientRect();
    popup.style.top = (rect.bottom + 8) + 'px';
    popup.style.left = Math.max(8, Math.min(rect.left, innerWidth - 340)) + 'px';
    popup.querySelector('.info-popup-close').addEventListener('click', closeAllInfoPopups);
  });
}

function closeAllInfoPopups() {
  RACINE.querySelectorAll('.info-popup').forEach(p => p.remove());
}

function infoIcon(key) {
  return `<span class="info-trigger" data-info-key="${escapeHtml(key)}" title="Cliquer pour voir l\u2019explication">i</span>`;
}

function bindInfoTriggers() {
  RACINE.querySelectorAll('.info-trigger[data-info-key]').forEach(el => {
    if (el.dataset.bound) return;
    el.dataset.bound = '1';
    attachInfoPopup(el, el.dataset.infoKey);
  });
}

let bilanState = {
  open: false,
  tab: 'overview',
  questionsTri: 'num',
  questionsFiltre: 'all',
  criteresTri: 'qnum',
  criteresFiltre: 'all',
  erreursTri: 'freq-desc',     // 'freq-desc' | 'freq-asc' | 'qnum'
  erreursVue: 'parErreur'      // 'parErreur' | 'parCategorie'
};

function elevesActifs(stateObj, elevesList) {
  return elevesList.filter(name => {
    const ed = stateObj[name];
    if (!ed) return false;
    return ed.validee === true;
  });
}

function statsGlobales(stateObj, elevesList) {
  const actifs = elevesActifs(stateObj, elevesList);
  // "Non corrigées" = ni vide ni validée (en cours, ou pas commencée)
  const nonValidees = elevesList.filter(name => {
    const ed = stateObj[name];
    return !ed || ed.validee !== true;
  });
  if (actifs.length === 0) {
    return {
      nbActifs: 0,
      nbNonCorriges: nonValidees.length,
      nbTotal: elevesList.length,
      moyenne: null,
      mediane: null,
      min: null,
      max: null,
      histo: [],
      notes: [],
      nonCorrigesNoms: nonValidees
    };
  }
  const notes = actifs.map(name => totalScore(stateObj[name]).finale);
  const sorted = [...notes].sort((a, b) => a - b);
  const moy = notes.reduce((a, b) => a + b, 0) / notes.length;
  const med = sorted.length % 2 === 0
    ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
    : sorted[Math.floor(sorted.length / 2)];
  // Histogramme par tranches de 4 (0-3.99, 4-7.99, ..., 36-40)
  const PAS = TOTAL / 10, fx = v => String(Math.round(v * 100) / 100), tranches = Array.from({ length: 10 }, (_, i) => i < 9 ? { min: i * PAS, max: (i + 1) * PAS, label: fx(i * PAS) + '–' + fx((i + 1) * PAS - 0.01) } : { min: 9 * PAS, max: TOTAL + 1, label: fx(9 * PAS) + '–' + fx(TOTAL) });   /* [C20-étude E4a] dix tranches du total du sujet (etude_dugain : 0–3.99 … 36–40) */
  const histo = tranches.map(t => ({
    label: t.label,
    count: notes.filter(n => n >= t.min && n < t.max).length
  }));
  return {
    nbActifs: actifs.length,
    nbNonCorriges: nonValidees.length,
    nbTotal: elevesList.length,
    moyenne: Math.round(moy * 100) / 100,
    mediane: Math.round(med * 100) / 100,
    min: Math.min(...notes),
    max: Math.max(...notes),
    histo,
    notes,
    nonCorrigesNoms: nonValidees
  };
}

function statsParQuestion(stateObj, elevesList, questionsList) {
  const actifs = elevesActifs(stateObj, elevesList);
  return questionsList.map(q => {
    if (actifs.length === 0) {
      return { qid: q.id, num: q.num, enonce: q.enonce, section: q.section, bareme: q.bareme, moyenne: null, pct: null, nbCorriges: 0 };
    }
    // Pour ce calcul, on ne tient pas compte des copies où la question est non rédigée :
    // on compte la moyenne sur les élèves qui ont réellement traité la question.
    const traites = actifs.filter(name => !(stateObj[name].nonRedigee || {})[q.id]);
    if (traites.length === 0) {
      return { qid: q.id, num: q.num, enonce: q.enonce, section: q.section, bareme: q.bareme, moyenne: 0, pct: 0, nbCorriges: 0, nbNR: actifs.length };
    }
    const total = traites.reduce((acc, name) => acc + questionScore(stateObj[name], q), 0);
    const moy = total / traites.length;
    return {
      qid: q.id,
      num: q.num,
      enonce: q.enonce,
      section: q.section,
      bareme: q.bareme,
      moyenne: Math.round(moy * 100) / 100,
      pct: Math.round((moy / q.bareme) * 100),
      nbCorriges: traites.length,
      nbNR: actifs.length - traites.length
    };
  });
}

function statsParCritere(stateObj, elevesList, questionsList) {
  const actifs = elevesActifs(stateObj, elevesList);
  const result = [];
  questionsList.forEach(q => {
    q.criteres.forEach(c => {
      // On exclut les élèves dont la question est marquée non rédigée
      const eligibles = actifs.filter(name => !(stateObj[name].nonRedigee || {})[q.id]);
      const acquis = eligibles.filter(name => (stateObj[name].criteres || {})[c.id] !== false);
      const manques = eligibles.filter(name => (stateObj[name].criteres || {})[c.id] === false);
      const pct = eligibles.length === 0 ? null : Math.round((acquis.length / eligibles.length) * 100);
      result.push({
        cid: c.id,
        label: c.label,
        pts: c.pts,
        qid: q.id,
        qNum: q.num,
        qEnonce: q.enonce,
        section: q.section,
        nbEligibles: eligibles.length,
        nbAcquis: acquis.length,
        nbManques: manques.length,
        pct,
        nomsAcquis: acquis,
        nomsManques: manques
      });
    });
  });
  return result;
}

function statsErreurs(stateObj, elevesList, questionsList) {
  const actifs = elevesActifs(stateObj, elevesList);
  const parErreur = [];  // [{eid, label, qid, qNum, categorie, sousCategorie, nbEleves, pct, noms}]
  questionsList.forEach(q => {
    (q.erreurs || []).forEach(e => {
      const eligibles = actifs.filter(name => !(stateObj[name].nonRedigee || {})[q.id]);
      const coches = eligibles.filter(name => (stateObj[name].erreurs || {})[e.id]);
      const pct = eligibles.length === 0 ? null : Math.round((coches.length / eligibles.length) * 100);
      parErreur.push({
        eid: e.id,
        label: e.label,
        labelTu: e.labelTu,
        qid: q.id,
        qNum: q.num,
        categorie: e.categorie,
        sousCategorie: e.sousCategorie,
        nbEligibles: eligibles.length,
        nbEleves: coches.length,
        pct,
        noms: coches
      });
    });
  });
  // Agrégation par catégorie large
  const parCategorie = { 'contre-sens': { total: 0, sous: {} }, 'hors-sujet': { total: 0, sous: {} } };
  parErreur.forEach(e => {
    if (!parCategorie[e.categorie]) parCategorie[e.categorie] = { total: 0, sous: {} };
    parCategorie[e.categorie].total += e.nbEleves;
    if (!parCategorie[e.categorie].sous[e.sousCategorie]) {
      parCategorie[e.categorie].sous[e.sousCategorie] = 0;
    }
    parCategorie[e.categorie].sous[e.sousCategorie] += e.nbEleves;
  });
  return { parErreur, parCategorie, nbActifs: actifs.length };
}

function statsLangue(stateObj, elevesList) {
  const actifs = elevesActifs(stateObj, elevesList);
  const details = actifs.map(name => {
    const ed = stateObj[name];
    const ll = totalLangueLisibilite(ed);
    const ts = totalScore(ed);
    const sim = ts.sim;   /* [1.6.0] le plafond de la langue, tel que la seule fonction de note l'a calculé (sur la note du brevet strict) */
    return {
      nom: name,
      langue: ll.langue,
      lisi: ll.lisi,
      total: ll.total,
      seuil: sim.seuil,  // null, 'bas', 'haut'
      noteFinale: ts.mode === "cc" ? ts.finale : ts.brevet.total,   /* [1.6.0] à gauche : en contrôle continu la note de la copie, en brevet strict la note avant le plafond ; à droite : la note du brevet strict */
      noteDnbSim: ts.brevet.finale
    };
  });
  const tousZero = details.filter(d => d.total === 0).length;
  const seuilBas = details.filter(d => d.seuil === 'bas').length;
  const seuilHaut = details.filter(d => d.seuil === 'haut').length;
  const moyL = details.length ? Math.round((details.reduce((a, d) => a + d.langue, 0) / details.length) * 10) / 10 : 0;
  const moyLi = details.length ? Math.round((details.reduce((a, d) => a + d.lisi, 0) / details.length) * 10) / 10 : 0;
  return {
    details,
    tousZero,
    seuilBas,
    seuilHaut,
    moyenneLangue: moyL,
    moyenneLisi: moyLi
  };
}

function statsNonRedigees(stateObj, elevesList, questionsList) {
  const actifs = elevesActifs(stateObj, elevesList);
  return questionsList.map(q => {
    const nrEleves = actifs.filter(name => (stateObj[name].nonRedigee || {})[q.id]);
    return {
      qid: q.id,
      num: q.num,
      enonce: q.enonce,
      nbNR: nrEleves.length,
      noms: nrEleves
    };
  }).filter(s => s.nbNR > 0);
}

function renderBilan() {   /* [C20-étude E4a] l'état du bilan, puis celui du bloc remis */
  const sv = [QUESTIONS, state, currentEleve, TOTAL, NR_REGLE, PLAFOND_REGLE, RACINE, MODE]; bilanPoser(); try { renderBilan0(); } finally { [QUESTIONS, state, currentEleve, TOTAL, NR_REGLE, PLAFOND_REGLE, RACINE, MODE] = sv; }
}
function renderBilan0() {
  if (!bilanState.open) return;
  // Actualiser les onglets
  RACINE.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === bilanState.tab);
  });
  const content = RACINE.getElementById('bilan-content');
  switch (bilanState.tab) {
    case 'overview': content.innerHTML = renderBilanOverview(); break;
    case 'questions': content.innerHTML = renderBilanQuestions(); break;
    case 'criteres': content.innerHTML = renderBilanCriteres(); break;
    case 'erreurs': content.innerHTML = renderBilanErreurs(); break;
    case 'langue': content.innerHTML = renderBilanLangue(); break;
    case 'nr': content.innerHTML = renderBilanNR(); break;
  }
  bindBilanInteractions();
}

function renderBilanMeta() {
  const stats = statsGlobales(state, ELEVES);
  return `
    <div class="bilan-meta">
      <strong>${stats.nbActifs} copies validées</strong> sur ${stats.nbTotal} — ${stats.nbNonCorriges} en attente
      ${stats.nbNonCorriges > 0 ? `<span style="display:block;margin-top:3px;font-size:11px;">Non validées : ${(stats.nonCorrigesNoms || []).join(', ')}</span>` : ''}
    </div>`;
}

function renderBilanOverview() {
  const stats = statsGlobales(state, ELEVES);
  if (stats.nbActifs === 0) {
    return renderBilanMeta() + '<div class="empty-msg">Aucune copie corrigée pour l\u2019instant.</div>';
  }
  const maxCount = Math.max(...stats.histo.map(h => h.count));
  let histoHtml = '<div class="histo">';
  stats.histo.forEach(h => {
    const w = maxCount === 0 ? 0 : Math.round((h.count / maxCount) * 100);
    histoHtml += `
      <div class="histo-row">
        <span class="range">${h.label}</span>
        <div class="bar-wrap"><div class="bar" style="width:${w}%;"></div></div>
        <span class="count">${h.count}</span>
      </div>`;
  });
  histoHtml += '</div>';

  return renderBilanMeta() + `
    <div class="stat-block">
      <h3>Vue d\u2019ensemble</h3>
      <div class="stat-grid">
        <div class="stat-card"><div class="lbl">Moyenne</div><div class="val">${stats.moyenne}</div></div>
        <div class="stat-card"><div class="lbl">Médiane</div><div class="val">${stats.mediane}</div></div>
        <div class="stat-card"><div class="lbl">Min</div><div class="val">${stats.min}</div></div>
        <div class="stat-card"><div class="lbl">Max</div><div class="val">${stats.max}</div></div>
      </div>
    </div>
    <div class="stat-block">
      <h3>Répartition des notes (sur ${TOTAL})</h3>
      ${histoHtml}
    </div>`;
}

function renderBilanQuestions() {
  let stats = statsParQuestion(state, ELEVES, QUESTIONS);
  if (statsGlobales(state, ELEVES).nbActifs === 0) {
    return renderBilanMeta() + '<div class="empty-msg">Aucune copie corrigée pour l\u2019instant.</div>';
  }
  // Filtre
  if (bilanState.questionsFiltre !== 'all') {
    stats = stats.filter(s => s.section === bilanState.questionsFiltre);
  }
  // Tri
  if (bilanState.questionsTri === 'pct-asc') stats.sort((a, b) => (a.pct || 0) - (b.pct || 0));
  else if (bilanState.questionsTri === 'pct-desc') stats.sort((a, b) => (b.pct || 0) - (a.pct || 0));
  // Sinon : ordre original (par num)

  let html = renderBilanMeta();
  html += `
    <div class="filtre-section">
      <label>Filtre :</label>
      <button class="filtre-btn ${bilanState.questionsFiltre === 'all' ? 'active' : ''}" data-q-filtre="all">Tout</button>
      <button class="filtre-btn ${bilanState.questionsFiltre === 'comprehension' ? 'active' : ''}" data-q-filtre="comprehension">Compréhension</button>
      <button class="filtre-btn ${bilanState.questionsFiltre === 'grammaire' ? 'active' : ''}" data-q-filtre="grammaire">Grammaire</button>
      <span style="flex:1;"></span>
      <label>Tri :</label>
      <button class="tri-btn ${bilanState.questionsTri === 'num' ? 'active' : ''}" data-q-tri="num">N°</button>
      <button class="tri-btn ${bilanState.questionsTri === 'pct-asc' ? 'active' : ''}" data-q-tri="pct-asc">Moins réussies ↓</button>
      <button class="tri-btn ${bilanState.questionsTri === 'pct-desc' ? 'active' : ''}" data-q-tri="pct-desc">Mieux réussies ↑</button>
    </div>`;
  stats.forEach(s => {
    const pct = s.pct === null ? 0 : s.pct;
    html += `
      <div class="question-stat">
        <div class="qs-head">
          <span class="qs-num">Q${escapeHtml(s.num)} — moy. ${s.moyenne}/${s.bareme}</span>
          <span class="qs-pct">${pct}%</span>
        </div>
        <div class="qs-enonce">${escapeHtml(s.enonce)}</div>${COMPETENCE ? COMPETENCE(s.qid) : ''}
        <div class="qs-progress"><div class="qs-progress-fill" style="width:${pct}%;"></div></div>
        <div style="font-size:10.5px;color:var(--muted);margin-top:3px;">
          ${s.nbCorriges} copies${s.nbNR ? ' · ' + s.nbNR + ' non rédigée' + (s.nbNR > 1 ? 's' : '') : ''}
        </div>
      </div>`;
  });
  return html;
}

function renderBilanCriteres() {
  if (statsGlobales(state, ELEVES).nbActifs === 0) {
    return renderBilanMeta() + '<div class="empty-msg">Aucune copie corrigée pour l\u2019instant.</div>';
  }
  let stats = statsParCritere(state, ELEVES, QUESTIONS);
  // Filtre
  if (bilanState.criteresFiltre !== 'all') {
    stats = stats.filter(s => s.section === bilanState.criteresFiltre);
  }
  // Tri
  if (bilanState.criteresTri === 'pct-asc') stats.sort((a, b) => (a.pct === null ? 100 : a.pct) - (b.pct === null ? 100 : b.pct));
  else if (bilanState.criteresTri === 'pct-desc') stats.sort((a, b) => (b.pct === null ? -1 : b.pct) - (a.pct === null ? -1 : a.pct));
  // Sinon : ordre par question

  let html = renderBilanMeta();
  html += `
    <div class="filtre-section">
      <label>Filtre :</label>
      <button class="filtre-btn ${bilanState.criteresFiltre === 'all' ? 'active' : ''}" data-c-filtre="all">Tout</button>
      <button class="filtre-btn ${bilanState.criteresFiltre === 'comprehension' ? 'active' : ''}" data-c-filtre="comprehension">Compréhension</button>
      <button class="filtre-btn ${bilanState.criteresFiltre === 'grammaire' ? 'active' : ''}" data-c-filtre="grammaire">Grammaire</button>
      <span style="flex:1;"></span>
      <label>Tri :</label>
      <button class="tri-btn ${bilanState.criteresTri === 'qnum' ? 'active' : ''}" data-c-tri="qnum">Question</button>
      <button class="tri-btn ${bilanState.criteresTri === 'pct-asc' ? 'active' : ''}" data-c-tri="pct-asc">Moins acquis ↓</button>
      <button class="tri-btn ${bilanState.criteresTri === 'pct-desc' ? 'active' : ''}" data-c-tri="pct-desc">Plus acquis ↑</button>
    </div>
    <p style="font-size:11px;color:var(--muted);font-style:italic;margin:6px 0 12px;">
      Clique sur un critère pour voir les élèves concernés.
    </p>`;
  stats.forEach(s => {
    const pct = s.pct === null ? '—' : s.pct + '%';
    let cls = 'medium';
    if (s.pct !== null) {
      if (s.pct >= 75) cls = 'good';
      else if (s.pct < 50) cls = 'bad';
    }
    html += `
      <div class="critere-stat" data-cid="${escapeHtml(s.cid)}">
        <div class="cs-head">
          <span class="cs-label">${escapeHtml(s.label)}</span>
          <span class="cs-pct ${cls}">${pct} · ${s.nbAcquis}/${s.nbEligibles}</span>
        </div>
        <div class="cs-q-context">Q${escapeHtml(s.qNum)} · ${s.pts} pt${s.pts > 1 ? 's' : ''}</div>
        <div class="cs-detail">
          <div class="cs-detail-section">
            <span class="lbl">Acquis (${s.nbAcquis}) :</span>
            <span class="names">${s.nomsAcquis && s.nomsAcquis.length ? s.nomsAcquis.map(escapeHtml).join(', ') : '—'}</span>
          </div>
          <div class="cs-detail-section">
            <span class="lbl">Manqué (${s.nbManques}) :</span>
            <span class="names">${s.nomsManques && s.nomsManques.length ? s.nomsManques.map(escapeHtml).join(', ') : '—'}</span>
          </div>
        </div>
      </div>`;
  });
  return html;
}

function renderBilanErreurs() {
  if (statsGlobales(state, ELEVES).nbActifs === 0) {
    return renderBilanMeta() + '<div class="empty-msg">Aucune copie corrigée pour l\u2019instant.</div>';
  }
  const stats = statsErreurs(state, ELEVES, QUESTIONS);
  let html = renderBilanMeta();
  // Sélecteur de vue
  html += `
    <div class="filtre-section">
      <label>Vue :</label>
      <button class="filtre-btn ${bilanState.erreursVue === 'parErreur' ? 'active' : ''}" data-e-vue="parErreur">Par erreur</button>
      <button class="filtre-btn ${bilanState.erreursVue === 'parCategorie' ? 'active' : ''}" data-e-vue="parCategorie">Par catégorie</button>
      <span style="flex:1;"></span>`;
  if (bilanState.erreursVue === 'parErreur') {
    html += `
      <label>Tri :</label>
      <button class="tri-btn ${bilanState.erreursTri === 'freq-desc' ? 'active' : ''}" data-e-tri="freq-desc">Plus fréquentes ↓</button>
      <button class="tri-btn ${bilanState.erreursTri === 'freq-asc' ? 'active' : ''}" data-e-tri="freq-asc">Moins fréquentes ↑</button>
      <button class="tri-btn ${bilanState.erreursTri === 'qnum' ? 'active' : ''}" data-e-tri="qnum">Question</button>`;
  }
  html += `</div>`;

  if (bilanState.erreursVue === 'parErreur') {
    let list = stats.parErreur.slice();
    if (bilanState.erreursTri === 'freq-desc') list.sort((a, b) => b.nbEleves - a.nbEleves);
    else if (bilanState.erreursTri === 'freq-asc') list.sort((a, b) => a.nbEleves - b.nbEleves);
    // sinon qnum : déjà dans l'ordre de QUESTIONS

    html += `<p style="font-size:11px;color:var(--muted);font-style:italic;margin:6px 0 12px;">
      Clique sur une erreur pour voir les élèves concernés. Les erreurs jamais cochées (0 élève) sont à revoir : libellé peu clair, ou erreur trop rare pour être pertinente.
    </p>`;
    list.forEach(e => {
      const tagCls = e.categorie === 'contre-sens' ? 'cs' : 'hs';
      const tagLbl = e.categorie === 'contre-sens' ? 'C.-S.' : 'H.-S.';
      const pct = e.pct === null ? '—' : e.pct + '%';
      let cls = 'medium';
      if (e.nbEleves === 0) cls = 'good';   // 0 élève = bonne nouvelle (ou erreur à revoir)
      else if (e.pct >= 50) cls = 'bad';
      html += `
        <div class="critere-stat" data-eid="${escapeHtml(e.eid)}">
          <div class="cs-head">
            <span class="cs-label">
              <span class="tag tag-${tagCls}" style="font-size:9px;padding:1px 4px;margin-right:4px;border-radius:2px;">${tagLbl}</span>
              ${escapeHtml(e.label)}
            </span>
            <span class="cs-pct ${cls}">${e.nbEleves}/${e.nbEligibles} · ${pct}</span>
          </div>
          <div class="cs-q-context">Q${escapeHtml(e.qNum)} · ${escapeHtml(e.sousCategorie)}</div>
          <div class="cs-detail">
            <div class="cs-detail-section">
              <span class="lbl">Concernés (${e.nbEleves}) :</span>
              <span class="names">${e.noms.length ? e.noms.map(escapeHtml).join(', ') : 'aucun élève'}</span>
            </div>
          </div>
        </div>`;
    });
    return html;
  }

  // Vue par catégorie
  const totalActifs = stats.nbActifs;
  Object.keys(stats.parCategorie).forEach(cat => {
    const data = stats.parCategorie[cat];
    const tagCls = cat === 'contre-sens' ? 'cs' : 'hs';
    const catLbl = cat === 'contre-sens' ? 'Contre-sens' : 'Hors-sujet';
    html += `
      <div class="stat-block">
        <h3><span class="tag tag-${tagCls}" style="margin-right:6px;">${cat === 'contre-sens' ? 'C.-S.' : 'H.-S.'}</span>${catLbl}</h3>
        <div style="font-size:13px;margin-bottom:8px;">
          <strong>Total cumulé sur la classe</strong> : ${data.total} occurrences (toutes copies confondues)
        </div>`;
    const sousArr = Object.entries(data.sous).sort((a, b) => b[1] - a[1]);
    if (sousArr.length > 0) {
      html += `<div style="font-size:12px;color:var(--muted);margin-bottom:4px;">Ventilation par sous-catégorie :</div>
        <ul style="list-style:none;padding:0;margin:0;">`;
      sousArr.forEach(([sub, count]) => {
        html += `<li style="padding:3px 0;font-size:13px;">
          <span style="display:inline-block;min-width:200px;">${escapeHtml(sub)}</span>
          <strong>${count}</strong> occurrences
        </li>`;
      });
      html += `</ul>`;
    }
    html += `</div>`;
  });
  return html;
}

function renderBilanLangue() {
  if (statsGlobales(state, ELEVES).nbActifs === 0) {
    return renderBilanMeta() + '<div class="empty-msg">Aucune copie corrigée pour l\u2019instant.</div>';
  }
  const stats = statsLangue(state, ELEVES);
  let html = renderBilanMeta();
  html += `
    <div class="stat-block">
      <h3>Synthèse maîtrise de la langue</h3>
      <div class="stat-grid">
        <div class="stat-card"><div class="lbl">Moy. langue ✏️</div><div class="val">${stats.moyenneLangue}</div></div>
        <div class="stat-card"><div class="lbl">Moy. lisibilité 👁</div><div class="val">${stats.moyenneLisi}</div></div>
        <div class="stat-card"><div class="lbl">Plafond DNB simulé (haut)</div><div class="val" style="color:var(--rouge);">${stats.seuilHaut}</div></div>
        <div class="stat-card"><div class="lbl">Plafond DNB simulé (bas)</div><div class="val" style="color:#c89a3a;">${stats.seuilBas}</div></div>
        <div class="stat-card"><div class="lbl">Sans plafond</div><div class="val" style="color:var(--vert);">${stats.details.length - stats.seuilHaut - stats.seuilBas}</div></div>
      </div>
    </div>`;
  const aRisque = stats.details.filter(d => d.seuil !== null).sort((a, b) => b.total - a.total);
  if (aRisque.length > 0) {
    html += '<div class="stat-block"><h3>Élèves avec simulation DNB plafonnée</h3>';
    aRisque.forEach(d => {
      html += `
        <div class="langue-row">
          <span class="nom">${escapeHtml(d.nom)}</span>
          <span class="counts">✏️ ${d.langue} · 👁 ${d.lisi} (total ${d.total})</span>
          <span class="seuil ${d.seuil}">${d.noteFinale}/${TOTAL} → ${d.noteDnbSim}/${TOTAL}</span>
        </div>`;
    });
    html += '</div>';
  }
  const propres = stats.details.filter(d => d.total === 0);
  if (propres.length > 0) {
    html += `<div class="stat-block"><h3>Copies sans aucune faute signalée (${propres.length})</h3>`;
    html += '<p style="font-size:12px;color:var(--muted);">' + (propres || []).map(d => escapeHtml(d.nom)).join(', ') + '</p>';
    html += '</div>';
  }
  if (FAUTES_TYPE) html += FAUTES_TYPE();   /* [C20-étude E4a] les fautes gardées, par type */
  return html;
}

function renderBilanNR() {
  if (statsGlobales(state, ELEVES).nbActifs === 0) {
    return renderBilanMeta() + '<div class="empty-msg">Aucune copie corrigée pour l\u2019instant.</div>';
  }
  const stats = statsNonRedigees(state, ELEVES, QUESTIONS);
  let html = renderBilanMeta();
  if (stats.length === 0) {
    html += '<div class="empty-msg">Aucune réponse non rédigée. 🎉</div>';
    return html;
  }
  // Trier par nombre décroissant
  stats.sort((a, b) => b.nbNR - a.nbNR);
  html += '<div class="stat-block"><h3>Réponses non rédigées par question</h3>';
  stats.forEach(s => {
    html += `
      <div class="nr-row">
        <span class="qid">Q${escapeHtml(s.num)}</span>
        <span class="count">${s.nbNR} élève${s.nbNR > 1 ? 's' : ''}</span>
        <span class="nb-names">${(s.noms || []).map(escapeHtml).join(', ')}</span>
      </div>`;
  });
  html += '</div>';
  return html;
}

function bindBilanInteractions() {
  // Filtres et tris questions
  RACINE.querySelectorAll('[data-q-filtre]').forEach(btn => {
    btn.addEventListener('click', () => {
      bilanState.questionsFiltre = btn.dataset.qFiltre;
      renderBilan();
    });
  });
  RACINE.querySelectorAll('[data-q-tri]').forEach(btn => {
    btn.addEventListener('click', () => {
      bilanState.questionsTri = btn.dataset.qTri;
      renderBilan();
    });
  });
  // Filtres et tris critères
  RACINE.querySelectorAll('[data-c-filtre]').forEach(btn => {
    btn.addEventListener('click', () => {
      bilanState.criteresFiltre = btn.dataset.cFiltre;
      renderBilan();
    });
  });
  RACINE.querySelectorAll('[data-c-tri]').forEach(btn => {
    btn.addEventListener('click', () => {
      bilanState.criteresTri = btn.dataset.cTri;
      renderBilan();
    });
  });
  // Vues et tris erreurs
  RACINE.querySelectorAll('[data-e-vue]').forEach(btn => {
    btn.addEventListener('click', () => {
      bilanState.erreursVue = btn.dataset.eVue;
      renderBilan();
    });
  });
  RACINE.querySelectorAll('[data-e-tri]').forEach(btn => {
    btn.addEventListener('click', () => {
      bilanState.erreursTri = btn.dataset.eTri;
      renderBilan();
    });
  });
  // Clic sur critère pour expand
  RACINE.querySelectorAll('.critere-stat').forEach(el => {
    el.addEventListener('click', () => {
      el.classList.toggle('expanded');
    });
  });
}

function buildDiagnosticHtml(eleveName, ed) {
  const compr = QUESTIONS.filter(q => q.section === 'comprehension');
  const gram = QUESTIONS.filter(q => q.section === 'grammaire');
  // Mode autocorrection : aucune note ne doit apparaître dans le fichier élève.
  // Détecté tôt pour que renderQ y ait accès via closure.
  const hideNotes = isHideNotesInDiagnostic();

  // Formatte un nombre de points en français : "0,5 pt" / "0,25 pt"
  function fmtPts(n) {
    const s = n.toFixed(2).replace(/\.?0+$/, '');
    return s.replace('.', ',') + ' pt';
  }

  function renderQ(q) {
    if (ed.nonRedigee[q.id]) {
      return `
        <div class="question">
          <div class="q-head"><span class="q-num">${escapeHtml(q.num)}.</span></div>
          <div class="q-enonce">${escapeHtml(q.enonce)}</div>${REPONSE ? REPONSE(q) : ''}
          <div class="non-redigee-info">Réponse non rédigée.</div>
        </div>`;
    }
    // Calcul préalable : somme des critères acquis (avant plafonnement) pour décider
    // si on peut afficher les points par ligne sans induire en erreur.
    // En mode hideNotes ON, on ne calcule rien d'affiché ; mais en mode OFF, on doit savoir
    // si la somme nominale dépasse le barème pour cacher les valeurs par ligne dans ce cas.
    let sommeCriteresAcquis = 0;
    q.criteres.forEach(c => {
      const acquis = (ed.criteres || {})[c.id] !== false;
      const partiel = acquis && (ed.criteresPartiels || {})[c.id];
      if (acquis && !partiel) sommeCriteresAcquis += c.pts;
      else if (acquis && partiel) sommeCriteresAcquis += Math.max(0, c.pts - 0.25);
    });
    const depassementBareme = sommeCriteresAcquis > q.bareme + 0.001; // tolérance arrondi
    // On affiche toujours les points par ligne (sauf en mode autocorrection hideNotes).
    // En cas de dépassement du barème, les points par ligne restent affichés : la note
    // de plafonnement ci-dessous explique pourquoi leur somme « déborde » et indique le
    // total réellement retenu, pour que la fiche reste recomptable par l'élève.
    const afficherPointsParLigne = !hideNotes;

    let critsHtml = '';
    q.criteres.forEach(c => {
      const acquis = (ed.criteres || {})[c.id] !== false;
      const partiel = acquis && (ed.criteresPartiels || {})[c.id];
      let txt = c.labelTu || c.label;
      let cls = 'manque';
      let pointsAffiches = '';
      if (acquis && partiel) {
        cls = 'partiel';
        const precision = partiel.manque ? ` — ${partiel.manque}` : '';
        txt = txt + ' (mais en partie seulement' + precision + ')';
        if (afficherPointsParLigne) {
          const ptsObtenus = Math.max(0, c.pts - 0.25);
          pointsAffiches = `<span class="pts-ligne pts-partiel">${escapeHtml(fmtPts(ptsObtenus))}</span>`;
        }
      } else if (acquis) {
        cls = 'acquis';
        if (afficherPointsParLigne) {
          pointsAffiches = `<span class="pts-ligne pts-acquis">${escapeHtml(fmtPts(c.pts))}</span>`;
        }
      }
      critsHtml += `<li class="${cls}">${escapeHtml(txt)}${pointsAffiches}</li>`;
    });

    // Note de plafonnement (uniquement en mode OFF + dépassement)
    let plafondInfo = '';
    if (!hideNotes && depassementBareme) {
      const scoreQ = questionScore(ed, q);
      plafondInfo = `<div class="plafond-info">Tu as donné plus de bonnes réponses que le barème n'en compte : le total de la question est ramené à son maximum. Total retenu : <strong>${escapeHtml(fmtPts(scoreQ))}</strong> sur ${escapeHtml(fmtPts(q.bareme))}.</div>`;
    }

    // Section erreurs cochées
    let erreursHtml = '';
    const erreursCochees = (q.erreurs || []).filter(e => (ed.erreurs || {})[e.id]);
    if (erreursCochees.length > 0) {
      let items = '';
      erreursCochees.forEach(e => {
        const cls = e.categorie === 'contre-sens' ? 'erreur-cs' : 'erreur-hs';
        const ptsErr = hideNotes ? '' : `<span class="pts-ligne pts-erreur">−0,25 pt</span>`;
        items += `<li class="${cls}">${escapeHtml(e.labelTu || e.label)}${ptsErr}</li>`;
      });
      erreursHtml = `<ul class="erreurs-diag">${items}</ul>`;
    }
    // Ajustements libres ajoutés par le prof (pénalités personnalisées)
    const ajustsList = (ed.ajustementsLibres || {})[q.id] || [];
    if (ajustsList.length > 0) {
      let items = '';
      ajustsList.forEach(adj => {
        const ptsAdj = hideNotes ? '' : `<span class="pts-ligne pts-erreur">${escapeHtml(fmtPts(adj.pts || 0))}</span>`;
        items += `<li class="erreur-hs">${escapeHtml(adj.label || '(ajustement)')}${ptsAdj}</li>`;
      });
      erreursHtml += `<ul class="erreurs-diag">${items}</ul>`;
    }
    const comm = ed.comm[q.id] && ed.comm[q.id].trim();
    const commHtml = comm ? `<div class="commentaire-libre">${escapeHtml(comm)}</div>` : '';
    return `
      <div class="question">
        <div class="q-head"><span class="q-num">${escapeHtml(q.num)}.</span></div>
        <div class="q-enonce">${escapeHtml(q.enonce)}</div>${REPONSE ? REPONSE(q) : ''}
        <ul class="criteres">${critsHtml}</ul>
        ${plafondInfo}
        ${erreursHtml}
        ${commHtml}
      </div>`;
  }


  const T160 = totalScore(ed), { brut, malus, nbNR } = T160, finale = T160.avant;   /* [1.6.0] la note avant le plafond, et le plafond, lus dans la seule fonction de note */
  const ll = totalLangueLisibilite(ed);
  const sim = simulationDnb(finale, ll);
  // (hideNotes déjà déclaré plus haut)
  let malusInfo = '';
  if (malus > 0) {
    const m = malus;   /* [C20-étude E4a] le malus du sujet (etude_dugain : 2 → 1, 3 et plus → 2) */
    malusInfo = `<p class="malus-info">Attention : ${nbNR} réponses non rédigées → malus de −${etPts(m)} point${m>1?'s':''} à appliquer.</p>`;
  }

  // Bandeau langue / DNB simulé
  // En mode autocorrection, on n'affiche JAMAIS de note (ni la note brute, ni la note DNB plafonnée).
  // Si l'élève a des fautes, on garde un avertissement neutre.
  let bandeauLangue = '';
  if (hideNotes) {
    // Variante sans aucune note, quel que soit le nombre de fautes
    if (ll.total > 0) {
      bandeauLangue = `
        <div class="bandeau-langue info">
          <h3>Maîtrise de la langue</h3>
          <p>Des fautes de langue ou de lisibilité ont été signalées dans ta copie. Reprends-les attentivement lors de ton autocorrection.</p>
        </div>`;
    }
  } else if (sim.applique) {
    bandeauLangue = `
      <div class="bandeau-langue">
        <h3>Maîtrise de la langue</h3>
        <p>Ta copie présente trop de fautes d\u2019orthographe, de grammaire, de syntaxe ou de lisibilité (${ll.total} signalements).</p>
        ${sim.plafondSur20 < 10 ? `<p>Au <strong>DNB</strong>, selon la note de service du 11 septembre 2026, dans le cas des épreuves dont la dimension rédactionnelle est majeure, une copie défaillante sur la plupart des aspects relatifs à la maîtrise de la langue ne peut avoir la moyenne.</p>` : ''}
        <table class="notes-comparees">
          <tr><td>Note conservée pour ce brevet blanc :</td><td class="note-val">${etPts(finale)} / ${etPts(TOTAL)}</td></tr>
          <tr><td>Note plafonnée selon le barème de ce brevet blanc :</td><td class="note-val note-dnb">${etPts(sim.plafondSur40)} / ${etPts(TOTAL)} (soit ${etPts(sim.plafondSur20)}/20)</td></tr>
        </table>
      </div>`;
  } else if (ll.total > 0) {
    bandeauLangue = `
      <div class="bandeau-langue info">
        <h3>Maîtrise de la langue</h3>
        <p>Fautes signalées : ${ll.langue} en langue, ${ll.lisi} en lisibilité. Reste vigilant pour le DNB officiel.</p>
      </div>`;
  }

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<title>Diagnostic — ${escapeHtml(eleveName)}</title>
<style>
@page { size: A4; margin: 1.5cm; }
* { box-sizing: border-box; }
body {
  font-family: 'EB Garamond', Georgia, serif;
  color: #1a1a1a;
  max-width: 18cm;
  margin: 0 auto;
  padding: 0.5cm;
  line-height: 1.4;
  font-size: 11pt;
}
header {
  border-bottom: 2px solid #1a1a1a;
  padding-bottom: 0.5em;
  margin-bottom: 0.8em;
}
header h1 {
  font-size: 14pt;
  margin: 0 0 0.2em 0;
  font-variant: small-caps;
  letter-spacing: 0.5px;
}
header .meta {
  display: flex;
  justify-content: space-between;
  font-size: 10pt;
  color: #555;
}
.consigne {
  background: #f4f1e8;
  border-left: 3px solid #8a6a3b;
  padding: 0.5em 0.8em;
  margin: 0.8em 0 1em 0;
  font-size: 10pt;
  font-style: italic;
}
.consigne strong { font-style: normal; color: #8a6a3b; }
.section-title {
  font-variant: small-caps;
  letter-spacing: 1px;
  color: #8a6a3b;
  margin: 1em 0 0.4em 0;
  font-size: 10.5pt;
  border-bottom: 1px solid #d4b87a;
  padding-bottom: 2px;
}
.question {
  margin-bottom: 0.9em;
  page-break-inside: avoid;
}
.q-head { margin-bottom: 0.15em; }
.q-num { font-weight: bold; color: #8a6a3b; font-size: 11pt; }
.q-enonce {
  font-style: italic;
  color: #444;
  font-size: 10pt;
  margin-bottom: 0.2em;
}
.criteres { margin: 0.2em 0 0.2em 1em; padding: 0; list-style: none; }
.criteres li { padding: 0.05em 0; font-size: 10.5pt; display: flex; justify-content: space-between; align-items: baseline; gap: 0.5em; }
.criteres li > .pts-ligne { flex-shrink: 0; }
/* Points affichés à droite des critères et erreurs (mode notes affichées uniquement) */
.pts-ligne {
  font-size: 9.5pt;
  font-weight: 600;
  white-space: nowrap;
  padding: 0 0.4em;
  border-radius: 3px;
}
.pts-acquis { background: #e8f4e8; color: #2d6a2d; }
.pts-partiel { background: #fef5e0; color: #8a5a1a; }
.pts-erreur { background: #fde6e0; color: #a23a3a; }
/* Note de plafonnement (élève a coché plus de critères que le barème ne permet) */
.plafond-info {
  margin: 0.4em 0 0.2em 1em;
  padding: 0.3em 0.6em;
  background: #f8f0e0;
  border-left: 3px solid #c0902a;
  font-size: 9.5pt;
  font-style: italic;
  color: #6a4a1a;
}
/* Note finale pré-remplie en mode OFF */
.case-note.remplie {
  background: #e8f4e8;
  color: #2d6a2d;
  font-weight: bold;
  padding: 2pt 8pt;
  border: 1.5pt solid #2d6a2d;
  border-radius: 4pt;
}
.acquis::before {
  content: "✓ ";
  color: #2d6a2d;
  font-weight: bold;
  margin-right: 0.3em;
}
.manque::before {
  content: "✗ ";
  color: #a23a3a;
  font-weight: bold;
  margin-right: 0.3em;
}
.acquis { color: #2d6a2d; }
.manque { color: #a23a3a; }
.partiel::before {
  content: "◐ ";
  color: #c0902a;
  font-weight: bold;
  margin-right: 0.3em;
}
.partiel { color: #8a5a1a; }
.erreurs-diag { margin: 0.3em 0 0.2em 1em; padding: 0.3em 0.5em; list-style: none; background: #fff7f0; border-left: 3px solid #c0502a; }
.erreurs-diag li { padding: 0.1em 0; font-size: 10.5pt; display: flex; justify-content: space-between; align-items: baseline; gap: 0.5em; }
.erreurs-diag li > .pts-ligne { flex-shrink: 0; }
.erreurs-diag li::before { content: "⚠ "; font-weight: bold; margin-right: 0.3em; }
.erreurs-diag .erreur-cs { color: #a23a2a; }
.erreurs-diag .erreur-cs::before { color: #a23a2a; }
.erreurs-diag .erreur-hs { color: #8a5a1a; }
.erreurs-diag .erreur-hs::before { color: #8a5a1a; }
.commentaire-libre {
  margin: 0.25em 0 0 1em;
  padding: 0.35em 0.6em;
  background: #fafaf5;
  border-left: 2px solid #8a6a3b;
  font-size: 10pt;
  font-style: italic;
  color: #444;
}
.commentaire-libre::before {
  content: "✎ ";
  font-style: normal;
  color: #8a6a3b;
}
.non-redigee-info {
  color: #a23a3a;
  font-style: italic;
  font-size: 10pt;
  margin-left: 1em;
}
.malus-info {
  color: #a23a3a;
  font-size: 10pt;
  font-style: italic;
  margin: 0.5em 0;
}
.bandeau-langue {
  margin: 0.8em 0;
  padding: 0.7em 0.9em;
  background: #fff5f5;
  border: 1.5px solid #a23a3a;
  border-radius: 4px;
  page-break-inside: avoid;
}
.bandeau-langue.info {
  background: #fffaf0;
  border-color: #d4b87a;
}
.bandeau-langue h3 {
  margin: 0 0 0.4em 0;
  font-size: 11pt;
  color: #a23a3a;
  font-variant: small-caps;
  letter-spacing: 0.5px;
}
.bandeau-langue.info h3 { color: #8a6a3b; }
.bandeau-langue p {
  margin: 0.3em 0;
  font-size: 10pt;
  line-height: 1.4;
}
.notes-comparees {
  width: 100%;
  margin-top: 0.5em;
  border-collapse: collapse;
  font-size: 10pt;
}
.notes-comparees td {
  padding: 0.3em 0.4em;
  border-bottom: 1px dotted #ddd;
}
.notes-comparees .note-val {
  text-align: right;
  font-weight: bold;
  color: #8a6a3b;
  white-space: nowrap;
}
.notes-comparees .note-dnb {
  color: #a23a3a;
}
.bilan-perso {
  margin-top: 1.2em;
  padding: 0.7em 1em;
  border: 1.5px dashed #8a6a3b;
  background: #fdfbf3;
}
.bilan-perso h2 {
  font-size: 11pt;
  margin: 0 0 0.4em 0;
  color: #8a6a3b;
  font-variant: small-caps;
}
.bilan-perso p { margin: 0.25em 0; font-size: 10pt; }
.case-note {
  display: inline-block;
  border-bottom: 1px solid #1a1a1a;
  min-width: 3em;
  padding: 0 0.5em;
  text-align: center;
}
.note-final {
  font-size: 12pt;
  font-weight: bold;
  margin-top: 0.5em;
}
${CSS_PLUS}</style>
</head>
<body>

<header>
  <h1>${escapeHtml(META.titre)}</h1>
  <div class="meta">
    <span><strong>${escapeHtml(eleveName)}</strong> — ${escapeHtml(META.classe)}</span>
    <span>${escapeHtml(META.oeuvre)}</span>
  </div>
</header>

<div class="consigne">
  <strong>Mode d\u2019emploi.</strong> Voici les remarques sur ta copie, question par question. Lis-les en reprenant ta copie. Tu recevras ensuite le corrigé officiel, puis la grille de barème, et tu calculeras toi-même ta note.
</div>

<div class="section-title">Compréhension et interprétation</div>
${compr.map(renderQ).join('')}

<div class="section-title">Grammaire et compétences linguistiques</div>
${gram.map(renderQ).join('')}

${malusInfo}

${bandeauLangue}

<div class="bilan-perso">
  ${hideNotes ? `
    <h2>À toi de calculer</h2>
    <p>Reprends tes critères ✓ ci-dessus, applique la grille de barème, additionne tes points :</p>
    <p class="note-final">Ma note totale : <span class="case-note"></span> / ${etPts(TOTAL)}</p>
  ` : `
    <h2>Ta note</h2>
    <p>Voici le détail de ta note pour ce brevet blanc :</p>
    <p class="note-final">Note finale : <span class="case-note remplie">${etPts(finale)}</span> / ${etPts(TOTAL)}</p>
  `}
</div>

${APRES}
</body>
</html>`;
}

  return {
    CSS: ":host {\n    --bg: #faf8f3;\n    --card: #ffffff;\n    --accent: #8a6a3b;\n    --accent-light: #d4b87a;\n    --accent-bg: #f4f1e8;\n    --text: #1a1a1a;\n    --muted: #666;\n    --vert: #2d6a2d;\n    --rouge: #a23a3a;\n    --gris: #ddd;\n    --gris-fonce: #bbb;\n  }\n* { box-sizing: border-box; }\n/* Tooltip persistant déclenché par icône ⓘ */\n  .info-trigger {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    width: 16px;\n    height: 16px;\n    margin-left: 4px;\n    border-radius: 50%;\n    background: #e8e0d0;\n    color: var(--accent);\n    font-size: 10px;\n    font-weight: bold;\n    font-family: serif;\n    cursor: pointer;\n    user-select: none;\n    vertical-align: middle;\n    border: 1px solid #c8b890;\n    line-height: 1;\n  }\n.info-trigger:hover { background: var(--accent-bg); }\n.info-popup {\n    position: absolute;\n    background: white;\n    border: 1px solid var(--accent);\n    border-radius: 4px;\n    padding: 10px 12px;\n    box-shadow: 0 4px 12px rgba(0,0,0,0.15);\n    max-width: 320px;\n    z-index: 50;\n    font-size: 12.5px;\n    line-height: 1.45;\n    color: #333;\n  }\n.info-popup::before {\n    content: '';\n    position: absolute;\n    top: -6px;\n    left: 12px;\n    width: 10px;\n    height: 10px;\n    background: white;\n    border-top: 1px solid var(--accent);\n    border-left: 1px solid var(--accent);\n    transform: rotate(45deg);\n  }\n.info-popup-close {\n    float: right;\n    background: none;\n    border: none;\n    color: var(--muted);\n    cursor: pointer;\n    font-size: 14px;\n    line-height: 1;\n    padding: 0 0 0 8px;\n    margin-top: -2px;\n  }\n.info-popup-close:hover { color: var(--accent); }\n.diapo-body .question {\n    /* Question en plein écran, plus aérée que dans la vue main */\n    box-shadow: none;\n    border: none;\n    padding: 0;\n    margin: 0;\n  }\n.diapo-body .question .q-enonce {\n    font-size: 14px;\n    margin-bottom: 14px;\n  }\n/* Textareas plus généreux en mode question par question (plus de place dispo) */\n  .diapo-body .auto-field textarea,\n  .diapo-body .commentaire textarea {\n    min-height: 80px;\n    font-size: 14px;\n    line-height: 1.5;\n  }\n.diapo-body .commentaire textarea {\n    min-height: 110px;\n  }\n.ajust-del-interro {\n    background: white;\n    border: 1px solid #d8a890;\n    color: #c0502a;\n    width: 22px;\n    height: 22px;\n    border-radius: 50%;\n    cursor: pointer;\n    font-size: 14px;\n    padding: 0;\n    line-height: 1;\n  }\n.ajust-del-interro:hover { background: #ffd8c8; }\n.question {\n    background: var(--card);\n    border-radius: 6px;\n    padding: 12px;\n    margin-bottom: 10px;\n    border: 1px solid var(--gris);\n  }\n.q-head {\n    display: flex;\n    justify-content: space-between;\n    align-items: flex-start;\n    gap: 8px;\n    margin-bottom: 6px;\n  }\n.q-num {\n    font-weight: bold;\n    color: var(--accent);\n    font-size: 15px;\n    cursor: pointer;\n    transition: color 0.15s;\n  }\n.q-num:hover {\n    color: #8a5a2a;\n    text-decoration: underline;\n  }\n/* Question touchée : encadré complet à fond pulsant couleur franche\n     pour repérage visuel rapide entre les questions */\n  .question.touched {\n    background: #f5e6c8;\n    border: 1px solid #d4a85e;\n    border-radius: 6px;\n    padding: 10px 14px;\n    margin: 4px -14px;\n    animation: pulse-touched 1.2s ease-in-out infinite;\n  }\n.q-enonce {\n    font-style: italic;\n    color: var(--muted);\n    font-size: 12.5px;\n    margin-bottom: 8px;\n    line-height: 1.35;\n  }\n.q-score {\n    font-weight: bold;\n    background: var(--accent-bg);\n    color: var(--accent);\n    padding: 3px 8px;\n    border-radius: 4px;\n    font-size: 13px;\n    white-space: nowrap;\n  }\n.non-redigee {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    margin-bottom: 8px;\n    padding: 4px 8px;\n    background: #fff5f5;\n    border-radius: 4px;\n    font-size: 12px;\n    color: var(--rouge);\n  }\n.non-redigee input { margin: 0; }\n.non-redigee label { cursor: pointer; user-select: none; }\n.compteurs {\n    display: flex;\n    gap: 8px;\n    margin: 6px 0;\n    padding: 6px 8px;\n    background: #fff8f0;\n    border-radius: 4px;\n    border: 1px solid #f0d8b0;\n    flex-wrap: wrap;\n  }\n.compteur {\n    display: flex;\n    align-items: center;\n    gap: 4px;\n    font-size: 12.5px;\n    color: #6b4a1b;\n  }\n.compteur .lbl {\n    min-width: 80px;\n    font-weight: 500;\n  }\n.compteur .btn-cpt {\n    width: 28px;\n    height: 28px;\n    border: 1px solid #d4b87a;\n    background: white;\n    border-radius: 4px;\n    cursor: pointer;\n    font-weight: bold;\n    color: #8a6a3b;\n    font-size: 15px;\n    line-height: 1;\n    user-select: none;\n    padding: 0;\n  }\n.compteur .btn-cpt:disabled {\n    opacity: 0.3;\n    cursor: not-allowed;\n  }\n.compteur .btn-cpt:active { background: var(--accent-bg); }\n.compteur .val {\n    min-width: 22px;\n    text-align: center;\n    font-weight: bold;\n    font-size: 13px;\n  }\n.compteur .val.has-value { color: var(--rouge); }\n/* Champs Manqué / Réussi avec analyse */\n  .auto-fields {\n    display: flex;\n    flex-direction: column;\n    gap: 6px;\n    margin: 6px 0;\n  }\n.auto-field {\n    background: #fbf7ee;\n    border: 1px solid #e8d8b8;\n    border-radius: 4px;\n    padding: 6px 8px;\n  }\n.auto-field.reussi-field {\n    background: #f4f8ee;\n    border-color: #c0d8a0;\n  }\n.auto-field.manque-field {\n    background: #fdf3f0;\n    border-color: #e8c0b0;\n  }\n.af-head {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    margin-bottom: 3px;\n  }\n.af-head label {\n    flex: 1;\n    font-size: 11px;\n    color: var(--muted);\n    font-variant: small-caps;\n    letter-spacing: 0.5px;\n    margin: 0;\n  }\n.af-btn {\n    padding: 3px 8px;\n    background: white;\n    border: 1px solid var(--accent-light);\n    color: var(--accent);\n    border-radius: 3px;\n    font-family: inherit;\n    font-size: 11px;\n    cursor: pointer;\n    font-weight: 500;\n  }\n.af-btn:hover { background: var(--accent-bg); }\n.af-btn:active { transform: translateY(1px); }\n.af-status {\n    font-size: 10.5px;\n    color: var(--vert);\n    min-width: 60px;\n    transition: opacity 0.5s;\n  }\n.af-status.fade { opacity: 0; }\n.af-status.warn { color: #c89a3a; }\n.auto-field textarea {\n    width: 100%;\n    padding: 5px 7px;\n    border: 1px solid #d0c0a0;\n    border-radius: 3px;\n    font-family: inherit;\n    font-size: 13px;\n    background: white;\n    resize: vertical;\n    min-height: 28px;\n  }\n.comm-head {\n    display: flex;\n    align-items: center;\n    gap: 6px;\n    margin-bottom: 3px;\n  }\n.comm-head label {\n    flex: 1;\n    font-size: 11px;\n    color: var(--muted);\n    font-variant: small-caps;\n    letter-spacing: 0.5px;\n    margin: 0;\n  }\n/* Flash de coche auto */\n  .critere.auto-changed {\n    animation: flash-auto 1.5s ease-out;\n  }\n.critere .auto-mark {\n    display: inline-block;\n    color: var(--accent);\n    font-size: 13px;\n    margin-left: 4px;\n    animation: fade-out 5s ease-out forwards;\n  }\n.criteres { list-style: none; padding: 0; margin: 0; }\n.critere {\n    padding: 8px 10px;\n    margin: 4px 0;\n    border-radius: 4px;\n    cursor: pointer;\n    user-select: none;\n    display: flex;\n    align-items: flex-start;\n    gap: 8px;\n    border: 1px solid transparent;\n    transition: background 0.15s;\n    font-size: 13.5px;\n    line-height: 1.35;\n  }\n.critere .check {\n    width: 18px;\n    height: 18px;\n    border: 1.5px solid var(--gris-fonce);\n    border-radius: 3px;\n    flex-shrink: 0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-weight: bold;\n    font-size: 14px;\n    background: white;\n    margin-top: 1px;\n  }\n.critere.acquis {\n    background: #f0f8f0;\n    border-color: #c0e0c0;\n  }\n.critere.acquis .check {\n    background: var(--vert);\n    border-color: var(--vert);\n    color: white;\n  }\n.critere.acquis .check::after { content: '✓'; }\n.critere .pts {\n    color: var(--muted);\n    font-size: 11.5px;\n    margin-left: 4px;\n    white-space: nowrap;\n  }\n.critere.acquis .pts { color: var(--vert); font-weight: bold; }\n/* Critère acquis partiellement : variante ambrée */\n  .critere.acquis.partiel {\n    background: #fcf4e0;\n    border-color: #d4a85e;\n  }\n.critere.acquis.partiel .check {\n    background: #c0902a;\n    border-color: #c0902a;\n  }\n.critere.acquis.partiel .check::after { content: '◐'; }\n.critere.acquis.partiel .pts { color: #c0902a; }\n.critere .label { flex: 1; }\n.question.disabled .critere {\n    opacity: 0.4;\n    pointer-events: none;\n  }\n/* Section erreurs typiques */\n  .erreurs-section {\n    margin-top: 6px;\n    padding: 6px 8px;\n    background: #fffaf5;\n    border: 1px solid #e8d0b8;\n    border-radius: 4px;\n  }\n.erreurs-title {\n    font-size: 11px;\n    color: #8a5a2a;\n    font-variant: small-caps;\n    letter-spacing: 0.5px;\n    margin-bottom: 4px;\n    font-weight: 500;\n  }\n.erreurs { list-style: none; padding: 0; margin: 0; }\n.erreur {\n    padding: 6px 8px;\n    margin: 3px 0;\n    border-radius: 4px;\n    cursor: pointer;\n    user-select: none;\n    display: flex;\n    align-items: flex-start;\n    gap: 6px;\n    border: 1px solid transparent;\n    background: white;\n    transition: background 0.15s;\n    font-size: 13px;\n    line-height: 1.35;\n  }\n.erreur .check {\n    width: 16px;\n    height: 16px;\n    border: 1.5px solid var(--gris-fonce);\n    border-radius: 3px;\n    flex-shrink: 0;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-weight: bold;\n    font-size: 12px;\n    background: white;\n    margin-top: 1px;\n  }\n.erreur.cochee {\n    background: #fdf0eb;\n    border-color: #e8b0a0;\n  }\n.erreur.cochee .check {\n    background: #c0502a;\n    border-color: #c0502a;\n    color: white;\n  }\n.erreur.cochee .check::after { content: '✓'; }\n.erreur .tag {\n    font-size: 10px;\n    font-weight: bold;\n    padding: 1px 5px;\n    border-radius: 3px;\n    white-space: nowrap;\n    flex-shrink: 0;\n    margin-top: 1px;\n  }\n.erreur .tag-cs {\n    background: #ffe0d8;\n    color: #a23a2a;\n    border: 1px solid #e8a898;\n  }\n.erreur .tag-hs {\n    background: #fff0d8;\n    color: #8a5a1a;\n    border: 1px solid #e8c898;\n  }\n.erreur .label { flex: 1; }\n.erreur .pts {\n    color: var(--muted);\n    font-size: 11px;\n    margin-left: 4px;\n    white-space: nowrap;\n  }\n.erreur.cochee .pts { color: #c0502a; font-weight: bold; }\n/* Ajustement libre (erreur ajoutée à la main) */\n  .erreur.ajust-libre {\n    background: #fff0e8;\n    border-color: #d8a890;\n    padding-right: 30px;\n    position: relative;\n  }\n.erreur.ajust-libre .check.ajust-check {\n    background: #c0502a;\n    border-color: #c0502a;\n    color: white;\n  }\n.erreur.ajust-libre .pts { color: #c0502a; font-weight: bold; }\n.ajust-del {\n    position: absolute;\n    right: 4px;\n    top: 50%;\n    transform: translateY(-50%);\n    width: 22px;\n    height: 22px;\n    border-radius: 50%;\n    border: 1px solid #d8a890;\n    background: white;\n    color: #c0502a;\n    cursor: pointer;\n    font-size: 14px;\n    padding: 0;\n    line-height: 1;\n  }\n.ajust-del:hover { background: #ffd8c8; }\n.ajout-libre {\n    margin-top: 8px;\n    display: flex;\n    gap: 6px;\n  }\n.ajust-input {\n    flex: 1;\n    padding: 6px 8px;\n    border: 1px solid var(--gris);\n    border-radius: 4px;\n    font-family: inherit;\n    font-size: 12.5px;\n  }\n.ajust-input:focus {\n    outline: none;\n    border-color: var(--accent);\n  }\n.ajust-add-btn {\n    padding: 6px 10px;\n    background: white;\n    border: 1px solid var(--accent-light);\n    border-radius: 4px;\n    color: var(--accent);\n    cursor: pointer;\n    font-family: inherit;\n    font-size: 12px;\n    white-space: nowrap;\n  }\n.ajust-add-btn:hover { background: var(--accent-bg); }\n.question.disabled .erreur { opacity: 0.4; pointer-events: none; }\n.question.disabled .commentaire textarea { opacity: 0.4; pointer-events: none; }\n.commentaire {\n    margin-top: 8px;\n  }\n.commentaire label {\n    display: block;\n    font-size: 11px;\n    color: var(--muted);\n    margin-bottom: 3px;\n    font-variant: small-caps;\n    letter-spacing: 0.5px;\n  }\n.commentaire textarea {\n    width: 100%;\n    padding: 6px 8px;\n    border: 1px solid var(--gris);\n    border-radius: 4px;\n    font-family: inherit;\n    font-size: 13px;\n    resize: vertical;\n    min-height: 32px;\n    background: #fdfcf8;\n  }\n.note-display {\n    font-size: 18px;\n    font-weight: bold;\n    color: var(--accent);\n  }\n.note-display .malus {\n    font-size: 13px;\n    color: var(--rouge);\n    font-weight: normal;\n    margin-left: 6px;\n  }\n.note-display .sim-dnb {\n    display: block;\n    font-size: 12px;\n    color: var(--rouge);\n    font-weight: 500;\n    margin-top: 2px;\n    background: #fff5f5;\n    padding: 3px 6px;\n    border-radius: 3px;\n    border-left: 2px solid var(--rouge);\n  }\n.note-display .sim-dnb strong { font-weight: bold; }\n.note-display .sim-dnb-info {\n    display: block;\n    font-size: 11px;\n    color: var(--muted);\n    font-weight: normal;\n    margin-top: 2px;\n  }\n.question-stat {\n    background: #faf8f3;\n    border: 1px solid #e8d8b8;\n    border-radius: 4px;\n    padding: 8px 10px;\n    margin-bottom: 6px;\n  }\n.question-stat .qs-head {\n    display: flex;\n    justify-content: space-between;\n    align-items: baseline;\n    margin-bottom: 4px;\n  }\n.question-stat .qs-num {\n    font-weight: bold;\n    color: var(--accent);\n    font-size: 13px;\n  }\n.question-stat .qs-enonce {\n    font-style: italic;\n    color: var(--muted);\n    font-size: 11px;\n    margin-bottom: 6px;\n  }\n.question-stat .qs-progress {\n    background: #f0ebe0;\n    height: 14px;\n    border-radius: 7px;\n    overflow: hidden;\n    position: relative;\n    margin: 4px 0;\n  }\n.question-stat .qs-progress-fill {\n    height: 100%;\n    background: var(--accent);\n    border-radius: 7px;\n  }\n.question-stat .qs-pct {\n    font-weight: bold;\n    color: var(--accent);\n    font-variant: tabular-nums;\n    font-size: 12px;\n  }\n.critere-stat {\n    background: #faf8f3;\n    border-left: 3px solid var(--accent-light);\n    border-radius: 0 4px 4px 0;\n    padding: 8px 10px;\n    margin-bottom: 6px;\n    cursor: pointer;\n    transition: background 0.15s;\n  }\n.critere-stat:hover { background: #f4f1e8; }\n.critere-stat .cs-head {\n    display: flex;\n    justify-content: space-between;\n    align-items: baseline;\n    gap: 8px;\n  }\n.critere-stat .cs-label {\n    font-size: 12.5px;\n    color: var(--text);\n    flex: 1;\n  }\n.critere-stat .cs-pct {\n    font-weight: bold;\n    font-variant: tabular-nums;\n    font-size: 12.5px;\n    white-space: nowrap;\n  }\n.critere-stat .cs-pct.good { color: var(--vert); }\n.critere-stat .cs-pct.medium { color: #c89a3a; }\n.critere-stat .cs-pct.bad { color: var(--rouge); }\n.critere-stat .cs-q-context {\n    font-size: 10.5px;\n    color: var(--muted);\n    margin-top: 2px;\n  }\n.critere-stat .cs-detail {\n    margin-top: 6px;\n    padding-top: 6px;\n    border-top: 1px dashed #ddd;\n    font-size: 11.5px;\n    color: var(--text);\n    display: none;\n  }\n.critere-stat.expanded .cs-detail { display: block; }\n.bilan-tabs {\n    display: flex;\n    background: var(--accent-bg);\n    border-bottom: 1px solid var(--accent-light);\n    overflow-x: auto;\n    flex-shrink: 0;\n  }\n.tab-btn {\n    padding: 10px 14px;\n    background: transparent;\n    border: none;\n    border-bottom: 3px solid transparent;\n    color: var(--muted);\n    font-family: inherit;\n    font-size: 13px;\n    cursor: pointer;\n    white-space: nowrap;\n    font-weight: 500;\n  }\n.tab-btn.active {\n    color: var(--accent);\n    border-bottom-color: var(--accent);\n    background: white;\n    font-weight: bold;\n  }\n.bilan-content {\n    flex: 1;\n    overflow-y: auto;\n    padding: 16px 20px;\n    background: white;\n  }\n.bilan-meta {\n    background: var(--accent-bg);\n    padding: 8px 12px;\n    border-radius: 4px;\n    font-size: 12px;\n    color: var(--muted);\n    margin-bottom: 16px;\n  }\n.bilan-meta strong { color: var(--accent); }\n.stat-block {\n    margin-bottom: 18px;\n  }\n.stat-block h3 {\n    font-size: 13px;\n    font-variant: small-caps;\n    letter-spacing: 0.5px;\n    color: var(--accent);\n    margin: 0 0 8px 0;\n    border-bottom: 1px solid var(--accent-light);\n    padding-bottom: 3px;\n  }\n.stat-grid {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n    gap: 8px;\n  }\n.stat-card {\n    background: #faf8f3;\n    border: 1px solid #e8d8b8;\n    border-radius: 4px;\n    padding: 8px 10px;\n    text-align: center;\n  }\n.stat-card .lbl {\n    font-size: 11px;\n    color: var(--muted);\n    margin-bottom: 2px;\n  }\n.stat-card .val {\n    font-size: 18px;\n    font-weight: bold;\n    color: var(--accent);\n  }\n.histo {\n    margin: 8px 0;\n  }\n.histo-row {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    margin: 3px 0;\n    font-size: 12px;\n  }\n.histo-row .range {\n    min-width: 60px;\n    color: var(--muted);\n    font-variant: tabular-nums;\n  }\n.histo-row .bar-wrap {\n    flex: 1;\n    background: #f0ebe0;\n    border-radius: 3px;\n    height: 18px;\n    position: relative;\n  }\n.histo-row .bar {\n    background: var(--accent);\n    height: 100%;\n    border-radius: 3px;\n    transition: width 0.3s;\n  }\n.histo-row .count {\n    min-width: 30px;\n    text-align: right;\n    font-weight: bold;\n    color: var(--accent);\n    font-variant: tabular-nums;\n  }\n.filtre-section {\n    display: flex;\n    gap: 6px;\n    margin-bottom: 10px;\n    flex-wrap: wrap;\n    align-items: center;\n  }\n.filtre-section label {\n    font-size: 11px;\n    color: var(--muted);\n    font-variant: small-caps;\n    margin-right: 4px;\n  }\n.filtre-btn {\n    padding: 4px 10px;\n    background: var(--accent-bg);\n    border: 1px solid var(--accent-light);\n    border-radius: 14px;\n    font-size: 12px;\n    cursor: pointer;\n    color: var(--accent);\n    font-family: inherit;\n  }\n.filtre-btn.active {\n    background: var(--accent);\n    color: white;\n    font-weight: bold;\n  }\n.tri-btn {\n    padding: 4px 8px;\n    background: white;\n    border: 1px solid var(--gris-fonce);\n    border-radius: 4px;\n    font-size: 11px;\n    cursor: pointer;\n    font-family: inherit;\n  }\n.tri-btn.active { background: var(--accent-bg); border-color: var(--accent); color: var(--accent); font-weight: bold; }\n.cs-detail-section { margin-bottom: 4px; }\n.cs-detail-section .lbl {\n    font-size: 10px;\n    color: var(--muted);\n    font-variant: small-caps;\n    margin-right: 4px;\n  }\n.cs-detail-section .names {\n    color: var(--text);\n    font-size: 11.5px;\n  }\n.empty-msg {\n    padding: 30px 20px;\n    text-align: center;\n    color: var(--muted);\n    font-style: italic;\n  }\n.langue-row {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    padding: 6px 10px;\n    background: #faf8f3;\n    border-radius: 4px;\n    margin-bottom: 4px;\n    font-size: 12.5px;\n  }\n.langue-row .nom { flex: 1; font-weight: 500; }\n.langue-row .counts { color: var(--rouge); font-variant: tabular-nums; min-width: 100px; text-align: right; }\n.langue-row .seuil {\n    font-size: 10.5px;\n    padding: 2px 6px;\n    border-radius: 3px;\n    background: white;\n    color: var(--muted);\n    border: 1px solid var(--gris-fonce);\n  }\n.langue-row .seuil.bas { color: #c89a3a; border-color: #e8c878; background: #fff8e8; }\n.langue-row .seuil.haut { color: var(--rouge); border-color: #e8a8a8; background: #fff0f0; }\n.nr-row {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    padding: 6px 10px;\n    background: #faf8f3;\n    border-radius: 4px;\n    margin-bottom: 4px;\n    font-size: 12.5px;\n  }\n.nr-row .qid { font-weight: bold; color: var(--accent); min-width: 40px; }\n.nr-row .count { color: var(--rouge); font-variant: tabular-nums; min-width: 70px; }\n.nr-row .nb-names { color: var(--text); flex: 1; }\n.af-btn:disabled { opacity: 0.4; cursor: not-allowed; background: white; transform: none; }\n.af-raison { font-size: 10.5px; color: var(--muted); font-style: italic; }",
    /* le contexte d'une copie : ses questions, son état (au format d'etude_dugain), le total et les règles du sujet ; la racine (l'ombre du bloc) ; sauver, note */
    poser(o) { QUESTIONS = o.questions; state = { e: o.ed }; currentEleve = "e"; TOTAL = o.total; NR_REGLE = o.nonRedigees; PLAFOND_REGLE = o.plafondLangue; MOTS_CLES = !!o.motsCles; MODE = o.mode === "cc" ? "cc" : "brevet"; RACINE = o.racine || RACINE; CTX = o.ctx || CTX; },
    rendre(q) { return renderQuestion(q); }, note() { return renderNoteHtml(); }, brancher() { bindMain(); bindInfoTriggers(); },
    /* un calcul pour une autre copie (la note dans le flux, l'arrêt de la question) ne touche pas au bloc ouvert : son état est remis après */
    avec(o, fn) { const sv = [QUESTIONS, state, currentEleve, TOTAL, NR_REGLE, PLAFOND_REGLE, MOTS_CLES, MODE]; QUESTIONS = o.questions; state = { e: o.ed }; currentEleve = "e"; TOTAL = o.total; NR_REGLE = o.nonRedigees; PLAFOND_REGLE = o.plafondLangue; MOTS_CLES = !!o.motsCles; MODE = o.mode === "cc" ? "cc" : "brevet";
      try { return fn(); } finally { [QUESTIONS, state, currentEleve, TOTAL, NR_REGLE, PLAFOND_REGLE, MOTS_CLES, MODE] = sv; } },
    etat() { return state.e; },
    /* [C20-étude E4a] le bilan de la classe dans sa racine (o : questions, etat {nom: ed}, eleves, total, nonRedigees, plafondLangue, racine, competence, fautesType) ; un onglet ;
       le diagnostic d'un élève (o : celui d'avec, et nom, meta, hide, reponse(q), apres, css) */
    bilan(o) { BILAN = o; renderBilan(); }, bilanOnglet(t) { bilanState.tab = t; renderBilan(); }, bilanOngletCourant() { return bilanState.tab; },
    diagnostic(o) { return this.avec(o, () => { META = o.meta || {}; HIDE = !!o.hide; REPONSE = o.reponse || null; APRES = o.apres || ""; CSS_PLUS = o.css || ""; try { return buildDiagnosticHtml(o.nom, o.ed); } finally { REPONSE = null; APRES = ""; CSS_PLUS = ""; } }); },
    score(q) { return questionScore(state.e, q); }, total() { return totalScore(state.e); }, ll() { return totalLangueLisibilite(state.e); }, sim(f, ll) { return simulationDnb(f, ll); }, touchee(q) { return questionTouched(state.e, q); }
  };
})();

/* ═══ [C20-nuit N2, E3, 1.4.39-RU] L'ÉTUDE DE TEXTE : L'EXPORT VERS L'IA, LE CHARGEMENT DU CORRIGÉ, LA BANDE QUESTION PAR QUESTION
   Mandat de nuit (13/12/2026), N2 ; mandat de l'étude, décidé 6 et 7 ; images validées du 106. La chaîne de la rédaction est reprise telle quelle (décidé 1) :
   les lignes partent et reviennent comme en rédaction (mêmes fautes, mêmes arrêts, même bande) ; s'y ajoutent, pour une étude :
   - à l'export : une réponse par question, découpée par les débuts GARDÉS ; le numéro recopié en tête de ligne ne part jamais (il revient à sa place, jamais une faute) ;
     une ligne hors de toute réponse, une partie (« I. Compréhension »), une réponse de réécriture ne partent pas ; le sujet (texte support, questions, critères, erreurs) ;
   - au chargement : « etude » (par copie et par réponse : critères atteints et leur passage, erreurs typiques, non rédigée), vérifié avant tout changement ;
   - dans la bande : après les fautes de chaque réponse, l'arrêt de sa question : les lignes de la réponse, chacune sous sa photo ; à droite, le bloc d'etude_dugain entier
     (ETD), les propositions de l'IA déjà cochées ; Entrée garde la question. Rien ne compte avant ce geste. La Q10 : la comparaison de reecriture.html. ═══ */

/* ── la copie, découpée en réponses par les débuts gardés (jamais par les débuts proposés) ── */
function etDocsDe(k) { const src = (((state.copies[k] || {}).scan || {}).recopie || {}).pages || {}; return pid => (RC.copie === k && RC.documents && RC.documents[pid]) || src[pid] || null; }
/* les morceaux de la copie : une ligne entière, ou ses deux moitiés quand un début est posé au milieu (point 410) ; chaque morceau a sa question (la suite d'une réponse,
   point 409, a celle de sa réponse) ; une réponse commune (point 408) appartient à sa première question, et vaut aussi pour les autres (aussiDe) */
function etDecoupe(k) {
  const docs = etDocsDe(k), A = etAnalyse(k, docs), de = {}, textes = [], segs = [], aussiDe = {}; let cur = null;
  Object.keys(A.communes).forEach(id => { const C = A.communes[id]; C.slice(1).forEach(q => { aussiDe[q] = C[0]; }); });
  scPagesDe(k).forEach(p => { const d = docs(p.id); if (!d) return; const h = id => (d.lignes[id].y0 || 0) + (d.lignes[id].y1 || 0);   // l'ordre de rcLignesEcrites
    rcListe(d.ordre).filter(id => d.lignes[id] && !d.lignes[id].retiree).sort((a, b) => h(a) - h(b)).forEach(id => { const l = d.lignes[id], tete = typeof l.q === "string" && A.gardes[l.q] === id ? l.q : A.suites[id] || null, M = A.milieux[id];
      if (tete) cur = tete; de[id] = cur; textes.push(l.texte || "");
      if (M) { segs.push({ id, q: cur, de: 0, a: M.de }); segs.push({ id, q: M.q, de: M.de, a: null, milieu: true }); cur = M.q; } else segs.push({ id, q: cur, de: 0, a: null }); }); });
  return { Q: A.Q, de, segs, gardes: A.gardes, communes: A.communes, aussiDe, CR: etContexteRomains(A.Q, textes) };
}
/* la question d'une faute (son mot) : sur une ligne coupée, la moitié où est le mot */
function etQDuMot(D, id, t, mot) { const S = D.segs.filter(s => s.id === id); if (S.length < 2) return S.length ? S[0].q : D.de[id]; const P = rcPosMots(t || ""), w = P.findIndex(p => p[0] >= S[1].de); return w >= 0 && mot >= w ? S[1].q : S[0].q; }
function etLignesQ(k, q, D) { const L = rcLignesEcrites(k), base = D.aussiDe[q] || q, ids = new Set(D.segs.filter(s => s.q === base).map(s => s.id)); return L.filter(x => ids.has(x.id)); }
/* le numéro recopié en tête de ligne (chiffres, chiffre romain, lettre, barré ou non), avec ses espaces : il ne part jamais à l'IA et ne compte jamais comme une faute */
function etPrefixe(t, CR, debut) {   // [N2] mesuré au vrai hub : « I. 1. a) », « II. 7. », « I) 1a », « b) 1. » : la partie, puis la question, puis une lettre ; tout part
  t = String(t || ""); let n = 0; for (let i = 0; i < 4; i++) { const p = etPrefixe1(t.slice(n), CR, debut && i === 0); if (!p) break; n += p.length; } return t.slice(0, n);
}
function etPrefixe1(t, CR, debut) {
  let r = etRepere(t, true);
  if (!r) { const m = /^\s*(?=[IVX])(?:X{0,2}(?:IX|IV|V?I{0,3}))\s+(?=\d)/.exec(t), s = m && etRepere(t.slice(m[0].length), false); if (s && s.n) r = { m: m[0].length + s.m }; }   // « II 8 Les… »
  if (!r && debut) { const n = etPrefixeLache(t, CR); if (n) r = { m: n }; }   // un début sans ponctuation (« 4 a le contraste… ») : seulement sur un début gardé
  if (!r) return ""; const m = /^\s*\]?\s*/.exec(t.slice(r.m)); return t.slice(0, r.m + m[0].length);
}
function etPrefixeLache(t, CR) {
  const r = etRepereLache(t, CR); if (!r) return 0; const U = ET_SOULIGNE.test(t), T = U ? etTete(t) : { s: t };
  const re = r.romain ? /^\s*(?:X{0,2}(?:IX|IV|V?I{0,3}))\s+/ : r.n ? /^\s*\d{1,2}(?:\s*[a-hA-H](?![\p{L}'’]))?\s+/u : /^\s*[b-h]\s+/; const m = re.exec(T.s); if (!m) return 0;
  let n = m[0].length; if (r.romain && r.l) { const a = ET_LETTRE_APRES.exec(T.s.slice(n)); if (a) n += a[0].length; }
  if (U) { n = T.map[n - 1] + 1; while (n < t.length && ET_SOULIGNE.test(t[n])) n++; } return n;
}
function etPartieDeLigne(t, CR) { const r = etRepere(t, true); if (!r || !r.romain) return false; const s = etRomainSuite(t, r, CR); return s === "partie" || (s === "seul" && !CR.copieRomaine); }
function etPart(q, D) { const Q = q ? D.Q.find(y => y.id === q) : null; return Q && !etReecriture(Q) ? Q : null; }
/* ce qui part à l'IA pour une ligne : un morceau par moitié ; le numéro recopié en tête (de la ligne, ou de la moitié) ne part jamais */
function etLigneIA(x, D) {
  const t = x.l.texte || "", S = D.segs.filter(s => s.id === x.id);
  if (S.length === 2) { const QA = etPart(S[0].q, D), QB = etPart(S[1].q, D), A0 = t.slice(0, S[1].de), pre = etPrefixe(A0, D.CR, false), core = A0.slice(pre.length).replace(/\s+$/, ""), gap = A0.slice(pre.length + core.length), B0 = t.slice(S[1].de), pre2 = etPrefixe(B0, D.CR, true);
    const P = []; if (QA && !etPartieDeLigne(t, D.CR) && core.trim()) P.push({ id: x.id, q: QA.id, texte: core }); if (QB) P.push({ id: x.id + "~2", q: QB.id, texte: B0.slice(pre2.length) });
    return { pieces: P, envoi: { pre, coupe: { a: core, gap, pre2, b: B0.slice(pre2.length), envA: P.some(p => p.id === x.id), envB: P.some(p => p.id !== x.id) } }, hors: !P.length }; }
  const Q = etPart(D.de[x.id], D); if (!Q || etPartieDeLigne(t, D.CR)) return { pieces: [], envoi: {}, hors: true };
  const pre = etPrefixe(t, D.CR, D.gardes[Q.id] === x.id); return { pieces: [{ id: x.id, q: Q.id, texte: t.slice(pre.length) }], envoi: { pre } };
}
/* ── le sujet prêt d'où vient le sujet (✏️ ou « Un sujet prêt ») : le texte support et la compétence d'un critère, quand le sujet du site ne les a pas (une seule lecture, rien d'écrit) ── */
function etPret(cfg) { const e = ((cfg || SUJET || {}).etude) || {}; return ET_SUJETS_PRETS.find(s => s.id === e.depuis || s.id === (cfg || SUJET || {}).nomCourt) || null; }
function etTexteSupport(cfg) { const e = ((cfg || SUJET || {}).etude) || {}, p = etPret(cfg); return e.texte || (p && p.texte) || ""; }
function etCompetence(q, c, cfg) { if (c && c.competence) return c.competence; if (q && q.competence && !c) return q.competence; const p = etPret(cfg), pq = p && (p.questions || []).find(x => x.id === (q && q.id)); if (!pq) return null;
  if (!c) return pq.competence || null; const pc = (pq.criteres || []).find(x => x.id === c.id); return (pc && pc.competence) || null; }
function etSujetIA() {
  const Q = etQuestions(SUJET), e = SUJET.etude || {}, tx = etTexteSupport();
  return Object.assign({ titre: SUJET.titre || "", total: etTotal(SUJET) }, e.oeuvre ? { oeuvre: e.oeuvre } : {}, tx ? { texte: tx } : {}, {
    questions: Q.map(q => etReecriture(q) ? { id: q.id, num: q.num, grammaire: etGrammaire(q), enonce: q.enonce, bareme: q.bareme, reecriture: true }
      : { id: q.id, num: q.num, section: q.section, grammaire: etGrammaire(q), enonce: q.enonce, bareme: q.bareme, criteres: q.criteres.map(c => ({ id: c.id, label: c.label, pts: c.pts })), erreurs: q.erreurs.map(x => ({ id: x.id, categorie: x.categorie, label: x.label, pts: x.pts })) }) });
}
/* ── la consigne : celle de la rédaction (fautes de langue, leurs lettres, le pourquoi), dite pour une étude, puis ce que l'IA rend pour chaque réponse ── */
const ET_CONSIGNE_TRACES = "Un numéro de question en tête de réponse (« 1a) », « 4b. »), une espace avant une virgule et une virgule en début de ligne sont des traces de la feuille, pas des fautes : n'y mets aucune lettre.";   // 617, mot pour mot
const ET_CONSIGNE_CROCHETS = "Dans une question de grammaire, les crochets sont ceux de l'élève, pour son analyse : ce n'est pas un mot barré.";   // 620, mot pour mot
const ET_CONSIGNE_DIRE = [["Tu reçois des rédactions d'élèves de 3e, recopiées ligne par ligne par leur professeur, fautes comprises.", "Tu reçois les réponses d'élèves de 3e à une étude de texte, recopiées ligne par ligne par leur professeur, fautes comprises."],
  ["elles relèvent de la grille et des stickers", "elles relèvent des critères de chaque question"],
  /* [C20-étude IA I1, 1.4.59-RU] (Paul 21/12 13:11 « Ok pour tout », points 617 et 620) : ces deux phrases ne vont qu'à l'envoi d'une étude (une rédaction n'a ni numéro de question ni question de grammaire) */
  ["Un mot entre crochets [comme ceci] a été barré par l'élève : laisse-le tel quel.", "Un mot entre crochets [comme ceci] a été barré par l'élève : laisse-le tel quel. " + ET_CONSIGNE_CROCHETS],
  ["tu ne juges pas le style.", "tu ne juges pas le style. " + ET_CONSIGNE_TRACES],
  /* [C20-étude I1-c, 1.4.59-RU] (Paul 17/12 23:53 : l'IA demande avant de produire le JSON) : à l'envoi d'une étude, la phrase qui demandait le JSON « uniquement, sans aucun commentaire » contredisait
     « Tu ne produis le JSON que lorsque le professeur te le demande », et pouvait faire oublier le champ « commentaire » ; la rédaction garde sa phrase */
  ["Rends uniquement, sans aucun commentaire et sans recopier cette consigne, un JSON compact sur une seule ligne :", "Quand le professeur te le demande, et seulement alors, rends uniquement le JSON, sans aucun texte autour et sans recopier cette consigne, compact sur une seule ligne :"]];
function etConsigneLangue() { let c = RC_CONSIGNE_IA; ET_CONSIGNE_DIRE.forEach(([a, b]) => { if (c.indexOf(a) < 0) throw new Error("la consigne de la rédaction a changé : « " + a.slice(0, 40) + "… »"); c = c.replace(a, b); }); return c; }
const ET_CONSIGNE_REPONSES = " Chaque copie te donne ses réponses, question par question (« reponses » : la question, puis ses lignes) ; le numéro que l'élève a écrit en tête de sa réponse n'est pas recopié. Le sujet est dans « sujet » : le texte (ses lignes sont numérotées : les questions y renvoient) et chaque question, avec son barème, ses critères (un critère par point du barème) et ses erreurs typiques. Pour chaque réponse, dis : les critères atteints, chacun avec le passage de la réponse qui le montre, recopié mot pour mot ; les erreurs typiques que tu y vois, chacune avec son passage ; « nonRedigee » : true quand la réponse n'est pas rédigée (des mots en liste, sans phrase). Une réponse commune à plusieurs questions (« questions ») : juge-la pour chacune, une entrée par question. Une ligne coupée en deux (son identifiant suivi de « ~2 ») : rends ses deux morceaux, chacun sous son identifiant. Une question de réécriture (« reecriture » : true) n'est pas dans les réponses : le professeur la corrige lui-même. Ajoute au JSON \"etude\":{\"identité de la copie (son champ copie)\":{\"identifiant de la question\":{\"criteres\":[{\"id\":\"identifiant du critère\",\"passage\":\"les mots de l'élève\"}],\"erreurs\":[{\"id\":\"identifiant de l'erreur\",\"passage\":\"les mots de l'élève\"}],\"nonRedigee\":false,\"commentaire\":\"le commentaire pour l'élève\"}}}, une entrée pour chaque réponse reçue, même sans critère atteint. N'écris jamais de note ni de nom.";
/* ── « ⇪ Exporter pour l'IA » d'une étude : comme la rédaction (paquets de 8, l'envoi de chaque copie numéroté et daté, « ↻ Renvoyer »), sans stickers ── */
function etSansDebut(k) { return !Object.keys(etDecoupe(k).gardes).length; }
/* [C20-étude 1.4.48, Paul 14/12 20:52 : « il faudrait que je puisse envoyer à l'ia au fur et à mesure de ma relecture, afin d'optimiser mon temps. débloque moi le bouton
   d'export IA une fois le nombre de copies de chaque envoi atteint »] : une copie qui garde un doute ne part pas ; dès qu'un envoi entier (RC_PAQUET_IA copies prêtes) est
   là, l'export part avec elles ; quand plus aucune copie n'a de doute, le dernier envoi part comme avant, même incomplet. « ↻ Renvoyer » n'attend pas les doutes. */
function etAvecDoute(k) { return typeof dtActif === "function" && typeof dtCompte === "function" && dtActif() && !(typeof avAbsent === "function" && avAbsent(k)) && dtCompte(k) > 0; }   // un élève absent n'est pas compté, comme dtCopiesAvecDoutes
function etPretes() { return SC.copies.filter(k => rcLignesEcrites(k).length && rcCopieACorriger(k) && !etSansDebut(k) && !rcEnAttente(k) && !etAvecDoute(k)); }
function etRaisonExport(renvoi) {
  if (!etActif()) return null; const R = SC.copies.filter(k => rcLignesEcrites(k).length);
  if (R.length && R.every(etSansDebut)) return "aucune copie n’a de début de réponse gardé : dans « ✍ Recopier », « ✓ Garder les débuts proposés », ou clique le numéro de la question sur la ligne où la réponse commence";
  const d = !renvoi && typeof dtRaisonExport === "function" ? dtRaisonExport() : null; if (!d) return null;   // [C20-étude DT] il reste un doute à lever
  const n = etPretes().length; if (n >= RC_PAQUET_IA) return null;   // [1.4.48] un envoi entier est prêt : il part
  return n + " copie" + (n > 1 ? "s" : "") + " prête" + (n > 1 ? "s" : "") + " sur les " + RC_PAQUET_IA + " d’un envoi ; " + d;
}
function etExportIA(renvoi, lu, im) {
  if (RC.page) rcGarder();
  if (typeof stTaxo === "function" && typeof ST === "object" && ST && !ST.taxo) { stTaxo().then(() => etExportIA(renvoi, lu, im)); return; }   // les compétences de la langue partent avec l'envoi, comme en rédaction
  const g = etRaisonExport(renvoi); if (g) { toast("Pas encore d’export : " + g + "."); rcEtatIA(); return; }
  const besoin = SC.copies.filter(k => rcLignesEcrites(k).length && rcCopieACorriger(k)), sans = besoin.filter(etSansDebut), pret = besoin.filter(k => !sans.includes(k)), attente = pret.filter(rcEnAttente);
  const aFaire = renvoi ? attente.slice().sort((a, b) => ((scCopie(a).recopie.envoi || {}).n || 0) - ((scCopie(b).recopie.envoi || {}).n || 0)) : pret.filter(k => !attente.includes(k) && !etAvecDoute(k));   // [1.4.48] une copie qui garde un doute ne part pas
  const nDoute = renvoi ? 0 : pret.filter(k => !attente.includes(k) && etAvecDoute(k)).length, dDoute = nDoute ? " " + nDoute + " copie" + (nDoute > 1 ? "s" : "") + " avec un doute à lever ne part" + (nDoute > 1 ? "ent" : "") + " pas encore." : "";
  const dSans = sans.length ? " " + sans.length + " copie" + (sans.length > 1 ? "s" : "") + " sans début de réponse gardé ne part" + (sans.length > 1 ? "ent" : "") + " pas : « ✓ Garder les débuts proposés » d’abord." : "";
  if (!aFaire.length) { toast((!renvoi && attente.length ? "Toutes tes copies à corriger sont parties : " + attente.length + " attend" + (attente.length > 1 ? "ent" : "") + " son retour. Charge les retours ; si l’un s’est perdu : « ↻ Renvoyer les copies en attente »." : !renvoi ? (SC.copies.some(k => rcLignesEcrites(k).length) ? "Rien à envoyer : toutes tes copies recopiées sont revenues de l’IA, et rien n’a changé depuis leur retour." : "Rien à envoyer : recopie d’abord une copie.") : "") + dSans); rcEtatIA(); return; }
  if (!lu) { if (ET.lecture) return; ET.lecture = true; toast("Je lis le cours de la classe au site…"); etCoursLire().then(l => { ET.lecture = false; etExportIA(renvoi, l); }, e => { ET.lecture = false; etExportIA(renvoi, { ok: false, raison: String((e && e.message) || e) }); }); return; }   // [C20-étude IA 1.4.59] le cours de la classe se lit au site (GET seulement) AVANT tout changement ; muet ou en panne, l'export part sans, et le dit
  if (!im) { if (ET.lectureImages) return; ET.lectureImages = true; etImagesLire().then(x => { ET.lectureImages = false; etExportIA(renvoi, lu, x); }, () => { ET.lectureImages = false; etExportIA(renvoi, lu, { prevues: etImagesSujet(), lues: [] }); }); return; }   // [C20-étude I1-b, 1.4.59] les images du sujet prêt se lisent (à côté de la page) AVANT tout changement ; illisibles, l'export part sans, et le dit
  const paquetsEnAttente = new Set(attente.map(k => (scCopie(k).recopie.envoi || {}).n)).size;
  const copies = aFaire.slice(0, RC_PAQUET_IA), le = new Date().toISOString(), nEnvoi = 1 + SC.copies.reduce((m, k) => Math.max(m, (((scCopie(k).recopie || {}).envoi) || {}).n || 0), 0);
  const o = { consigne: etConsigne(), format: "mjpc-recopie-ia-3", sujet: etSujetIA(), copies: [] };   // [C20-étude N4] la consigne d’une étude (etude-n4.js)
  { const cx = etContexte(); if (cx) o.contexte = cx.texte; }   // [C20-étude N4, décidé 422] le contexte de l’étude part avec chaque envoi
  if (lu && lu.ok && !lu.vide) o.cours = lu.cours;   // [C20-étude IA 1.4.59] le cours de la classe, une fois par envoi ; ce qui ne s'est pas joué dans cette classe n'y est pas
  let nSansClasse = 0;
  copies.forEach((k, i) => { const s = scCopie(k), c = state.copies[k]; if (c && !c.id) { c.id = idCopie(); if (!c.creeLe) c.creeLe = le; }
    const D = etDecoupe(k), L = rcLignesEcrites(k), PAR = rcParagraphes(k), parQ = {}; let n = 0;
    L.forEach(x => { const e = etLigneIA(x, D); n++;
      e.pieces.forEach((p, j) => (parQ[p.q] = parQ[p.q] || []).push(Object.assign({ id: p.id, n, texte: p.texte }, PAR.has(x.id) && j === 0 ? { par: true } : {})));
      rcLigneMaj(k, x.pid, x.id, l => { l.envoiIA = Object.assign({ texte: l.texte, le }, e.hors ? { hors: true } : e.envoi); }); });
    const aussi = q => D.Q.filter(y => D.aussiDe[y.id] === q.id);
    const reponses = D.Q.filter(q => parQ[q.id]).map(q => Object.assign({ question: q.id, num: [q].concat(aussi(q)).map(y => y.num).join(" + "), lignes: parQ[q.id] }, aussi(q).length ? { questions: [q.id].concat(aussi(q).map(y => y.id)) } : {}));
    const parties = [].concat(...reponses.map(r => r.questions || [r.question]));
    s.recopie = s.recopie || {}; s.recopie.envoi = { n: nEnvoi, le, lignes: L.length, par: true, paras: rcParasDe(k), etude: parties, com: true };   // [I1] com : cet envoi demande un commentaire par réponse (un envoi parti avant la 1.4.59 ne l'a pas demandé)
    const ec = lu && lu.ok && !lu.vide ? etEnClasse(k, lu) : null; if (lu && lu.ok && !lu.vide && !ec) nSansClasse++;   // [C20-étude IA] ses réponses en classe, par son nom normalisé ; un nom qui ne se retrouve pas exactement : aucune réponse, et le message le dit
    o.copies.push(Object.assign({ numero: i + 1, copie: (state.copies[k] || {}).id || null, reponses, sansReponse: D.Q.filter(q => !etReecriture(q) && !parties.includes(q.id)).map(q => q.id) }, ec ? { enClasse: ec } : {})); });
  { const cp = rcCompetencesLangue(); if (cp.length) o.competences = cp; }
  const nom = rcNomEnvoi({ n: copies.length, seuls: -1, renvoi, rang: paquetsEnAttente + 1, total: paquetsEnAttente + Math.ceil(aFaire.length / RC_PAQUET_IA) });
  o.fichier = nom; o.consigne += RC_CONSIGNE_FICHIER;
  const base = nom.replace(/\.json$/, ""), nomImage = x => base + "-" + x.fichier;   // [I1-b] « <nom du fichier d'export sans .json>-image-1.jpg »
  if (im.prevues.length) o.sujet.images = im.prevues.map(x => ({ fichier: nomImage(x), legende: x.legende, questions: x.questions }));   // chaque image du sujet : son nom de fichier, sa légende, ses questions
  saveState();
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(o, null, 1)], { type: "application/json" }));
  a.download = nom; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  im.lues.forEach((x, i) => setTimeout(() => { const b = document.createElement("a"); b.href = URL.createObjectURL(x.blob); b.download = nomImage(x); document.body.appendChild(b); b.click(); setTimeout(() => { URL.revokeObjectURL(b.href); b.remove(); }, 1000); }, 300 * (i + 1)));   // [I1-b] après le fichier, chaque image lue, à côté de lui
  const dCours = !lu || !lu.ok ? " Le cours de la classe n’a pas pu être lu au site (" + ((lu && lu.raison) || "pas de réponse") + ") : le fichier part sans « cours » ni « enClasse »." : lu.vide ? " Cette classe n’a encore joué aucune séance du cours : le fichier part sans « cours »." : (nSansClasse ? " " + nSansClasse + " copie" + (nSansClasse > 1 ? "s" : "") + " sans réponses en classe retrouvées." : "") + (lu.fichesManquantes ? " " + lu.fichesManquantes + " fiche" + (lu.fichesManquantes > 1 ? "s" : "") + " du cours introuvable" + (lu.fichesManquantes > 1 ? "s" : "") + " au site." : "");   // [C20-étude IA 1.4.59]
  const dImage = im.prevues.length ? " " + (im.lues.length === im.prevues.length ? ET_IMAGE_JOINTE : ET_IMAGE_RATEE) : etImageManque() ? " " + ET_IMAGE_MANQUE : "";   // [I1-b] l'image rangée avec le sujet prêt : téléchargée, ou pas lue ; [I1, 616] un sujet sans image rangée dont l'énoncé en annonce une : dit en clair
  if (dSans || dDoute || dCours || dImage) toast((dSans + dDoute + dCours + dImage).trim());
  rcEtatIA();
}
/* ── « ⇩ Charger le corrigé de l'IA » d'une étude : vérifié avant tout changement ── */
function etQDe(id) { return etQuestions(SUJET).find(q => q.id === id) || null; }
/* rien ne s'écrit si l'IA cite une copie, une question, un critère ou une erreur qui n'existent pas (la phrase dit lesquels) */
function etVerifierRetour(o) {
  o.etMilieu = {}; Object.keys(o.lignes || {}).forEach(id => { if (/~2$/.test(id)) { o.etMilieu[id.slice(0, -2)] = o.lignes[id]; delete o.lignes[id]; } });   // la moitié d'une ligne coupée (point 410) : remise à sa ligne dans etRecu
  const E = o.etude || {}, ids = {}, err = []; SC.copies.forEach(k => { const id = (state.copies[k] || {}).id; if (id) ids[id] = k; });
  Object.keys(E).forEach(cid => { if (!ids[cid]) { err.push("une copie du retour n’existe pas ici (« " + cid + " »)"); return; } const R = E[cid];
    if (!R || typeof R !== "object" || Array.isArray(R)) { err.push("la copie « " + cid + " » n’a pas ses réponses sous la forme attendue"); return; }
    Object.keys(R).forEach(qid => { const q = etQDe(qid), r = R[qid] || {}; if (!q || etReecriture(q)) { err.push("une question du retour n’est pas dans le sujet (« " + qid + " »)"); return; }
      rcListeIA(r.criteres).forEach(c => { if (!c || !q.criteres.some(x => x.id === c.id)) err.push("le critère « " + (c && c.id) + " » n’est pas un critère de la question " + q.num); });
      rcListeIA(r.erreurs).forEach(c => { if (!c || !q.erreurs.some(x => x.id === c.id)) err.push("l’erreur « " + (c && c.id) + " » n’est pas une erreur de la question " + q.num); });
      const ev = (scCopie(ids[cid]).recopie || {}).envoi || {};   /* [I1] une copie partie avant la 1.4.59 (son envoi n'a pas « com ») : sa consigne ne demandait pas de commentaire, son retour se charge comme avant (une nouvelle version lit toujours les anciens envois) ; un commentaire rendu quand même se vérifie */
      if (etListe(ev.etude).includes(qid) && (ev.com || r.commentaire != null)) { const v = etComVerifier(r.commentaire); if (v) err.push("pour " + (typeof scQui === "function" ? scQui(ids[cid], "copie") : "la copie de " + (nomEleveDe(ids[cid]) || ids[cid])) + ", la question " + q.num + " : " + v); } }); });   // [C20-étude IA 1.4.59] chaque réponse partie revient avec son commentaire à cinq parties, sinon rien ne change
  return err.length ? "Rien n’a changé : " + [...new Set(err)].slice(0, 4).join(" ; ") + "." : null;
}
/* les lignes revenues, remises entières : le numéro recopié devant (jamais une faute) ; une ligne qui n'est pas partie (hors réponse, partie, réécriture) revient telle quelle */
function etRecu(recu, ici, o) {
  const M = (o && o.etMilieu) || {}, copies = new Set(Object.keys(recu).concat(Object.keys(M)).map(id => ici[id] && ici[id].k).filter(Boolean));
  Object.keys(ici).forEach(id => { const x = ici[id], e = x.l.envoiIA, c = e && e.coupe; if (!c || e.texte !== x.l.texte || (recu[id] === undefined && M[id] === undefined)) return;   // une ligne coupée : ses deux moitiés remises bout à bout
    recu[id] = (e.pre || "") + (c.envA && recu[id] !== undefined ? String(recu[id]).replace(/^\s+/, "").replace(/\s+$/, "") : c.a) + c.gap + c.pre2 + (c.envB && M[id] !== undefined ? String(M[id]).replace(/^\s+/, "") : c.b); });
  Object.keys(recu).forEach(id => { const x = ici[id], e = x && x.l.envoiIA; if (!e || e.coupe) return; if (e.hors) recu[id] = x.l.texte; else if (e.pre && recu[id].indexOf(e.pre) !== 0) recu[id] = e.pre + recu[id].replace(/^\s+/, ""); });
  copies.forEach(k => { const ev = (scCopie(k).recopie || {}).envoi || {}; rcLignesEcrites(k).forEach(x => { const e = x.l.envoiIA; if (recu[x.id] === undefined && e && e.hors && e.le === ev.le && e.texte === x.l.texte) recu[x.id] = x.l.texte; }); });
}
/* une copie se charge si chaque réponse partie a son entrée dans « etude » ; sinon elle attend le prochain export, comme une copie coupée */
function etFiltrerOk(o, ok, coupees) {
  const E = o.etude || {}; for (let i = ok.length - 1; i >= 0; i--) { const k = ok[i], id = (state.copies[k] || {}).id, ev = (scCopie(k).recopie || {}).envoi || {}, R = (id && E[id]) || null;
    if (!etListe(ev.etude).every(q => R && R[q])) { ok.splice(i, 1); coupees.push(k); } }
}
/* [C20-étude 1.4.43, tranché par la conscience : « vérifié avant tout changement »] ce que l'IA rend pour une question qui n'est pas partie à l'export (sans début
   de réponse gardé, « Pas de réponse », absente du fichier) est laissé de côté : rien ne s'y coche ni ne compte ; le message et le flux nomment la question */
function etIACharger(o, ok) {
  const E = o.etude || {}, quand = new Date().toISOString(), ign = []; let nq = 0, nc = 0, ne = 0, nr = 0, ncm = 0;
  ok.forEach(k => { const id = (state.copies[k] || {}).id, R = (id && E[id]) || {}, s = scCopie(k), q = {}, parties = etListe(((s.recopie || {}).envoi || {}).etude), iq = [];
    Object.keys(R).forEach(qid => { if (!parties.includes(qid)) { iq.push(qid); return; }
      const r = R[qid] || {}, c = {}, e = {}; rcListeIA(r.criteres).forEach(x => { c[x.id] = String(x.passage || "").slice(0, 300); nc++; }); rcListeIA(r.erreurs).forEach(x => { e[x.id] = String(x.passage || "").slice(0, 300); ne++; });
      q[qid] = Object.assign({ c, e, nr: !!r.nonRedigee }, typeof r.commentaire === "string" && r.commentaire.trim() ? { com: r.commentaire.trim().slice(0, 4000) } : {}); nq++; if (r.nonRedigee) nr++; if (q[qid].com) ncm++; });   // [C20-étude IA 1.4.59] etude.ia.q.<Q>.com
    s.etude = s.etude || {}; s.etude.ia = Object.assign({ le: quand, q }, iq.length ? { ignorees: iq } : {});
    if (iq.length) ign.push(etNumsQ(iq) + " de " + (typeof scQui === "function" ? scQui(k) : nomEleveDe(k) || k)); });
  return ok.length ? " L’étude : " + nq + " réponse" + (nq > 1 ? "s" : "") + " · " + nc + " critère" + (nc > 1 ? "s" : "") + " atteint" + (nc > 1 ? "s" : "") + " et " + ne + " erreur" + (ne > 1 ? "s" : "") + " proposés · " + nr + " non rédigée" + (nr > 1 ? "s" : "") + (ncm ? " · " + ncm + " commentaire" + (ncm > 1 ? "s" : "") + " proposé" + (ncm > 1 ? "s" : "") : "") + " ; rien ne compte avant que tu gardes chaque question dans la bande."
    + (ign.length ? " Laissé de côté, car la question n’est pas partie à l’IA (pas de début de réponse gardé, « Pas de réponse ») : " + ign.join(" ; ") + ". Rien ne s’y coche ni ne compte." : "") : "";
}
function etNumsQ(L) { const n = L.map(qid => (etQDe(qid) || { num: qid }).num); return (n.length > 1 ? "questions " : "question ") + n.join(", "); }
/* le flux d'une copie chargée : les questions rendues par l'IA sans être parties, laissées de côté */
function etFluxIgnorees(f) { if (!etActif() || !f || !f.charge) return ""; const I = etListe((((scCopie(f.k).etude || {}).ia) || {}).ignorees); return I.length ? ' <span class="rc-flux-non">⚠ ' + etNumsQ(I) + " : rendue" + (I.length > 1 ? "s" : "") + " par l’IA sans être partie" + (I.length > 1 ? "s" : "") + ", laissée" + (I.length > 1 ? "s" : "") + " de côté (rien ne s’y coche)</span>" : ""; }
/* ══ L'état d'une copie d'étude, au format d'etude_dugain (state[élève]) : ce que Paul a gardé, sinon ce que l'IA propose ══
   scan.etude = { ia: { le, q: { <question>: { c: {critère: passage}, e: {erreur: passage}, nr } } },   ← les propositions de l'IA
                  criteres, erreurs, nonRedigee, lisibilite, comm, manque, reussi, ajustementsLibres, commGenere,   ← tes gestes, question par question
                  valide: { <question>: heure }, reecriture: { <question>: { err: { t<rang>: "modif" | "copie" }, trop: { s<rang>: true }, auto } } } */
function etE(k) { const s = scCopie(k); s.etude = s.etude || {}; return s.etude; }
function etLangueQ(k, qid, D) { const s = scCopie(k), L = {}; D = D || etDecoupe(k); if (D.aussiDe[qid]) return 0;   // une réponse commune : ses fautes comptent une fois, à sa première question
  rcLignesEcrites(k).forEach(x => { L[x.id] = x.l.texte || ""; });
  return Object.values(s.marques || {}).filter(m => m && m.forme === "faute" && m.bande && L[m.bande.ligne] !== undefined && etQDuMot(D, m.bande.ligne, L[m.bande.ligne], +(String(m.bande.cle || "").split("-")[0]) || 0) === qid).length; }
function etEd(k, D) {
  D = D || etDecoupe(k); const E = etE(k), ia = (E.ia || {}).q || {}, P = E.criteres || {}, Pe = E.erreurs || {}, Pnr = E.nonRedigee || {}, o = x => Object.assign({}, x || {}), gardee = E.valide || {}, vide = E.commVide || {};
  const ed = { criteres: {}, criteresPartiels: {}, erreurs: {}, nonRedigee: {}, langue: {}, lisibilite: o(E.lisibilite), comm: o(E.comm), manque: o(E.manque), reussi: o(E.reussi), ajustementsLibres: {}, commGenere: o(E.commGenere), valorisation: etValoDonnee(k) };   /* [1.6.0] la valorisation que Paul a donnée : elle seule compte */
  D.Q.forEach(q => { const p = ia[q.id] || {}; if (p.com && !gardee[q.id] && !vide[q.id] && !(typeof ed.comm[q.id] === "string" && ed.comm[q.id].trim())) ed.comm[q.id] = p.com;   // [C20-étude IA 1.4.59] le commentaire proposé : seulement dans un champ vide que Paul n'a jamais vidé ni gardé ; rien n'est à lui avant qu'il garde la question
    ed.nonRedigee[q.id] = q.id in Pnr ? !!Pnr[q.id] : !!p.nr; ed.langue[q.id] = etLangueQ(k, q.id, D);
    if (etReecriture(q)) { const R = etReEtat(k, q, D); q.modifs.forEach((m, i) => { ed.criteres[etReId(q, i)] = !R.modifRatee[i]; }); ed.ajustementsLibres[q.id] = R.copies.slice(0, R.max).map(t => ({ label: "Erreur de copie : « " + t + " »", pts: -R.pts })); return; }
    q.criteres.forEach(c => { ed.criteres[c.id] = c.id in P ? !!P[c.id] : !!(p.c && p.c[c.id] != null); });
    q.erreurs.forEach(e => { ed.erreurs[e.id] = e.id in Pe ? !!Pe[e.id] : !!(p.e && p.e[e.id] != null); });
    ed.ajustementsLibres[q.id] = etListe((E.ajustementsLibres || {})[q.id]); });
  return ed;
}
/* les questions vues par le bloc : une réécriture y a pour critères ses modifications (1 pt chacune) ; ses erreurs de copie sont ses « erreurs libres » (−0,5, dans la limite du plafond) */
function etReId(q, i) { return q.id + "_m" + (i + 1); }
function etQBloc(q) { return etReecriture(q) ? Object.assign({}, q, { criteres: q.modifs.map((m, i) => ({ id: etReId(q, i), label: "« " + m.original + " » → « " + m.attendu + " » (" + m.categorie + ")", labelTu: "Tu écris « " + m.attendu + " ».", pts: +m.bareme || 1 })), erreurs: [] }) : q; }
/* Paul garde la question : tout ce que le bloc montre pour elle devient le sien */
function etGarderQ(k, qid, ed) {
  const E = etE(k), q = etQDe(qid); if (!q) return; const put = (n, c, v) => { E[n] = Object.assign({}, E[n]); E[n][c] = v; };
  if (!etReecriture(q)) { q.criteres.forEach(c => put("criteres", c.id, !!ed.criteres[c.id])); q.erreurs.forEach(e => put("erreurs", e.id, !!ed.erreurs[e.id])); put("ajustementsLibres", qid, etListe(ed.ajustementsLibres[qid]).length ? ed.ajustementsLibres[qid] : null); }
  const aProp = !!(((E.ia || {}).q || {})[qid] || {}).com, avait = !!(E.comm && E.comm[qid]);   // [C20-étude IA 1.4.59] un champ commentaire vidé reste vide : on retient qu'il l'a été (il y avait un texte, écrit par lui ou proposé)
  if (ed.comm && ed.comm[qid] === "" && (aProp || avait)) { E.commVide = Object.assign({}, E.commVide); E.commVide[qid] = true; } else if (ed.comm && typeof ed.comm[qid] === "string" && ed.comm[qid].trim() && E.commVide && E.commVide[qid]) { E.commVide = Object.assign({}, E.commVide); delete E.commVide[qid]; }
  put("nonRedigee", qid, !!ed.nonRedigee[qid]); ["lisibilite", "comm", "manque", "reussi", "commGenere"].forEach(n => { if (ed[n] && ed[n][qid] != null && ed[n][qid] !== "") put(n, qid, ed[n][qid]); else if (E[n]) { E[n] = Object.assign({}, E[n]); delete E[n][qid]; } });
}
function etDecisionQ(k, qid) { const v = (etE(k).valide || {})[qid]; return v ? "o" : null; }
function etDeciderQ(k, a, v) { if (v !== "o") return; const ed = etEd(k); etGarderQ(k, a.qid, ed); const E = etE(k); E.valide = Object.assign({}, E.valide, { [a.qid]: new Date().toISOString() }); saveState(); }
/* la note de la copie, par le code d'etude_dugain ; « incomplète » tant qu'une question n'est pas gardée */
function etNoteCopie(k) { const D = etDecoupe(k), ed = etEd(k, D); return ETD.avec(etContexteBloc(ed), () => { const t = ETD.total(), ll = ETD.ll(), sim = t.sim   /* [1.6.0] le plafond de la langue, tel que la seule fonction de note (totalScore) l'a calculé : sim.noteDnb est la note du brevet strict */, fini = D.Q.every(q => etDecisionQ(k, q.id)); return { t, ll, sim, fini, total: etTotal(SUJET) }; }); }
/* [C20-étude N4, décidé 421] la note de la copie : la vraie note du bloc, la somme des questions sans plafond (l’« i » d’etude_dugain : « Pour le brevet blanc, on garde la
   vraie note ») ; le DNB simulé, plafond compris, reste à côté (etNoteDnbTexte, et le bloc) */
function etNoteTexte(k) { if (!etActif()) return null; const n = etNoteCopie(k); return n.fini ? etPts(n.t.finale) + " / " + n.total : "incomplète"; }   /* [1.6.0, complément 4] à la française (« note maintenant : 8,5 / 50 ») */
/* [N3] les mots-clés d'« Analyser » sont ceux du sujet de Dugain (rangés par numéro de critère) : ils ne servent que sur lui */
const ET_MOTS_CLES_DE = "dugain-chambre-des-officiers-3e";
function etMotsCles() { const p = etPret(); return !!p && p.id === ET_MOTS_CLES_DE; }
function etContexteBloc(ed, racine, ctx) { const e = SUJET.etude || {}; return { questions: etQuestions(SUJET).map(etQBloc), ed, motsCles: etMotsCles(), total: etTotal(SUJET), nonRedigees: etListe(e.nonRedigees).length ? etListe(e.nonRedigees) : ET_NR_DEFAUT, plafondLangue: etListe(e.plafondLangue).length ? etListe(e.plafondLangue) : ET_PLAFOND_DEFAUT, mode: etMode(SUJET), racine, ctx }; }
/* ══ La bande d'une étude : les fautes de chaque réponse, puis l'arrêt de sa question, dans l'ordre du sujet ══ */
function etArretsBande(k, A) {
  const D = etDecoupe(k), out = [], L = rcLignesEcrites(k);
  const qDe = a => a.id && a.g ? etQDuMot(D, a.id, a.l && a.l.texte, a.g.de) : null;
  D.Q.forEach(q => { A.filter(a => qDe(a) === q.id).forEach(a => out.push(a));
    const x = etLignesQ(k, q.id, D)[0], i = x ? L.indexOf(x) : -1;
    out.push(Object.assign({ q: true, k, qid: q.id, num: q.num, cle: "q:" + q.id, g: { de: 0, a: 0, de2: 0, a2: 0, eleve: "", corrige: "" } }, x ? { id: x.id, pid: x.pid, n: i + 1, l: x.l } : {})); });
  A.filter(a => !D.Q.some(q => qDe(a) === q.id)).forEach(a => out.push(a));
  return out;
}
function etBandeNom(a) { return "question " + a.num; }
/* le bloc d'etude_dugain, à droite, sous « Les arrêts de cette copie » : celui de la question de l'arrêt en cours, et la note de la copie */
function etBloc() {
  const d = RC.ui && RC.ui.querySelector(".rc-bande-d"); if (!d) return null; let h = d.querySelector("#etBloc");
  if (!h) { h = document.createElement("div"); h.id = "etBloc"; h.className = "et-bloc"; d.appendChild(h); const r = h.attachShadow({ mode: "open" });
    r.innerHTML = "<style>" + ETD.CSS + ET_BLOC_CSS + '</style><div class="et-q"></div><div class="note-display et-note"></div>'; }
  return h;
}
/* ══ [C20-étude 1.6.0-RU, mandat du 31/12/2026] LA VALORISATION : une copie de classe (jamais la trame), par copie et par question :
   scan.etude.valorisation = { <question>: { ia: { pts, passage, demontre }, pts, le } } ; « ia » : la proposition de l'IA (écrite par l'import, et seulement par lui) ;
   « pts » : la décision de Paul (absent : pas encore décidé ; 0 : refusée ; 0,5 ou 1 : donnée), écrite par les trois boutons du cadre, et seulement par eux.
   Qui la lit : etValoDonnee (la note : etEd, puis totalScore), etValoADecider (la bande, la liste des fichiers, etFichierPret), paCopie (le fichier de l'élève). ══ */
function etValo(k) { const V = (etE(k).valorisation) || {}, o = {}; etQuestions(SUJET).forEach(q => { const v = V[q.id]; if (v && typeof v === "object") o[q.id] = v; }); return o; }   // seulement les questions du sujet
function etValoDonnee(k) { const V = etValo(k), o = {}; Object.keys(V).forEach(q => { const p = +V[q].pts; if (p > 0) o[q] = Math.min(ET_VALO_PAR_QUESTION, p); }); return o; }
function etValoADecider(k) { const V = etValo(k); return etQuestions(SUJET).filter(q => V[q.id] && V[q.id].ia && typeof V[q.id].ia === "object" && V[q.id].pts == null).map(q => q.id); }
function etValoTotal(k, sauf) { const D0 = etValoDonnee(k); return Object.keys(D0).reduce((n, q) => n + (q === sauf ? 0 : D0[q]), 0); }
function etValoADecidTexte(k) { const L = etValoADecider(k); return L.length ? L.length + " valorisation" + (L.length > 1 ? "s" : "") + " à décider" : ""; }
function etValoNote(k) { const L = etValoADecider(k); return L.length ? '<div class="sim-dnb et-valo-reste" title="L’IA a proposé une valorisation que tu n’as pas encore décidée. Elle ne compte pas dans la note, et le fichier de l’élève ne part pas tant qu’il en reste une : va sur la question, puis clique « +0,5 », « +1 » ou « Non ».">✦ ' + escapeHtml(etValoADecidTexte(k)) + " : " + escapeHtml(etNumsQ(L)) + "</div>" : ""; }
function etValoCadre(k, qid) {
  const v = etValo(k)[qid] || {}, ia = v.ia && typeof v.ia === "object" ? v.ia : null, autres = etValoTotal(k), sansElle = etValoTotal(k, qid), m = ET.valoMsg && ET.valoMsg.k === k && ET.valoMsg.qid === qid ? ET.valoMsg : null;
  const B = [[0.5, "+0,5", "Donner un demi-point de valorisation à cette réponse"], [1, "+1", "Donner un point de valorisation à cette réponse"], [0, "Non", "Ne pas valoriser cette réponse"]], grises = [];
  const btn = B.map(([p, lib, dit]) => { const choisi = v.pts != null && +v.pts === p, trop = p > 0 && sansElle + p > ET_VALO_PAR_COPIE + 1e-9; if (trop) grises.push("« " + lib + " »");
    return '<button type="button" class="et-valo-b' + (choisi ? " on" : "") + '" data-valo="' + p + '"' + (trop ? " disabled" : "") + ' title="' + escapeAttr(trop ? "Grisé : la copie a déjà +" + etPts(sansElle) + " de valorisation sur ses autres questions, et le brevet n’en donne pas plus de " + ET_VALO_PAR_COPIE + " par copie." : dit + (p > 0 ? " : la note de la copie monte d’autant (au plus " + ET_VALO_PAR_QUESTION + " par question, " + ET_VALO_PAR_COPIE + " par copie, jamais au-delà du total du sujet), et l’élève le lit en vert dans son fichier." : " : rien ne s’ajoute à la note, et l’élève ne voit rien.") + " Un clic décide et enregistre au site ; tu peux changer d’avis en cliquant un autre bouton.") + '">' + (choisi ? "✓ " : "") + lib + "</button>"; }).join("");
  return '<div class="et-valo" data-valo-q="' + escapeAttr(qid) + '"><div class="et-valo-t"><b>✦ Valorisation</b><span title="Au brevet : une très bonne réponse peut gagner jusqu’à 1 point, dans la limite de 4 points par copie. Ce que cette copie a déjà reçu.">jusqu’à +' + ET_VALO_PAR_QUESTION + " · copie : +" + etPts(autres) + " sur " + ET_VALO_PAR_COPIE + "</span></div>"
    + (ia ? '<div class="et-valo-ia">Proposée par l’IA' + (ia.pts ? " (+" + etPts(+ia.pts) + ")" : "") + " : « " + escapeHtml(ia.passage || "") + ' »</div><div class="et-valo-ia">Raison : tu démontres que ' + escapeHtml(ia.demontre || "") + "</div>" : "")
    + '<div class="et-valo-bs">' + btn + '<span class="et-valo-etat' + (m ? (m.ok ? " ok" : " ko") : "") + '" role="status">' + (m ? escapeHtml(m.t) : "") + "</span></div>"
    + (grises.length ? '<div class="et-valo-gris">' + grises.join(" et ") + (grises.length > 1 ? " sont grisés" : " est grisé") + " : la copie a déjà +" + etPts(sansElle) + " de valorisation sur ses autres questions, " + ET_VALO_PAR_COPIE + " au plus par copie.</div>" : "") + "</div>";
}
function etValoBrancher(k, racine, ctx) { racine.querySelectorAll(".et-valo button[data-valo]").forEach(b => { b.onclick = () => { if (b.disabled) return; etValoDecider(k, b.closest(".et-valo").getAttribute("data-valo-q"), +b.getAttribute("data-valo"), racine, ctx); }; }); }
/* le geste : un clic décide. La décision s'écrit au site avec la copie (seulement ce qui change), puis elle est RELUE au site : « Enregistré » ne s'affiche qu'après (geste 7).
   Le redessin ne touche que le cadre et la note : une saisie en cours dans le bloc (un commentaire) n'est pas effacée. */
function etValoDecider(k, qid, pts, racine, ctx) {
  if (![0, 0.5, 1].includes(pts) || !etQDe(qid)) return Promise.resolve(false);
  if (pts > 0 && etValoTotal(k, qid) + pts > ET_VALO_PAR_COPIE + 1e-9) return Promise.resolve(false);   // la garde du bouton grisé, redite ici
  const E = etE(k); E.valorisation = Object.assign({}, E.valorisation); E.valorisation[qid] = Object.assign({}, E.valorisation[qid], { pts, le: new Date().toISOString() });
  const dire = (ok, t) => { ET.valoMsg = { k, qid, ok, t }; redessiner(); }, redessiner = () => { if (!racine) return; const z = Array.from(racine.querySelectorAll(".et-valo")).find(x => x.getAttribute("data-valo-q") === qid);
    if (z) { z.outerHTML = etValoCadre(k, qid); etValoBrancher(k, racine, ctx); } if (ctx && ctx.note) { const e0 = ETD.etat(); if (e0) e0.valorisation = etValoDonnee(k); ctx.note(); } };
  dire(true, "Enregistrement…");
  try { localStorage.setItem(ruCleSecours(), JSON.stringify(state)); } catch (e) { console.warn("la sauvegarde de secours :", e); }
  return ruEcrireCopie(k).then(i => { if (i.etat !== MJPC_ISSUE.ACCEPTEE) throw new Error(i.etat === MJPC_ISSUE.REFUSEE ? "le site a refusé l’enregistrement" : "le site ne répond pas");
    return ruLire(ruCheminCopies().concat([k, "scan", "etude", "valorisation", qid, "pts"])); })
    .then(lu => { if (lu !== pts) throw new Error("relue au site, la décision n’est pas celle que tu viens de prendre");
      dire(true, "✓ Enregistré" + (pts > 0 ? " : +" + etPts(pts) : " : pas de valorisation")); if (typeof avCartesResumer === "function") avCartesResumer(); return true; })
    .catch(e => { dire(false, "⚠ Pas enregistré au site (" + String((e && e.message) || e) + ") : la décision reste dans cette page, un nouvel essai part tout seul."); saveState(); return false; });
}
const ET_BLOC_CSS = ".et-valo{margin:8px 0;padding:8px 10px;border:1.5px solid #b9d7b0;border-left:4px solid #2d6a2d;border-radius:6px;background:#f3f9f0}.et-valo-t{display:flex;justify-content:space-between;gap:10px;align-items:baseline;color:#2d6a2d}.et-valo-t span{font-size:.85em;color:#555}.et-valo-ia{font-size:.92em;margin-top:3px}.et-valo-bs{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:6px}.et-valo-b{font:inherit;font-weight:600;padding:3px 12px;border:1.5px solid #2d6a2d;border-radius:6px;background:#fff;color:#2d6a2d;cursor:pointer}.et-valo-b.on{background:#2d6a2d;color:#fff}.et-valo-b:disabled{opacity:.4;cursor:not-allowed}.et-valo-etat{font-size:.85em}.et-valo-etat.ok{color:#2d6a2d}.et-valo-etat.ko{color:#a23a3a;font-weight:600}.et-valo-gris{font-size:.85em;color:#8a5a00;margin-top:4px}.et-valo-reste{margin-top:6px}"
  + ":host{display:block;margin-top:12px;font-family:'EB Garamond',Georgia,serif;font-size:15px;line-height:1.45;color:var(--text)} .et-note{margin-top:10px;padding:10px 12px;border:1px solid var(--gris);border-radius:8px;background:#fff;font-size:1.25em;font-weight:600} .q-num{cursor:default}";
function etBandeBloc(B, a) {
  const h = etBloc(); if (!h) return; const D = etDecoupe(B.k), qid = a ? (a.q ? a.qid : a.id && a.g ? etQDuMot(D, a.id, a.l && a.l.texte, a.g.de) : D.de[a.id]) : null, q = qid ? etQDe(qid) : null;
  h.hidden = !q && !a; if (h.hidden) return; const R = h.shadowRoot, ed = etEd(B.k, D);
  const ctx = { sauver() { etGarderQ(B.k, qid, ETD.etat()); saveState(); }, note() { R.querySelector(".et-note").innerHTML = ETD.note(); },   // ce que le bloc montre, au moment du geste
    valo(q1) { return etValoCadre(B.k, q1.id); }, valoBrancher(racine) { etValoBrancher(B.k, racine, ctx); }, apresNote() { return etValoNote(B.k); } };   /* [1.6.0] le cadre « ✦ Valorisation » de la question, et ce qui reste à décider */
  ETD.poser(etContexteBloc(ed, R, ctx));
  const box = R.querySelector(".et-q"), qb = q && etQBloc(q);
  if (qb) { box.innerHTML = ETD.rendre(qb); ETD.brancher(); if (etReecriture(q)) etReBrancherBloc(B, q, R); } else box.innerHTML = "";
  R.querySelector(".et-note").innerHTML = ETD.note();
}
/* l'arrêt d'une question : les lignes de la réponse, chacune collée sous sa photo (comme N1 : l'œil passe de l'écriture à la recopie sans bouger), ses fautes marquées */
function etBandeQuestion(B, a, ctx, carte, touches) {
  const q = etQDe(a.qid), D = etDecoupe(B.k), L = etLignesQ(B.k, a.qid, D), d = etDecisionQ(B.k, a.qid), ed = etEd(B.k, D), base = D.aussiDe[a.qid] || a.qid, seg = x => D.segs.find(s => s.id === x.id && s.q === base) || {};
  const sc = ETD.avec(etContexteBloc(ed), () => ETD.score(etQBloc(q)));
  carte.style.borderColor = "#739a5c"; ctx.innerHTML = ""; rcBandePhoto(null); ["#rcBandePhoto", "#rcBandeContexte"].forEach(s => { const n = RC.ui.querySelector(s); if (n) n.style.display = "none"; });   // les lignes de la réponse prennent leur place
  carte.innerHTML = '<div class="rc-bande-mot et-bq-titre">Question ' + escapeHtml(q.num) + ' <span class="et-bq-note">' + etPts(sc) + " / " + etPts(q.bareme) + "</span></div>"
    + '<div class="rc-bande-pied">' + escapeHtml(q.enonce) + "</div>"
    + (etReecriture(q) ? etReRendre(B.k, q, D) : "")
    + (D.aussiDe[a.qid] || (D.communes[(L[0] || {}).id] || []).length ? '<div class="rc-bande-pied">Une réponse commune aux questions ' + escapeHtml((D.communes[(L[0] || {}).id] || []).map(y => (etQDe(y) || {}).num).join(" et ")) + " : elle est corrigée pour chacune ; ses fautes de langue comptent une fois.</div>" : "")
    + '<div class="et-bq-lignes">' + (L.length ? L.map(x => etLignePhotoHtml(x, seg(x))).join("") : '<p class="et-bq-vide">Pas de réponse à cette question sur la copie : aucun début de réponse gardé.</p>') + "</div>"
    + '<div class="rc-bande-pied">' + (d ? "✓ question gardée · " : "") + "arrêt " + (B.i + 1) + " sur " + B.A.length + "</div>";
  carte.querySelectorAll("canvas.et-bq-photo").forEach(cv => etLignePhotoDessiner(cv, B.k));
  if (etReecriture(q)) etReBrancherCarte(B, q, carte);
  touches.innerHTML = '<b class="rc-bande-mode">La question</b><span><kbd>Entrée</kbd> ou <kbd>Espace</kbd> : je garde la question telle que le bloc la montre</span><span>à droite : coche, décoche, écris (le bloc d’etude_dugain)</span><span><kbd>Retour</kbd> l’arrêt d’avant</span><span><kbd>Échap</kbd> revenir à la recopie</span>' + (B.note ? '<em class="rc-bande-note">' + escapeHtml(B.note) + "</em>" : "");
}
/* une ligne de la réponse : sa photo (de la marge rouge au bord de la copie), puis sa recopie juste dessous, les fautes proposées ou gardées soulignées */
function etLignePhotoHtml(x, sg) {
  const T = x.l.texte || "", A = rcArretsLigne(x.l), d0 = (sg && sg.de) || 0, a0 = sg && sg.a != null ? sg.a : T.length; let h = "", c = 0; const P = rcPosMots(T);   // une ligne coupée : l'autre moitié en gris
  P.forEach((p, i) => { h += escapeHtml(T.slice(c, p[0])); const w = escapeHtml(T.slice(p[0], p[1])), f = A.find(g => i >= g.de && i < g.a), hors = p[0] < d0 || p[0] >= a0; h += hors ? '<span class="et-bq-hors">' + w + "</span>" : f ? '<mark class="et-bq-f" title="' + escapeAttr((f.eleve || "∅") + " → " + (f.corrige || "∅")) + '">' + w + "</mark>" : w; c = p[1]; });
  h += escapeHtml(T.slice(c));
  return '<div class="et-bq-l"><canvas class="et-bq-photo" data-pid="' + escapeAttr(x.pid) + '" data-ligne="' + escapeAttr(x.id) + '"></canvas><div class="et-bq-t">' + h + "</div></div>";
}
function etLignePhotoDessiner(cv, k) {
  const pid = cv.dataset.pid, im = typeof scVue === "function" ? scVue(pid) : SC.imgs[pid], d = etDocsDe(k)(pid),   /* [C20-étude F3, 1.4.58] la photo montrée : le haut coupé, s'il l'est */ l = d && d.lignes[cv.dataset.ligne], w = Math.max(200, Math.round(cv.parentElement.clientWidth || 600));
  if (!im || !im.el || !im.el.complete || !im.el.naturalWidth || !l) { cv.replaceWith(Object.assign(document.createElement("p"), { className: "et-bq-vide", textContent: "La photo manque dans ce navigateur. Remets ton paquet." })); return; }
  const pas = rcPasDoc(d), m = d.marge && !d.marge.absente ? rcBorne(rcMargeX(d, (l.y0 + l.y1) / 2), 0, 0.6) : Math.max(0, Math.min(l.x0, l.x1) - 0.01), x0 = m * im.w, x1 = Math.min(1, Math.max(l.x0, l.x1) + 0.01) * im.w;
  const y0 = (Math.min(l.y0, l.y1) - 0.625 * pas) * im.h, y1 = (Math.max(l.y0, l.y1) + 0.45 * pas) * im.h, k2 = w / Math.max(1, x1 - x0), h = Math.max(24, Math.round((y1 - y0) * k2));
  cv.width = w; cv.height = h; cv.style.height = h + "px"; const g = cv.getContext("2d"); g.fillStyle = "#fffdf8"; g.fillRect(0, 0, w, h); g.drawImage(im.el, x0 / im.w * im.el.naturalWidth, y0 / im.h * im.el.naturalHeight, (x1 - x0) / im.w * im.el.naturalWidth, (y1 - y0) / im.h * im.el.naturalHeight, 0, 0, w, h);
}
/* ══ La Q10 : la comparaison de reecriture.html (tokenizeForCorrection, computeReecritureNote) ══
   Le texte attendu, ses modifications surlignées ; la réponse de l'élève comparée mot à mot : un mot attendu qui manque ou diffère est une erreur, dans une modification
   une modification ratée (son barème), ailleurs une erreur de copie ; un mot de l'élève en trop, une erreur de copie. L'appli propose ; un clic sur un mot du texte attendu
   pose ou retire l'erreur, un clic sur un mot en trop de l'élève aussi. Les erreurs de copie coûtent erreurCopie.bareme chacune, dans la limite d'erreurCopie.plafond. */
function etReTokens(t) { const T = [], re = /([\s]+)|([.,;:!?…«»“”‘’'()\-–—]+)|([^\s.,;:!?…«»“”‘’'()\-–—]+)/g; let m; t = String(t || ""); while ((m = re.exec(t)) !== null) { if (m[1]) T.push({ type: "space", text: m[1] }); else if (m[2]) T.push({ type: "punct", text: m[2] }); else T.push({ type: "word", text: m[3] }); } return T; }   // tokenizeForCorrection de reecriture.html
function etReTexteEleve(k, q, D) { const L = {}; rcLignesEcrites(k).forEach(x => { L[x.id] = x.l.texte || ""; });
  return D.segs.filter(s => s.q === q.id && L[s.id] !== undefined).map((s, i) => { const t = L[s.id].slice(s.de, s.a == null ? undefined : s.a); return i === 0 || s.milieu ? t.slice(etPrefixe(t, D.CR, true).length) : t; }).join(" ").replace(/\s+/g, " ").trim(); }
/* les modifications, posées sur les mots du texte attendu, dans l'ordre */
function etReModifsPlaces(q, Ta) {
  const W = Ta.map((t, i) => ({ t, i })).filter(o => o.t.type !== "space"), out = []; let from = 0;
  q.modifs.forEach(m => { const want = etReTokens(m.attendu).filter(t => t.type !== "space").map(t => t.text); let at = -1;
    for (let j = from; j + want.length <= W.length && at < 0; j++) if (want.every((w, u) => W[j + u].t.text === w)) at = j;
    if (at < 0) { out.push([]); return; } const orig = etReTokens(m.original).filter(t => t.type !== "space").map(t => t.text.toLowerCase());
    out.push(W.slice(at, at + want.length).filter((o, u) => o.t.type === "word" && orig[u] !== want[u].toLowerCase()).map(o => o.i)); from = at + want.length; });
  return out;
}
/* la comparaison mot à mot (plus longue suite commune), comme un correcteur qui suit les deux textes */
/* [C20-étude 1.5.2-RU, mandat du 31/12/2026] la règle de Paul du 03/11 (C14, 127) vaut aussi ici : la recopie ne tape ni « œ » ni « æ » ; « coeur » recopié pour « cœur »
   est le même mot (rcMemeMot, redaction.html), jamais une erreur de copie ; « cœurs » pour « cœur » reste une erreur */
function etReComparer(Ta, Te) {
  const a = Ta.map((t, i) => ({ t, i })).filter(o => o.t.type !== "space"), b = Te.map((t, i) => ({ t, i })).filter(o => o.t.type !== "space"), n = a.length, m = b.length, M = [];
  for (let i = 0; i <= n; i++) { M.push(new Uint16Array(m + 1)); } for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) M[i][j] = rcMemeMot(a[i].t.text, b[j].t.text) ? M[i + 1][j + 1] + 1 : Math.max(M[i + 1][j], M[i][j + 1]);
  /* entre deux mots communs, un mot attendu remplacé par un mot de l'élève est une erreur sur le mot attendu (comme un clic dans reecriture.html) ; seuls les mots de l'élève
     sans mot attendu en face sont « en trop » */
  const manque = [], trop = []; let i = 0, j = 0, gA = [], gE = [];
  const vider = () => { manque.push(...gA); trop.push(...gE.slice(gA.length)); gA = []; gE = []; };
  while (i < n && j < m) { if (rcMemeMot(a[i].t.text, b[j].t.text)) { vider(); i++; j++; } else if (M[i + 1][j] >= M[i][j + 1]) gA.push(a[i++].i); else gE.push(b[j++].i); }
  while (i < n) gA.push(a[i++].i); while (j < m) gE.push(b[j++].i); vider();
  return { manque, trop };
}
function etReEtat(k, q, D) {
  const Ta = etReTokens(q.attendu), Te = etReTokens(etReTexteEleve(k, q, D)), places = etReModifsPlaces(q, Ta), dans = {}; places.forEach((P, mi) => P.forEach(t => { dans[t] = mi; }));
  const S = ((etE(k).reecriture || {})[q.id]) || null, C = S ? null : etReComparer(Ta, Te), err = {}, trop = {};
  if (S) { Object.keys(S.err || {}).forEach(c => { err[+c.slice(1)] = S.err[c]; }); Object.keys(S.trop || {}).forEach(c => { if (S.trop[c]) trop[+c.slice(1)] = true; }); }
  else { C.manque.forEach(t => { if (Ta[t].type === "word" || dans[t] == null) err[t] = dans[t] != null ? "modif" : "copie"; }); C.trop.forEach(t => { trop[t] = true; }); }
  const modifRatee = places.map((P, mi) => P.some(t => err[t] === "modif") || (!P.length && false)), copies = [];
  Object.keys(err).map(Number).sort((x, y) => x - y).forEach(t => { if (err[t] === "copie") copies.push(Ta[t].text); }); Object.keys(trop).map(Number).sort((x, y) => x - y).forEach(t => { copies.push(Te[t].text + " (en trop)"); });
  const ec = q.erreurCopie || { bareme: 0.5, plafond: 2 }, pts = +ec.bareme || 0.5, max = ec.plafond != null ? Math.floor((+ec.plafond + 1e-9) / pts) : copies.length;
  return { Ta, Te, places, dans, err, trop, modifRatee, copies, pts, max, auto: !S };
}
function etReGarder(k, q, R) { const E = etE(k), o = { err: {}, trop: {} }; Object.keys(R.err).forEach(t => { o.err["t" + t] = R.err[t]; }); Object.keys(R.trop).forEach(t => { o.trop["s" + t] = true; }); if (!Object.keys(o.err).length) o.err = { aucune: "rien" }; if (!Object.keys(o.trop).length) delete o.trop; E.reecriture = Object.assign({}, E.reecriture, { [q.id]: o }); }
function etReRendre(k, q, D) {
  const R = etReEtat(k, q, D), tok = (T, cls) => T.map((t, i) => t.type === "space" ? escapeHtml(t.text) : '<span class="et-re-t' + cls(i) + '" data-t="' + i + '">' + escapeHtml(t.text) + "</span>").join("");
  const nm = R.modifRatee.filter(Boolean).length, nc = R.copies.length, ded = nm * 1 + Math.min(nc, R.max) * R.pts;
  return '<div class="et-re"><div class="et-re-h">Le texte attendu <small>(clic sur un mot : une erreur, encore un clic : plus d’erreur ; en bleu, les modifications)</small></div><div class="et-re-a">' + tok(R.Ta, i => (R.dans[i] != null ? " et-re-modif" : "") + (R.err[i] ? " et-re-err" : "")) + "</div>"
    + '<div class="et-re-h">La réponse de l’élève <small>(clic sur un mot en trop : le retirer des erreurs)</small></div><div class="et-re-e">' + (R.Te.length ? tok(R.Te, i => R.trop[i] ? " et-re-trop" : "") : "—") + "</div>"
    + '<div class="rc-bande-pied">' + nm + " modif. ratée" + (nm > 1 ? "s" : "") + " · " + nc + " erreur" + (nc > 1 ? "s" : "") + " de copie (dont mots en trop), " + etPts(R.pts) + " pt chacune dans la limite de " + etPts(R.max * R.pts) + " pt" + (R.auto ? " · proposé par la comparaison" : "") + "</div></div>";
}
function etReBasculer(B, q, t, cote) {
  const D = etDecoupe(B.k), R = etReEtat(B.k, q, D);
  if (cote === "a") { if (R.err[t]) delete R.err[t]; else R.err[t] = R.dans[t] != null ? "modif" : "copie"; } else { if (R.trop[t]) delete R.trop[t]; else R.trop[t] = true; }
  etReGarder(B.k, q, R); saveState(); rcBandeRendre();
}
function etReBrancherCarte(B, q, carte) {
  carte.querySelectorAll(".et-re-a .et-re-t").forEach(s => { s.onclick = () => etReBasculer(B, q, +s.dataset.t, "a"); });
  carte.querySelectorAll(".et-re-e .et-re-t.et-re-trop").forEach(s => { s.onclick = () => etReBasculer(B, q, +s.dataset.t, "e"); });
}
/* dans le bloc, une modification de la réécriture se coche ou se décoche par ses mots (la comparaison) ; une erreur de copie s'y retire par la comparaison */
function etReBrancherBloc(B, q, R) {
  R.querySelectorAll(".critere").forEach(el => { const n = el.cloneNode(true); el.replaceWith(n); n.addEventListener("click", () => {
    const D = etDecoupe(B.k), S = etReEtat(B.k, q, D), mi = q.modifs.findIndex((m, i) => etReId(q, i) === n.dataset.crit); if (mi < 0) return;
    const P = S.places[mi]; if (S.modifRatee[mi]) P.forEach(t => { if (S.err[t] === "modif") delete S.err[t]; }); else if (P.length) S.err[P[0]] = "modif";
    etReGarder(B.k, q, S); saveState(); rcBandeRendre(); }); });
  R.querySelectorAll(".ajust-del, .ajout-libre").forEach(el => { el.hidden = true; el.style.display = "none"; });
}

/* ═══ [C20-étude N4, 1.4.41-RU] ENLEVER DE L'ÉTUDE CE QUI RESTE DE LA RÉDACTION (mandat N4 du 14/12/2026 ; audit AUDIT-ETUDE-14-12 ; décidé 419 à 427)
   Paul, 06:28 : « relever tout ce qui est encore attaché à la rédaction et qui doit être refondu pour l'étude. Le contexte pour l'IA, les stickers, le corrigé, la distribution
   des points etc » ; 07:28 : « ok enchaine ». Tout ce qui suit ne vaut que sur une étude (etActif) : une rédaction ne change en rien.
   1. la note de la copie : la vraie note du bloc (la somme des questions, sans plafond) ; le DNB simulé reste à côté (audit 10, décidé 421) ;
   2. la fin d'une copie : ses fautes et ses questions gardées ; le commentaire général n'est plus exigé ; « questions n/14 » (audit 7, 17, décidé 420) ;
   3. les stickers : ni « ＋ Un sticker », ni la grille de la Lettre dans les Réglages ni dans Préparation ; le barème de l'étude, à lire (audit 8, 9, 20, décidé 423) ;
   4. le contexte de l'IA : le sien, rangé à part (config/contexteEtude) ; la consigne d'une étude ; les champs de la rédaction ignorés au chargement (audit 1 à 6, décidé 422) ;
   5. la phrase qui m'a marqué : possible, plus exigée (audit 12, décidé 425) ; 6. la sauvegarde (audit 19) ; 7. les textes (audit 21 à 26). ═══ */

/* ── 1. la note de la copie ── */
/* [1.6.0, complément 2] appelée par redaction.html (la fin de la bande : « note maintenant : … ») : en contrôle continu, la note du brevet strict à côté ; en brevet strict, rien de plus */
function etNoteDnbTexte(k) { if (!etActif()) return ""; const n = etNoteCopie(k); return n.fini && n.t.mode === "cc" ? " (en brevet strict : " + etPts(n.t.brevet.finale) + " / " + n.total + ")" : ""; }
/* la carte de l'élève, au tableau : la note quand ses questions sont toutes gardées (lue sans rien écrire : une copie dont une question n'est pas gardée n'est pas calculée) */
function etNoteCarte(k) {
  if (!etActif() || (typeof avPret === "function" && !avPret())) return ""; const v = ((((state.copies[k] || {}).scan || {}).etude || {}).valide) || {}, Q = etQuestions(SUJET);
  if (!Q.length || !Q.every(q => v[q.id])) return ""; let n; try { n = etNoteCopie(k); } catch (e) { console.warn("la note de la carte :", e); return ""; } if (!n.fini) return "";
  return '<span class="eleve-note" title="' + escapeAttr("La note de la copie : la somme de ses questions, sur " + n.total + (n.t.valo ? ", plus " + etPts(n.t.valo) + " de valorisation" : "") + (n.t.malus ? ", moins " + etPts(n.t.malus) + " point" + (n.t.malus > 1 ? "s" : "") + " pour les réponses non rédigées" : "") + ". " + (n.t.mode === "cc" ? "Le sujet est en contrôle continu : le plafond de la langue ne ramène pas la note. En brevet strict, la copie aurait " + etPts(n.t.brevet.finale) + " / " + n.total + "." : "Le sujet est en brevet strict" + (n.t.brevet.ramenee ? " : le plafond de la langue ramène la note de " + etPts(n.t.brevet.total) + " à " + etPts(n.t.brevet.finale) + "." : " : le plafond de la langue s’applique à la note (ici, il ne la change pas)."))) + '">' + etPts(n.t.finale) + "/" + n.total + "</span>";
}

/* ── 2. la fin d'une copie : les questions gardées comptent avec les fautes ── */
function etQuestionsGardees(k) { const v = ((((state.copies[k] || {}).scan || {}).etude || {}).valide) || {}, Q = etQuestions(SUJET); return { n: Q.filter(q => v[q.id]).length, tot: Q.length }; }
/* la recopie d'une étude est au bout quand sa dernière page a une ligne recopiée (la condition où la rédaction demande sa phrase) ; la phrase n'est plus exigée (décidé 425) */
function etRecopieAuBout(k) { const P = scPagesDe(k), der = P.length && P[P.length - 1].id; return !!der && rcLignesEcrites(k).some(x => x.pid === der); }
function etFluxEtude(k, o, rec) {
  if (!etActif()) return; const q = etQuestionsGardees(k); o.questions = q; o.finiFautes = o.fini;
  o.fini = o.arrets + q.tot > 0 && o.decides === o.arrets && q.n === q.tot; o.finie = !!rec.phrase || etRecopieAuBout(k);
}
function etFinBande(B) { if (!etActif()) return ""; const q = etQuestionsGardees(B.k); return " · questions " + q.n + "/" + q.tot; }
function etTexteCopieCorrigee() { return etActif() ? "Sa carte est à 100 % : ses fautes et ses " + etQuestions(SUJET).length + " questions sont gardées." : null; }
function etManqueRecopie() { return etActif() ? "la fin de la recopie (une ligne recopiée sur sa dernière page)" : null; }
function etCarteRecopieTip(f) { return etActif() ? (f.finie ? " : la recopie est au bout (sa dernière page est recopiée)." : " ; la recopie est au bout quand sa dernière page est recopiée.") : null; }
/* au bout de la bande d'une étude, le commentaire général est possible, plus demandé (décidé 420) : ses mots le disent */
function etCgAjuster(z, c, nv, v) {
  if (!etActif() || !z) return; const s = z.querySelector(".rc-cg-tete span"), b = z.querySelector("#rcCgGarder"), t = z.querySelector("#rcCgTexte");
  if (s && !c) s.textContent = (v ? "Proposé par l’IA, facultatif : " : "Facultatif : ") + "la copie est corrigée sans lui. Pour l’écrire, clique dans le champ, puis Entrée. Hors du champ, Entrée passe à la copie suivante.";
  if (b) { b.textContent = "✓ Je le garde"; b.title = "Garder ce commentaire : l’élève le lira à la fin de son fichier. Facultatif sur une étude de texte ; dans le champ, Entrée fait pareil."; }
  if (t) t.title = "Facultatif sur une étude de texte : ce que l’élève doit faire de sa copie quand il la reçoit. Il le lit à la toute fin de son fichier. Dans le champ, Entrée le garde ; Maj + Entrée va à la ligne.";
}

/* ── 3. les Réglages et Pilotage → Préparation d'une étude : le barème de l'étude, à lire ; la grille de la Lettre reste rangée dans le sujet, elle ne se montre plus ── */
function etPts(x) { return String(Math.round(x * 100) / 100).replace(".", ","); }
function etReglagesRendre() {
  if (!etActif()) return false; const z = document.getElementById("ruVue_reglages"); if (!z) return true;
  const Q = etQuestions(SUJET), e = SUJET.etude || {}, tot = etTotal(SUJET), pl = (n, m) => etPts(n) + " " + m + (n > 1 ? "s" : "");
  const NR = (etListe(e.nonRedigees).length ? etListe(e.nonRedigees) : ET_NR_DEFAUT).slice().sort((a, b) => a.nombre - b.nombre), PL = (etListe(e.plafondLangue).length ? etListe(e.plafondLangue) : ET_PLAFOND_DEFAUT).slice().sort((a, b) => a.fautes - b.fautes);
  const sec = s => s === "grammaire" ? "Grammaire et compétences linguistiques" : s === "comprehension" ? "Compréhension et interprétation" : s || "";
  const ligne = q => { if (etReecriture(q)) { const ec = q.erreurCopie || {}; return "<td>réécriture : " + q.modifs.map(m => "« " + escapeHtml(m.original) + " » → « " + escapeHtml(m.attendu) + " » (" + pl(+m.bareme || 1, "pt") + ")").join(" · ") + (ec.bareme ? " ; une erreur de copie ou un mot en trop : −" + etPts(ec.bareme) + " pt" + (ec.plafond != null ? ", au plus " + pl(ec.plafond, "pt") : "") : "") + "</td>"; }
    return "<td>" + q.criteres.map(c => escapeHtml(c.label) + " (" + pl(c.pts, "pt") + ")").join(" · ") + (q.erreurs.length ? "<br><i>erreurs : " + q.erreurs.map(x => escapeHtml(x.label) + " (" + etPts(x.pts) + " pt" + (x.maxFois ? ", " + x.maxFois + " fois au plus" : "") + ")").join(" · ") + "</i>" : "") + "</td>"; };
  z.innerHTML = '<div class="rp-carte"><h2>Le barème de l’étude de texte</h2><p>À lire seulement : il se corrige dans « Préparer le sujet », une question par écran. La grille et les stickers de la rédaction restent rangés dans le sujet ; ils ne servent pas sur une étude.</p>'
    + '<button class="rp-prim" onclick="location.href=ruAdresse({id:RU.id,vue:\'preparer\'})" title="Relire et corriger les questions, leurs critères et leurs points, une question par écran ; « ✓ Je valide cette question ».">✓ Préparer le sujet</button>'
    + '<table class="rp-table et-bareme"><thead><tr><th>Question</th><th>Points</th><th>Ses critères (un par point du barème)</th></tr></thead><tbody>'
    + Q.map((q, i) => (i === 0 || Q[i - 1].section !== q.section ? '<tr><th colspan="3">' + escapeHtml(sec(q.section)) + "</th></tr>" : "") + "<tr><td>" + escapeHtml(q.num) + "</td><td>" + etPts(q.bareme) + "</td>" + ligne(q) + "</tr>").join("")
    + '</tbody></table><p><b>Le total : ' + pl(tot, "point") + ".</b></p>"
    + "<p><b>Le plafond de la langue</b> (les fautes de langue gardées et la lisibilité, sur toute la copie ; le DNB 2026 simulé, à côté de la note) : " + PL.map(p => "à partir de " + p.fautes + " → " + etPts(p.sur20) + "/20 (" + etPts(Math.round(tot * p.sur20 / 20 * 100) / 100) + " / " + etPts(tot) + ")").join(" ; ") + ".</p>"
    + "<p><b>Les réponses non rédigées</b> : " + NR.map(r => "à partir de " + r.nombre + " → −" + pl(r.malus, "point")).join(" ; ") + ".</p></div>";
  return true;
}
function etPreparationRendre() {
  if (!etActif()) return false; const z = document.getElementById("ruVue_preparation"); if (!z) return true;
  const Q = etQuestions(SUJET), nv = Q.filter(q => RU_VALID[etCleQ(q.id)]).length;
  z.innerHTML = '<div class="rp-carte"><h2>Les questions de l’étude de texte</h2><p>' + nv + " question" + (nv > 1 ? "s" : "") + " validée" + (nv > 1 ? "s" : "") + " sur " + Q.length + ". Chaque question se relit dans « Préparer le sujet » : son énoncé, ses critères, ses points, puis « ✓ Je valide cette question ».</p>"
    + '<button class="rp-prim" onclick="location.href=ruAdresse({id:RU.id,vue:\'preparer\'})" title="Relire et valider les questions, une question par écran">✓ Préparer le sujet</button></div>';
  return true;
}

/* ── 4. le contexte de l'IA d'une étude : le sien, rangé à part de celui de la Lettre (config/contexteIA, ni lu ni modifié ici), à /redactions/<id>/config/contexteEtude
   (et non dans config/etude : ✏️ réécrit config/etude en entier quand on y choisit un sujet prêt) ── */
function etContexte() { const c = typeof SUJET === "object" && SUJET && SUJET.contexteEtude; return c && c.texte ? c : null; }
function etContexteGarder(o) {
  const v = o && o.contexte; if (!v) return ""; const tout = (typeof v === "string" ? v : JSON.stringify(v, null, 1)).trim(), texte = tout.slice(0, ST_CONTEXTE_MAX); if (!texte) return "";
  const coupe = tout.length > texte.length ? " ⚠ Il faisait " + tout.length + " signes : seuls les " + ST_CONTEXTE_MAX + " premiers sont gardés." : "";
  const anc = etContexte(); if (anc && anc.texte === texte) return " Le contexte de l’étude de texte : le même qu’avant, gardé." + coupe;
  const c = { texte, le: new Date().toISOString() }; SUJET.contexteEtude = c; ruEcrire(["redactions", RU.id, "config", "contexteEtude"], c, "le contexte de l’étude de texte donné à l’IA");
  return " Le contexte de l’étude de texte (" + texte.length + " signes) : gardé avec l’étude, il partira avec les envois suivants." + coupe;
}
function etContexteVoir() {
  const c = etContexte();
  if (!c) { scModale("<h3>Le contexte donné à l’IA — l’étude de texte</h3><p>Rien encore pour cette étude de texte. Si, en corrigeant, tu donnes à l’IA ce qu’elle doit savoir (ce que tu as fait en classe sur ce texte, ce que tu attends), elle le rend avec son fichier : l’app le garde ici, à part de celui de la rédaction, et l’envoie avec chaque envoi suivant de cette étude.</p>"); return; }
  scModale("<h3>Le contexte donné à l’IA — l’étude de texte</h3><p>Gardé le " + escapeHtml(rcHeure(c.le)) + ", " + c.texte.length + " signes. Il part avec chaque envoi de cette étude de texte ; il est rangé à part de celui de la rédaction.</p><pre class=\"st-contexte\">" + escapeHtml(c.texte) + "</pre><button class=\"sc-btn\" id=\"etContexteEffacer\" title=\"Effacer le contexte de cette étude de texte : il ne part plus avec les envois. Celui de la rédaction ne change pas.\">🗑 Effacer ce contexte</button>");
  const b = document.getElementById("etContexteEffacer"); if (b) b.onclick = () => { delete SUJET.contexteEtude; ruEcrire(["redactions", RU.id, "config", "contexteEtude"], null, "le contexte de l’étude de texte, effacé"); scModaleFermer(); toast("Contexte de l’étude effacé : il ne part plus avec les envois."); };
}
/* la consigne d'une étude : celle de la rédaction, sans ses phrases qui n'ont pas de sens ici (les pages ; les remarques et les stickers), avec l'explication des paragraphes */
const ET_CONSIGNE_SANS = [["Garde exactement les mêmes copies, pages et lignes, dans le même ordre ; une ligne vide reste vide ;", "Une ligne vide reste vide ;"]];
const ET_ERREUR_SANS = [["ils vont dans une remarque ou un sticker non réussi, jamais dans les fautes.", "ils ne vont jamais dans les fautes."]];
function etRemplacer(c, L) { L.forEach(([a, b]) => { if (c.indexOf(a) < 0) throw new Error("la consigne de la rédaction a changé : « " + a.slice(0, 40) + "… »"); c = c.replace(a, b); }); return c; }
function etConsigneParagraphes() { const c = RC_CONSIGNE_PARAGRAPHES, i = c.indexOf(" ; la première ligne"); if (i < 0) throw new Error("la consigne des paragraphes a changé"); return c.slice(0, i) + "."; }
const ET_CONSIGNE_CONTEXTE = " Si le fichier contient « contexte », c'est ce que le professeur t'a déjà donné pour cette étude de texte : sers-t'en, et ne le redemande pas. S'il te donne quelque chose de plus pour cette étude (ses réponses, les textes qu'il colle), ajoute au JSON \"contexte\" : tout ce qu'il t'a donné, avec le « contexte » reçu, en entier, tel qu'il te l'a donné, pour les envois suivants de cette étude.";
function etConsigne() { return ET_AVANT_JSON + etRemplacer(etConsigneLangue(), ET_CONSIGNE_SANS) + etRemplacer(RC_CONSIGNE_ERREUR, ET_ERREUR_SANS) + RC_CONSIGNE_JUSTIFIER + etConsigneParagraphes() + ET_CONSIGNE_REPONSES + (etImagesSujet().length ? ET_CONSIGNE_IMAGES : "") + ET_CONSIGNE_COURS + ET_CONSIGNE_COMMENTAIRE + ET_CONSIGNE_CONTEXTE; }
/* au chargement d'une étude, les champs propres à la rédaction ne comptent pas, et le message le dit */
function etIgnorerRedaction(o) {
  if (!etActif() || !o) return ""; const n = c => Object.keys(o[c] || {}).filter(k => { const v = o[c][k]; return Array.isArray(v) ? v.length : v; }).length, N = { commentaires: n("commentaires"), reussites: n("reussites"), aReprendre: n("aReprendre") };
  o.commentaires = {}; o.reussites = {}; o.aReprendre = {}; const D = [];
  if (N.commentaires) D.push(N.commentaires + " commentaire" + (N.commentaires > 1 ? "s" : "") + " général" .replace("général", N.commentaires > 1 ? "généraux" : "général"));
  if (N.reussites) D.push("les réussites de stickers de " + N.reussites + " copie" + (N.reussites > 1 ? "s" : ""));
  if (N.aReprendre) D.push("les remarques de " + N.aReprendre + " copie" + (N.aReprendre > 1 ? "s" : ""));
  return D.length ? " Sur une étude de texte, ce qui est propre à la rédaction ne compte pas : " + D.join(", ") + " rendu" + (D.length > 1 || N.commentaires > 1 ? "s" : "") + " par l’IA, laissé" + (D.length > 1 || N.commentaires > 1 ? "s" : "") + " de côté." : "";
}

/* ── 6. la sauvegarde ── */
function etTitreFichier() { const t = scSlug(SUJET.titre || "Etude").slice(0, 40); return /^etude/i.test(t) ? t : "Etude-" + t; }

/* ── 7. les textes : chaque geste d'une étude dit le vrai de l'étude ── */
/* le bouton, son texte d'avant (pour une rédaction ouverte ensuite dans la même page), son texte d'étude */
function etTitre(el, t) { if (!el) return; if (el.dataset.etAvantTitre == null) el.dataset.etAvantTitre = el.title || ""; el.title = t != null ? t : el.dataset.etAvantTitre; }
function etTexte(el, t) { if (!el) return; if (el.dataset.etAvantTexte == null) el.dataset.etAvantTexte = el.textContent; el.textContent = t != null ? t : el.dataset.etAvantTexte; }
const ET_T = {
  snapshot: "Télécharger toute l’étude de texte (le sujet et ses questions, les copies, le suivi, les questions validées) en un fichier JSON",
  retour: "Revenir à « Mes études de texte » (tout est déjà enregistré au site)",
  dossier: "Le dossier des copies de cette classe, sur ta clé : choisis-le une fois sur chaque ordinateur ; ensuite un clic relit le dossier et ne recharge que les pages de cette étude de texte. Les photos ne quittent jamais ta clé et ce navigateur.",
  bande: "La bande de cette copie : réponse par réponse, dans l’ordre du sujet, elle s’arrête à chaque faute proposée par l’IA, puis à la question. Sur une faute, Entrée ou Espace : oui ; N : non ; une lettre : le type de la faute. Sur une question, Entrée garde la question telle que le bloc la montre. Au bout, Entrée passe à la bande de la copie suivante qui a quelque chose à revoir. Échap : revenir à la recopie.",
  phrase: "Facultatif sur une étude de texte : surligne la phrase qui t’a marqué (clic sur son premier mot, puis sur son dernier), ou coche « Pas de phrase ». Elle passe en or sur la copie de l’élève. Elle n’est pas exigée : « recopiée » se coche quand la dernière page de la copie est recopiée.",
  phraseFenetre: "Clique le premier mot de la phrase : il s’écrit en dessous. Clique le dernier : toute la phrase s’écrit d’un coup. Un autre clic recommence. Elle passera en or sur la copie de l’élève. Sur une étude de texte, elle est facultative : sans elle, tu passes quand même à la copie suivante.",
  contexte: "Ce que tu as donné à l’IA pour cette étude de texte : l’app le garde avec l’étude, à part de celui de la rédaction, et l’envoie avec chaque envoi. Le voir, ou l’effacer.",
  sauvegarde: "Télécharger la sauvegarde de toute l’étude de texte, telle qu’elle est au site : le sujet et ses questions, les copies (recopie, débuts de réponses, envois, corrigés, bande, questions gardées, temps), les pages du paquet, les retours des élèves. « 📤 Restaurer » la relit. Les photos n’y sont pas : elles ne quittent jamais ce navigateur."
};
/* l'en-tête d'un sujet ouvert et l'écran des scans (appelé à chaque dessin de l'en-tête) */
function etN4Textes() {
  const et = etActif(), q = s => document.querySelector(s);
  etTitre(q('#ruApp .rp-entete-a button[onclick="ruSnapshot()"]'), et ? ET_T.snapshot : null);
  etTitre(q('#ruApp .rp-entete-a button[onclick="location.href=ruAdresse({})"]'), et ? ET_T.retour : null);
  etTitre(q('#scanEcran button[onclick="scDossier()"]'), et ? ET_T.dossier : null);
}
/* la recopie et la bande (appelé à chaque dessin de la rangée de l'étude, et à l'ouverture de la bande) */
function etN4Ui() {
  if (typeof RC !== "object" || !RC || !RC.ui) return; const et = etActif(), q = s => RC.ui.querySelector(s);
  etTitre(q("#rcBandeOuvrir"), et ? ET_T.bande : null); etTitre(q("#rcPhraseOuvrir"), et ? ET_T.phrase : null); etTitre(q("#rcContexte"), et ? ET_T.contexte : null); etTitre(q("#rcSauvegarde"), et ? ET_T.sauvegarde : null);
  etTexte(q("#rcPhrase .rc-phrase-c > span"), et ? ET_T.phraseFenetre : null);
  const st = q("#rcStPlus"); if (st) { st.hidden = et; st.style.display = et ? "none" : ""; }
}
/* l'accueil de l'onglet « Étude de texte » : « Ouvrir → », ⧉ */
const ET_T_OUVRIR = "Ouvrir cette étude de texte : préparer le sujet, corriger les copies de la classe, les fiches";
const ET_T_DUPLIQUER = "Dupliquer pour une autre classe : les questions, leurs critères et leurs points, les questions déjà validées, le contexte de l’IA de l’étude ; aucune copie d’élève";
function etDupliquerDit(cfg, copie) { if (!cfg || cfg.genre !== "etude") return null; const n = Object.keys(copie.validations || {}).filter(c => /^q~/.test(c)).length; return "Étude de texte dupliquée : " + cfg.titre + " (" + etQuestions(cfg).length + " questions, " + n + " déjà validée" + (n > 1 ? "s" : "") + (cfg.contexteEtude ? ", le contexte de l’IA de l’étude" : "") + " ; aucune copie d’élève). Réaffecte-la à une classe avec le crayon ✏️."; }
/* ✏️ : les infobulles du titre et de la classe disent « étude de texte » sur une étude */
function etCrayonTitres(etude) {
  etTitre(document.getElementById("ruCrTitre"), etude ? "Le titre de l’étude de texte, tel qu’il paraît en tête des fiches" : null);
  etTitre(document.getElementById("ruCrClasse"), etude ? "La classe de cette étude de texte" : null);
}
/* les aides « ? » d'une étude : celles de la rédaction, avec les lignes qui disent le vrai de l'étude (une ligne : [son nom, son texte d'étude ; null la retire]) */
const ET_AIDES_N4 = {
  accueil: { ou: "Accueil — Mes études de texte", l: [["« Ouvrir → » (ou clic sur une ligne)", "ouvrir l’étude de texte : Préparation, Correction, Bilan, Fiches élèves, Réglages"],
    ["⧉", "dupliquer pour une autre classe : les questions, leurs critères et leurs points, les questions déjà validées, le contexte de l’IA de l’étude — sans les copies"],
    ["« ＋ Nouvelle rédaction »", null]] },
  preparation: { l: [["« ✓ Préparer le sujet »", "relire et valider les questions, une question par écran : l’énoncé, les critères, les points"], ["« 📝 Corriger l’énoncé »", null]] },
  reglages: { ou: "Réglages — le barème de l’étude de texte", l: [["⇪ Faire la grille avec l’IA", null], ["📥 Charger des stickers", null], ["✓ Valider ligne par ligne", null], ["un sticker", null], ["＋ Un sticker · ⧉ Reprendre ceux d’un autre sujet", null], ["⚖ Les points", null], ["⧉ Mêmes points pour une autre classe", null],
    ["le tableau", "à lire : les questions, leurs points, leurs critères (et leurs erreurs typées) ; le total ; le plafond de la langue ; les réponses non rédigées"], ["« ✓ Préparer le sujet »", "corriger une question, ses critères, ses points"]] },
  correction: { l: [["la carte", "les étapes de la copie : recopiée (sa dernière page recopiée), envoyée à l’IA, corrigé chargé, les débuts de réponses, la bande (ses fautes), les questions gardées ; quand elles le sont toutes, la note de la copie : la somme des questions, sur le total"]] },
  recopie: { l: [["Entrée · ↑ ↓", "la ligne suivante · changer de ligne"], ["« en-tête de la lettre »", null],
    ["★ La phrase qui m'a marqué", "facultative sur une étude de texte : premier mot, dernier mot, « ✓ C'est elle » (ou « Pas de phrase ») ; elle n’est pas exigée pour passer à la copie suivante"],
    ["⇪ Exporter pour l'IA", "le paquet suivant, 8 copies au plus, sans nom d'élève : une réponse par question, découpée par les débuts gardés ; grisé tant qu’aucune copie n’a de début de réponse gardé, ou tant qu’il reste un doute de l’extension à lever, et il dit pourquoi ; quand rien ne part, il le dit ; « ↻ Renvoyer » si un retour s'est perdu"],
    ["▶ La bande", "réponse par réponse, dans l’ordre du sujet : chaque faute proposée par l'IA, puis la question"],
    ["📋 Le flux", "chaque copie : recopiée, envoyée, chargée, la bande et ses questions, ton temps ; en bas, toute la classe ; « 💾 Télécharger la sauvegarde » ; « 📎 Le contexte de l'IA » : ce que tu lui as donné pour cette étude de texte, gardé à part de celui de la rédaction et renvoyé à chaque envoi"]] },
  bande: { l: [["Entrée ou Espace", "sur une faute : c'est une faute, puis l'arrêt suivant ; sur une question : je garde la question telle que le bloc la montre"], ["N ou Suppr", "sur une faute : non, puis l'arrêt suivant"],
    ["← →", "glisser le cadre sur la photo, la bande avec lui ; Maj + ← → : à petits pas"], ["＋ Un sticker", null], ["les remarques", null],
    ["l’arrêt d’une question", "les lignes de la réponse, chacune sous sa photo ; à droite, le bloc de la question : ses critères (ceux que l’IA propose, déjà cochés), ses erreurs, « Réponse non rédigée », ✏️ Langue (les fautes gardées de la réponse), 👁 Lisibilité, le commentaire libre ; dessous, la note de la copie dans le mode du sujet (brevet strict ou contrôle continu, avec alors la note du brevet à côté) ; la 10 : la comparaison de l’appli de réécriture"],
    ["« ✦ Valorisation »", "sous les critères de la question : une très bonne réponse gagne jusqu’à 1 point, 4 au plus par copie ; « +0,5 », « +1 » ou « Non » : un clic décide et enregistre au site, le bouton choisi porte « ✓ », un autre clic change d’avis ; un bouton qui ferait dépasser 4 est grisé et dit pourquoi ; quand l’IA a proposé une valorisation, son passage et sa raison sont dans le cadre : elle ne compte pas avant ta décision, et le fichier de l’élève attend"],
    ["au bout", "la bande dit ce qui reste : un arrêt (Entrée y va) ; quand les fautes et les questions sont gardées : « ✓ Copie corrigée », et Entrée ouvre la bande de la copie suivante qui a quelque chose à revoir ; le commentaire général est facultatif : clique dans son champ, écris, Entrée le garde"],
    ["après un changement", "une copie que tu changes après le retour de l'IA (une ligne retapée, un ¶) repart à l’export"]] },
  /* [1.6.0, complément 2] l'écran des scans d'une étude : la fenêtre « Les fichiers École Directe » et ses deux boutons de la valorisation */
  scan: { l: [["« 📨 Fichiers École Directe » (étude de texte)", "un fichier par élève, son parcours d’autocorrection ; chaque ligne dit sa note, si son fichier est prêt, ou ce qui manque (« N valorisations à décider »)"],
    ["« ✦ Valorisation : prompt pour l’IA »", "télécharge un fichier pour l’IA : le sujet, les corrigés, le cours de la classe et les réponses des copies corrigées, sans aucun nom ; elle propose une valorisation seulement quand une réponse va plus loin que la question ; rien n’est écrit au site"],
    ["« 📥 Importer la valorisation de l’IA »", "colle ou choisis son retour : chaque copie est vérifiée en entier ; acceptée, ses propositions t’attendent dans la bande (« +0,5 », « +1 » ou « Non ») ; refusée, sa ligne dit pourquoi ; aucune de tes décisions n’est touchée"]] },
  /* [C20-étude E4a] le Bilan et Fiches élèves d'une étude */
  bilan: { ou: "Données — Bilan de l’étude de texte", l: [["le tableau", null], ["« ▸ sa grille »", null], ["en bas, la classe", null], ["un élève absent", "il ne compte pas dans la classe"],
    ["les six onglets", "Vue d’ensemble (moyenne, médiane, répartition sur le total), Par question (et sa compétence), Par critère, Erreurs, Langue (le DNB simulé, les fautes par type), Non rédigées ; seules les copies corrigées comptent"]] },
  fiches: { ou: "Données — Fiches élèves de l’étude de texte", l: [["« 📨 Fichiers École Directe »", "ouvre l’écran des scans et la liste des fichiers : un fichier par élève, son parcours d’autocorrection (ses fautes, ses exercices, sa copie scannée, sa note à la fin) ; le prompt et l’import du parcours de l’IA y sont aussi"],
    ["Afficher la note dans les fichiers des élèves", "cochée, l’élève lit ses points, sa note et le DNB simulé ; décochée, ses critères sans aucun point (il calcule lui-même sa note)"],
    ["Afficher la correction détaillée dans les fichiers des élèves", "cochée, chaque faute gardée de ses réponses est suivie de sa bonne forme ; décochée, elle est seulement soulignée"],
    ["📦 Tout rendre", "un seul zip des fichiers prêts : une copie corrigée, et toutes les questions validées dans « Préparer le sujet » ; une ligne qui ne part pas dit pourquoi"]] }
};
function etAideEtude(cle) {
  const et = etActif() || (cle === "accueil" && typeof ruGenreOnglet === "function" && ruGenreOnglet() === "etude" && !(typeof SUJET === "object" && SUJET)); const M = ET_AIDES_N4[cle];
  if (!et || !M || typeof RU_AIDES !== "object" || !RU_AIDES[cle]) return null; const A = RU_AIDES[cle], L = A.l.map(x => x.slice());
  M.l.forEach(([k, v]) => { const i = L.findIndex(x => x[0] === k); if (v == null) { if (i >= 0) L.splice(i, 1); } else if (i >= 0) L[i][1] = v; else L.push([k, v]); });
  return { ou: M.ou || A.ou, l: L };
}

/* ══ [C20-étude IA, 1.4.59-RU] l'IA de l'étude : ce qu'elle demande avant le JSON, ce qu'elle reçoit (le cours de la classe, ce que chaque élève y a dit), ce qu'elle rend
   (un commentaire par question) — mandat MANDAT-IA-ETUDE-18-12.md. Fichier ajouté à etude-de-texte.js, après etude-n4.js. ══
   Qui possède quoi : ni la trame (l'Atelier) ni une copie de classe ne s'écrivent ici ; on LIT au hub, en GET seulement, la copie de classe de la classe du sujet
   (site/<niveau>/chapitres/<n>/seances/<s>/deroule_joue/<classe>/etat) et la trame de ses séances jouées (titre, objectif, notions, écrans), puis les fiches
   (site/atelier/documents/<id>). Rien n'est gardé : chaque export relit. */

/* ── 1. les phrases de la consigne (celles du mandat, mot pour mot) ── */
const ET_AVANT_JSON = "Avant de produire le moindre JSON, lis tout (le sujet, le cours, chaque copie), puis écris au professeur, dans la conversation, une liste numérotée de tout ce qui te manque ou te fait hésiter. Par exemple : une image du sujet que tu ne vois pas, un mot de la recopie que tu ne comprends pas, un critère que tu ne sais pas appliquer à une réponse, une réponse en classe que tu ne sais pas relier à une question. Attends ses réponses, et continue l'échange tant qu'il le faut. Tu ne produis le JSON que lorsque le professeur te le demande. Rien que tu n'aies pas pu vérifier n'entre dans le JSON sans qu'il l'ait tranché : tu ne bouches aucun trou toi-même. Si tu n'as aucune question, dis-le en une phrase et attends son feu vert. ";
const ET_CONSIGNE_COURS = " « cours » est le cours de cette classe, tel que le professeur l'a fait : ses séances, ses bilans, ses fiches, et pour chaque question posée en classe la mise en commun telle qu'elle s'est faite. « enClasse », dans chaque copie, ce sont les réponses de cet élève en classe, chacune renvoyant à son écran du cours. Sers-t'en pour chaque commentaire : relie la réponse de l'élève dans l'étude à ce qu'il a dit en classe, à la mise en commun, au bilan et aux fiches. Ne cite jamais ce qui n'est pas dans « cours » ou dans « enClasse ».";
const ET_COM_PARTIES = ["Tu as réussi :", "Ce qui manque :", "En classe :", "Ce que tu aurais dû écrire :", "À travailler :"];
const ET_COM_EXEMPLE = "Tu as réussi : tu décris l'image (les deux hommes). Ce qui manque : la question demandait deux choses, regarder l'image ET citer le texte. Tu n'as recopié aucune phrase du texte. Et le passage qui va avec l'image, c'est le regard de Villefort (lignes 20 à 23), pas les lignes 5 à 15. En classe : sur « L'Albatros », tu avais choisi « Pêcheurs en mer » parce qu'on y voit des marins et un bateau. À la mise en commun, on a relié un mot du tableau à un mot du poème : « en mer » avec « gouffres amers » (vers 4). Ta fiche « La compréhension de texte » le dit : « Je justifie toujours en citant le texte. » Ce que tu aurais dû écrire : un détail de l'image, puis la phrase du texte qui lui répond, entre guillemets, avec sa ligne. Par exemple, Villefort a « ce regard terne […] qui font de leur œil un verre dépoli » (l. 21-22). À travailler : à chaque question, une citation entre guillemets, avec sa ligne.";
const ET_CONSIGNE_COMMENTAIRE = " Pour chaque réponse, écris « commentaire », pour l'élève, en le tutoyant, avec des mots d'élève de 3e, sans points ni barème, en cinq parties dans cet ordre : « Tu as réussi : » ce que la réponse montre ; « Ce qui manque : » ce que la question demandait et que la réponse ne fait pas, dit précisément ; « En classe : » ce que l'élève a dit en classe sur ce point, puis ce qu'on a corrigé ensemble à la mise en commun, ce que dit son bilan ou sa fiche ; s'il n'a rien dit en classe sur ce point, seulement la mise en commun, le bilan ou la fiche ; « Ce que tu aurais dû écrire : » la démarche, puis un exemple tiré du texte, entre guillemets, avec son numéro de ligne ; « À travailler : » une seule chose, précise. Modèle, pour la question 6 d'une copie : « " + ET_COM_EXEMPLE + " »";

/* un commentaire a ses cinq intitulés, dans l'ordre : sinon, la raison en clair ; sinon null */
function etComVerifier(t) {
  if (typeof t !== "string" || !t.trim()) return "il n’a pas de commentaire";
  let p = -1; for (const m of ET_COM_PARTIES) { const i = t.indexOf(m, p + 1); if (i < 0) return "son commentaire n’a pas « " + m + " » à sa place (les cinq parties, dans l’ordre : " + ET_COM_PARTIES.map(x => "« " + x + " »").join(", ") + ")"; p = i; }
  return null;
}

/* ── 2. lire le cours de la classe au hub (GET seulement, avec une limite de temps) ── */
const ET_COURS_DELAI = 30000;
function etNorm(s) { return String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, ""); }
function etTab(v) { return (Array.isArray(v) ? v : v && typeof v === "object" ? Object.keys(v).sort((a, b) => a - b).map(k => v[k]) : []); }   // une liste du hub : tableau ou objet, trous (null) gardés à leur place
function etClefs(v) { return Array.isArray(v) ? v.map((x, i) => x == null ? null : String(i)).filter(x => x !== null) : v && typeof v === "object" ? Object.keys(v) : []; }
function etTxt(s, n) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n || 4000); }
/* aucun nom d'élève ne part : le nom complet d'un élève de la classe, ou son nom de famille (4 lettres et plus), est remplacé */
function etSansNoms(t, noms) {
  let r = String(t == null ? "" : t); if (!noms || !noms.length) return r;
  noms.forEach(n => { const p = String(n).trim().split(/\s+/); if (p.length < 2) return; const nom = p[0], pre = p.slice(1).join(" ");
    [nom + " " + pre, pre + " " + nom].forEach(f => { r = r.split(f).join("[élève]"); }); if (nom.length >= 4 && /^\p{Lu}[\p{Lu}'’\- ]*$/u.test(nom)) r = r.replace(new RegExp("(^|[^\\p{L}])" + nom.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}])", "giu"), "$1[élève]"); });
  return r;
}
function etCoursLire() {
  const classe = typeof RU === "object" && RU ? RU.classe : null, niv = (typeof SUJET === "object" && SUJET && SUJET.niveau) || ((typeof RU === "object" && RU && RU.classes && RU.classes[classe]) || {}).niveau || "";
  if (!classe || !niv) return Promise.resolve({ ok: false, raison: "la classe ou le niveau de l’étude n’est pas connu" });
  const ctl = new AbortController(), fin = setTimeout(() => ctl.abort(), ET_COURS_DELAI), noms = (((RU.classes || {})[classe] || {}).eleves || []).slice();
  const get = (chemin, court) => fetch(ruUrl(chemin) + (court ? "?shallow=true" : ""), { signal: ctl.signal }).then(r => { if (!r.ok) throw new Error("le hub a répondu " + r.status); return r.json(); });
  const pool = (L, f, n) => { const R = new Array(L.length); let i = 0; const un = () => i >= L.length ? Promise.resolve() : (j => f(L[j], j).then(v => { R[j] = v; return un(); }))(i++); return Promise.all(Array.from({ length: Math.min(n, L.length) }, un)).then(() => R); };
  const base = ["site", niv, "chapitres"];
  return get(base, true).then(sh => { if (!sh || typeof sh !== "object") throw new Error("le hub n’a pas de chapitres pour le niveau " + niv);
    const chs = etClefs(sh).sort((a, b) => a - b);
    return pool(chs, n => get(base.concat([n, "seances"]), true).then(ss => pool(etClefs(ss).sort((a, b) => a - b), s => get(base.concat([n, "seances", s, "deroule_joue"]), true).then(cl => cl && Object.prototype.hasOwnProperty.call(cl, classe) ? { n, s } : null), 3)), 2); })
  .then(R => { const jouees = [].concat(...R).filter(Boolean); if (!jouees.length) return { ok: true, cours: { classe: ((RU.classes || {})[classe] || {}).nom || classe, niveau: niv, chapitres: [] }, ecrans: {}, vide: true };
    const chap = {}; jouees.forEach(x => { (chap[x.n] = chap[x.n] || []).push(x.s); });
    return pool(Object.keys(chap).sort((a, b) => a - b), n => Promise.all(["title", "problematique", "aRetenir"].map(c => get(base.concat([n, c])))).then(([title, problematique, aRetenir]) =>
      pool(chap[n], s => { const b = base.concat([n, "seances", s]); return Promise.all([get(b.concat(["title"])), get(b.concat(["objectif"])), get(b.concat(["notions"])), get(b.concat(["deroule"])), get(b.concat(["deroule_joue", classe, "etat"]))]).then(([t, o, no, de, et]) => ({ s, t, o, no, de, et })); }, 3).then(S => ({ n, title, problematique, aRetenir, S }))), 2); })
  .then(C => { const fiches = {}, ids = [];   // les fiches des écrans vus : une seule lecture chacune
    C.forEach(c => c.S.forEach(x => etTab(((x.de || {}).ecrans)).forEach(e => etTab((e || {}).blocs).forEach(b => { if (b && b.t === "fiche" && b.fiche && ids.indexOf(b.fiche) < 0) ids.push(b.fiche); }))));
    return pool(ids, id => get(["site", "atelier", "documents", id]).then(d => { fiches[id] = d; }, e => { if (e && e.name === "AbortError") throw e; fiches[id] = undefined; }), 3).then(() => ({ C, fiches })); })
  .then(({ C, fiches }) => { clearTimeout(fin); return etCoursBatir(C, fiches, classe, niv, noms); })
  .catch(e => { clearTimeout(fin); return { ok: false, raison: e && e.name === "AbortError" ? "le site n’a pas répondu en " + (ET_COURS_DELAI / 1000) + " secondes" : String((e && e.message) || e) }; });
}
/* ── 3. le cours tel qu'il part, et les réponses de chaque élève en classe ── */
function etFicheTexte(d) {
  const L = []; etTab(d && d.contenu).forEach(b => { const v = (b && b.valeurs) || {}; if (typeof v.texte === "string") L.push(v.texte); else if (Array.isArray(v.items) || (v.items && typeof v.items === "object")) etTab(v.items).forEach(x => L.push("• " + x));
    else Object.keys(v).forEach(k => { if (typeof v[k] === "string") L.push(v[k]); else if (Array.isArray(v[k])) etTab(v[k]).forEach(x => { if (typeof x === "string") L.push("• " + x); }); }); });
  return L.map(x => etTxt(x, 1500)).filter(Boolean).join("\n");
}
function etCoursBatir(C, fiches, classe, niv, noms) {
  const sn = t => etSansNoms(etTxt(t), noms), fid = {}, F = [], ecrans = {}, parNom = {};   // fid : l'identifiant du hub → « f1 » ; ecrans : eid → identifiant court ; parNom : nom normalisé → ses réponses
  const ficheId = id => { if (!(id in fid)) { fid[id] = "f" + (F.length + 1); F.push({ id: fid[id], titre: sn((fiches[id] || {}).titre || ""), texte: fiches[id] ? etSansNoms(etFicheTexte(fiches[id]), noms) : null }); } return fid[id]; };
  let manquantes = 0;
  const chapitres = C.map(c => { const seances = c.S.map(x => { const E = etTab((x.de || {}).ecrans), pd = ((x.et || {}).parDiapo) || {}, vu = new Set(); Object.keys((x.et || {}).vuMax || {}).concat(Object.keys(pd)).forEach(k => vu.add(String(k).split("|").slice(1).join("|")));
      const sid = "c" + c.n + "s" + x.s, ent = [];
      const repsDe = k => { const P = pd[k] || pd[Object.keys(pd).find(q => q.split("|").slice(1).join("|") === k)] || null, L = []; etTab(P && P.reps).forEach(dev => etTab(dev).forEach(r => { if (r && typeof r.r === "string" && r.r.trim()) L.push(r); })); return { P, L }; };
      const enreg = (id, L) => L.forEach(r => { const n = etNorm(r.eleve); if (n) (parNom[n] = parNom[n] || []).push({ ecran: id, reponse: sn(r.r), validee: !!r.validee, reformulee: !!r.refo }); });
      E.forEach((e, i) => { if (!e || !vu.has(e.eid)) return; const B = etTab(e.blocs).filter(Boolean), Q = B.filter(b => b.t === "question"), Fi = B.filter(b => b.t === "fiche" && b.fiche), { P, L } = repsDe(e.eid), bilan = e.role === "bilan";
        if (!Q.length && !Fi.length && !bilan && !L.length) return;
        const id = sid + "e" + String(i + 1).padStart(2, "0"); ecrans[e.eid] = id; enreg(id, L);
        const o = { id, activite: sn(e.act) }, cs = B.filter(b => b.t === "consigne" && b.txt).map(b => sn(b.txt)); if (cs.length) o.consigne = cs.join(" ");
        if (bilan) o.bilan = true;
        if (Q.length) o.questions = Q.map(b => ({ question: sn(b.q), reponsesAttendues: etTab(b.reps).filter(r => r && typeof r.r === "string" && r.r.trim()).map(r => sn(r.r)) }));
        const am = B.filter(b => b.t === "texte" && /bilan/i.test(b.txt || "") && b.el).map(b => etTab(b.el).map(sn).filter(Boolean)); if (bilan && am.length) o.aMettreDansLeBilan = [].concat(...am);
        const mc = L.filter(r => r.validee || r.refo).map(r => ({ reponse: sn(r.r), etat: r.refo ? "reformulée" : "validée" })); if (mc.length) o.miseEnCommun = mc;
        const co = etTab(P && P.coulTxt).filter(m => m && m.txt).map(m => ({ couleur: m.couleur || "", mots: sn(m.txt) })); if (co.length) o.motsReliesEnCouleur = co;
        if (Fi.length) o.fiches = Fi.map(b => { if (fiches[b.fiche] === undefined || fiches[b.fiche] === null) manquantes++; return ficheId(b.fiche); });
        ent.push(o); });
      Object.keys(pd).forEach(k => { const eid = k.split("|").slice(1).join("|"); if (/^bmc-/.test(eid) && !ecrans[eid]) { const { L } = repsDe(eid); if (!L.length) return; const id = sid + "bm"; ecrans[eid] = id; enreg(id, L);
        ent.push({ id, activite: "Le bilan écrit par les élèves, mis en commun", miseEnCommun: L.filter(r => r.validee || r.refo).map(r => ({ reponse: sn(r.r), etat: r.refo ? "reformulée" : "validée" })) }); } });
      const bil = ent.filter(e => e.bilan), nt = etTab(x.no).map(i => (typeof stLib === "function" ? stLib(i) : i)).filter(Boolean);
      return { id: sid, titre: sn(x.t), objectif: sn(x.o), notions: nt.map(sn), bilan: bil.map(e => e.id), ecrans: ent, _brevet: /étude de texte/i.test(x.o || "") && /brevet/i.test(x.o || "") }; });
    seances.sort((a, b) => (b._brevet ? 1 : 0) - (a._brevet ? 1 : 0));   // celles dont l'objectif parle d'étude de texte du brevet passent en premier (le tri est stable)
    seances.forEach(s => { delete s._brevet; });
    return { id: "c" + c.n, titre: sn(c.title), problematique: sn(c.problematique), aRetenir: sn(c.aRetenir), seances }; });
  const cours = { classe: ((RU.classes || {})[classe] || {}).nom || classe, niveau: niv, chapitres, fiches: F };
  return { ok: true, cours, ecrans, parNom, fichesManquantes: manquantes };
}
/* ce que cet élève a dit en classe : null quand son nom n'est pas retrouvé exactement (jamais un rapprochement qui choisit seul) */
function etEnClasse(k, lu) { const n = etNorm(nomEleveDe(k)), r = n && lu && lu.parNom ? lu.parNom[n] : null; return r && r.length ? r.map(x => Object.assign({}, x)) : null; }

/* ══ [C20-étude IA I1, 1.4.59-RU] (mandat MANDAT-IA-CONSIGNE-I1-25-12.md ; Paul 21/12 13:11 « Ok pour tout », 22/12 08:02 « Pour le reste, ok ») ══ */
/* 620 : la partie d'une question. L'appli la connaît par son champ « section » (« comprehension » ou « grammaire », posé par le sujet prêt ou par le prompt étude de texte ;
   c'est lui qui écrit « Grammaire et compétences linguistiques » au-dessus des questions dans « Préparer le sujet ») : une seule lecture, ici. */
function etGrammaire(q) { return !!q && /grammaire/.test(etSansAccents(q.section).toLowerCase()); }
/* 616 : l'image du sujet. Mesuré (25/12) : elle n'est nulle part dans l'appli. Le sujet du site n'a que sa légende (config.enonce : « B- Image », puis « Honoré Daumier, Les Gens de
   justice… ») ; le sujet prêt n'a que « oeuvre » ; aucun champ ne porte une image. Rien n'est fabriqué : quand le sujet parle d'une image ou d'une illustration (son énoncé, ou
   l'énoncé d'une question), le message de l'export le dit, et la consigne « avant le JSON » la cite comme premier exemple de ce que l'IA doit demander. */
const ET_IMAGE_MANQUE = "L’image du sujet n’est pas dans l’appli : donne-la à l’IA avec le fichier.";
function etImageManque() { const S = typeof SUJET === "object" && SUJET ? SUJET : {}, re = /(^|[^\p{L}])(images?|illustrations?)(?![\p{L}])/iu; return re.test(String(S.enonce || "")) || etQuestions(S).some(q => re.test(String((q && q.enonce) || ""))); }

/* ══ [C20-étude I1-b, 1.4.59-RU] (complément COMPLEMENT-IA-I1B-IMAGE-25-12.md ; Paul 25/12 09:51 : « Range l'image. Ce sera à faire pour tous les futurs sujets du coup ») ══
   Les images d'un sujet sont rangées avec son sujet prêt (MANDATS/ETUDE-TEXTE/sujets/<dossier>/ : « images » dans sujet-etude.json, chacune avec son fichier, sa légende, ses
   questions), et posées en ligne à côté de la page, sous sujets/<dossier>/. À l'export d'une étude qui vient de ce sujet prêt, chaque image est lue là (une lecture, limite de
   temps), puis téléchargée à côté du fichier d'export. Rien n'est écrit au hub ; rien n'entre dans redaction.html ni dans etude-de-texte.js. */
const ET_CONSIGNE_IMAGES = " Les images du sujet sont jointes à ce fichier, chacune avec sa légende : regarde-les avant de juger les questions qui s'en servent. Si une image annoncée n'est pas jointe, demande-la au professeur avant le JSON.";
const ET_IMAGE_JOINTE = "Image du sujet téléchargée à côté du fichier : donne les deux à l’IA.", ET_IMAGE_RATEE = "L’image du sujet n’a pas pu être téléchargée : donne-la à l’IA avec le fichier.";
const ET_IMAGE_DELAI = 20000;
function etImagesSujet() { const p = typeof etPret === "function" ? etPret() : null; if (!p || !p.dossier) return [];
  return etListe(p.images).filter(x => x && /^[A-Za-z0-9_.-]+$/.test(String(x.fichier || ""))).map(x => ({ fichier: x.fichier, legende: String(x.legende || ""), questions: etListe(x.questions), adresse: "sujets/" + p.dossier + "/" + x.fichier })); }
/* une image, lue à son adresse relative (XMLHttpRequest : la même lecture en ligne et sur un fichier ouvert du disque) ; null si elle ne se lit pas */
function etImageLire(x) { return new Promise(res => { let fini = false; const f = v => { if (!fini) { fini = true; res(v); } };
  try { const r = new XMLHttpRequest(); r.open("GET", x.adresse + "?v=" + encodeURIComponent(ET.version || ""), true); r.responseType = "blob"; r.timeout = ET_IMAGE_DELAI;
    r.onload = () => f((r.status === 200 || r.status === 0) && r.response && r.response.size > 0 && /^image\//.test(r.response.type || "image/") ? Object.assign({}, x, { blob: r.response }) : null);
    r.onerror = () => f(null); r.ontimeout = () => f(null); r.onabort = () => f(null); r.send(); } catch (e) { console.warn("l’image du sujet :", e); f(null); } }); }
function etImagesLire() { const P = etImagesSujet(); return Promise.all(P.map(etImageLire)).then(L => ({ prevues: P, lues: L.filter(Boolean) })); }

/* ═══ [C20-étude E4a, 1.4.42-RU] LE FICHIER DE L'ÉLÈVE ET LE BILAN D'UNE ÉTUDE (mandat E4 du 14/12/2026, E4a ; audit 11, 13 à 16, 18 ; cadrage 10 et 15)
   Paul, 08:20 : « J'espère aussi que la dette du fichier élève va être corrigée. » Sur une étude seulement ; une rédaction ne change en rien.
   - le fichier de l'élève : le diagnostic d'etude_dugain (ETD.diagnostic : points critère par critère, plafond expliqué, « cacher notes » = la case « Afficher la note »),
     la vraie note et le DNB simulé, sous chaque question sa réponse telle qu'il l'a écrite (ses lignes recopiées, les fautes gardées soulignées ; leur bonne forme avec
     « la correction détaillée »), le commentaire libre ; à la fin, sa copie scannée et les fautes gardées. Rien de la Lettre.
   - aucune phrase non lue (R4 bis) : un fichier ne sort (« 📦 Tout rendre ») que si la copie est corrigée (ses fautes et ses questions gardées dans la bande) et si chaque
     question du sujet est validée dans « Préparer le sujet » (les phrases à l'élève des critères y sont lues) ; sinon la raison est dite ;
   - la note hors de la bande : Fiches élèves et le Bilan lisent la vraie note ; une copie d'étude corrigée n'est plus « pas finie » ;
   - le Bilan : les six onglets d'etude_dugain (ETD.bilan), sur 50, avec la compétence de chaque question et les fautes par type. ═══ */

/* ── une copie d'étude prête à partir chez l'élève ── */
function etQuestionsNonValidees() { const Q = etQuestions(SUJET); return typeof RU_VALID === "object" && RU_VALID ? Q.filter(q => !RU_VALID[etCleQ(q.id)]) : Q; }
function etFichierPret(k) {
  if (typeof svCopieCorrigee !== "function" || !svCopieCorrigee(k)) return { ok: false, raison: "la copie n’est pas encore corrigée (ses fautes et ses " + etQuestions(SUJET).length + " questions gardées dans la bande)" };
  const nv = etQuestionsNonValidees().length; if (nv) return { ok: false, raison: nv + " question" + (nv > 1 ? "s" : "") + " du sujet pas encore validée" + (nv > 1 ? "s" : "") + " dans « Préparer le sujet » : les phrases de leurs critères ne sont pas lues" };
  const va = etValoADecider(k); if (va.length) return { ok: false, raison: etValoADecidTexte(k) + " dans la bande (" + etNumsQ(va) + " : « +0,5 », « +1 » ou « Non »)" };   /* [1.6.0] une proposition de l'IA non décidée : le fichier attend */
  return { ok: true, raison: "" };
}
/* la note d'une copie d'étude, pour le tableau, le Bilan, Fiches élèves : la vraie note quand ses questions sont toutes gardées */
function etNoteHors(k) { if (!etActif()) return null; let n; try { n = etNoteCopie(k); } catch (e) { console.warn("la note de l’étude :", e); return { ok: false }; } return n.fini ? { ok: true, n: Math.round(n.t.finale * 100) / 100, tot: n.total, dnb: Math.round(n.sim.noteDnb * 100) / 100 } : { ok: false }; }

/* ── le fichier de l'élève ── */
/* [C20-étude PA, 1.5.0-RU] le fichier de l'élève est son fichier d'autocorrection (paFichier, plus bas) : le diagnostic d'avant ne sort plus pour une étude ; son style reste la
   coquille du fichier (ETD.diagnostic) ; sa réponse sous chaque question est désormais bâtie par paCopie, une seule fois pour le prompt, le contrôle et le fichier */
/* [C20-étude 1.4.43] les lignes des critères et des erreurs alignées à gauche : dans le diagnostic d'etude_dugain, la ligne est une boîte flexible (justify-content: space-between) à trois
   morceaux, le ✓ / ✗ (::before), le texte et les points ; un texte plus court que la ligne se retrouvait au milieu. Le texte suit le ✓, les points restent à droite. */
const ET_FICHIER_CSS = ".criteres li,.erreurs-diag li{justify-content:flex-start}.criteres li>.pts-ligne,.erreurs-diag li>.pts-ligne{margin-left:auto}.et-rep{margin:.2em 0 .35em 1em;padding:.25em .6em;border-left:3px solid #b8a88a;background:#faf7f0;font-size:10.5pt}.et-rep p{margin:.1em 0}.et-rep-vide{font-style:italic;color:#7a6a55}"
  + ".et-f{border-bottom:2px solid #c54040}.et-c{font-weight:600}.et-avis{margin:.6em 0;padding:.5em .8em;border:1px solid #c89a3a;background:#fef5e0;border-radius:6px;font-size:10.5pt}"
  + ".et-copie h2{font-size:13pt;margin:1.2em 0 .4em;border-bottom:1px solid #1a1a1a}.et-pg{position:relative;width:100%;margin-bottom:10px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.15)}.et-pg img{display:block;width:100%}.et-mk{position:absolute;height:0;border-top:3px solid #c54040;border-radius:2px}";
function etEleveFichier(k, test) { return paFichier(k, test); }

/* ── « 📨 Fichiers École Directe » d'une étude : la même fenêtre, ses mots ; chaque fichier prêt, ou sa raison ; le prompt et l'import du parcours ──
   [1.5.0, complément 1, point 9] les deux coches « Afficher la note » et « Afficher la correction détaillée » ne sont plus dans la fenêtre d'une étude : le fichier
   d'autocorrection montre toujours la note à la fin et la bonne forme de chaque faute. La rédaction les garde. */
function etFichiersED(garder) {   // garder : la fenêtre se redessine après un geste fait dedans (un import) : son message reste à l'écran
  if (!etActif()) return false; if (!SC.copies.length) { toast("Aucune copie : charge d'abord ton paquet."); return true; }
  if (garder !== true) PA.msg = null;
  PA.taxo = null; PA.X = null; PA.panne = ""; paFenetre();   // la taxonomie se relit à chaque ouverture : elle suit le site
  paLire().then(X => { PA.X = X; }, e => { PA.panne = String((e && e.message) || e); }).then(() => { if (document.getElementById("paFenetre")) paFenetre(); });
  return true;
}
function paFenetre() {
  const X = PA.X, Q = scCopiesED(), nAbs = SC.copies.length - Q.length, E = {}; if (X) Q.forEach(k => { E[k] = paEtat(k, X); });
  const prets = X ? Q.filter(k => E[k].pret) : [], aEnvoyer = X ? Q.filter(k => E[k].aEnvoyer) : [], nv = etQuestionsNonValidees().length, attente = !X && !PA.panne;
  const grise = PA.panne ? "la banque ou la taxonomie n’a pas pu être lue" : attente ? "lecture de la banque et de la taxonomie…" : "";
  const lignes = Q.map((k, i) => { const P = etFichierPret(k), n = etNoteHors(k), av = typeof scAvancement === "function" ? scAvancement(k) : null, e = E[k] || { pret: false, raison: P.ok ? grise : P.raison }, R = etListe(e.refus);
    const phrase = /^[A-ZÀ-Ý]/.test(e.raison || ""), dite = phrase ? escapeHtml(e.raison) : "ne part pas encore : " + escapeHtml(e.raison), grisee = "Grisé : " + escapeAttr(phrase ? e.raison[0].toLowerCase() + e.raison.slice(1).replace(/\.$/, "") : e.raison) + ".";   // une raison qui est une phrase entière (« Le fichier d'autocorrection ne connaît pas encore ce sujet. ») se dit telle quelle
    const vaR = etListe((etE(k).valorisationRefus || {}).raisons), vaD = etValoADecidTexte(k);   /* [1.6.0] la valorisation de cette copie : ce qui reste à décider, le dernier import refusé */
    const vaLigne = (vaD && !/valorisation/.test(e.raison || "") ? '<br><span class="sc-m pa-valo">✦ ' + escapeHtml(vaD) + " dans la bande</span>" : "") + (vaR.length ? '<br><span class="sc-m pa-refus va-refus">le dernier import de sa valorisation est refusé, rien n’a changé pour elle : ' + vaR.slice(0, 3).map(escapeHtml).join(" ; ") + (vaR.length > 3 ? " ; et " + (vaR.length - 3) + " autre" + (vaR.length > 4 ? "s" : "") + " raison" + (vaR.length > 4 ? "s" : "") : "") + "</span>" : "");
    const refus = R.length ? '<br><span class="sc-m pa-refus">' + (e.pret ? "le dernier import de son parcours a été refusé, l’ancien parcours est gardé : " : e.perime ? "le dernier import de son parcours est refusé : " : "") + R.slice(0, 3).map(escapeHtml).join(" ; ") + (R.length > 3 ? " ; et " + (R.length - 3) + " autre" + (R.length > 4 ? "s" : "") + " raison" + (R.length > 4 ? "s" : "") : "") + '</span><br><button class="sc-btn" onclick="paCopierDemande(\'' + escapeAttr(k) + '\')" title="Copie la demande de correction de cette copie : les raisons du refus, mot pour mot. Colle-la à l’IA, dans la même conversation ; elle rend la copie entière, à importer de nouveau. Rien n’est écrit au site.">Copier la demande de correction pour l’IA</button>' : "";
    return `<tr data-k="${escapeAttr(k)}"><td>${i + 1}</td><td>${escapeHtml(nomEleveDe(k) || k)}</td><td>${scPagesDe(k).length}</td><td>${n && n.ok ? "<b>" + String(n.n).replace(".", ",") + " / " + n.tot + "</b>" : av ? "en cours, " + av.pct + " %" : "pas commencée"}${e.pret ? '<br><span class="sc-m">parcours importé : son fichier est prêt</span>' : '<br><span class="sc-m">' + dite + "</span>"}${vaLigne}${refus}</td>
      <td><button class="sc-btn" onclick="scTesterEleve('${escapeAttr(k)}')"${e.pret ? "" : " disabled"} title="${e.pret ? "Ouvrir le fichier d’autocorrection de cet élève dans un nouvel onglet, comme il le verra : l’écran d’entrée, ses fautes une à une, ses exercices, sa note à la fin. Rien ne va au site ; ce que tu y fais reste dans ce navigateur." : grisee}">🧪 Tester comme l'élève</button> <button class="sc-btn" onclick="scTelecharger('${escapeAttr(k)}')"${e.pret ? "" : " disabled"} title="${e.pret ? "Télécharger le fichier d’autocorrection de cet élève, à déposer sur École Directe. Sa photo est dedans : elle ne passe pas par le site." : grisee}">Télécharger</button></td></tr>`; }).join("");
  const m = PA.msg;
  scModale(`<div id="paFenetre"><h3>Les fichiers École Directe — l’étude de texte</h3><p>Un fichier par élève : son parcours d’autocorrection. Il y retrouve ses fautes une à une, fait des exercices sur les questions où il lui manque des points, corrige sa copie en vert, et lit sa note à la fin. Tu le déposes sur École Directe ; la photo ne passe jamais par le site.${nv ? " <b>" + nv + " question" + (nv > 1 ? "s" : "") + " du sujet pas encore validée" + (nv > 1 ? "s" : "") + " dans « Préparer le sujet » : aucun fichier ne part avant.</b>" : ""}</p>
    ${PA.panne ? '<p class="sc-alerte" id="paPanne">⚠ ' + escapeHtml(PA.panne) + "</p>" : ""}
    ${vaBoutons()}
    <p><button class="sc-btn" id="paPrompt" onclick="paPrompt()"${X && aEnvoyer.length ? "" : " disabled"} title="${X && aEnvoyer.length ? "Télécharge le fichier à donner à l’IA : les " + aEnvoyer.length + " copie" + (aEnvoyer.length > 1 ? "s" : "") + " corrigée" + (aEnvoyer.length > 1 ? "s" : "") + " dont le parcours manque, a été refusé ou n’est plus à jour (" + RC_PAQUET_IA + " copies au plus par fichier), sans aucun nom. L’IA n’écrit que la notion de chaque faute, les trois versions d’une construction et les exercices. Rien n’est écrit au site." : "Grisé : " + (grise || "aucune copie à envoyer") + "."}">🤖 Parcours : prompt pour l’IA</button>
    <button class="sc-btn" id="paImporter" onclick="paImportOuvrir()"${X ? "" : " disabled"} title="${X ? "Colle ou choisis le fichier que l’IA t’a rendu. L’appli vérifie chaque copie en entier : acceptée, elle est enregistrée au site et son fichier est prêt ; refusée, sa ligne dit pourquoi, et rien ne change pour elle." : "Grisé : " + grise + "."}">📥 Importer le parcours de l’IA</button>
    <span class="sc-m" id="paGrise">${X ? (aEnvoyer.length ? aEnvoyer.length + " copie" + (aEnvoyer.length > 1 ? "s" : "") + " à envoyer à l’IA" : "« Parcours : prompt pour l’IA » est grisé : aucune copie à envoyer") : "les deux boutons sont grisés : " + grise}</span></p>
    <div id="paMsg" class="ru-msg${m ? (m.ok ? " ok" : " ko") : ""}" role="status">${m ? escapeHtml(m.t) : ""}</div><textarea id="paDemande" hidden readonly rows="6" style="width:100%;font:13px/1.4 ui-monospace,monospace" title="La demande de correction, à copier à la main (Ctrl + C)."></textarea>
    <table class="sc-table"><tr><th></th><th>Élève</th><th>Pages</th><th>Correction</th><th></th></tr>${lignes}</table>${nAbs ? `<p class="sc-m">${nAbs} élève${nAbs > 1 ? "s" : ""} marqué${nAbs > 1 ? "s" : ""} absent${nAbs > 1 ? "s" : ""} : pas de fichier.</p>` : ""}<button class="sc-btn" id="scToutRendre" onclick="scToutTelecharger()"${prets.length ? "" : " disabled"} title="${prets.length ? "Télécharger un seul zip : les " + prets.length + " fichiers prêts, un par élève, nommés comme dans ta liste de classe (« NOM Prénom.html »). Rien ne part au site." : "Grisé : aucun fichier n’est encore prêt (la raison est sur chaque ligne)."}">📦 Tout rendre : un zip de ${prets.length} fichier${prets.length > 1 ? "s" : ""}${prets.length < Q.length ? " prêt" + (prets.length > 1 ? "s" : "") + " sur " + Q.length : ""}</button> <span id="scZipEtat" class="sc-m" role="status"></span></div>`);
}
/* ══ [C20-étude 1.6.0-RU, mandat du 31/12/2026] LA VALORISATION PROPOSÉE PAR L'IA : un aller-retour à part, posé sur celui du parcours (mêmes gestes, même fenêtre de contrôle).
   « ✦ Valorisation : prompt pour l'IA » : un fichier par envoi de RC_PAQUET_IA copies corrigées dont la valorisation n'est pas encore revenue ; le sujet, le corrigé validé de
   chaque question, le cours de la classe (etCoursLire), et chaque réponse de chaque copie avec ses points, sans aucun nom. Rien n'est écrit au site.
   « 📥 Importer la valorisation de l'IA » : { "format": "mjpc-valorisation-ia-1", "copies": { <identité de la copie>: { <question>: { pts, passage, demontre } } } },
   contrôlé copie par copie avant d'écrire (vaControler) ; une copie refusée ne change pas, sa ligne dit pourquoi. L'import n'écrit que « ia » : jamais une décision de Paul. ══ */
const VA_FORMAT = "mjpc-valorisation-ia-1", VA_DEMONTRE_MAX = 200;
const VA_CONSIGNE = "Tu aides un professeur de français à repérer les très bonnes réponses dans des copies d'étude de texte de 3e, déjà corrigées et notées par lui. Au brevet, le corrigé officiel permet de valoriser une très bonne réponse : jusqu'à " + ET_VALO_PAR_QUESTION + " point par question, " + ET_VALO_PAR_COPIE + " points au plus par copie. Tu ne corriges rien et tu ne changes aucune note : tu proposes, le professeur décide."
  + " Ce que tu reçois : « sujet » (le texte, dont les lignes sont numérotées, et chaque question : son énoncé, son barème, ses critères, son corrigé quand le professeur l'a validé) ; « cours » (ce que la classe a fait en cours, quand il a pu être lu) ; « copies » : pour chaque copie, sans aucun nom, « reponses » : chaque réponse telle que l'élève l'a écrite (« reponse »), la même avec les corrections de langue du professeur quand il y en a (« reponseCorrigee »), ses points et son barème."
  + " Propose une valorisation seulement quand la réponse va plus loin que ce que la question demande, d'une de ces trois façons, celles du cours : 1. elle répond plus loin que la question ; 2. elle étend une remarque à tout le texte ; 3. elle nomme une figure de style présente dans le texte, que la classe n'a pas vue en cours. Une réponse juste et complète, sans plus, ne se valorise pas : la plupart des réponses n'ont pas de valorisation, et bien des copies n'en ont aucune."
  + " Pour chaque valorisation : « pts » : 0.5 ou 1 ; « passage » : les mots de l'élève qui vont plus loin, recopiés mot pour mot depuis « reponse » ou « reponseCorrigee », sans rien y changer ; « demontre » : la fin d'une phrase qui commence par « tu démontres que » : tu n'écris pas ces trois mots, seulement la suite, en minuscule, en une seule phrase finie par un point, " + VA_DEMONTRE_MAX + " signes au plus, sans point d'exclamation, sans « tu dois », « attention », « n'oublie pas », « préviens », sans parler du professeur ni d'une IA (par exemple : « tu connais la vie de l'auteur. »). Au plus " + ET_VALO_PAR_COPIE + " points par copie. Aucun autre champ. Une seule erreur dans une copie, et la copie entière est refusée."
  + " Quand le professeur te le demande, et seulement alors, rends uniquement le JSON, sans aucun texte autour et sans recopier cette consigne : {\"format\":\"" + VA_FORMAT + "\",\"copies\":{\"identité de la copie (son champ copie)\":{\"identifiant de la question\":{\"pts\":1,\"passage\":\"…\",\"demontre\":\"…\"}}}}, avec toutes les copies reçues ; une copie sans valorisation porte un objet vide : {}. N'écris jamais de note ni de nom.";
function vaNorm(t) { return String(t == null ? "" : t).normalize("NFC").replace(/[’ʼ`]/g, "'").replace(/\s+/g, " ").trim(); }
function vaAEnvoyer() { return scCopiesED().filter(k => typeof svCopieCorrigee === "function" && svCopieCorrigee(k) && !etE(k).valorisationLe); }   // corrigée, et sa valorisation pas encore revenue de l'IA
function vaBoutons() {
  const L = vaAEnvoyer(), n = L.length, corr = scCopiesED().filter(k => typeof svCopieCorrigee === "function" && svCopieCorrigee(k)).length, raison = !corr ? "aucune copie n’est encore corrigée" : "la valorisation de chaque copie corrigée est déjà revenue de l’IA";
  return `<p id="vaZone"><button class="sc-btn" id="vaPrompt" onclick="vaPrompt()"${n ? "" : " disabled"} title="${n ? "Télécharge le fichier à donner à l’IA : le sujet, le corrigé de chaque question, le cours de la classe, et les réponses des " + n + " copie" + (n > 1 ? "s" : "") + " corrigée" + (n > 1 ? "s" : "") + " dont la valorisation n’est pas encore revenue (" + RC_PAQUET_IA + " copies au plus par fichier), sans aucun nom. L’IA propose une valorisation seulement quand la réponse va plus loin que la question. Rien n’est écrit au site." : "Grisé : " + raison + "."}">✦ Valorisation : prompt pour l’IA</button>
    <button class="sc-btn" id="vaImporter" onclick="vaImportOuvrir()" title="Colle ou choisis le fichier que l’IA t’a rendu. L’appli vérifie chaque copie en entier : acceptée, ses propositions sont enregistrées au site et t’attendent dans la bande (« +0,5 », « +1 » ou « Non ») ; refusée, sa ligne dit pourquoi, et rien ne change pour elle. Une proposition ne compte jamais dans la note avant ta décision, et l’import ne touche à aucune décision déjà prise.">📥 Importer la valorisation de l’IA</button>
    <span class="sc-m" id="vaGrise">${n ? n + " copie" + (n > 1 ? "s" : "") + " à envoyer à l’IA pour la valorisation" : "« Valorisation : prompt pour l’IA » est grisé : " + raison}</span></p>`;
}
function vaCopieIA(C) { return { copie: C.id, reponses: C.questions.filter(q => !q.vide && !etReecriture(etQDe(q.id))).map(q => Object.assign({ question: q.id, num: q.num, points: q.pts, bareme: q.bareme, reponse: q.rep }, q.repCorr !== q.rep ? { reponseCorrigee: q.repCorr } : {}, q.nr ? { nonRedigee: true } : {})) }; }
function vaNomEnvoi(rang, total, n) { return paNomEnvoi(rang, total, n).replace(/^parcours_/, "valorisation_"); }
function vaPrompt(lu) {
  const b = document.getElementById("vaPrompt"); if (b) b.disabled = true;
  if (!lu) { paDire(true, "Je lis le cours de la classe au site…"); return etCoursLire().then(l => vaPrompt(l), e => vaPrompt({ ok: false, raison: String((e && e.message) || e) })); }   // le cours se lit (GET seulement) avant tout ; muet ou en panne, le prompt part sans, et le dit
  return Promise.resolve().then(() => {
    const L = vaAEnvoyer(); if (!L.length) { paDire(false, "Aucune copie à envoyer pour la valorisation."); return 0; }
    L.forEach(k => { const c = state.copies[k]; if (c && !c.id) { c.id = idCopie(); if (!c.creeLe) c.creeLe = new Date().toISOString(); } }); saveState();
    const C = L.map(k => paCopie(k)), sujet = paSujetIA(), nEnv = Math.ceil(C.length / RC_PAQUET_IA), cours = lu && lu.ok && !lu.vide ? lu.cours : null;
    for (let i = 0; i < nEnv; i++) { const lot = C.slice(i * RC_PAQUET_IA, (i + 1) * RC_PAQUET_IA), nom = vaNomEnvoi(i + 1, nEnv, lot.length);
      const o = Object.assign({ consigne: VA_CONSIGNE + RC_CONSIGNE_FICHIER, format: VA_FORMAT, sujet }, cours ? { cours } : {}, { copies: lot.map(vaCopieIA), fichier: nom });
      setTimeout(() => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(o, null, 1)], { type: "application/json" })); a.download = nom; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }, 400 * i); }
    paDire(true, C.length + " copie" + (C.length > 1 ? "s" : "") + " dans " + nEnv + " fichier" + (nEnv > 1 ? "s" : "") + " pour l’IA, sans aucun nom" + (cours ? ", avec le cours de la classe" : " ; le cours de la classe n’a pas pu être joint (" + (lu && lu.ok ? "rien de joué dans cette classe" : (lu && lu.raison) || "pas lu") + ")") + ". Donne " + (nEnv > 1 ? "chacun" : "le") + " à l’IA ; elle te rend « corrige_… », à importer ici."); return C.length;
  }).catch(e => { paDire(false, "⚠ " + String((e && e.message) || e)); return 0; }).then(n => { const b2 = document.getElementById("vaPrompt"); if (b2) b2.disabled = !vaAEnvoyer().length; return n; });
}
/* le contrôle d'une copie : c = { <question>: { pts, passage, demontre } } ; C : paCopie. Rend les raisons, chacune une phrase (vide : la copie est acceptée). */
function vaControler(c, C) {
  const R = [], non = (ou, quoi) => R.push(ou + " : " + quoi);
  if (!c || typeof c !== "object" || Array.isArray(c)) return ["la copie : ce n’est pas un objet { question: { pts, passage, demontre } }"];
  const parId = {}; C.questions.forEach(q => { parId[q.id] = q; }); let tot = 0;
  Object.keys(c).forEach(qid => { const q = parId[qid], v = c[qid]; if (!q) { non("la copie", "« " + qid + " » n’est pas une question du sujet"); return; } const ou = "question " + q.num;
    if (!v || typeof v !== "object" || Array.isArray(v)) { non(ou, "la valorisation n’est pas un objet { pts, passage, demontre }"); return; }
    Object.keys(v).forEach(ch => { if (!["pts", "passage", "demontre"].includes(ch)) non(ou, "champ inconnu « " + ch + " » : une valorisation ne porte que « pts », « passage » et « demontre »"); });
    if (v.pts !== 0.5 && v.pts !== 1) non(ou, "« pts » vaut 0.5 ou 1 (reçu : " + JSON.stringify(v.pts === undefined ? null : v.pts) + ") : au plus " + ET_VALO_PAR_QUESTION + " point par question"); else tot += v.pts;
    if (!paTxt(v.passage)) non(ou, "il manque « passage » : les mots de l’élève qui vont plus loin");
    else { const p = vaNorm(v.passage); if (vaNorm(q.rep).indexOf(p) < 0 && vaNorm(q.repCorr).indexOf(p) < 0) non(ou, "le passage « " + String(v.passage).slice(0, 60) + " » n’est pas, mot pour mot, dans la réponse de l’élève (telle qu’il l’a écrite, ou avec tes corrections)"); }
    const d = v.demontre;
    if (!paTxt(d)) non(ou, "il manque « demontre » : la fin de la phrase « tu démontres que … »");
    else { const t = d.trim(), ph = paPhrases(t);
      if (/^tu d[ée]montres/i.test(t)) non(ou, "« demontre » est la suite de « tu démontres que » : sans ces mots");
      if (!/^\p{Ll}/u.test(t)) non(ou, "« demontre » commence par une minuscule : c’est la fin d’une phrase");
      if (ph.nb !== 1 || !t.endsWith(".")) non(ou, "« demontre » tient en une seule phrase, finie par un point");
      if (t.length > VA_DEMONTRE_MAX) non(ou, "« demontre » dépasse " + VA_DEMONTRE_MAX + " signes");
      PA_CONSIGNE_INTERDITS.forEach(([mot, nom]) => { if ((" " + ph.sans.toLowerCase() + " ").indexOf(mot) >= 0) non(ou, "« demontre » contient " + nom); }); } });
  if (tot > ET_VALO_PAR_COPIE + 1e-9) non("la copie", "elle reçoit " + etPts(tot) + " points de valorisation : au plus " + ET_VALO_PAR_COPIE + " par copie");
  return [...new Set(R)];
}
function vaImportOuvrir() {
  scModale('<div id="vaImport"><h3>Importer la valorisation de l’IA</h3><p>Colle ici tout le retour de l’IA, ou choisis le fichier qu’elle t’a rendu. L’appli vérifie chaque copie en entier : une copie qui porte une seule erreur est refusée, sa ligne dit pourquoi, et rien ne change pour elle. Une proposition acceptée t’attend dans la bande : elle ne compte pas avant ta décision.</p>'
    + '<textarea id="vaTexte" spellcheck="false" placeholder="Colle ici le retour de l’IA" style="width:100%;min-width:min(760px,80vw);min-height:200px;box-sizing:border-box;font:13px/1.45 ui-monospace,monospace" title="Le retour de l’IA, en entier : le JSON de la valorisation."></textarea>'
    + '<div style="display:flex;gap:8px;align-items:center;margin:8px 0;flex-wrap:wrap"><label class="sc-btn" title="Choisir le fichier rendu par l’IA, ou tous ses fichiers d’un coup : ils se chargent l’un après l’autre, dans n’importe quel ordre.">Choisir un ou plusieurs fichiers<input id="vaFichiers" type="file" multiple accept=".json,.txt,application/json,text/plain" hidden></label>'
    + '<button class="sc-btn" id="vaValider" title="Vérifie chaque copie du retour, en entier. Une copie acceptée : ses propositions sont enregistrées au site avec la copie, puis relues ; une copie refusée ne change pas : sa ligne dit pourquoi. Aucune de tes décisions n’est touchée.">Vérifier et charger</button>'
    + '<button class="sc-btn" id="vaRetour" title="Revenir à la liste des fichiers sans rien charger.">← Les fichiers</button></div><div id="vaImpMsg" class="ru-msg" role="status"></div></div>', true);
  document.getElementById("vaFichiers").onchange = ev => { const F = Array.from(ev.target.files || []); ev.target.value = ""; if (!F.length) return; Promise.all(F.map(f => f.text())).then(T => vaImporter(T)); };
  document.getElementById("vaValider").onclick = () => vaImporter([document.getElementById("vaTexte").value]); document.getElementById("vaRetour").onclick = () => etFichiersED(); document.getElementById("vaTexte").focus();
}
function vaImporter(textes) {
  const msg = document.getElementById("vaImpMsg"), b = document.getElementById("vaValider"), dire = (ok, t) => { if (msg) { msg.className = "ru-msg " + (ok ? "ok" : "ko"); msg.textContent = t; } };
  const O = [], illisibles = [];
  textes.forEach(t0 => { const t = String(t0 || "").trim().replace(/^```(?:json)?/i, "").replace(/```$/, "").trim(); if (!t) return; try { O.push(JSON.parse(t)); } catch (e) { illisibles.push(String(e.message)); } });
  if (illisibles.length) { dire(false, "Rien n’a changé : je ne peux pas lire ce retour, il est incomplet ou mal fermé (" + illisibles[0] + "). Demande à l’IA de le redonner en entier, sans rien autour."); return Promise.resolve(null); }
  if (!O.length) { dire(false, "Colle d’abord le retour de l’IA, ou choisis son fichier."); return Promise.resolve(null); }
  const mal = O.find(o => !o || typeof o !== "object" || Array.isArray(o) || o.format !== VA_FORMAT || !o.copies || typeof o.copies !== "object" || Array.isArray(o.copies) || Object.keys(o).some(c => c !== "format" && c !== "copies"));
  if (mal) { dire(false, "Rien n’a changé : ce n’est pas une valorisation de l’IA. Le fichier porte seulement « format » (« " + VA_FORMAT + " ») et « copies »" + (mal && mal.format && mal.format !== VA_FORMAT ? " ; son format est « " + String(mal.format).slice(0, 40) + " »" : "") + "."); return Promise.resolve(null); }
  if (b) b.disabled = true; dire(true, "Vérification…");
  return Promise.resolve().then(() => {
    const ids = {}; scCopiesED().forEach(k => { const id = (state.copies[k] || {}).id; if (id) ids[id] = k; });
    const recu = {}; O.forEach(o => Object.keys(o.copies).forEach(id => { recu[id] = o.copies[id]; }));
    const inconnues = Object.keys(recu).filter(id => !ids[id]), ok = [], ko = [], pasPretes = [], le = new Date().toISOString(); let nProp = 0;
    Object.keys(recu).filter(id => ids[id]).forEach(id => { const k = ids[id]; let C = null; try { C = paCopie(k); } catch (e) { console.warn("la valorisation de la copie :", e); }
      if (!C || !(typeof svCopieCorrigee === "function" && svCopieCorrigee(k))) { pasPretes.push(k); return; }
      const R = vaControler(recu[id], C), E = etE(k);
      if (R.length) { E.valorisationRefus = { le, raisons: R.slice(0, 40) }; ko.push(k); return; }
      const V = Object.assign({}, E.valorisation);   // seulement « ia » : une décision de Paul (pts) reste telle quelle ; une ancienne proposition que ce retour ne porte plus est retirée
      Object.keys(V).forEach(q => { if (!recu[id][q] && V[q] && V[q].ia) { const o = Object.assign({}, V[q]); delete o.ia; if (Object.keys(o).length) V[q] = o; else delete V[q]; } });
      Object.keys(recu[id]).forEach(q => { const x = recu[id][q]; V[q] = Object.assign({}, V[q], { ia: { pts: x.pts, passage: String(x.passage).trim(), demontre: String(x.demontre).trim() } }); nProp++; });
      if (Object.keys(V).length) E.valorisation = V; else delete E.valorisation; E.valorisationLe = le; delete E.valorisationRefus; ok.push(k); });
    const touchees = ok.concat(ko);
    return Promise.all(touchees.map(k => ruEcrireCopie(k))).then(I => { const rates = touchees.filter((k, i) => I[i].etat !== MJPC_ISSUE.ACCEPTEE);
      if (rates.length) throw new Error(rates.length + " copie" + (rates.length > 1 ? "s" : "") + " sur " + touchees.length + " : le site n’a pas enregistré. Recommence « Vérifier et charger » : le retour est encore dans la case");
      try { localStorage.setItem(ruCleSecours(), JSON.stringify(state)); } catch (e) { console.warn("la sauvegarde de secours :", e); }
      return Promise.all(ok.map(k => ruLire(ruCheminCopies().concat([k, "scan", "etude"])))); })   // la relecture : ce que le site rend, dans sa forme à lui
      .then(lus => { const f = v => JSON.stringify(scFb(scCles(v || null, true))), faux = ok.filter((k, i) => f((lus[i] || {}).valorisation) !== f(etE(k).valorisation) || (lus[i] || {}).valorisationLe !== le);
        if (faux.length) throw new Error("relue au site, la valorisation de " + faux.length + " copie" + (faux.length > 1 ? "s" : "") + " n’est pas celle qui vient d’être chargée");
        const pl = (n, m) => n + " " + m + (n > 1 ? "s" : "");
        paDire(!ko.length && !inconnues.length, (ok.length ? pl(ok.length, "copie") + " acceptée" + (ok.length > 1 ? "s" : "") + ", enregistrée" + (ok.length > 1 ? "s" : "") + " au site et relue" + (ok.length > 1 ? "s" : "") + " : " + (nProp ? pl(nProp, "valorisation") + " proposée" + (nProp > 1 ? "s" : "") + ", à décider dans la bande. " : "aucune valorisation proposée. ") : "") + (ko.length ? pl(ko.length, "copie") + " refusée" + (ko.length > 1 ? "s" : "") + " en entier : la raison est sur sa ligne, rien n’a changé pour elle. " : "")
          + (pasPretes.length ? pl(pasPretes.length, "copie") + " du retour laissée" + (pasPretes.length > 1 ? "s" : "") + " de côté : elle n’est pas encore corrigée. " : "") + (inconnues.length ? pl(inconnues.length, "copie") + " du retour n’existe" + (inconnues.length > 1 ? "nt" : "") + " pas ici (« " + inconnues.slice(0, 2).join(" », « ") + " »). " : "") + (!touchees.length && !inconnues.length && !pasPretes.length ? "Le retour ne porte aucune copie." : ""));
        if (typeof avCartesResumer === "function") avCartesResumer();
        return etFichiersED(true) && { ok, ko, inconnues, pasPretes }; });
  }).catch(e => { if (b) b.disabled = false; dire(false, "⚠ " + String((e && e.message) || e) + "."); return null; });
}

/* « 🧪 Tester comme l'élève », « Télécharger » (scTesterEleve et scTelecharger de redaction.html y renvoient pour une étude, comme scToutTelecharger) : l'onglet s'ouvre au clic, le fichier s'y pose ensuite ; un fichier qui ne peut pas se faire le dit, et l'onglet se referme */
function paTester(k) {
  const w = window.open("", "_blank"); if (!w) { paDire(false, "Le navigateur a bloqué le nouvel onglet : autorise les fenêtres pour ce site."); return Promise.resolve(false); }
  return paFichier(k, true).then(f => { w.location.href = URL.createObjectURL(new Blob([f.html], { type: "text/html" })); return true; }, e => { try { w.close(); } catch (x) { console.warn(x); } paDire(false, "⚠ " + String((e && e.message) || e)); return false; });
}
function paTelecharger(k) {
  return paFichier(k).then(f => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([f.html], { type: "text/html" })); a.download = f.nom; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); return true; },
    e => { paDire(false, "⚠ " + String((e && e.message) || e)); return false; });
}
function etTitreZip() { return etTitreFichier(); }
function etToutTelecharger() {
  const Q = scCopiesED(), etat = t => { const o = document.getElementById("scZipEtat"); if (o) o.textContent = t; }, b = document.getElementById("scToutRendre"), enc = new TextEncoder(), F = [], vus = {};
  if (b) b.disabled = true; let R = [];
  return paLire().then(X => { R = Q.filter(k => paEtat(k, X).pret); if (!R.length) { toast("Aucun fichier prêt : chaque ligne dit pourquoi."); return null; }
    let ch = Promise.resolve();
    R.forEach((k, i) => { ch = ch.then(() => { etat("Le zip se prépare : " + (i + 1) + " / " + R.length + "…"); return paFichier(k); }).then(f => { let nom = f.nom; if (vus[nom]) nom = nom.replace(/\.html$/, " (" + (++vus[f.nom]) + ").html"); else vus[nom] = 1; F.push({ nom, octets: enc.encode(f.html) }); }); });
    return ch.then(() => { const d = new Date(), z = n => String(n).padStart(2, "0"), a = document.createElement("a");
      a.href = URL.createObjectURL(scZip(F)); a.download = etTitreZip() + "-fichiers-eleves_" + d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()) + "_" + z(d.getHours()) + "h" + z(d.getMinutes()) + ".zip";
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
      etat("Le zip est prêt : " + F.length + " fichier" + (F.length > 1 ? "s" : "") + ", un par élève" + (R.length < Q.length ? " ; " + (Q.length - R.length) + " pas encore prêt" + (Q.length - R.length > 1 ? "s" : "") + ", pas dedans" : "") + "."); if (b) b.disabled = false; }); })
    .catch(e => { etat(""); if (b) b.disabled = false; paDire(false, "⚠ Le zip n’a pas pu se faire : " + String((e && e.message) || e)); });
}

/* ── l'onglet « Fiches élèves » d'une étude : la vraie note, prêt ou sa raison ── */
function etFiches() {
  if (!etActif()) return false; const v = document.getElementById("ruVue_fiches"); if (!v) return true; avPagesCharger();
  const X = PA.X;   /* [1.5.0] « prêt » : le fichier d'autocorrection peut se faire (la copie corrigée, le sujet validé, le parcours de l'IA accepté) ; la banque et la taxonomie se lisent une fois */
  if (!X && !PA.panne && !PA.lectureFiches) { PA.lectureFiches = true; paLire().then(x => { PA.X = x; }, e => { PA.panne = String((e && e.message) || e); }).then(() => { PA.lectureFiches = false; if (RU.sous === "fiches") etFiches(); }); }
  const L = state.classe.map(nm => { const k = eleveId(nm); if (typeof avAbsent === "function" && avAbsent(k)) return "<tr><td>" + escapeHtml(nm) + '</td><td class="av-n"><b class="av-abs">ABS</b></td><td>absent : pas de fichier</td></tr>';
    if (!avPret()) return "<tr><td>" + escapeHtml(nm) + '</td><td class="av-n">…</td><td>lecture du paquet…</td></tr>';
    const n = etNoteHors(k), P0 = etFichierPret(k), P = X ? paEtat(k, X) : { pret: false, raison: P0.ok ? (PA.panne || "lecture de la banque et de la taxonomie…") : P0.raison }; P.ok = P.pret; return "<tr><td>" + escapeHtml(nm) + '</td><td class="av-n">' + (n && n.ok ? "<b>" + String(n.n).replace(".", ",") + " / " + n.tot + "</b>" : "—") + '</td><td class="' + (P.ok ? "rp-ok" : "") + '">' + (P.ok ? "prêt" : "pas encore : " + escapeHtml(P.raison)) + "</td></tr>"; }).join("");
  v.innerHTML = '<div class="rp-carte"><h2>Fiches élèves</h2><p>Le fichier de chaque élève se fabrique dans l’écran des scans : son parcours d’autocorrection (ses fautes une à une, ses exercices, sa copie scannée, sa note à la fin), à déposer sur École Directe. Les photos ne quittent jamais ce navigateur.</p>'
    + '<button class="rp-prim" onclick="avFichiersED()" title="Ouvre l’écran des scans et sa liste des fichiers : un fichier par élève, à télécharger, ou à tester comme l’élève le verra. Les photos doivent être dans ce navigateur (le paquet chargé).">📨 Fichiers École Directe</button>'
    + '<table class="rp-table"><thead><tr><th>Élève</th><th>Note</th><th>Son fichier</th></tr></thead><tbody>' + L + "</tbody></table></div>";
  return true;
}

/* ── le Bilan d'une étude : les six onglets d'etude_dugain ── */
const ET_ONGLETS = [["overview", "Vue d'ensemble"], ["questions", "Par question"], ["criteres", "Par critère"], ["erreurs", "Erreurs"], ["langue", "Langue"], ["nr", "Non rédigées"]];
function etBilanRendre() {
  if (!etActif()) return false; const v = document.getElementById("ruVue_bilan"); if (!v) return true; avPagesCharger();
  if (!avPret()) { v.innerHTML = '<div class="rp-carte"><h2>Bilan de la classe</h2><p>Lecture du paquet…</p></div>'; return true; }
  let h = v.querySelector("#etBilan");
  if (!h) { v.innerHTML = '<div class="rp-carte av-bilan"><h2>Bilan de la classe — l’étude de texte</h2><p>Tiré de la bande, sans rien écrire : une copie compte quand elle est corrigée (ses fautes et ses questions gardées). <span id="etBilanMode"></span> Un élève absent ne compte pas.</p><div id="etBilan"></div></div>';
    h = v.querySelector("#etBilan"); const R = h.attachShadow({ mode: "open" });
    R.innerHTML = "<style>" + ETD.CSS + ":host{display:block;font-family:'EB Garamond',Georgia,serif;font-size:15px;color:#1a1a1a} .bilan-tabs{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0 10px} .et-comp-b{font-size:11px;color:#5b4a2a;margin-top:2px} table.et-ty{border-collapse:collapse;margin-top:6px} table.et-ty td,table.et-ty th{border:1px solid #ddd3c0;padding:3px 8px;font-size:13px;text-align:left}</style>"
      + '<div class="bilan-tabs">' + ET_ONGLETS.map(([t, n]) => '<button class="tab-btn" data-tab="' + t + '" title="Le bilan : ' + escapeAttr(n.toLowerCase()) + '.">' + escapeHtml(n) + "</button>").join("") + '</div><div class="bilan-content" id="bilan-content"></div>';
    R.querySelectorAll(".tab-btn").forEach(b => { b.onclick = () => ETD.bilanOnglet(b.dataset.tab); }); }
  { const m = v.querySelector("#etBilanMode"); if (m) m.textContent = etMode(SUJET) === "cc" ? "Les notes sont celles du contrôle continu, sur " + etTotal(SUJET) + " ; la note du brevet strict est dans « Langue »." : "Les notes sont celles du brevet strict, sur " + etTotal(SUJET) + " : le plafond de la langue y est appliqué ; le détail est dans « Langue »."; }   /* [1.6.0] le mode du sujet, redit à chaque redessin */
  ETD.bilan(etBilanDonnees(h.shadowRoot));
  return true;
}
function etBilanDonnees(racine) {
  const Q = etQuestions(SUJET), e = SUJET.etude || {}, etat = {}, eleves = [], T = typeof ST === "object" && ST && ST.taxo, ty = {};
  if (!T && typeof stTaxo === "function") stTaxo().then(() => { if (RU.sous === "bilan") etBilanRendre(); });
  state.classe.forEach(nm => { const k = eleveId(nm); if (typeof avAbsent === "function" && avAbsent(k)) return;   /* [C20-étude F3, 1.4.58] gardé comme partout ailleurs (et plus haut, etFiches) */ let ed; try { ed = etEd(k); } catch (x) { console.warn("le bilan :", x); return; } const fini = typeof svCopieCorrigee === "function" && svCopieCorrigee(k);
    ed = Object.assign({}, ed, { validee: !!fini }); etat[nm] = ed; eleves.push(nm); if (fini) { const fa = avFautes(k); Object.keys(fa).forEach(c => { ty[c] = (ty[c] || 0) + fa[c]; }); } });
  const lib = id => { const c = T && (T.comp || []).find(x => x.id === id); return c ? (c.eleve || c.prof) : id; };
  return { questions: Q.map(etQBloc), etat, eleves, total: etTotal(SUJET), nonRedigees: etListe(e.nonRedigees).length ? etListe(e.nonRedigees) : ET_NR_DEFAUT, plafondLangue: etListe(e.plafondLangue).length ? etListe(e.plafondLangue) : ET_PLAFOND_DEFAUT, mode: etMode(SUJET), racine,
    competence: qid => { const q = Q.find(x => x.id === qid); if (!q) return ""; const cs = [...new Set((etReecriture(q) ? [etCompetence(q, null)] : q.criteres.map(c => etCompetence(q, c))).filter(Boolean))]; return cs.length ? '<div class="et-comp-b">Compétence' + (cs.length > 1 ? "s" : "") + " : " + cs.map(c => escapeHtml(lib(c))).join(" · ") + "</div>" : ""; },
    fautesType: () => { const tot = Object.values(ty).reduce((a, b) => a + b, 0), RT = typeof RC_TYPES === "object" ? RC_TYPES : {}; if (!tot) return '<div class="stat-block"><h3>Les fautes gardées, par type</h3><p style="font-size:12px;">Aucune faute gardée dans les copies corrigées.</p></div>';
      return '<div class="stat-block"><h3>Les fautes gardées, par type (copies corrigées)</h3><table class="et-ty"><tr><th>Type</th><th>Fautes</th><th>Part</th></tr>' + Object.keys(ty).sort((a, b) => ty[b] - ty[a]).map(c => "<tr><td>" + escapeHtml(c === "_" ? "sans type" : c + (RT[c] ? " — " + RT[c].libelle : "")) + "</td><td>" + ty[c] + "</td><td>" + Math.round(100 * ty[c] / tot) + " %</td></tr>").join("") + "<tr><th>Toutes</th><th>" + tot + "</th><th></th></tr></table></div>"; } };
}

/* ═══ [C20-étude DT, 1.4.45-RU] LES DOUTES DE L'EXTENSION ET LA RECOPIE STRICTE (mandat DT du 14/12/2026 ; cadrage 376 à 396, `CADRAGE-RECOPIE-STRICTE-13-12.md`).
   Paul, 14/12 13:37 : « il me faut cette fonctionnalité très rapidement, car je commence ma correction à 14h et une extension va relire la recopie ».
   Une étude de texte seulement (dtActif) : une rédaction ne change en rien (garde du mandat).
   LA DONNÉE (une copie de classe, jamais la trame) : chaque ligne de la recopie (scan/recopie/pages/<pid>/lignes/<id>) porte ses doutes dans « doutes » :
   { <identité> : { de, a, lu, le, inconnu? } } ; [de, a) est la place du mot dans le texte de la case (le texte reste propre : jamais d'accolade), « lu » ce que
   l'extension a lu (absent pour [?] : un doute sans proposition, « inconnu »). Le doute suit sa ligne (son identité) : le décalage de la recopie le garde avec son texte.
   Qui la crée : dtSaisie (la frappe, le collage, l'extension : l'événement « input » de la case). Qui l'écrit au site : la copie, comme le texte de la case
   (rcGarder, puis la copie au site). Qui la lit : dtListe, et seulement elle (le compte, le rouge, l'export, la carte, le flux). Qui l'affiche : dtMiroirLigne.
   Un doute se lève : par un clic sur le mot (« confirmé », dtConfirmer) ; en corrigeant le mot dans la case (« corrigé », dtSaisie, puis dtFinaliser quand la case
   n'a plus le curseur, pour garder le mot tel que tu l'as laissé : au geste, jamais à l'ouverture, 1.4.58). ═══ */
var DT = { prompt: 1 };
const DT_MARQUE = /\{\{([^{}]*)\}\}|\[\?\]/g;
function dtActif() { return typeof etActif === "function" && etActif(); }
function dtListeObj(v) { return v && typeof v === "object" ? v : {}; }
function dtLettre(c) { return !!c && /[\p{L}\p{N}'’\-]/u.test(c); }
/* les doutes d'une ligne encore à lever, dans l'ordre de la ligne ; un doute qui n'est plus à sa place (le texte a changé par un autre chemin) se cherche à côté */
function dtListe(l) {
  const D = l && l.doutes; if (!D || typeof D !== "object") return []; const t = (l && l.texte) || "";
  return Object.keys(D).map(id => { const d = D[id]; if (!d || d.leve) return null; const lu = String(d.lu || ""); let de = +d.de, a = +d.a;
    if (!(de >= 0 && a >= de && a <= t.length && t.slice(de, a) === lu)) { if (!lu) { if (!(de >= 0 && de <= t.length)) return null; a = de; }
      else { let best = -1; for (let i = t.indexOf(lu); i >= 0; i = t.indexOf(lu, i + 1)) if (best < 0 || Math.abs(i - de) < Math.abs(best - de)) best = i; if (best < 0) return null; de = best; a = best + lu.length; } }
    return { id, de, a, lu, inconnu: !!d.inconnu || !lu, le: d.le || "" }; }).filter(Boolean).sort((x, y) => x.de - y.de || x.a - y.a);
}
function dtDocsDe(k) { const src = (((state.copies[k] || {}).scan || {}).recopie || {}).pages || {}; return pid => (RC.copie === k && RC.documents && RC.documents[pid]) || src[pid] || null; }
/* les doutes d'une copie, dans l'ordre de la copie : page, ligne (de haut en bas), place dans la ligne */
function dtDoutesCopie(k) {
  if (!k || typeof scPagesDe !== "function") return []; const doc = dtDocsDe(k), out = [], C = dtCoupes(k);
  scPagesDe(k).forEach((p, j) => { const d = doc(p.id); if (!d || !d.lignes) return; const h = id => (+d.lignes[id].y0 || 0) + (+d.lignes[id].y1 || 0);
    rcListe(d.ordre).filter(id => d.lignes[id] && !d.lignes[id].retiree).sort((a, b) => h(a) - h(b)).forEach(id => dtListe(d.lignes[id]).concat(C[id] || []).sort((x, y) => x.de - y.de || x.a - y.a).forEach(x => out.push(Object.assign({ k, pid: p.id, page: j + 1, ligne: id }, x)))); });
  return out;
}
/* [C20-étude F3, 1.4.58] (mandat F3, point 3) le doute « Le début de la 4b coupe-t-il la phrase de la 4a ? » : calculé par l'étude (etCoupesCopie, etude.js), jamais gardé ;
   il entre ici dans la liste des doutes de la copie (le compte, le doute suivant, la carte, le flux, l'export qui attend) et se montre comme un mot douteux (dtMiroirLigne) */
function dtCoupes(k) { return typeof etCoupesCopie === "function" && dtActif() ? etCoupesCopie(k, dtDocsDe(k)) : {}; }
function dtCompte(k) { return dtDoutesCopie(k).length; }
function dtCopiesAvecDoutes() { return (SC.copies || []).filter(k => !(typeof avAbsent === "function" && avAbsent(k))).map(k => ({ k, n: dtCompte(k) })).filter(x => x.n); }
function dtTexteN(n) { return n + " doute" + (n > 1 ? "s" : "") + " à lever"; }
function dtId() { return "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

/* ── la frappe, le collage, l'extension : l'événement « input » de la case (accroche dans recopie.js, avant que le texte ne soit gardé) ── */
function dtSaisie(input, pid, id) {
  if (!dtActif() || !RC.copie) return; const d = rcDocument(pid), l = d && d.lignes[id]; if (!l) return;
  const avant = l.texte || "", brut = input.value; let neu = brut; const N = [];
  DT_MARQUE.lastIndex = 0;
  if (DT_MARQUE.test(brut)) {
    DT_MARQUE.lastIndex = 0; const c0 = input.selectionStart == null ? brut.length : input.selectionStart; let out = "", i = 0, enleves = 0, c1 = null, m;
    while ((m = DT_MARQUE.exec(brut))) { const lu = m[1] != null ? m[1] : "", fin = m.index + m[0].length; if (c1 == null && c0 <= m.index) c1 = c0 - enleves;
      out += brut.slice(i, m.index); const de = out.length; out += lu; N.push({ de, a: out.length, lu }); if (c1 == null && c0 < fin) c1 = out.length;
      enleves += m[0].length - lu.length; i = fin; }
    out += brut.slice(i); if (c1 == null) c1 = c0 - enleves; neu = out; input.value = out; try { input.setSelectionRange(c1, c1); } catch (e) { console.warn("[doutes] curseur", e); }
  }
  const avantN = dtListe(l).length; dtSuivreEdition(l, avant, neu);
  N.forEach(x => { l.doutes = l.doutes || {}; const o = { de: x.de, a: x.a, le: new Date().toISOString() }; if (x.lu) o.lu = x.lu; else o.inconnu = true; l.doutes[dtId()] = o; });
  if (l.doutes && !Object.keys(l.doutes).length) delete l.doutes;
  const row = input.parentElement; Promise.resolve().then(() => { const c0 = JSON.stringify(DT.coupes || {}); DT.coupes = dtCoupes(RC.copie); const cc = JSON.stringify(DT.coupes) !== c0;   // [1.4.58] la frappe peut finir la phrase d'avant, ou la rouvrir
    if (cc) RC.ui.querySelectorAll("#rcPages .rc-ligne").forEach(dtMiroirLigne); else dtMiroirLigne(row);
    if (cc || dtListe(Object.assign({}, l, { texte: input.value })).length !== avantN || N.length) { dtCompteRendre(); if (typeof rcEtatIA === "function") rcEtatIA(); } });
}
/* les doutes suivent une édition de la case : avant, inchangés ; après, décalés ; touchés, levés (« corrigé », le mot gardé est lu quand la case perd le curseur) */
function dtSuivreEdition(l, avant, neu) {
  const D = l.doutes; if (!D || avant === neu) return; let p = 0; const mn = Math.min(avant.length, neu.length); while (p < mn && avant[p] === neu[p]) p++;
  let s = 0; while (s < mn - p && avant[avant.length - 1 - s] === neu[neu.length - 1 - s]) s++;
  const fA = avant.length - s, fN = neu.length - s, delta = neu.length - avant.length, ins = neu.slice(p, fN), sup = avant.slice(p, fA);
  Object.keys(D).forEach(k => { const x = D[k]; if (!x) return; const de = +x.de || 0, a = +x.a || 0, vide = de === a;
    const touche = vide ? (p <= de && fA >= de && (ins.trim() || sup.trim()))
      : x.leve ? (p <= a && fA >= de) : ((p < a && fA > de) || (p === a && dtLettre((ins || sup)[0])) || (fA === de && dtLettre((ins || sup).slice(-1))));
    if (touche) { x.de = Math.min(de, p); x.a = Math.max(a + delta, fN, x.de); if (!x.leve) { x.leve = "corrige"; x.leveLe = new Date().toISOString(); } }
    else if (de >= fA && !(vide && de === p && de === fA)) { x.de = de + delta; x.a = a + delta; } });
}
/* un doute levé en corrigeant : quand la case n'a plus le curseur, le mot gardé est lu (le mot entier autour de la place touchée) et le doute quitte la ligne.
   [C20-étude F3, 1.4.58] (MANDAT-NOMS-DOUTES-F3-24-12.md, point 2 ; la dette « À L'OUVERTURE, UN DOUTE LEVÉ EN CORRIGEANT S'ACHÈVE ET S'ÉCRIT AU SITE SANS GESTE ») : le doute s'achève
   au geste lui-même, jamais à l'ouverture ni à un simple redessin (avant : dtRendre l'appelait à chaque dessin de « ✍ Recopier », donc aussi quand la copie s'ouvrait). Les gestes :
   la case quittée (le curseur la quitte : dtCaseQuittee, sa ligne seule) ; la page quittée, la copie quittée, « ✍ Recopier » fermé (rcQuitterPage, rcChoisirCopie, rcFermer : dtQuitter).
   ou : { pid, id } une ligne ; { pid } une page ; rien : toute la copie ouverte. */
function dtFinaliser(ou) {
  if (!RC.copie) return; const k = RC.copie, act = document.activeElement; let change = false;
  scPagesDe(k).forEach(p => { if (ou && ou.pid && ou.pid !== p.id) return; const d = RC.documents && RC.documents[p.id]; if (!d || !d.lignes) return;
    Object.keys(d.lignes).forEach(id => { if (ou && ou.id && ou.id !== id) return; const l = d.lignes[id], D = l && l.doutes; if (!D) return; const ids = Object.keys(D).filter(x => D[x] && D[x].leve === "corrige"); if (!ids.length) return;
      if (id === RC.ligne && act && act.classList && act.classList.contains("rc-saisie") && act.dataset.ligne === id) return;   // la case que tu tapes : le mot n'est pas fini
      const t = l.texte || ""; ids.forEach(x => { const o = D[x]; let de = Math.max(0, Math.min(t.length, +o.de || 0)), a = Math.max(de, Math.min(t.length, +o.a || 0));
        while (de > 0 && dtLettre(t[de - 1])) de--; while (a < t.length && dtLettre(t[a])) a++;
        dtLeve(k, p.id, id, Object.assign({ id: x }, o), "corrige", t.slice(de, a).trim()); });
      rcLigneMaj(k, p.id, id, L => { if (L.doutes) { ids.forEach(x => delete L.doutes[x]); if (!Object.keys(L.doutes).length) delete L.doutes; } }); change = true; }); });
  if (change) { saveState(); dtCompteRendre(); }
}
/* la case quittée : le curseur n'est plus dans la case (un clic ailleurs, Entrée, ↑ ↓, un bouton). La fenêtre qui passe derrière une autre ne quitte pas la case : elle garde le curseur. */
function dtCaseQuittee(input, vers) {
  if (typeof RC !== "object" || !RC || !RC.ouvert || !RC.ui || !dtActif() || !input || (vers ? vers === input : document.activeElement === input)) return;
  const row = input.closest(".rc-ligne"), bloc = input.closest(".rc-papiers"), pid = bloc && bloc.dataset.page, id = input.dataset.ligne; if (!pid || !id) return;
  dtFinaliser({ pid, id }); if (row) dtMiroirLigne(row);
}
/* le curseur passe ailleurs dans la page (Entrée, ↑ ↓, un clic) : tout de suite, dans le geste ; il ne va nulle part (un clic dans le vide, la fenêtre passée derrière) : on regarde juste après où il est */
document.addEventListener("focusout", ev => { const t = ev.target; if (!t || !t.classList || !t.classList.contains("rc-saisie")) return; if (ev.relatedTarget) dtCaseQuittee(t, ev.relatedTarget); else setTimeout(() => dtCaseQuittee(t), 0); });
/* la page quittée (pid), ou toute la copie (la copie quittée, « ✍ Recopier » fermé) : appelé par recopie.js, avant que la page ou la copie ne change */
function dtQuitter(pid) { if (typeof RC !== "object" || !RC || !RC.ouvert || !RC.copie || !dtActif()) return; dtFinaliser(pid ? { pid } : null); }
/* un doute levé : la trace (le journal, DT2) */
function dtLeve(k, pid, id, o, comment, garde) { if (typeof dtJournal === "function") dtJournal(k, pid, id, o, comment, garde); }
/* ── un clic sur le mot rouge : tu confirmes ce que l'extension a lu ── */
function dtConfirmer(pid, id, did) {
  if (/^coupe:/.test(did)) {   // [1.4.58] « je garde ce début » : le doute du début qui coupe une phrase est levé (etCoupeGarder), le curseur revient dans la case
    if (typeof etCoupeGarder !== "function") return; etCoupeGarder(pid, id, did.slice(6)); rcSelectionner(id, true, false); dtRendre(); if (typeof rcEtatIA === "function") rcEtatIA(); return; }
  const k = RC.copie, d = rcDocument(pid), l = d && d.lignes[id], o = l && l.doutes && l.doutes[did]; if (!o) return;
  const x = dtListe(l).find(y => y.id === did) || { de: +o.de, a: +o.a };
  dtLeve(k, pid, id, Object.assign({ id: did }, o, { de: x.de, a: x.a }), "confirme", (l.texte || "").slice(x.de, x.a));
  rcLigneMaj(k, pid, id, L => { if (L.doutes) { delete L.doutes[did]; if (!Object.keys(L.doutes).length) delete L.doutes; } });
  if (pid !== RC.page) rcActiverPage(pid); rcGarder(); saveState();
  rcSelectionner(id, true, false); const inp = Array.from(RC.ui.querySelectorAll(".rc-saisie")).find(n => n.dataset.ligne === id); if (inp) { try { inp.setSelectionRange(x.a, x.a); } catch (e) { console.warn("[doutes] curseur", e); } }
  dtRendre(); if (typeof rcEtatIA === "function") rcEtatIA();
}

/* ── le rouge clignotant : un calque posé sur la case, le même texte à la même place, seul le mot douteux se voit ── */
function dtEchap(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function dtMiroirLigne(row) {
  if (!row || !row.isConnected) return; const inp = row.querySelector("input.rc-saisie"); if (!inp) return;
  const bloc = row.closest(".rc-papiers"), pid = bloc && bloc.dataset.page, id = row.dataset.ligne, d = pid && RC.documents && RC.documents[pid], l = d && d.lignes[id];
  const L = l && dtActif() ? dtListe(Object.assign({}, l, { texte: inp.value })).concat(((DT.coupes || {})[id] || []).filter(x => x.pid === pid && x.a <= inp.value.length)).sort((x, y) => x.de - y.de || x.a - y.a) : [];   // [1.4.58] et le début qui coupe une phrase
  let m = row.querySelector(":scope > .dt-miroir"); if (!L.length) { if (m) m.remove(); return; }
  const sig = JSON.stringify([inp.value, inp.style.fontSize, L.map(x => [x.id, x.de, x.a, x.texte || ""])]);
  if (!m) { m = document.createElement("div"); m.className = "dt-miroir"; m.setAttribute("aria-hidden", "true"); row.appendChild(m);
    m.addEventListener("mousedown", ev => { if (ev.target.closest(".dt-mot")) ev.preventDefault(); });
    m.addEventListener("click", ev => { const s = ev.target.closest(".dt-mot"); if (!s) return; ev.preventDefault(); ev.stopPropagation(); dtConfirmer(s.dataset.page, s.dataset.ligne, s.dataset.doute); }); }
  m.style.fontSize = inp.style.fontSize || ""; m.style.marginLeft = inp.scrollLeft ? -inp.scrollLeft + "px" : "";
  if (m.dataset.sig === sig) return; m.dataset.sig = sig;
  const t = inp.value, tip = x => x.texte ? x.texte + " Ce qui est écrit juste avant ne finit pas par un point : la phrase continue peut-être ici. Clic sur ce mot : tu gardes ce début. Pour le déplacer : place-toi sur la bonne ligne, puis clique son numéro dans « Réponse à la question »." : x.inconnu ? "L’extension n’a pas reconnu ce mot ([?]) : tape-le dans la case, le doute se lève. Clic : tu confirmes qu’il n’y a rien à lire ici." : "L’extension doute : elle a lu « " + x.lu + " ». Clic sur le mot : tu confirmes sa lecture. Si elle s’est trompée, corrige le mot dans la case : le doute se lève aussi.";
  let h = "", i = 0; L.forEach(x => { if (x.de < i) return; h += dtEchap(t.slice(i, x.de));
    const at = ' data-page="' + escapeAttr(pid) + '" data-ligne="' + escapeAttr(id) + '" data-doute="' + escapeAttr(x.id) + '" title="' + escapeAttr(tip(x)) + '"';
    h += x.inconnu && x.a === x.de ? '<span class="dt-mot dt-vide"' + at + ">?</span>" : '<span class="dt-mot' + (x.texte ? " dt-coupe" : "") + '"' + at + ">" + dtEchap(t.slice(x.de, x.a)) + "</span>"; i = x.a; });
  m.innerHTML = h; const ph = -(Date.now() % 1100) + "ms"; m.querySelectorAll(".dt-mot").forEach(x => { x.style.animationDelay = ph; });   // tous les mots rouges clignotent ensemble
}

/* ── l'écran « ✍ Recopier » d'une étude : le compte des doutes, « Recopie de l'extension finie », « Copier le prompt de recopie » (accroche : etRecopieRendre) ── */
function dtRendre() {
  if (typeof RC !== "object" || !RC || !RC.ui) return; const on = dtActif() && RC.ouvert && !!RC.copie;
  dtBoutons(on);
  if (!on) { DT.coupes = {}; RC.ui.querySelectorAll(".dt-miroir").forEach(x => x.remove()); return; }
  DT.coupes = dtCoupes(RC.copie);
  RC.ui.querySelectorAll("#rcPages .rc-ligne").forEach(dtMiroirLigne);
  dtCompteRendre();
}
function dtBoutons(on) {
  const z = RC.ui.querySelector(".rc-outils-2"); if (!z) return; let c = RC.ui.querySelector("#dtCompte");
  if (!c && on) {
    c = document.createElement("button"); c.id = "dtCompte"; c.className = "sc-btn dt-compte"; c.type = "button"; c.onclick = () => dtAller(null); z.insertBefore(c, z.firstChild);
    const f = document.createElement("button"); f.id = "dtFinie"; f.className = "sc-btn"; f.type = "button"; f.onclick = dtFinie;
    const p = document.createElement("button"); p.id = "dtPromptOuvrir"; p.className = "sc-btn"; p.type = "button"; p.textContent = "📋 Copier le prompt de recopie"; p.onclick = dtPromptOuvrir;
    p.title = "Copier le prompt de la recopie stricte, à coller à l’extension (lecture 1) ou à GPT (lecture 2, à l’aveugle) : lettre par lettre, fautes comprises ; une case = une ligne d’écriture ; ses doutes entre {{ }}. Rien n’est écrit au site.";
    const ph = RC.ui.querySelector("#rcPhraseOuvrir"); z.insertBefore(f, ph); z.insertBefore(p, ph);
  }
  ["#dtCompte", "#dtFinie", "#dtPromptOuvrir"].forEach(s => { const b = RC.ui.querySelector(s); if (b) { b.hidden = !on; b.style.display = on ? "" : "none"; } });
  if (on) dtFinieRendre();
}
function dtCompteRendre() {
  const c = RC.ui && RC.ui.querySelector("#dtCompte"); if (!c || !RC.copie) return; const n = dtCompte(RC.copie), A = dtCopiesAvecDoutes(), autres = A.filter(x => x.k !== RC.copie), na = autres.reduce((s, x) => s + x.n, 0);
  c.hidden = !n && !na; c.style.display = c.hidden ? "none" : "";
  c.textContent = n ? "⚠ " + dtTexteN(n) : "⚠ " + na + " doute" + (na > 1 ? "s" : "") + " dans " + autres.length + " autre" + (autres.length > 1 ? "s" : "") + " copie" + (autres.length > 1 ? "s" : "");
  c.title = (n ? "Sur cette copie, " + dtTexteN(n) + " : les mots en rouge qui clignotent. " : "Plus aucun doute sur cette copie. ") + (na ? "Sur les autres copies : " + na + "." : "") + " Clic : le doute suivant. Clic sur un mot rouge : tu confirmes ce que l’extension a lu ; tape la bonne forme dans la case : tu le corriges. Un début de réponse en rouge : son infobulle pose la question ; clic, tu gardes ce début, ou déplace-le. Tant qu’il en reste un, « Exporter pour l’IA » attend.";
}
/* le doute suivant : sur cette copie après la ligne en cours, puis sur les copies suivantes, puis depuis le début */
function dtAller(k0) {
  if (!RC.ouvert) return false; const ordre = (SC.copies || []).filter(k => !(typeof avAbsent === "function" && avAbsent(k)));
  const ici = k0 || RC.copie, i0 = Math.max(0, ordre.indexOf(ici)), tour = ordre.slice(i0).concat(ordre.slice(0, i0));
  let cible = null, ici0 = null;
  for (const k of tour) { const L = dtDoutesCopie(k); if (!L.length) continue;
    if (!k0 && k === RC.copie) { const doc = dtDocsDe(k), y = (pid, id) => { const d = doc(pid), l = d && d.lignes[id]; return l ? (+l.y0 || 0) + (+l.y1 || 0) : 0; }, pg = pid => scPagesDe(k).findIndex(p => p.id === pid);
      const i = L.findIndex(x => x.id === DT.dernier), apres = i >= 0 ? L.slice(i + 1) : L.filter(x => RC.ligne && (pg(x.pid) > pg(RC.page) || (pg(x.pid) === pg(RC.page) && (y(x.pid, x.ligne) >= y(RC.page, RC.ligne) - 1e-9))));
      cible = apres[0] || null; if (cible) break; ici0 = L[0]; continue; }
    cible = L[0]; break; }
  cible = cible || ici0;
  if (!cible) { toast("Plus aucun doute à lever."); dtCompteRendre(); return false; }
  if (cible.k !== RC.copie) rcChoisirCopie(cible.k);
  if (RC.copie !== cible.k) return false; DT.dernier = cible.id;
  if (cible.pid !== RC.page) rcActiverPage(cible.pid);
  rcSelectionner(cible.ligne, true, true); const inp = Array.from(RC.ui.querySelectorAll(".rc-saisie")).find(n => n.dataset.ligne === cible.ligne);
  if (inp) { try { inp.setSelectionRange(cible.a, cible.a); } catch (e) { console.warn("[doutes] curseur", e); } }
  if (cible.texte) toast(cible.texte + " Clic sur le mot rouge : tu gardes ce début ; sinon, déplace-le.");   // [1.4.58] la question, en clair, quand tu arrives sur ce doute
  return true;
}
/* depuis la carte (tableau des élèves) : la copie s'ouvre dans « ✍ Recopier », sur son premier doute */
function dtAllerCarte(k) {
  if (typeof avOuvrirCarte !== "function") return; state.scanDernier = "recopie"; avOuvrirCarte(k); const t0 = Date.now();
  const voir = () => { if (RC.ouvert && RC.copie === k && RC.ui && !RC.ui.hidden) { dtAller(k); return; } if (Date.now() - t0 < 8000) setTimeout(voir, 200); else toast("La recopie ne s’est pas ouverte : ouvre la copie, puis clique « ⚠ doutes à lever »."); };
  setTimeout(voir, 200);
}
/* ── la carte de la copie (accroche : le tableau des élèves) ── */
function dtCarte(k) {
  if (!dtActif() || (typeof avAbsent === "function" && avAbsent(k))) return ""; const n = dtCompte(k); if (!n) return "";
  return '<div class="dt-carte"><span class="dt-a-lever" role="button" onclick="event.stopPropagation(); dtAllerCarte(\'' + escapeAttr(k) + '\')" title="' + escapeAttr("L’extension doute de " + n + " mot" + (n > 1 ? "s" : "") + " de cette recopie. Clic : la copie s’ouvre dans « ✍ Recopier », sur le premier. Tant qu’il en reste un, « Exporter pour l’IA » attend.") + '">⚠ ' + dtTexteN(n) + "</span></div>";
}
/* ── le flux (accroche : rcFluxRendre) : « N doutes à lever » et la recopie de l'extension, dans la colonne « Recopiée » ── */
function dtFluxRendre(t) {
  if (!dtActif() || !t) return;
  t.querySelectorAll("tr[data-k]").forEach(tr => { const k = scCleLire(tr.dataset.k), td = tr.children[1]; if (!td || !rcLignesEcrites(k).length) return; const n = dtCompte(k), x = dtExtension(k);
    const s = document.createElement("span"); s.className = "dt-flux";
    s.innerHTML = (n ? ' · <span class="dt-a-lever" role="button" title="' + escapeAttr("Clic : le premier doute de cette copie, dans « ✍ Recopier ».") + '">⚠ ' + dtTexteN(n) + "</span>" : "")
      + ' · <span class="' + (x ? "dt-ext-ok" : "dt-ext-non") + '" title="' + escapeAttr(x ? "L’extension a cliqué « Recopie de l’extension finie » à " + rcHeure(x.le) + " : ce qu’elle a tapé est gardé." : "« Recopie de l’extension finie » n’a pas été cliqué pour cette copie.") + '">' + (x ? "✓ extension finie " + rcHeure(x.le) : "extension : pas finie") + "</span>";
    td.appendChild(s); const a = s.querySelector(".dt-a-lever"); if (a) a.onclick = ev => { ev.stopPropagation(); rcFluxFermer(); dtAller(k); }; });
}
/* ── « Tant qu'il reste un doute dans une copie, « Exporter pour l'IA » est grisé et dit pourquoi » (accroche : etRaisonExport) ── */
function dtRaisonExport() {
  if (!dtActif()) return null; const A = dtCopiesAvecDoutes(); if (!A.length) return null; const n = A.reduce((s, x) => s + x.n, 0);
  return "il reste " + dtTexteN(n) + " (" + A.map(x => scQui(x.k, "titre") + " : " + x.n).join(" ; ") + "), et la bande se fie à la recopie";
}

/* ── « Recopie de l'extension finie » (383) : un clic garde ce que l'extension a tapé, copie par copie ── */
function dtExtension(k) { const x = (((scCopie(k).recopie) || {}).extension) || null; return x && x.le ? x : null; }
function dtFinieRendre() {
  const b = RC.ui.querySelector("#dtFinie"); if (!b || !RC.copie) return; const x = dtExtension(RC.copie);
  b.textContent = x ? "✓ Recopie de l’extension finie" : "Recopie de l’extension finie"; b.classList.toggle("on", !!x);
  b.title = x ? "Marquée finie à " + rcHeure(x.le) + " : ce que l’extension a tapé sur cette copie est gardé. Chaque mot que tu changes ensuite est comparé à sa lecture." : "À cliquer par l’extension quand elle a fini de recopier cette copie : l’appli garde ce qu’elle a tapé. Le flux dit, pour chaque copie, si c’est fait.";
}
function dtFinie() {
  if (!RC.copie || !dtActif()) return; if (RC.page) rcGarder(); const k = RC.copie, s = scCopie(k), doc = dtDocsDe(k), lignes = {}, doutes = {}; let n = 0;
  if (typeof dtFinieRefus === "function") { const r = dtFinieRefus(k); if (r) { toast(r); return; } }
  scPagesDe(k).forEach(p => { const d = doc(p.id); if (!d || !d.lignes) return; rcListe(d.ordre).forEach(id => { const l = d.lignes[id]; if (!l || l.retiree) return; const t = l.texte || ""; if (t.trim()) { lignes[id] = t; n++; }
    const D = dtListe(l); if (D.length) { doutes[id] = {}; D.forEach(x => { const o = { de: x.de, a: x.a }; if (x.lu) o.lu = x.lu; else o.inconnu = true; doutes[id][x.id] = o; }); } }); });
  if (!n) { toast("Rien à garder : cette copie n’a encore aucune ligne recopiée."); return; }
  const deja = dtExtension(k); s.recopie = s.recopie || {}; s.recopie.extension = Object.assign({ le: new Date().toISOString(), lignes }, Object.keys(doutes).length ? { doutes } : {});
  saveState(); dtFinieRendre(); if (RC.fluxOuvert) rcFluxRendre();
  toast((deja ? "Recopie de l’extension finie, gardée à nouveau : " : "Recopie de l’extension finie : ") + n + " ligne" + (n > 1 ? "s" : "") + " de " + (scCoupe() ? scQui(k) : nomEleveDe(k) || "cette copie") + " gardée" + (n > 1 ? "s" : "") + " telles qu’elle les a tapées.");
}

/* ── « Copier le prompt de recopie » (393) : lecture 1 (l'extension) ou lecture 2 (GPT, à l'aveugle) ; le texte est au sas, mot pour mot (PROMPTS-RECOPIE-STRICTE.md) ── */
const DT_PROMPT_REGLES = "1. Recopie stricte. Recopie exactement ce que l’élève a écrit, lettre par lettre, fautes comprises. Ne corrige jamais l’orthographe, un accord, un accent, une majuscule ou la ponctuation. Ne t’aide jamais de l’orthographe ni du texte de l’auteur : quand l’élève cite le texte, recopie sa citation telle qu’il l’a écrite, avec ses erreurs. Recopie les numéros écrits en marge tels qu’ils sont écrits.\n"
  + "2. Une case égale une ligne d’écriture de la photo. Ne retire jamais une case qui porte de l’écriture, ne fusionne jamais deux lignes, ne laisse jamais une ligne écrite sans sa case. Un mot écrit entre deux lignes va dans le texte de la ligne où l’élève l’a inséré, à sa place, sans toucher aux cases. Une ligne barrée garde sa case, vide.\n"
  + "3. Les doutes. Quand tu n’es pas sûr d’un mot, d’un signe, d’un accent ou d’une ponctuation, écris ce que tu lis entre doubles accolades, {{comme ceci}}, un doute par mot. Un mot que tu ne reconnais pas du tout s’écrit [?]. L’appli retire les accolades et montre le mot en rouge au professeur : c’est lui qui lève le doute.\n"
  + "4. En dehors de {{ }} et de [?], ne mets aucune marque dans le texte de la recopie : tout ce qui est dans une case part à l’IA comme le texte de l’élève.\n"
  + "5. Ne clique jamais sur un mot rouge : ce clic est le geste du professeur, il confirme la lecture.\n";
const DT_PROMPTS = {
  1: "Tu recopies les copies d’élèves dans « ✍ Recopier », ligne par ligne, en face de la photo, la ligne en grand juste au-dessus. Tu es la lecture 1.\n\n" + DT_PROMPT_REGLES
    + "6. Quand une copie est entièrement recopiée, clique « Recopie de l’extension finie », puis passe à la copie suivante.\n"
    + "7. À la fin, ton rapport, une ligne par élément, avec le numéro de la copie, la page et le numéro de la ligne : tes doutes ; les endroits où la recopie te semble décalée d’une ligne par rapport à l’écriture (ne les répare pas, signale-les).\n"
    + "8. Si la barre de « ✍ Recopier » dit « Filigrane : masqué », clique ce bouton une fois : il doit dire « Filigrane : visible » avant que tu vérifies le filigrane. Après avoir tapé une ligne, regarde le filigrane dans la ligne en grand : chaque mot que tu as tapé y est posé en rouge sur l’écriture, et il doit couvrir son mot écrit, de son début à sa fin. Si un mot n’y est pas, glisse ses poignées orange sur le début et la fin du mot écrit, sans t’occuper des lettres à l’intérieur. Un mot barré par l’élève, ou un mot que tu n’as pas recopié, reste sans filigrane. Sur une copie déjà recopiée, ne retape rien : quand une ligne a déjà son texte, n’y change rien, ni un mot ni un signe. Passe chaque ligne avec Entrée, regarde son filigrane et ne glisse que les poignées orange des mots mal posés. Sur cette copie, ne clique pas « Recopie de l’extension finie ».",   // [C20-étude F, 1.4.56] (MANDAT-FILIGRANE-23-12.md, point 5) : la lecture 1 seulement ; [C20-étude F2, 1.4.57] (COMPLEMENT-FILIGRANE-F2-24-12.md, point 4 ; Paul, 24/12 08:35 : « 710 ») : le passage sur une copie déjà recopiée ; sans le dernier ordre, la règle 6 lui ferait regarder comme « tapé par l'extension » le texte que tu as relu (dtFinie)
  2: "Tu recopies les copies d’élèves dans « ✍ Recopier », ligne par ligne, en face de la photo, la ligne en grand juste au-dessus. Tu es la lecture 2, à l’aveugle : clique « Lecture 2 (à l’aveugle) » ; la feuille est vide, tu ne vois pas la première lecture, et tu ne la cherches jamais. L’appli compare ensuite les deux lectures, mot par mot et signe par signe, et montre chaque différence au professeur, qui choisit.\n\n" + DT_PROMPT_REGLES
    + "6. Quand une copie est entièrement recopiée, passe à la copie suivante.\n"
    + "7. À la fin, ton rapport, une ligne par élément, avec le numéro de la copie, la page et le numéro de la ligne : tes doutes ; les endroits où la recopie te semble décalée d’une ligne par rapport à l’écriture (ne les répare pas, signale-les)."
};
function dtPromptOuvrir() {
  let f = RC.ui.querySelector("#dtPromptF");
  if (!f) { f = document.createElement("div"); f.id = "dtPromptF"; f.className = "rc-ia"; f.hidden = true;
    f.innerHTML = '<div class="rc-ia-c dt-prompt-c" role="dialog" aria-label="Copier le prompt de recopie"><b>📋 Copier le prompt de recopie</b><span>La recopie stricte, à coller tel quel. Lecture 1 : l’extension, qui marque ses doutes entre {{ }} et clique « Recopie de l’extension finie ». Lecture 2 : GPT, à l’aveugle, sur la feuille vide.</span>'
      + '<div class="dt-prompt-b"><button id="dtPrompt1" class="sc-btn" type="button" title="Copier le prompt de la lecture 1, pour l’extension.">Lecture 1 — l’extension</button><button id="dtPrompt2" class="sc-btn" type="button" title="Copier le prompt de la lecture 2, pour GPT, à l’aveugle.">Lecture 2 — GPT, à l’aveugle</button></div>'
      + '<textarea id="dtPromptTexte" readonly spellcheck="false" title="Le prompt choisi, tel qu’il est copié."></textarea><p id="dtPromptMsg" class="rc-ia-msg" role="status"></p><div class="rc-ia-b"><button id="dtPromptFermer" class="sc-btn" type="button" title="Fermer : rien ne change.">Fermer</button></div></div>';
    RC.ui.appendChild(f); f.querySelector("#dtPrompt1").onclick = () => dtPromptCopier(1); f.querySelector("#dtPrompt2").onclick = () => dtPromptCopier(2); f.querySelector("#dtPromptFermer").onclick = () => { f.hidden = true; }; }
  f.hidden = false; const T = f.querySelector("#dtPromptTexte"); T.value = DT_PROMPTS[DT.prompt]; f.querySelector("#dtPrompt1").classList.toggle("on", DT.prompt === 1); f.querySelector("#dtPrompt2").classList.toggle("on", DT.prompt === 2); f.querySelector("#dtPromptMsg").textContent = "";
}
function dtPromptCopier(n) {
  DT.prompt = n; const f = RC.ui.querySelector("#dtPromptF"), t = DT_PROMPTS[n], T = f.querySelector("#dtPromptTexte"), msg = f.querySelector("#dtPromptMsg"); T.value = t;
  f.querySelector("#dtPrompt1").classList.toggle("on", n === 1); f.querySelector("#dtPrompt2").classList.toggle("on", n === 2);
  const dit = ok => { msg.className = "rc-ia-msg " + (ok ? "ok" : "ko"); msg.textContent = ok ? "Le prompt de la lecture " + n + " est copié (" + t.length + " signes) : colle-le " + (n === 1 ? "à l’extension" : "à GPT") + "." : "Ton navigateur refuse la copie : le prompt est ci-dessus, déjà sélectionné ; copie-le (Ctrl + C)."; if (!ok) { T.focus(); T.select(); } return ok; };
  const ancien = () => { let ok = false; try { T.focus(); T.select(); ok = document.execCommand("copy"); } catch (e) { console.warn("[doutes] copie", e); ok = false; } return ok; };
  if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) return navigator.clipboard.writeText(t).then(() => dit(true), () => dit(ancien()));
  return Promise.resolve(dit(ancien()));
}

/* ── l'aide « ? » de « ✍ Recopier » d'une étude ── */
if (typeof ET_AIDES_N4 === "object" && ET_AIDES_N4.recopie) ET_AIDES_N4.recopie.l.push(
  ["un mot rouge qui clignote", "un doute de l’extension : elle a écrit {{le mot}} ou [?] ; l’appli retire les accolades, le texte de la case reste propre. Clic sur le mot : tu confirmes ce qu’elle a lu. Tape la bonne forme dans la case : tu le corriges ; le doute se lève aussi"],
  ["le premier mot d’une réponse, rouge, qui clignote", "le début de cette réponse est posé là où la phrase de la réponse d’avant continue peut-être (elle ne finit pas par un point) : « Le début de la 4b coupe-t-il la phrase de la 4a ? ». Clic sur le mot : tu gardes ce début. Sinon déplace-le : la bonne ligne, puis son numéro"],   /* [C20-étude F3, 1.4.58] */
  ["« ⚠ N doutes à lever »", "les doutes de cette copie ; clic : le doute suivant, puis ceux des copies suivantes. La carte et le flux le disent aussi. Tant qu’il en reste un, « ⇪ Exporter pour l’IA » attend, et dit pourquoi"],
  ["« Recopie de l’extension finie »", "l’extension le clique quand elle a fini une copie : l’appli garde ce qu’elle a tapé ; le flux dit, copie par copie, si c’est fait"],
  ["« 📋 Copier le prompt de recopie »", "la recopie stricte à coller à l’extension (lecture 1) ou à GPT (lecture 2, à l’aveugle) ; le texte se lit dans la fenêtre avant d’être copié"]);
(function () { const s = document.createElement("style"); s.textContent = ".dt-miroir{position:absolute;left:0;top:0;width:100%;height:100%;box-sizing:border-box;padding:0 2px;border:1px solid transparent;display:flex;align-items:center;white-space:pre;overflow:hidden;pointer-events:none;font-family:Georgia,serif;line-height:calc(24px * var(--rc-echelle,1));color:transparent;z-index:2}"
  + ".dt-mot{pointer-events:auto;cursor:pointer;color:#d10f0f;background:#fffdf8;border-radius:2px;animation:dtClign 1.1s infinite}.rc-ligne.on .dt-mot{background:#fbfff5}.dt-vide{display:inline-block;width:.6em;margin-left:-.3em;margin-right:-.3em;text-align:center;font-weight:700;font-size:.85em;background:transparent!important}"
  + "@keyframes dtClign{0%,49%{color:#d10f0f}50%,100%{color:#f2a0a0}}"
  + ".dt-compte{color:#a01010;border-color:#e3a1a1;background:#fff1f1;font-weight:650;white-space:nowrap}#dtFinie.on{color:#2f5a1f;border-color:#b9d6a4;background:#eef6e6}"
  + ".dt-carte{margin-top:3px}.dt-a-lever{color:#a01010;font-weight:650;cursor:pointer;text-decoration:underline dotted}.dt-ext-ok{color:#2f5a1f}.dt-ext-non{color:#8a6d3b}"
  + ".dt-prompt-c textarea{width:100%;min-height:220px;font:13px/1.45 system-ui,sans-serif;box-sizing:border-box}.dt-prompt-b{display:flex;gap:8px;margin:8px 0}.dt-prompt-b .on{outline:2px solid #86a96b}";
  (document.head || document.documentElement).appendChild(s); })();

(function () { const s = document.createElement("style"); s.textContent = "/* L'étude de texte (C20-étude, E1 + E2). La rangée et les ronds : les images validées du point 106 (le style de « 5 lignes écrites sur la copie », le vert de la ligne en cours). */\n.rp-onglets{display:flex;gap:8px;margin:0 0 12px}\n.rp-onglet{font:600 15px system-ui,sans-serif;padding:8px 18px;border-radius:9px;border:1px solid #d4b87a;background:#fdfbf7;color:#5a4a32;cursor:pointer}\n.rp-onglet[aria-selected=true]{background:#8b2e2e;border-color:#8b2e2e;color:#fff}\n.rp-onglet:disabled{opacity:.5;cursor:not-allowed}\n.et-prets{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0;font-size:.9em;color:#555}\n.et-pret{font-size:.95em;padding:4px 10px;border-radius:7px;border:1px solid #c9bba5;background:#fffdf8;cursor:pointer}\n.et-rangee{display:flex;align-items:center;gap:0;padding:6px 14px;border-bottom:1px solid #e5dccd;background:#fffdf8;flex:0 0 auto;overflow-x:auto}\n#etRangeeTitre{font-weight:650;white-space:nowrap}\n.et-nums{display:flex;gap:6px;align-items:center;flex-wrap:nowrap;margin-left:14px}\n.et-num-b{min-width:46px;justify-content:center;font-weight:700}\n.et-num-b[data-etat=encours]{border:2px solid #739a5c;background:#fbfff5;color:#2f5a1f;box-shadow:0 0 0 3px rgba(115,154,92,.25)}\n.et-num-b[data-etat=vide]{border:1.5px dashed #c9bba5;background:transparent;color:#a8977d;font-weight:400}\n.et-num-b[data-etat=proposee]{border:1.5px dashed #739a5c;color:#4a6b38}\n.et-garder{margin-left:14px;white-space:nowrap}\n.rc-mode-bande .et-rangee{display:none}\n.rc-ligne .et-num{position:absolute;left:-52px;top:50%;transform:translateY(-50%);min-width:26px;height:24px;line-height:22px;padding:0 4px;text-align:center;border-radius:12px;font:700 14px system-ui,sans-serif;box-sizing:border-box;background:#fff;color:#4a3c2a;border:1px solid #c9bba5}\n.rc-ligne .et-num[data-etat=encours]{background:#739a5c;color:#fff;border-color:#739a5c}\n.rc-ligne .et-num[data-etat=proposee]{border:1.5px dashed #739a5c;color:#4a6b38;background:#fbfff5}\n.rc-ligne.et-rep{background:rgba(115,154,92,.10);box-shadow:-10px 0 0 rgba(115,154,92,.10),-15px 0 0 #739a5c}\n.et-rep-photo{fill:rgba(115,154,92,.13);pointer-events:none}\n.et-rep-trait{stroke:#739a5c;stroke-width:5;vector-effect:non-scaling-stroke;pointer-events:none}\n.et-h3{margin:16px 0 6px;font-size:1.05em}\n.et-somme{font-weight:400;font-size:.85em;color:#685b4a;margin-left:8px}\n.et-somme.ko{color:#b3261e}\n.et-ligne{display:flex;gap:12px;align-items:flex-start;border-top:1px solid #eee3d2;padding:8px 0}\n.et-l-g{flex:1;min-width:0}\n.et-l-d{width:110px;flex:none}\n.et-pts{width:90px;font-size:1em;padding:4px 6px}\n.et-modif{display:grid;grid-template-columns:28px minmax(0,1fr) minmax(0,1fr) minmax(0,1.3fr) 90px;gap:8px;align-items:center;padding:4px 0;border-top:1px solid #eee3d2}\n.et-modif-t{border-top:none;font-size:.85em;color:#685b4a}\n.et-texte{font-size:1em;padding:4px 6px;min-width:0}\n/* [C20-nuit N2, E3] la bande d'une étude : l'arrêt de la question (les lignes de la réponse, chacune sous sa photo), la comparaison de la réécriture, le bloc d'etude_dugain à droite */\n.et-bq-titre{color:#2f5a1f}.et-bq-note{font:600 15px system-ui,sans-serif;color:#4a6b38;margin-left:10px}\n.et-bq-lignes{display:flex;flex-direction:column;gap:2px;padding:8px 14px;max-height:none}\n.et-bq-l{display:flex;flex-direction:column;gap:0;border-left:4px solid #739a5c;padding-left:8px}\n.et-bq-photo{display:block;width:100%;border-radius:4px;background:#fffdf8}\n.et-bq-t{font:17px/1.35 Georgia,serif;color:#2b2520;padding:1px 0 6px}\n.et-bq-f{background:#fee2e2;color:#9b1c1c;box-shadow:inset 0 -2px 0 #c53030}\n.et-bq-vide{margin:6px 0;color:#7a6a55;font-style:italic}\n.et-re{padding:8px 14px}.et-re-h{font:600 13px system-ui;color:#5a4a32;margin:6px 0 2px}.et-re-h small{font-weight:400;color:#7a6a55}\n.et-re-a,.et-re-e{font:17px/1.6 Georgia,serif;background:#fffdf8;border:1px solid #e3d8c6;border-radius:6px;padding:6px 10px}\n.et-re-t{cursor:pointer;border-radius:3px}.et-re-modif{background:#dbeafe;color:#1e3a8a}.et-re-err{background:#fee2e2;color:#9b1c1c;text-decoration:line-through}.et-re-trop{background:#fde68a;color:#7c2d12;text-decoration:line-through}\n.rc-bande-d .et-q-li small{color:#4a6b38}\n.et-bq-hors{color:#b3a68f}\n.et-comp{margin:4px 0 8px;color:#4a3c2a}.et-texte-support{margin:14px 0}.et-texte-support pre{white-space:pre-wrap;font:14px/1.5 Georgia,serif;background:#fffdf8;border:1px solid #e3d8c6;border-radius:6px;padding:8px 12px}\n.rc-bande-d.et-bande #rcBandeListe{max-height:22vh;overflow:auto}   /* [N2] une étude : la liste des arrêts, courte, laisse voir le bloc de la question */\n/* [N3, 74 à 78] la rangée : à vérifier, pas de réponse, réponse vide, hors de l'ordre ; une question numérotée deux fois */\n.et-num-b[data-etat=averifier]{border:1.5px dashed #d08a2c;background:#fff8ec;color:#9a5b12;font-weight:400}\n.et-num-b[data-etat=sansrep]{border:1px solid #d6cdbd;background:#f3efe8;color:#9b8f7c;font-weight:400;text-decoration:line-through}\n.et-num-b[data-etat=repvide]{border:1.5px solid #c53030;color:#9b1c1c;background:#fff5f5}\n.et-num-b[data-etat=horsordre]{border:1.5px dashed #c53030;color:#9b1c1c}\n.et-double{margin-left:14px;white-space:nowrap;color:#9b1c1c;font-weight:600;cursor:help}\n"; (document.head || document.documentElement).appendChild(s); })();

/* ═══ [C20-étude PA, 1.5.0-RU] LE FICHIER D'AUTOCORRECTION DE L'ÉLÈVE (mandat du 30/12/2026 et son complément 1 ; cadrage `CADRAGE-AUTOCORRECTION-ETUDE-15-12.md`)
   Ce que ça change pour la classe : Paul a corrigé les études ; « 📨 Fichiers École Directe » donne à chaque élève son fichier d'autocorrection (la maquette validée
   le 29/12, fabriquée par l'appli avec la copie réelle). L'IA ne sert qu'à l'injection : la notion de chaque faute, les trois versions d'une construction, les exercices.
   LES DONNÉES ET LEUR PROPRIÉTAIRE
   - la banque des questions d'aide : `banque-questions.json`, à côté de la page (fabriquée au sas par `fabriquer-banque-prod.py`) ; lue par paBanque, et seulement elle ;
   - le corrigé d'une question : dans la question du sujet (la trame : config/etude/questions/<n>/corrige), écrit par la case « Corrigé » de « Préparer le sujet » ou par
     l'import des corrigés ; lu par paDonnees ; il ne paraît chez l'élève que si sa question est validée ;
   - le parcours d'une copie : avec la copie de classe (copies/<classe>/<élève>/scan/etude/parcours), écrit par l'import (paImporter, ruEcrireCopie), lu par paParcours. ═══ */
var PA = { banque: null };
const PA_BANQUE_FICHIER = "banque-questions.json", PA_BANQUE_FORMAT = "mjpc-banque-questions/1", PA_DELAI = 20000;
/* un fichier posé à côté de la page, lu avec « ?v= » et une limite de temps ; un échec porte sa raison en clair (jamais de silence) */
function paLireACote(nom, json) {
  const ctl = typeof AbortController === "function" ? new AbortController() : null, t = setTimeout(() => { if (ctl) ctl.abort(); }, PA_DELAI);
  return fetch(nom + "?v=" + encodeURIComponent(ET.version || ""), ctl ? { signal: ctl.signal, cache: "no-store" } : { cache: "no-store" }).then(r => { if (!r.ok) throw new Error("le site répond " + r.status); return r.text(); })
    .then(x => { clearTimeout(t); if (!json) return x; try { return JSON.parse(x); } catch (e) { throw new Error("son contenu ne se lit pas (" + String(e.message).slice(0, 80) + ")"); } },
      e => { clearTimeout(t); throw new Error(e && e.name === "AbortError" ? "pas de réponse en " + (PA_DELAI / 1000) + " secondes" : e && /répond \d/.test(e.message) ? e.message : "le fichier ne se lit pas (" + String((e && e.message) || e).slice(0, 80) + ")"); });
}
/* la banque : ses questions à plat, ses règles ; une lecture réussie est gardée pour la page, un échec ne l'est jamais (le prochain geste relit) */
function paBanque() {
  if (PA.banque) return Promise.resolve(PA.banque);
  const dire = r => new Error("La banque des questions d’aide (" + PA_BANQUE_FICHIER + ") n’a pas pu être lue : " + r + ". Recharge la page avec Ctrl + Maj + R ; si ça dure, le fichier manque à côté de la page.");
  return paLireACote(PA_BANQUE_FICHIER, true).then(o => {
    if (!o || o.format !== PA_BANQUE_FORMAT || !o.questions || typeof o.questions !== "object" || !o.regles || typeof o.regles !== "object") throw dire("ce n’est pas une banque au format « " + PA_BANQUE_FORMAT + " »");
    const Q = [].concat(...Object.keys(o.questions).map(c => etListe(o.questions[c]))).filter(x => x && typeof x.id === "string" && typeof x.notion === "string" && typeof x.q === "string" && Array.isArray(x.choix) && Number.isInteger(x.rep) && x.rep >= 0 && x.rep < x.choix.length);
    const n = [].concat(...Object.keys(o.questions).map(c => etListe(o.questions[c]))).length; if (!Q.length || Q.length !== n) throw dire((n - Q.length) + " question(s) sur " + n + " n’ont pas la forme attendue");
    const parNotion = {}; Q.forEach(x => { (parNotion[x.notion] = parNotion[x.notion] || []).push(x); });
    PA.banque = { version: String(o.version || ""), date: String(o.date || ""), questions: Q, regles: o.regles, parNotion }; return PA.banque;
  }, e => { throw dire(e.message); });
}

/* ── [complément 1, point 2 (1064)] l'injection des corrigés d'un sujet déjà créé : le prompt pour l'IA, puis l'import, vérifié avant tout changement ──
   Le fichier rendu : { "format": "mjpc-corriges-ia-1", "corriges": { "<id de la question>": "le corrigé" } }. Refusé en entier, avec sa raison, si une question est inconnue,
   si un corrigé est vide ou si un champ est en trop. Une question dont le corrigé change redevient « à valider » : un corrigé injecté n'est jamais lu par l'élève avant
   d'avoir été lu par Paul. Écritures : la liste des questions du sujet (comme une case corrigée, etPrepCase) et les validations retirées ; puis relecture au site. */
const CO_FORMAT = "mjpc-corriges-ia-1", CO_MAX = 4000;
const CO_CONSIGNE = "Tu reçois le sujet d'une étude de texte (« sujet » : le texte, dont les lignes sont numérotées, et chaque question avec son énoncé, son barème et ses critères ; une question de réécriture porte son texte d'origine et son texte attendu). Le professeur joint à ce fichier son barème corrigé : le corrigé officiel, ou le sien. Pour chaque question, écris le corrigé que l'élève lira après avoir corrigé sa copie : ce qu'il fallait répondre, en quelques phrases simples, avec les citations du texte et leurs lignes quand le barème corrigé en donne. Tu n'inventes rien : tout vient du barème corrigé du professeur. S'il n'est pas joint, ou s'il ne dit rien d'une question, demande-le au professeur avant le JSON. N'écris ni note, ni nom, ni conseil : seulement la réponse attendue. Quand le professeur te le demande, et seulement alors, rends uniquement le JSON, sans aucun texte autour et sans recopier cette consigne : {\"format\":\"" + CO_FORMAT + "\",\"corriges\":{\"identifiant de la question\":\"le corrigé de la question\"}}. Ce que l'appli vérifie, et rien d'autre : « format » vaut « " + CO_FORMAT + " » ; le fichier ne porte que « format » et « corriges » ; chaque identifiant est celui d'une question du sujet (son champ « id ») ; chaque corrigé est un texte non vide, de " + CO_MAX + " signes au plus. Une seule erreur, et le fichier entier est refusé.";
function coBoutons() {
  const tb = document.querySelector("#ruPrep .toolbar"); if (!tb || document.getElementById("coPrompt")) return;
  const z = document.createElement("span"); z.id = "coZone";
  z.innerHTML = '<span class="sep"></span><button id="coPrompt" title="Télécharge un fichier pour l’IA : le sujet (texte, questions, critères) et une consigne. Donne-le à l’IA avec ton barème corrigé : elle te rend les corrigés des questions, à importer avec le bouton d’à côté. Rien n’est écrit au site.">🤖 Corrigés : prompt pour l’IA</button> '
    + '<button id="coImporter" title="Colle ou choisis le fichier que l’IA t’a rendu : il remplit les cases « Corrigé ». L’appli vérifie tout avant de rien changer : un fichier qui porte une seule erreur est refusé en entier, avec sa raison. Une question dont le corrigé change redevient à valider.">📥 Importer les corrigés de l’IA</button>';
  tb.appendChild(z); document.getElementById("coPrompt").onclick = coPrompt; document.getElementById("coImporter").onclick = coOuvrir;
}
function coSujet() { const S = etSujetIA(), Q = etQuestions(SUJET); S.questions.forEach(q => { const o = Q.find(x => x.id === q.id); if (o && etReecriture(o)) { q.original = o.original; q.attendu = o.attendu; } }); return S; }
function coPrompt() {
  const d = new Date(), z = v => String(v).padStart(2, "0"), nom = "corriges_" + etTitreFichier() + "_" + d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()) + "_" + z(d.getHours()) + "h" + z(d.getMinutes()) + ".json";
  const o = { consigne: CO_CONSIGNE + RC_CONSIGNE_FICHIER, format: CO_FORMAT, sujet: coSujet(), fichier: nom };
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(o, null, 1)], { type: "application/json" })); a.download = nom; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  toast("Le fichier pour l’IA est téléchargé : donne-le-lui avec ton barème corrigé.");
}
/* le contrôle : la liste des raisons (vide : le fichier est bon) */
function coVerifier(o) {
  const R = [], Q = etQuestions(SUJET);
  if (!o || typeof o !== "object" || Array.isArray(o)) return ["ce n’est pas le fichier des corrigés (un objet JSON entre accolades)"];
  if (o.format !== CO_FORMAT) R.push("« format » doit être « " + CO_FORMAT + " »");
  Object.keys(o).forEach(c => { if (c !== "format" && c !== "corriges") R.push("le champ « " + c + " » est en trop : le fichier ne porte que « format » et « corriges »"); });
  const C = o.corriges; if (!C || typeof C !== "object" || Array.isArray(C) || !Object.keys(C).length) { R.push("il manque « corriges » : un corrigé par identifiant de question"); return R; }
  Object.keys(C).forEach(id => { const q = Q.find(x => x.id === id), v = C[id];
    if (!q) { R.push("la question « " + id + " » n’est pas dans le sujet"); return; }
    if (typeof v !== "string" || !v.trim()) R.push("le corrigé de la question " + q.num + " est vide");
    else if (v.trim().length > CO_MAX) R.push("le corrigé de la question " + q.num + " dépasse " + CO_MAX + " signes (" + v.trim().length + ")"); });
  return R;
}
function coOuvrir() {
  scModale('<div id="coFenetre"><h3>Importer les corrigés de l’IA</h3><p>Colle ici tout le retour de l’IA, ou choisis le fichier qu’elle t’a rendu. Rien ne change tant que le fichier entier n’est pas bon : chaque question est dans le sujet, chaque corrigé est écrit, aucun champ en trop.</p>'
    + '<textarea id="coTexte" spellcheck="false" placeholder="Colle ici le retour de l’IA" style="width:100%;min-height:180px;box-sizing:border-box;font:13px/1.45 ui-monospace,monospace" title="Le retour de l’IA, en entier : le JSON des corrigés."></textarea>'
    + '<div style="display:flex;gap:8px;align-items:center;margin:8px 0;flex-wrap:wrap"><label class="sc-btn" title="Choisir le fichier rendu par l’IA (« corrige_… .json ») : son contenu se pose dans la case.">Choisir le fichier<input id="coFichier" type="file" accept=".json,.txt,application/json,text/plain" hidden></label>'
    + '<button class="sc-btn" id="coValider" title="Vérifie le fichier entier, puis remplit les cases « Corrigé » des questions et l’enregistre au site. Un corrigé qui change remplace l’ancien, et sa question redevient à valider.">Vérifier et charger</button></div><div id="coMsg" class="ru-msg" role="status"></div></div>');
  document.getElementById("coFichier").onchange = ev => { const f = ev.target.files[0]; if (!f) return; f.text().then(t => { document.getElementById("coTexte").value = t; }); ev.target.value = ""; };
  document.getElementById("coValider").onclick = coCharger; document.getElementById("coTexte").focus();
}
function coCharger() {
  const msg = document.getElementById("coMsg"), b = document.getElementById("coValider"), dire = (ok, h) => { msg.className = "ru-msg " + (ok ? "ok" : "ko"); msg.innerHTML = h; };
  const t = String(document.getElementById("coTexte").value || "").trim().replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
  if (!t) { dire(false, "Colle d’abord le retour de l’IA, ou choisis son fichier."); return Promise.resolve(false); }
  let o; try { o = JSON.parse(t); } catch (e) { dire(false, "Rien n’a changé : je ne peux pas lire ce retour, il est incomplet ou mal fermé (" + escapeHtml(String(e.message)) + "). Demande à l’IA de le redonner en entier, sans rien autour."); return Promise.resolve(false); }
  const R = coVerifier(o); if (R.length) { dire(false, "Rien n’a changé : le fichier est refusé en entier.<ul>" + [...new Set(R)].map(x => "<li>" + escapeHtml(x) + "</li>").join("") + "</ul>"); return Promise.resolve(false); }
  const Q = etQuestions(SUJET), change = Q.filter(q => o.corriges[q.id] != null && String(q.corrige || "") !== o.corriges[q.id].trim());
  if (!change.length) { dire(true, "Rien à changer : ces corrigés sont déjà dans les cases."); return Promise.resolve(true); }
  b.disabled = true; dire(true, "Enregistrement au site…");
  change.forEach(q => { q.corrige = o.corriges[q.id].trim(); });
  const aRevalider = change.filter(q => RU_VALID[etCleQ(q.id)]), le = new Date().toISOString();
  /* l'ordre des écritures : d'abord les validations retirées (l'état sûr : à valider), ensuite les corrigés ; une panne entre les deux ne laisse jamais un corrigé non lu sous une question validée */
  return Promise.all(aRevalider.map(q => ruEcrire(["redactions", RU.id, "validations", etCleQ(q.id)], null, "une question à valider de nouveau"))).then(L => {
    if (L.some(i => i.etat !== MJPC_ISSUE.ACCEPTEE)) throw new Error("le site n’a pas enregistré les questions à valider de nouveau");
    aRevalider.forEach(q => { delete RU_VALID[etCleQ(q.id)]; });
    return ruEcrire(["redactions", RU.id, "config", "etude", "questions"], JSON.parse(JSON.stringify(Q)), "les corrigés des questions");
  }).then(i => { if (i.etat !== MJPC_ISSUE.ACCEPTEE) throw new Error("le site n’a pas enregistré les corrigés");
    SUJET.etude.questions = Q; SUJET.modifieLe = le; ruEcrire(["redactions", RU.id, "config", "modifieLe"], le, "l'heure du sujet");
    return Promise.all([ruLire(["redactions", RU.id, "config", "etude", "questions"]), ruLire(["redactions", RU.id, "validations"])]);   // la relecture : ce que le site rend, dans sa forme à lui
  }).then(([lu, val]) => { const L = etListe(lu), faux = change.filter(q => { const x = L.find(y => y && y.id === q.id); return !x || x.corrige !== q.corrige; }), restees = aRevalider.filter(q => val && val[etCleQ(q.id)]);
    if (faux.length || restees.length) throw new Error("relus au site, " + (faux.length ? faux.length + " corrigé(s) n’y sont pas" : restees.length + " question(s) y sont encore validées"));
    b.disabled = false; etPrepRendre();
    dire(true, change.length + " corrigé" + (change.length > 1 ? "s" : "") + " dans " + (change.length > 1 ? "leurs cases" : "sa case") + ", enregistré" + (change.length > 1 ? "s" : "") + " au site et relu" + (change.length > 1 ? "s" : "") + " : " + (change.length > 1 ? "questions " : "question ") + change.map(q => escapeHtml(q.num)).join(", ") + "." + (aRevalider.length ? " " + (aRevalider.length > 1 ? "Ces questions étaient validées : elles redeviennent" : "Cette question était validée : elle redevient") + " à valider (" + aRevalider.map(q => escapeHtml(q.num)).join(", ") + "). Lis " + (aRevalider.length > 1 ? "leur corrigé" : "son corrigé") + ", puis « ✓ Je valide cette question »." : " Lis-les, puis « ✓ Je valide cette question »."));
    return true;
  }).catch(e => { b.disabled = false; dire(false, "⚠ Les corrigés ne sont pas tous enregistrés : " + escapeHtml(String((e && e.message) || e)) + ". Recommence « Vérifier et charger » : rien n’est perdu, le fichier est encore dans la case."); etPrepRendre(); return false; });
}

/* ══ [C20-étude PA, 1.5.0-RU] LE PARCOURS D'UNE COPIE : ce que l'appli sait (paCopie), ce que l'IA écrit (le prompt, l'import, le contrôle), le fichier (paFichier) ══
   Suivre la donnée : la copie corrigée (ses fautes gardées, ses critères, ses points : scCorrigeDetaille, etEd, ETD) → paCopie, une seule lecture pour tout le monde →
   le prompt (paPrompt) → l'IA → l'import (paImporter : paControler, puis etE(k).parcours, écrit par ruEcrireCopie et relu au site) → paFichier (paControler de nouveau,
   contre la copie du jour : un parcours dont la copie a changé depuis ne sert plus) → le fichier de l'élève (`var D`, parcours.css, parcours-moteur.js). */
const PA_FORMAT = "mjpc-parcours-ia-1", PA_SUJET = "dnb-blanc-12-2026-monte-cristo", PA_PAGE = 1782 / 1260;   // le seul sujet que le moteur connaît (complément 1, point 8) ; le format de ses photos
const PA_LANGUE = ["dom-ortho-lex", "dom-ortho-gram", "dom-grammaire", "dom-conjugaison", "dom-lexique"];
const PA_SANS = ["I", "A"];                                         // illisible, attention graphie : rien à écrire par l'IA
const PA_EX = { qcm: [["consigne", "choix", "bon", "vert"], ["explication"]], trous: [["consigne", "morceaux", "vert"], ["explication"]], selection: [["consigne", "choix", "bons", "vert"], ["explication"]],
  vf: [["items", "vert"], []], ligne: [["consigne", "de", "vert"], ["explication"]], cit: [["consigne", "ok", "vert"], ["depuis", "explication"]], decoupe: [["consigne", "mot", "coupes", "noms", "vert"], ["explication"]] };   // chaque forme : ses champs exigés, ses champs permis (ceux que lit parcours-moteur.js)
const PA_NOMS_DECOUPE = ["préfixe", "radical", "suffixe", "terminaison"];
/* ce que la consigne interdit à l'IA dans un « pourquoi » (controler-ia.py, INTERDIT) : chaque mot, et le nom sous lequel le refus le dit (la raison est recollée à l'IA) */
const PA_CONSIGNE_INTERDITS = [["!", "un point d’exclamation"], ["tu dois", "« tu dois »"], ["attention", "« attention »"], ["n’oublie pas", "« n’oublie pas »"], ["n'oublie pas", "« n’oublie pas »"], ["préviens", "« préviens »"], ["professeur", "le professeur"], ["claude", "Claude"], [" ia ", "l’IA"]];
const PA_NOMMES = { regle: "la règle", theme: "le thème", bq: "les questions", qa: "la question d’aide" };
function paTxt(v) { return typeof v === "string" && !!v.trim(); }
/* la taxonomie du hub : chaque notion, son domaine, ses libellés ; un échec se dit (jamais une taxonomie vide prise pour vraie) */
function paTaxo() {
  if (PA.taxo) return Promise.resolve(PA.taxo);
  return ruLire(["taxonomie"]).then(t => { const N = {}; etListe((t || {}).domaines).forEach(d => etListe(d.familles).forEach(f => etListe(f.notions).forEach(n => { if (n && n.id) N[n.id] = { dom: d.id, actif: n.actif !== false, prof: n.libelleProf || "", eleve: n.libelleEleve || "" }; })));
    if (!Object.keys(N).length) throw new Error("elle est vide");
    PA.taxo = { version: String(((t || {}).meta || {}).version || ""), notions: N }; return PA.taxo;
  }).catch(e => { throw new Error("La taxonomie du site n’a pas pu être lue : " + String((e && e.message) || e) + ". Réessaie dans un instant."); });
}
/* les notions que l'IA peut donner : de langue, actives, avec leur règle et au moins une question dans la banque */
function paNotionRefus(n, B, T) {
  const x = T.notions[n]; if (!x) return "la notion « " + n + " » n’existe pas"; if (!x.actif) return "la notion « " + n + " » n’est pas active";
  if (!PA_LANGUE.includes(x.dom)) return "la notion « " + n + " » n’est pas une notion de langue"; if (!paTxt(B.regles[n])) return "la notion « " + n + " » n’a pas de règle dans la banque";
  if (!(B.parNotion[n] || []).length) return "la notion « " + n + " » n’a pas de question dans la banque"; return "";
}
function paNotionsPermises(B, T) { return Object.keys(T.notions).filter(n => !paNotionRefus(n, B, T)).sort().map(n => ({ id: n, libelle: T.notions[n].prof })); }
/* le sujet que le moteur connaît : ses questions sont celles du sujet prêt du devoir commun des 3e ; ce que le moteur porte en dur se vérifie ici */
function paSujetConnu() {
  const P = ET_SUJETS_PRETS.find(s => s.id === PA_SUJET), Q = etQuestions(SUJET), non = "Le fichier d’autocorrection ne connaît pas encore ce sujet.";
  if (!P || Q.map(q => q.id).join(" ") !== P.questions.map(q => q.id).join(" ")) return non;
  if (!Q.some(q => q.id === "Q6") || Q.filter(etReecriture).map(q => q.id).join() !== "Q10" || !etListe(P.images).some(x => etListe(x.questions).includes("Q6")) || !Object.keys(paLignesTexte()).length) return non;
  return "";
}
function paLignesTexte() { const L = {}; String(etTexteSupport() || "").split("\n").forEach(l => { const m = /^(\d+) (.*)$/.exec(l); if (m) L[+m[1]] = m[2]; }); return L; }
function paMotsLigne(t) { return String(t || "").match(/[\wÀ-ÿœŒ]+/g) || []; }   // les mots cliquables d'une ligne du texte, comme parcours-moteur.js les compte
/* l'image de la question 6, rangée avec le sujet prêt : lue une fois, gardée pour la page ; un échec se dit */
function paImage() {
  if (PA.image) return Promise.resolve(PA.image);
  const P = ET_SUJETS_PRETS.find(s => s.id === PA_SUJET), x = P && P.dossier && etListe(P.images).find(i => etListe(i.questions).includes("Q6")), non = new Error("L’image du sujet (question 6) n’a pas pu être lue à côté de la page. Recharge la page avec Ctrl + Maj + R.");
  if (!x || !/^[A-Za-z0-9_.-]+$/.test(String(x.fichier || ""))) return Promise.reject(non);
  return etImageLire({ fichier: x.fichier, legende: String(x.legende || ""), adresse: "sujets/" + P.dossier + "/" + x.fichier }).then(r => { if (!r) throw non; return scBlobUrl(r.blob).then(src => { PA.image = { src, alt: r.legende }; return PA.image; }); });
}
/* tout ce qu'il faut lire avant de parler du parcours : la banque, la taxonomie ; rend { B, T } ou rejette avec la raison en clair */
function paLire() { return Promise.all([paBanque(), paTaxo()]).then(([B, T]) => ({ B, T })); }

/* ── la copie, telle que l'appli la connaît : une seule lecture pour le prompt, le contrôle et le fichier ──
   Chaque question : sa réponse (ses lignes, chaque faute gardée à sa place), ses fautes dans l'ordre, ses critères, ses points, ses bandes de photo.
   Une faute a une identité stable : sa ligne et son rang sur la ligne. Une réponse commune à deux questions appartient à la première : la seconde la montre sans ses fautes
   (elles comptent une fois, comme etLangueQ). Une ligne coupée en deux donne sa moitié à chaque question. « bloque » : ce qui empêche le fichier, en clair. */
/* [complément 2, point 2] une faute de ligature (« oe » pour « œ ») gardée avant la 1.4.33 : la bande ne s'y arrête plus (rcEcarts), mais sa marque est au site et l'appli la compte
   (etLangueQ). Le fichier la montre à sa place sur la ligne et la fait corriger comme une faute d'orthographe. La place : les rangs de mots de sa clé (« de-a/… »), vérifiés
   contre le texte de la ligne ; une marque dont les mots ne sont plus là n'est pas posée (la garde du compte des fautes le dira). */
function paAvecLigatures(segs, txt, ML) {
  if (!ML.length) return segs; const P = rcPosMots(txt); let S = segs;
  ML.forEach(m => { const c = String(m.bande.cle || ""), de = +(c.split("-")[0]), a = +((c.split("-")[1] || "").split("/")[0]);
    if (!(Number.isInteger(de) && Number.isInteger(a) && a > de && P[de] && P[a - 1])) return; const c0 = P[de][0], c1 = P[a - 1][1];
    if (rcRecoller(txt.slice(c0, c1)) !== rcRecoller(m.bande.eleve || "")) return;
    const code = typeof rcCodeMarque === "function" ? rcCodeMarque(m) : null, out = []; let pos = 0, fait = false;
    S.forEach(sg => { const lg = (sg.x != null ? sg.x : sg.e || "").length, z = pos + lg;
      if (!fait && sg.x != null && c0 >= pos && c1 <= z) { if (c0 > pos) out.push({ x: sg.x.slice(0, c0 - pos) }); out.push({ e: txt.slice(c0, c1), c: m.bande.corrige, t: RC_TYPES[code] ? code : "L" }); if (c1 < z) out.push({ x: sg.x.slice(c1 - pos) }); fait = true; }
      else out.push(sg); pos = z; });
    S = out; });
  return S;
}
function paCopie(k) {
  const Dc = etDecoupe(k), ed = etEd(k, Dc), CD = scCorrigeDetaille(k) || [], L = rcLignesEcrites(k), T = scTypesEleve(), ps = scPagesDe(k), s = scCopie(k), bloque = [];
  const rang = {}; L.forEach((x, i) => { rang[x.id] = i; });
  const M = Object.values(s.marques || {}).filter(m => m && m.forme === "faute" && m.bande);
  const pourquoi = (id, faux, bonne) => { const m = M.find(y => y.bande.ligne === id && y.bande.pourquoi && y.bande.pourquoi.e && rcRecoller(y.bande.eleve || "") === rcRecoller(faux) && rcRecoller(y.bande.corrige || "") === rcRecoller(bonne)); return m ? String(m.bande.pourquoi.e) : ""; };
  const ctx = etContexteBloc(ed), QB = ctx.questions, VA = etValo(k), VG = ETD.avec(ctx, () => ETD.total()).valoParQ;   /* [1.6.0] VG : la valorisation vraiment gagnée, question par question (la seule fonction de note) */
  const questions = QB.map(q => {
    const base = Dc.aussiDe[q.id] || q.id, commune = !!Dc.aussiDe[q.id], Lq = etLignesQ(k, q.id, Dc), fautes = [], paras = [], parPage = {}, reps = [], repsCorr = [];
    Lq.forEach(x => { const i = rang[x.id], txt = x.l.texte || "", segs = paAvecLigatures(CD[i] || [{ x: txt }], txt, M.filter(m => m.bande.ligne === x.id && rcFauteDeLigature(m))), S = Dc.segs.filter(y => y.id === x.id);
      let de = 0, a = Infinity; if (S.length === 2) { if (S[0].q === base && S[1].q !== base) a = S[1].de; else if (S[1].q === base && S[0].q !== base) de = S[1].de; }
      let pos = 0, nf = 0, h = "", ecrit = "", corr = "";   /* [1.6.0] ecrit : la réponse telle que l'élève l'a écrite ; corr : la même avec les corrections de Paul (le contrôle du passage d'une valorisation) */
      segs.forEach(sg => { if (sg.x != null) { const z = pos + sg.x.length, u = Math.max(pos, de), v = Math.min(z, a); if (v > u) { h += escapeHtml(sg.x.slice(u - pos, v - pos)); ecrit += sg.x.slice(u - pos, v - pos); corr += sg.x.slice(u - pos, v - pos); } pos = z; return; }
        const e0 = sg.e || "", ici = pos >= de && pos < a, n = nf++; pos += e0.length; if (!ici) return;
        ecrit += e0; corr += sg.c ? sg.c : (sg.t === "X" || sg.t === "P" ? "" : e0);   // un mot ou un signe en trop disparaît de la réponse corrigée ; une faute sans bonne forme y reste telle quelle
        if (commune) { h += escapeHtml(e0); return; }
        const t = sg.t && T[sg.t] ? sg.t : null, st = T[t] || T._, f = { id: x.id + "~" + n, type: t, lib: t ? st.libelle || "" : "", faux: e0 || "∧", bonne: sg.c || "", n: i + 1 };
        if (!/^[A-Za-z0-9_~-]+$/.test(f.id)) bloque.push("la ligne " + f.n + " a une identité que le site ne peut pas ranger (« " + x.id + " »)");
        if (!t) bloque.push("question " + q.num + ", ligne " + f.n + " : la marque posée sur « " + f.faux + " » n’a pas sa lettre ; donne-lui sa lettre dans la bande");
        if (t && RC_TYPES_POURQUOI.includes(t)) { const p = pourquoi(x.id, e0, sg.c || ""); if (p) f.pourquoi = p; }
        h += '<span class="et-f" data-k="' + fautes.length + '" style="border-bottom-color:' + st.couleur + '" title="' + escapeAttr(st.libelle || "") + '">' + escapeHtml(f.faux) + "</span>" + (f.bonne ? ' <span class="et-c" style="color:' + st.couleur + '">' + escapeHtml(f.bonne) + "</span>" : "");
        fautes.push(f); });
      paras.push(h); reps.push(ecrit); repsCorr.push(corr);
      const pg = ps.findIndex(p => p.id === x.pid), y = [x.l.y0, x.l.y1].filter(v => typeof v === "number" && isFinite(v)); if (pg >= 0 && y.length) { const b = parPage[pg] = parPage[pg] || [Infinity, -Infinity]; b[0] = Math.min(b[0], ...y); b[1] = Math.max(b[1], ...y); } });
    const crit = q.criteres.map(c => { const ok = (ed.criteres || {})[c.id] !== false, part = ok && (ed.criteresPartiels || {})[c.id];
      return { id: c.id, t: (c.labelTu || c.label) + (part ? " (mais en partie seulement" + (part.manque ? " — " + part.manque : "") + ")" : ""), ok, pts: part ? Math.max(0, c.pts - 0.25) : c.pts }; });
    const err = (q.erreurs || []).filter(e => (ed.erreurs || {})[e.id]).map(e => ({ t: e.labelTu || e.label, pts: e.pts })).concat(etListe((ed.ajustementsLibres || {})[q.id]).map(a => ({ t: a.label || "(ajustement)", pts: a.pts || 0 })));
    const valide = typeof RU_VALID === "object" && RU_VALID && !!RU_VALID[etCleQ(q.id)];
    /* [complément 2, point 3] le cas du diagnostic (buildDiagnosticHtml, renderQ) : la somme des critères acquis dépasse le barème ; l'élève lit alors pourquoi son total est ramené au maximum */
    const depasse = !ed.nonRedigee[q.id] && crit.filter(c => c.ok).reduce((n, c) => n + c.pts, 0) > q.bareme + 0.001;
    const vq = VA[q.id] || {}, vp = VG[q.id] || 0, via = vq.ia && typeof vq.ia === "object" ? vq.ia : null;   /* [1.6.0] la valorisation donnée par Paul à cette question (avec le passage et la raison de l'IA, quand elle vient d'une proposition) */
    return { id: q.id, num: q.num, section: q.section, enonce: q.enonce, paras, fautes, crit, err, nr: !!ed.nonRedigee[q.id], vide: !Lq.length, pts: ETD.avec(ctx, () => ETD.score(q)), bareme: q.bareme, depasse,
      rep: reps.join(" ").replace(/\s+/g, " ").trim(), repCorr: repsCorr.join(" ").replace(/\s+/g, " ").trim(), valo: vp > 0 ? Object.assign({ pts: vp }, via && paTxt(via.passage) && paTxt(via.demontre) ? { passage: via.passage, demontre: via.demontre } : {}) : null,
      corrige: valide && paTxt(q.corrige) ? q.corrige.trim() : "", comm: typeof ed.comm[q.id] === "string" ? ed.comm[q.id].trim() : "",
      bandes: Object.keys(parPage).map(Number).sort((u, v) => u - v).map(p => [p, Math.max(0.06, parPage[p][0] - 0.027), Math.min(1, parPage[p][1] + 0.013)]) };   // les marges de la maquette validée (fabriquer.py)
  });
  const tot = ETD.avec(ctx, () => ({ t: ETD.total(), ll: ETD.ll() })), nF = questions.reduce((n, q) => n + q.fautes.length, 0), brut = questions.reduce((n, q) => n + q.pts, 0);
  /* les gardes : le fichier ne doit jamais dire autre chose que l'appli (la note, le nombre de fautes du cadre « Maîtrise de la langue ») */
  if (nF !== tot.ll.langue) bloque.push("le compte de ses fautes ne tombe pas juste : " + nF + " dans ses réponses, " + tot.ll.langue + " comptées par l’appli");
  /* [1.6.0] la garde de la note : ses questions, plus sa valorisation, moins son malus, bornée au total du sujet, c'est la note de l'appli avant le plafond de la langue, dans chacun des deux modes */
  { const vTot = questions.reduce((n, q) => n + (q.valo ? q.valo.pts : 0), 0), de = m => Math.round(Math.min(ctx.total, Math.max(0, brut + vTot - m)) * 100) / 100;
    if (Math.abs(vTot - tot.t.valo) > 1e-9) bloque.push("sa valorisation ne tombe pas juste : " + etPts(vTot) + " par ses questions, " + etPts(tot.t.valo) + " pour l’appli");
    [["brevet", "en brevet strict"], ["cc", "en contrôle continu"]].forEach(([m, dit]) => { if (Math.abs(de(tot.t[m].malus) - tot.t[m].total) > 1e-9) bloque.push("sa note ne tombe pas juste " + dit + " : " + etPts(de(tot.t[m].malus)) + " par ses questions, " + etPts(tot.t[m].total) + " pour l’appli"); });
    if (Math.abs(tot.t.finale - tot.t[tot.t.mode].finale) > 1e-9) bloque.push("sa note ne tombe pas juste : " + etPts(tot.t.finale) + " pour l’appli, " + etPts(tot.t[tot.t.mode].finale) + " dans le mode du sujet"); }
  if (ps.some(p => !(p.w > 0 && p.h > 0) || Math.abs(p.h / p.w - PA_PAGE) > 0.03)) bloque.push("une photo de la copie n’a pas le format d’une feuille A4 droite");
  return { k, id: (state.copies[k] || {}).id || null, questions, malus: tot.t.malus, nbNR: tot.t.nbNR, finale: tot.t.finale, lisibilite: tot.ll.lisi, total: ctx.total, plafondLangue: ctx.plafondLangue, bloque: [...new Set(bloque)],
    mode: tot.t.mode, notes: { mode: tot.t.mode, brut: tot.t.brut, valo: tot.t.valo, nbNR: tot.t.nbNR, signalements: tot.ll.total, brevet: tot.t.brevet, cc: tot.t.cc, finale: tot.t.finale }, nonRedigees: ctx.nonRedigees };   /* [1.6.0] les deux notes, telles que la seule fonction de note les rend */
}
/* la question où il manque des points : elle seule porte des exercices */
function paIncomplete(q) { return q.pts < q.bareme - 1e-9; }
/* la faute pour laquelle l'IA n'écrit rien : illisible, attention graphie, ou sans bonne forme (hors mot ou signe en trop) : l'élève la réécrit lisiblement */
function paSansForme(f) { return PA_SANS.includes(f.type) || (!paTxt(f.bonne) && f.type !== "X" && f.type !== "P"); }
function paTroisVersions(f) { return RC_TYPES_POURQUOI.includes(f.type) && !paSansForme(f); }

/* ── le contrôle : TOUTES les règles de controler-ia.py (863 à 866, 918), plus celles du complément 1 (points 5 à 7). Une seule raison, et la copie entière est refusée.
   c : ce que l'IA rend pour la copie { fautes: { <identité de la faute>: { notion } | { choix, e } }, exercices: { <question>: [ … ] } } ; C : paCopie ; X : { B, T }.
   Rend la liste des raisons, chacune une phrase (vide : la copie est acceptée). ── */
function paPhrases(t) { const s = String(t).replace(/«[^»]*»/g, "«»"); return { nb: s.trim().split(/(?<=[.?])\s+/).filter(Boolean).length, sans: s }; }
function paControler(c, C, X) {
  const R = [], non = (ou, quoi) => R.push(ou + " : " + quoi), LT = paLignesTexte();
  if (!c || typeof c !== "object" || Array.isArray(c)) return ["la copie : ce n’est pas un objet { fautes, exercices }"];
  Object.keys(c).forEach(ch => { if (ch !== "fautes" && ch !== "exercices") non("la copie", "champ inconnu « " + ch + " » : une copie ne porte que « fautes » et « exercices »"); });
  const F = c.fautes == null ? {} : c.fautes, E = c.exercices == null ? {} : c.exercices, connues = {};
  if (typeof F !== "object" || Array.isArray(F)) { non("la copie", "« fautes » doit être un objet : une entrée par identité de faute"); return R; }
  if (typeof E !== "object" || Array.isArray(E)) { non("la copie", "« exercices » doit être un objet : une liste par question"); return R; }
  C.questions.forEach(q => q.fautes.forEach((f, k) => { connues[f.id] = 1;
    const ou = q.id + ", faute " + (k + 1) + " (« " + String(f.faux).slice(0, 40) + " »)", r = F[f.id];
    if (r != null && (typeof r !== "object" || Array.isArray(r))) { non(ou, "la faute n’est pas un objet"); return; }
    const o = r || {};
    Object.keys(o).forEach(ch => { if (PA_NOMMES[ch]) non(ou, "l’IA n’écrit plus " + PA_NOMMES[ch] + " : l’appli la prend dans la banque, il suffit du numéro de la notion"); else if (!["notion", "choix", "e"].includes(ch)) non(ou, "champ inconnu « " + ch + " »"); });
    if (paSansForme(f)) { if (o.notion != null || o.choix != null || paTxt(o.e)) non(ou, "cette faute n’a pas de bonne forme : l’IA n’écrit rien pour elle (l’élève la réécrit lisiblement)"); return; }
    if (paTroisVersions(f)) {
      if (o.notion != null) non(ou, "une construction, un mot impropre ou une répétition ne porte jamais de numéro de notion : toujours ses trois versions et son pourquoi");
      const ch = o.choix;
      if (!(Array.isArray(ch) && ch.length === 3 && ch.every(paTxt) && new Set(ch).size === 3)) non(ou, "il faut trois versions, toutes différentes");
      else { if (f.bonne && ch[0].indexOf(f.bonne) < 0) non(ou, "la première version doit contenir la bonne forme « " + f.bonne + " »");
        if (f.faux && f.faux !== "∧" && ch[1].indexOf(f.faux) < 0) non(ou, "la deuxième version doit être celle de l’élève, avec « " + f.faux + " »"); }
      const e = o.e;
      if (!paTxt(e)) non(ou, "il manque la phrase du pourquoi");
      else { const p = paPhrases(e); if (p.nb > 2 || !e.trim().endsWith(".")) non(ou, "le pourquoi tient en deux phrases au plus, finies par un point");
        if (e.length > 280) non(ou, "le pourquoi dépasse 280 signes");
        PA_CONSIGNE_INTERDITS.forEach(([mot, nom]) => { if ((" " + p.sans.toLowerCase() + " ").indexOf(mot) >= 0) non(ou, "le pourquoi contient " + nom); }); }
      return; }
    if (o.choix != null) non(ou, "seules une construction, un mot impropre et une répétition portent trois versions");
    if (paTxt(o.e)) non(ou, "pas de phrase de l’IA pour cette faute : la règle vient de la banque");
    if (o.notion == null) non(ou, "il manque le numéro de la notion : toute faute de langue en a une (Paul, 918)");
    else if (typeof o.notion !== "string") non(ou, "le numéro de la notion doit être un texte");
    else { const m = paNotionRefus(o.notion, X.B, X.T); if (m) non(ou, m); }
  }));
  Object.keys(F).forEach(id => { if (!connues[id]) non("la copie", "la faute « " + id + " » n’est pas une faute de cette copie"); });
  const parId = {}; C.questions.forEach(q => { parId[q.id] = q; });
  Object.keys(E).forEach(qid => { if (!parId[qid]) non("la copie", "les exercices de « " + qid + " » : cette question n’est pas dans le sujet"); });
  C.questions.forEach(q => { const L = E[q.id], ou0 = "question " + q.num;
    if (L == null) { if (paIncomplete(q)) non(ou0, "il manque ses exercices : il lui manque des points (" + etPts(q.pts) + " sur " + etPts(q.bareme) + "), il faut au moins un exercice"); return; }
    if (!Array.isArray(L)) { non(ou0, "ses exercices doivent être une liste"); return; }
    if (!paIncomplete(q)) { non(ou0, "elle a tous ses points (" + etPts(q.pts) + " sur " + etPts(q.bareme) + ") : pas d’exercice sur une question réussie"); return; }
    if (!L.length) non(ou0, "il faut au moins un exercice : il lui manque des points");
    L.forEach((x, i) => { const ou = ou0 + ", exercice " + (i + 1);
      if (!x || typeof x !== "object" || Array.isArray(x)) { non(ou, "l’exercice n’est pas un objet"); return; }
      const P = PA_EX[x.type]; if (!P) { non(ou, "forme inconnue « " + x.type + " » : les formes permises sont " + Object.keys(PA_EX).join(", ") + " ; l’élève ne rédige jamais"); return; }
      P[0].forEach(ch => { if (x[ch] == null) non(ou, "il manque « " + ch + " »"); });
      Object.keys(x).forEach(ch => { if (ch !== "type" && !P[0].includes(ch) && !P[1].includes(ch)) non(ou, "champ en trop « " + ch + " »"); });
      if (P[0].some(ch => x[ch] == null)) return;
      if (!paTxt(x.vert)) non(ou, "il manque sa phrase « écris en vert » (« vert », un texte)");
      if ("consigne" in x && !paTxt(x.consigne)) non(ou, "« consigne » doit être un texte");
      if (x.explication != null && typeof x.explication !== "string") non(ou, "« explication » doit être un texte");
      const liste = (v, min) => Array.isArray(v) && v.length >= min && v.every(paTxt) && new Set(v).size === v.length, rg = (v, n) => Number.isInteger(v) && v >= 0 && v < n;
      if (x.type === "qcm") { if (!liste(x.choix, 2)) non(ou, "« choix » : au moins deux réponses, toutes différentes"); else if (!rg(x.bon, x.choix.length)) non(ou, "« bon » doit être le rang de la bonne réponse dans « choix » (0 pour la première)"); }
      if (x.type === "selection") { if (!liste(x.choix, 2)) non(ou, "« choix » : au moins deux réponses, toutes différentes"); else if (!(Array.isArray(x.bons) && x.bons.length >= 1 && x.bons.every(j => rg(j, x.choix.length)) && new Set(x.bons).size === x.bons.length)) non(ou, "« bons » : les rangs des bonnes réponses dans « choix », au moins un, sans doublon"); }
      if (x.type === "trous") { const m = x.morceaux; if (!(Array.isArray(m) && m.length && m.every(y => typeof y === "string" || (y && typeof y === "object" && !Array.isArray(y) && Object.keys(y).every(c2 => c2 === "choix" || c2 === "bon") && liste(y.choix, 2) && rg(y.bon, y.choix.length))))) non(ou, "« morceaux » : des textes et des trous { choix (au moins deux, différents), bon (le rang du bon) }, sans autre champ");
        else if (!m.some(y => typeof y !== "string")) non(ou, "« morceaux » : il faut au moins un trou"); }
      if (x.type === "vf") { if (!(Array.isArray(x.items) && x.items.length && x.items.every(y => y && typeof y === "object" && !Array.isArray(y) && Object.keys(y).every(c2 => c2 === "t" || c2 === "v") && paTxt(y.t) && typeof y.v === "boolean"))) non(ou, "« items » : des phrases { t (la phrase), v (true si la réponse de l’élève le fait, false sinon) }, sans autre champ"); }
      if (x.type === "ligne") { if (!(Number.isInteger(x.de) && LT[x.de] != null)) non(ou, "« de » doit être le numéro d’une ligne du texte"); }
      if (x.type === "cit") { if (!(Array.isArray(x.ok) && x.ok.length && x.ok.every(p => Array.isArray(p) && p.length === 2 && Number.isInteger(p[0]) && Number.isInteger(p[1]) && LT[p[0]] != null && p[1] >= 0 && p[1] < paMotsLigne(LT[p[0]]).length))) non(ou, "« ok » : les mots à cliquer, chacun [numéro de ligne du texte, rang du mot dans la ligne (0 pour le premier)]");
        if (x.depuis != null && !(Number.isInteger(x.depuis) && LT[x.depuis] != null)) non(ou, "« depuis » doit être le numéro d’une ligne du texte"); }
      if (x.type === "decoupe") { if (!(x.mot === "impassible" && Array.isArray(x.coupes) && x.coupes.join() === "2,6" && Array.isArray(x.noms) && x.noms.join() === "préfixe,radical,suffixe")) non(ou, "la découpe ne connaît que « impassible » : « mot » : « impassible », « coupes » : [2, 6], « noms » : [« préfixe », « radical », « suffixe »]"); }
    }); });
  return [...new Set(R)];
}
/* la demande de correction pour l'IA : les raisons, mot pour mot, et le rappel (controler-ia.py, --demande) */
function paDemande(C, raisons) {
  return "Ta correction de cette copie est refusée par l’appli. Corrige seulement ces points et renvoie la copie entière (son identité : " + (C.id || "") + ") :\n" + raisons.map(r => "- " + r).join("\n")
    + "\nRappel : pour une faute de langue, donne seulement le numéro de la notion ; l’appli écrit la règle et la question. Pour une construction, un mot impropre ou une répétition : ses trois versions et son pourquoi, jamais de notion. Des exercices seulement sur les questions où il manque des points, chacun avec sa phrase « vert ».\n";
}

/* ── l'état du parcours d'une copie, pour sa ligne dans « Fichiers École Directe » et pour le fichier ──
   { pret, raison, aEnvoyer (le prompt la prend), refus (les raisons du dernier import refusé), C } ; X : { B, T } déjà lus */
function paParcoursLu(k) { const p = (etE(k).parcours) || null; if (!p || typeof p !== "object") return null;
  const ex = {}; Object.keys(p.exercices || {}).forEach(q => { ex[q] = etListe(p.exercices[q]); }); return { le: p.le, base: p.base || {}, fautes: p.fautes || {}, exercices: ex }; }   // une liste relue du site : objet ou tableau, places vides ignorées
function paBase(C) { const o = {}; C.questions.forEach(q => q.fautes.forEach(f => { o[f.id] = [f.type || "", f.faux, f.bonne].join("|"); })); return o; }
function paEtat(k, X) {
  const P = etFichierPret(k); if (!P.ok) return { pret: false, raison: P.raison };
  const sj = paSujetConnu(); if (sj) return { pret: false, raison: sj };
  let C; try { C = paCopie(k); } catch (e) { console.warn("le parcours de la copie :", e); return { pret: false, raison: "la copie ne se lit pas (" + String((e && e.message) || e) + ")" }; }
  if (C.bloque.length) return { pret: false, raison: C.bloque.join(" ; "), C };
  const p = paParcoursLu(k), refus = etListe((etE(k).parcoursRefus || {}).raisons);
  if (!p) return { pret: false, aEnvoyer: true, refus, raison: refus.length ? "le parcours de l’IA est refusé" : "parcours pas encore importé", C };
  const base = paBase(C), change = Object.keys(base).length !== Object.keys(p.base).length || Object.keys(base).some(id => p.base[id] !== base[id]);
  const R = change ? ["ses fautes ne sont plus celles du jour de l’import"] : paControler({ fautes: p.fautes, exercices: p.exercices }, C, X);
  if (R.length) return { pret: false, aEnvoyer: true, perime: true, refus, raison: "la copie a changé depuis l’import de son parcours (" + R[0] + (R.length > 1 ? ", et " + (R.length - 1) + " autre" + (R.length > 2 ? "s" : "") : "") + ") : refais le prompt pour elle", C };
  return { pret: true, raison: "", refus, C, p };
}

/* ── C. « 🤖 Parcours : prompt pour l'IA » : les copies corrigées dont le parcours manque, a été refusé ou n'est plus à jour ; par envois de RC_PAQUET_IA copies ── */
const PA_CONSIGNE = "Tu prépares le parcours d'autocorrection d'élèves de 3e. Chaque élève recevra un fichier où il corrige seul sa copie d'étude de texte, déjà corrigée par son professeur : il retrouve ses fautes de langue une à une, puis fait des exercices sur les questions où il lui manque des points, et corrige sa copie papier en vert. Tu ne corriges rien et tu ne notes rien : la correction est faite. Tu écris seulement trois choses, et l'appli vérifie tout ; une seule erreur dans une copie, et la copie entière est refusée."
  + " Ce que tu reçois : « sujet » (le texte, dont les lignes sont numérotées, et chaque question : son énoncé, son barème, ses critères, son corrigé quand le professeur l'a validé) ; « notions » (les notions de langue permises : leur numéro « id » et leur libellé) ; « copies » : pour chaque copie, « fautes » (chaque faute de langue gardée par le professeur : son identité « id », sa question, sa ligne, la lettre de son type, le mot fautif « faux », la bonne forme « bonne », et pour une construction, un mot impropre ou une répétition le « pourquoi » déjà écrit) et « questions » (les seules questions où il manque des points : les critères gagnés, les critères manqués, le commentaire, la réponse de l'élève)."
  + " 1. POUR CHAQUE FAUTE DE LANGUE de type G, L, C, E, P, M ou X : donne le numéro de la notion permise qui dit la règle de cette faute, et rien d'autre : {\"notion\":\"numéro\"}. Tu n'écris ni règle, ni thème, ni question : l'appli les prend dans sa banque. Toute faute reçue a sa notion ; le numéro doit être un « id » de « notions »."
  + " 2. POUR CHAQUE CONSTRUCTION (B), MOT IMPROPRE (U) OU RÉPÉTITION (R) : jamais de notion. Donne « choix », trois versions du passage, toutes différentes : la première est la bonne et contient la bonne forme ; la deuxième est celle de l'élève et contient son mot fautif ; la troisième est une autre version fausse. Donne « e », le pourquoi : deux phrases au plus, finies par un point, 280 signes au plus, sans point d'exclamation, sans « tu dois », « attention », « n'oublie pas », « préviens », sans parler du professeur ni d'une IA ; il dit ce qui ne va pas dans la phrase de l'élève sans donner le mot juste. {\"choix\":[\"la bonne version\",\"la version de l'élève\",\"une autre version fausse\"],\"e\":\"Le pourquoi.\"}"
  + " 3. POUR CHAQUE QUESTION REÇUE DANS « questions » (il y manque des points) : au moins un exercice, qui aide l'élève à trouver ce qui manque à sa réponse (ses critères manqués). Aucun exercice sur une autre question. L'élève ne rédige jamais : seulement ces sept formes, avec exactement ces champs."
  + " Choix : {\"type\":\"qcm\",\"consigne\":\"la question\",\"choix\":[\"réponse\",\"réponse\"],\"bon\":0,\"explication\":\"facultatif\",\"vert\":\"…\"} (« bon » : le rang de la bonne réponse, 0 pour la première ; au moins deux réponses différentes)."
  + " Phrase à trous : {\"type\":\"trous\",\"consigne\":\"…\",\"morceaux\":[\"du texte \",{\"choix\":[\"mot\",\"mot\"],\"bon\":0},\" la suite.\"],\"explication\":\"facultatif\",\"vert\":\"…\"} (au moins un trou)."
  + " Sélection : {\"type\":\"selection\",\"consigne\":\"…\",\"choix\":[\"…\",\"…\"],\"bons\":[0,2],\"explication\":\"facultatif\",\"vert\":\"…\"} (« bons » : les rangs de toutes les bonnes réponses)."
  + " Oui / Non, « ta réponse le fait-elle ? » : {\"type\":\"vf\",\"items\":[{\"t\":\"une phrase qui dit ce qu'une réponse complète fait\",\"v\":true}],\"vert\":\"…\"} (« v » : true si la réponse de l'élève le fait, false sinon)."
  + " Numéro de ligne : {\"type\":\"ligne\",\"consigne\":\"…\",\"de\":17,\"explication\":\"facultatif\",\"vert\":\"…\"} (« de » : le numéro d'une ligne du texte)."
  + " Citation à cliquer dans le texte : {\"type\":\"cit\",\"consigne\":\"…\",\"ok\":[[20,3],[20,4]],\"depuis\":18,\"explication\":\"facultatif\",\"vert\":\"…\"} (« ok » : les mots justes, chacun [numéro de ligne, rang du mot dans la ligne, 0 pour le premier] ; un mot est une suite de lettres ou de chiffres, l'apostrophe et le trait d'union coupent ; « depuis », facultatif : la ligne où le texte s'ouvre)."
  + " Découpe du mot « impassible », seulement : {\"type\":\"decoupe\",\"consigne\":\"…\",\"mot\":\"impassible\",\"coupes\":[2,6],\"noms\":[\"préfixe\",\"radical\",\"suffixe\"],\"explication\":\"facultatif\",\"vert\":\"…\"}."
  + " Chaque exercice porte « vert » : la phrase qui dit à l'élève ce qu'il écrit en vert sur sa copie quand il a réussi. Aucun autre champ, nulle part."
  + " Quand le professeur te le demande, et seulement alors, rends uniquement le JSON, sans aucun texte autour et sans recopier cette consigne : {\"format\":\"" + PA_FORMAT + "\",\"copies\":{\"identité de la copie (son champ copie)\":{\"fautes\":{\"identité de la faute\":{\"notion\":\"…\"}},\"exercices\":{\"identifiant de la question\":[ … ]}}}}, avec toutes les copies reçues. N'écris jamais de note ni de nom.";
function paNomEnvoi(rang, total, n) { const d = new Date(), z = v => String(v).padStart(2, "0"); return ["parcours", scSlug(SUJET.titre || "Etude").slice(0, 40).replace(/-$/, ""), scSlug(RU.classe || "classe"), "envoi-" + rang + "-sur-" + total, n + "-copie" + (n > 1 ? "s" : ""), d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()), z(d.getHours()) + "h" + z(d.getMinutes())].join("_") + ".json"; }
function paSujetIA() { const S = etSujetIA(), Q = etQuestions(SUJET); S.questions.forEach(q => { const o = Q.find(x => x.id === q.id); if (!o) return; if (etReecriture(o)) { q.original = o.original; q.attendu = o.attendu; }
  if (paTxt(o.corrige) && RU_VALID[etCleQ(o.id)]) q.corrige = o.corrige.trim(); }); return S; }
function paCopieIA(C) {
  const txt = h => { const d = document.createElement("div"); d.innerHTML = h; d.querySelectorAll(".et-c").forEach(x => x.remove()); return d.textContent.replace(/\s+/g, " ").trim(); };
  return { copie: C.id,
    fautes: [].concat(...C.questions.map(q => q.fautes.filter(f => !paSansForme(f)).map(f => Object.assign({ id: f.id, question: q.id, ligne: f.n, type: f.type, faux: f.faux, bonne: f.bonne }, f.pourquoi ? { pourquoi: f.pourquoi } : {})))),
    questions: C.questions.filter(paIncomplete).map(q => Object.assign({ question: q.id, num: q.num, points: q.pts, bareme: q.bareme, criteresGagnes: q.crit.filter(c => c.ok).map(c => c.t), criteresManques: q.crit.filter(c => !c.ok).map(c => c.t).concat(q.err.map(e => e.t)) },
      q.comm ? { commentaire: q.comm } : {}, q.vide ? { sansReponse: true } : { reponse: q.paras.map(txt).join(" ") }, q.nr ? { nonRedigee: true } : {})) };
}
function paPrompt() {
  const b = document.getElementById("paPrompt"), dire = paDire; if (b) b.disabled = true;
  return paLire().then(X => {
    const L = scCopiesED().map(k => ({ k, e: paEtat(k, X) })).filter(x => x.e.aEnvoyer); if (!L.length) { dire(false, "Aucune copie à envoyer : chaque ligne dit où en est son parcours."); return 0; }
    L.forEach(x => { const c = state.copies[x.k]; if (c && !c.id) { c.id = idCopie(); if (!c.creeLe) c.creeLe = new Date().toISOString(); x.e.C.id = c.id; } }); saveState();
    const notions = paNotionsPermises(X.B, X.T), sujet = paSujetIA(), nEnv = Math.ceil(L.length / RC_PAQUET_IA);
    for (let i = 0; i < nEnv; i++) { const lot = L.slice(i * RC_PAQUET_IA, (i + 1) * RC_PAQUET_IA), nom = paNomEnvoi(i + 1, nEnv, lot.length);
      const o = { consigne: PA_CONSIGNE + RC_CONSIGNE_FICHIER, format: PA_FORMAT, sujet, notions, copies: lot.map(x => paCopieIA(x.e.C)), fichier: nom };
      setTimeout(() => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(o, null, 1)], { type: "application/json" })); a.download = nom; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }, 400 * i); }
    dire(true, L.length + " copie" + (L.length > 1 ? "s" : "") + " dans " + nEnv + " fichier" + (nEnv > 1 ? "s" : "") + " pour l’IA (" + RC_PAQUET_IA + " copies au plus par fichier), sans aucun nom. Donne " + (nEnv > 1 ? "chacun" : "le") + " à l’IA ; elle te rend « corrige_… », à importer ici."); return L.length;
  }).catch(e => { dire(false, "⚠ " + String((e && e.message) || e)); return 0; }).then(n => { const b2 = document.getElementById("paPrompt"); if (b2) b2.disabled = false; return n; });
}
/* le message de la fenêtre : il reste à l'écran (un toast s'efface) ; gardé pour le redessin de la fenêtre */
function paDire(ok, t) { PA.msg = { ok, t }; const o = document.getElementById("paMsg"); if (o) { o.className = "ru-msg " + (ok ? "ok" : "ko"); o.textContent = t; } }

/* ── D. « 📥 Importer le parcours de l'IA » : vérifié copie par copie ; une copie acceptée est écrite au site avec la copie (ruEcrireCopie : seulement ce qui change), puis relue ── */
function paImportOuvrir() {
  scModale('<div id="paImport"><h3>Importer le parcours de l’IA</h3><p>Colle ici tout le retour de l’IA, ou choisis le fichier qu’elle t’a rendu. L’appli vérifie chaque copie en entier : une copie qui porte une seule erreur est refusée, sa ligne dit pourquoi, et rien ne change pour elle.</p>'
    + '<textarea id="paTexte" spellcheck="false" placeholder="Colle ici le retour de l’IA" style="width:100%;min-width:min(760px,80vw);min-height:200px;box-sizing:border-box;font:13px/1.45 ui-monospace,monospace" title="Le retour de l’IA, en entier : le JSON du parcours."></textarea>'
    + '<div style="display:flex;gap:8px;align-items:center;margin:8px 0;flex-wrap:wrap"><label class="sc-btn" title="Choisir le fichier rendu par l’IA, ou tous ses fichiers d’un coup : ils se chargent l’un après l’autre, dans n’importe quel ordre.">Choisir un ou plusieurs fichiers<input id="paFichiers" type="file" multiple accept=".json,.txt,application/json,text/plain" hidden></label>'
    + '<button class="sc-btn" id="paValider" title="Vérifie chaque copie du retour, en entier. Une copie acceptée est enregistrée au site avec la copie, puis relue ; une copie refusée ne change pas : sa ligne dit pourquoi.">Vérifier et charger</button>'
    + '<button class="sc-btn" id="paRetour" title="Revenir à la liste des fichiers sans rien charger.">← Les fichiers</button></div><div id="paImpMsg" class="ru-msg" role="status"></div></div>', true);
  document.getElementById("paFichiers").onchange = ev => { const F = Array.from(ev.target.files || []); ev.target.value = ""; if (!F.length) return; Promise.all(F.map(f => f.text())).then(T => paImporter(T)); };
  document.getElementById("paValider").onclick = () => paImporter([document.getElementById("paTexte").value]); document.getElementById("paRetour").onclick = () => etFichiersED(); document.getElementById("paTexte").focus();
}
function paImporter(textes) {
  const msg = document.getElementById("paImpMsg"), b = document.getElementById("paValider"), dire = (ok, t) => { if (msg) { msg.className = "ru-msg " + (ok ? "ok" : "ko"); msg.textContent = t; } };
  const O = [], illisibles = [];
  textes.forEach(t0 => { const t = String(t0 || "").trim().replace(/^```(?:json)?/i, "").replace(/```$/, "").trim(); if (!t) return; try { O.push(JSON.parse(t)); } catch (e) { illisibles.push(String(e.message)); } });
  if (illisibles.length) { dire(false, "Rien n’a changé : je ne peux pas lire ce retour, il est incomplet ou mal fermé (" + illisibles[0] + "). Demande à l’IA de le redonner en entier, sans rien autour."); return Promise.resolve(null); }
  if (!O.length) { dire(false, "Colle d’abord le retour de l’IA, ou choisis son fichier."); return Promise.resolve(null); }
  const mal = O.find(o => !o || typeof o !== "object" || Array.isArray(o) || o.format !== PA_FORMAT || !o.copies || typeof o.copies !== "object" || Array.isArray(o.copies) || Object.keys(o).some(c => c !== "format" && c !== "copies"));
  if (mal) { dire(false, "Rien n’a changé : ce n’est pas un parcours de l’IA. Le fichier porte seulement « format » (« " + PA_FORMAT + " ») et « copies »" + (mal && mal.format && mal.format !== PA_FORMAT ? " ; son format est « " + String(mal.format).slice(0, 40) + " »" : "") + "."); return Promise.resolve(null); }
  if (b) b.disabled = true; dire(true, "Vérification…");
  return paLire().then(X => {
    const ids = {}; scCopiesED().forEach(k => { const id = (state.copies[k] || {}).id; if (id) ids[id] = k; });
    const recu = {}; O.forEach(o => Object.keys(o.copies).forEach(id => { recu[id] = o.copies[id]; }));
    const inconnues = Object.keys(recu).filter(id => !ids[id]), ok = [], ko = [], pasPretes = [], le = new Date().toISOString();
    Object.keys(recu).filter(id => ids[id]).forEach(id => { const k = ids[id], P = etFichierPret(k), sj = paSujetConnu(); let C = null; try { C = paCopie(k); } catch (e) { console.warn("le parcours de la copie :", e); }
      if (!P.ok || sj || !C || C.bloque.length) { pasPretes.push(k); return; }
      const R = paControler(recu[id], C, X), E = etE(k);
      if (R.length) { E.parcoursRefus = { le, raisons: R.slice(0, 40), demande: paDemande(C, R) }; ko.push(k); }
      else { E.parcours = { le, base: paBase(C), fautes: JSON.parse(JSON.stringify(recu[id].fautes || {})), exercices: JSON.parse(JSON.stringify(recu[id].exercices || {})) }; delete E.parcoursRefus; ok.push(k); } });
    const touchees = ok.concat(ko);
    return Promise.all(touchees.map(k => ruEcrireCopie(k))).then(I => { const rates = touchees.filter((k, i) => I[i].etat !== MJPC_ISSUE.ACCEPTEE);
      if (rates.length) throw new Error(rates.length + " copie" + (rates.length > 1 ? "s" : "") + " sur " + touchees.length + " : le site n’a pas enregistré. Recommence « Vérifier et charger » : le retour est encore dans la case");
      try { localStorage.setItem(ruCleSecours(), JSON.stringify(state)); } catch (e) { console.warn("la sauvegarde de secours :", e); }
      return Promise.all(ok.map(k => ruLire(ruCheminCopies().concat([k, "scan", "etude", "parcours"])))); })   // la relecture : ce que le site rend, dans sa forme à lui
      .then(lus => { const faux = ok.filter((k, i) => JSON.stringify(scFb(scCles(lus[i] || null, true))) !== JSON.stringify(scFb(scCles(etE(k).parcours, true))));
        if (faux.length) throw new Error("relu au site, le parcours de " + faux.length + " copie" + (faux.length > 1 ? "s" : "") + " n’est pas celui qui vient d’être chargé");
        const pl = (n, m) => n + " " + m + (n > 1 ? "s" : "");
        paDire(!ko.length && !inconnues.length, (ok.length ? pl(ok.length, "copie") + " acceptée" + (ok.length > 1 ? "s" : "") + ", enregistrée" + (ok.length > 1 ? "s" : "") + " au site et relue" + (ok.length > 1 ? "s" : "") + ". " : "") + (ko.length ? pl(ko.length, "copie") + " refusée" + (ko.length > 1 ? "s" : "") + " en entier : la raison est sur sa ligne, avec la demande de correction à recoller à l’IA. " : "")
          + (pasPretes.length ? pl(pasPretes.length, "copie") + " du retour laissée" + (pasPretes.length > 1 ? "s" : "") + " de côté : son fichier ne peut pas encore se faire (sa ligne dit pourquoi). " : "") + (inconnues.length ? pl(inconnues.length, "copie") + " du retour n’existe" + (inconnues.length > 1 ? "nt" : "") + " pas ici (« " + inconnues.slice(0, 2).join(" », « ") + " »). " : "") + (!touchees.length && !inconnues.length && !pasPretes.length ? "Le retour ne porte aucune copie." : ""));
        return etFichiersED(true) && { ok, ko, inconnues, pasPretes }; });
  }).catch(e => { if (b) b.disabled = false; dire(false, "⚠ " + String((e && e.message) || e) + "."); return null; });
}
function paCopierDemande(k) {
  const t = String((etE(k).parcoursRefus || {}).demande || ""); if (!t) { paDire(false, "Pas de demande de correction pour cette copie."); return Promise.resolve(false); }
  const ancien = () => { let ok = false; try { const a = document.createElement("textarea"); a.value = t; a.setAttribute("readonly", ""); a.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0"; document.body.appendChild(a); a.select(); ok = document.execCommand("copy"); document.body.removeChild(a); } catch (e) { ok = false; } return ok; };
  const fin = ok => { if (ok) paDire(true, "La demande de correction est copiée (" + t.length + " signes) : colle-la à l’IA, dans la même conversation ; elle rend la copie entière, à importer ici.");
    else { paDire(false, "Ton navigateur refuse la copie : la demande est ci-dessous, déjà sélectionnée ; copie-la (Ctrl + C)."); const z = document.getElementById("paDemande"); if (z) { z.hidden = false; z.value = t; z.focus(); z.select(); } } return ok; };
  if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) return navigator.clipboard.writeText(t).then(() => fin(true), () => fin(ancien()));
  return Promise.resolve(fin(ancien()));
}

/* ── E. le fichier d'autocorrection : la coquille du Diagnostic du jour (son style), parcours.css, `var D` construit par l'appli, parcours-moteur.js ── */
function paDonnees(k, e, X) {
  const C = e.C, p = e.p, nom = nomEleveDe(k) || k, pr = typeof prenom === "function" ? prenom(nom) : "", pris = {};
  const questions = C.questions.map(q => ({ id: q.id, num: q.num, section: q.section, enonce: q.enonce, paras: q.paras,
    fautes: q.fautes.map(f => { const o = p.fautes[f.id] || {}, r = { type: f.type, lib: f.lib, faux: f.faux, bonne: f.bonne };
      if (paTroisVersions(f)) { r.choix = etListe(o.choix); r.e = o.e; } else if (!paSansForme(f)) { r.notion = o.notion; pris[o.notion] = 1; } return r; }),
    crit: q.crit.map(c => ({ t: c.t, ok: c.ok, pts: c.pts })), err: q.err, nr: q.nr, vide: q.vide, pts: q.pts, bareme: q.bareme, depasse: q.depasse, corrige: q.corrige, comm: q.comm, bandes: q.bandes, ex: p.exercices[q.id] || [], valo: q.valo }));
  /* [1.6.0] les règles que l'élève coche à l'entrée, tirées du sujet : la réécriture (ce que coûte une transformation ratée, une erreur de copie, et jusqu'où) */
  const re = etQuestions(SUJET).find(etReecriture), bm = re ? [...new Set(re.modifs.map(m => +m.bareme || 1))] : [], ec = re ? (re.erreurCopie || {}) : {};
  const reecriture = re ? { modif: bm.length === 1 ? bm[0] : null, copie: +ec.bareme || 0.5, plafond: +ec.plafond || 2 } : null;
  const N = Object.keys(pris).sort(), regles = {}, notions = {}; N.forEach(n => { regles[n] = X.B.regles[n]; notions[n] = X.T.notions[n].eleve || X.T.notions[n].prof; });
  return { titre: SUJET.titre || "Étude de texte", classe: RU.classeNom || RU.classe || "", oeuvre: (SUJET.etude || {}).oeuvre || "", prenom: pr && pr !== nom ? pr : nom, nom: pr && pr !== nom ? nom.replace(pr, "").replace(/\s+/g, " ").trim() : "",
    lignes: paLignesTexte(), questions, total: C.total, cle: "mjpc-parcours-" + (C.id || RU.id + "-" + k), lisibilite: C.lisibilite, plafondLangue: C.plafondLangue, malus: { points: C.malus, nb: C.nbNR },
    mode: C.mode, notes: C.notes, nonRedigees: C.nonRedigees, nrBrevet: ET_NR_BREVET, valoMax: { question: ET_VALO_PAR_QUESTION, copie: ET_VALO_PAR_COPIE }, reecriture,
    banque: [].concat(...N.map(n => X.B.parNotion[n].map(x => ({ id: x.id, notion: x.notion, q: x.q, choix: x.choix, rep: x.rep })))), regles, notions };
}
/* les pages de la copie, ses fautes gardées soulignées (comme le fichier d'avant) : le moteur y découpe les bandes de chaque question et montre la copie entière à la fin */
function paPages(k) {
  const ps = scPagesDe(k), s = scCopie(k), T = scTypesEleve(), ordre = ps.map(p => p.id), M = Object.values(s.marques || {}).filter(m => m && m.forme === "faute" && ordre.indexOf(m.page) >= 0);   // [complément 2, point 2] une faute de ligature est soulignée comme les autres
  return Promise.all(ps.map(p => SC.imgs[p.id] ? scBlobUrl(SC.imgs[p.id].blob) : Promise.resolve(""))).then(srcs => { const pc = v => (v * 100).toFixed(3) + "%";
    if (srcs.some(x => !x)) throw new Error("une photo de la copie n’est pas dans ce navigateur : charge d’abord ton paquet");
    return ps.map((p, i) => '<div class="et-pg" style="aspect-ratio:' + p.w + "/" + p.h + '"><img src="' + srcs[i] + '" alt="">' + M.filter(m => m.page === p.id).map(m => { const t = T[typeof rcCodeMarque === "function" ? rcCodeMarque(m) : m.bande && m.bande.code] || T._; const ys = typeof rcSouligneY === "function" ? rcSouligneY(k, m) : null; return '<div class="et-mk" style="left:' + pc(m.x0) + ";top:" + pc(ys != null ? ys : m.y1) + ";width:" + pc(m.x1 - m.x0) + ";border-top-color:" + t.couleur + '"></div>'; }).join("") + "</div>").join(""); });
}
function paScript(t) { return String(t).replace(/<\/(script)/gi, "<\\/$1").replace(/<!--/g, "<\\!--"); }   // rien, dans un <script>, ne ferme la balise ni n'ouvre un commentaire
function paFichier(k, test) {
  return paLire().then(X => { const e = paEtat(k, X); if (!e.pret) throw new Error("Pas de fichier pour " + (typeof scQui === "function" ? scQui(k, "copie") : "cette copie") + " : " + e.raison + ".");
    return Promise.all([paPages(k), paImage(), paLireACote("parcours.css").catch(x => { throw new Error("Le style du parcours (parcours.css) n’a pas pu être lu : " + x.message + ". Recharge la page avec Ctrl + Maj + R."); }),
      paLireACote("parcours-moteur.js").catch(x => { throw new Error("Le moteur du parcours (parcours-moteur.js) n’a pas pu être lu : " + x.message + ". Recharge la page avec Ctrl + Maj + R."); })]).then(([pages, img, css, moteur]) => {
      const D = paDonnees(k, e, X), coq = ETD.diagnostic(Object.assign(etContexteBloc(etEd(k)), { questions: [], nom: "", meta: {}, hide: false, reponse: null, css: ET_FICHIER_CSS, apres: "" })), st = /<style>([\s\S]*?)<\/style>/.exec(coq);
      if (!st) throw new Error("La coquille du fichier (le diagnostic) a changé de forme : le fichier ne peut pas se faire.");
      const html = '<!DOCTYPE html>\n<html lang="fr">\n<head>\n<meta charset="UTF-8">\n<title>Ta copie, que j’ai corrigée — étude de texte</title>\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<style>' + st[1] + "</style>\n<style>\n" + css + "</style>\n</head>\n"
        + '<body><div id="app"></div><div id="pages" hidden>' + pages + '</div><img id="daumier" hidden alt="' + escapeAttr(img.alt) + '" src="' + img.src + '">'
        + "<script>\nvar D=" + paScript(JSON.stringify(D)) + ";\n</" + "script><script>\n" + paScript(moteur) + "</" + "script></body></html>";
      return { html, nom: scNomFichierED(k), D: { etude: true, pret: true, test: !!test } }; }); });
}

/* [complément 2, point 4] un bouton grisé a l'air grisé, dans les fenêtres de ce chantier (les fichiers d'une étude, l'import du parcours, l'import des corrigés) : avant, `.sc-btn`
   grisé gardait l'aspect d'un bouton actif. La fenêtre des fichiers de la rédaction n'est pas touchée. */
(function () { const s = document.createElement("style");   /* [1.6.0] le cadre « Mode de correction » de la barre de « Préparer le sujet », et sa ligne, sur toute la largeur */
  s.textContent = "#etModeZone{display:inline-flex;align-items:center;gap:8px}.et-mode{display:inline-flex;align-items:center;gap:6px;border:1.5px solid var(--gris,#ddd);border-radius:8px;padding:3px 8px;background:#fff}.et-mode-t{font-weight:600;font-size:.92em}#ruPrep .toolbar .et-mode button{min-height:32px;padding:6px 12px}#ruPrep .toolbar .et-mode button.on,#ruPrep .toolbar .et-mode button.on:hover{background:var(--bordeaux,#6b1a2a);color:#fff;border-color:var(--bordeaux,#6b1a2a)}#etModeLigne~.ru-prep{height:calc(100vh - 176px)}.et-mode-ligne{padding:7px 18px;background:#fbf6ea;border-bottom:1px solid #e2d8c2;font-size:.95em;line-height:1.4}.et-mode-etat{color:#8a5a00;font-weight:600}.pa-valo{color:#2d6a2d}";
  (document.head || document.documentElement).appendChild(s); })();
(function () { const s = document.createElement("style"), F = ["#paFenetre", "#paImport", "#coFenetre", "#vaImport"];
  s.textContent = F.map(f => f + " .sc-btn:disabled").join(",") + "{opacity:.4;cursor:not-allowed;background:#f1ece2}" + F.map(f => f + " .sc-btn:disabled:hover").join(",") + "{border-color:#c9bba4}";
  (document.head || document.documentElement).appendChild(s); })();
