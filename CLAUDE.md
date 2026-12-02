# CLAUDE.md — Cody (ex « La tortue », futur bloc `:::tortue` de PlayTP)

Maquette autonome de programmation par blocs (Blockly) pour élèves de 3e / Seconde, dans l'esprit
de la tortue Logo, pour valider l'idée **avant** l'intégration dans PlayTP (`pinkfloydFR/PlayTP`).
Validée par l'enseignant le 26/11/2026. Nommée **Cody** le 26/11/2026 ; les noms internes
(`tortue.js`, blocs `tortue_*`, clés `tortue-*`) sont gardés pour ne pas perdre les sauvegardes.

Pourquoi : activité de fin d'apprentissage des bases (logique, boucles), graphique, **auto-hébergée**.
Étudiés : Blockly Games (Apache 2.0, niveau « Tortue »), Rapid Router, Snap!, TurboWarp, Basthon,
Reeborg's World. Décision : un widget Blockly maison intégré à PlayTP, prévu pour aller vers Python.

## Fichiers

```
index.html                     accueil : choix de l'atelier, étoiles gagnées (js/accueil.js, sans Blockly)
tracage.html, manutention.html ateliers Traçage et Manutention (bouton « Menu » = lien vers l'accueil ;
                               aucun JS ni style inline : CSP de PlayTP)
vue.html                       vue 3D seule pour un second écran (js/vue-ecran.js)
tortue.css                     styles (« atelier technique », sombre par défaut / clair)
js/atelier.js                  commun : Blockly (thème, rendu « cody », surcharges), mémoire, thème,
                               version, aide, explications des blocs, verdict, étoiles, fête, indice,
                               bloc fautif, noms de variables, export PDF et espace prof
js/export-pdf.js               PDF sans bibliothèque, empreinte SHA-256
js/tortue.js                   traçage
js/manutention.js              interface commune de la manutention (kits, animation, 2D de secours)
js/manutention-moteur.js, js/tri-moteur.js, js/pivot-moteur.js
                               règles, niveaux, vérification (sans DOM : testés avec Node) ;
                               manutention-moteur.js porte aussi les niveaux « Variables » (28 à 37)
js/tri.js, js/pivot.js         blocs, géométrie, 2D, objectif, textes (KitTri, KitPivot, KitRail)
js/manutention-3d.js, js/tri-3d.js, js/pivot-3d.js
                               rendus 3D (textures dessinées dans le code)
js/commun-3d.js                commun aux rendus 3D : qualité (mode léger), fusion des pièces fixes
js/manutention-decors.js       12 fonds peints dans le code (atelier -> Mars), flous et atténués
                               (`adoucir`) ; chacun fixe la teinte du sol ; 3D seulement
js/three.min.js                three.js r128 (MIT)
js/blockly_compressed.js, js/blockly-fr.js   Blockly 13.5.0, messages français
media/, fonts/                 Blockly (sans sons) ; Luciole (licence incluse)
tests/                         voir « Tests »
docs/captures/                 images du `README.md` ; docs/superpowers/ : designs et plans ;
                               docs/essais/ : essais 3D jetables (three.js depuis Internet)
```

Hors ligne : ouvrir `index.html` (accueil), ou `python -m http.server` dans le dossier.
Dépôt **public** : n'y mettre ni adresse IP, ni nom de domaine privé, ni mot de passe.
Les solutions (`prog` des niveaux) sont dans le JS envoyé au navigateur : rien n'est secret.

## Déploiement

**Docker autonome** (`Dockerfile`, `docker-compose.yml` avec port `${PORT:-8080}`, `deploy/nginx.conf`,
`deploy/deployer.sh`) : pour qui veut héberger Cody seul ; **pas utilisé sur notre serveur**. Garder ses
fichiers servis et sa CSP identiques à ceux de cybergames.

**Notre serveur** (29/11/2026) : Cody est servi par le portail **cybergames** (dépôt privé
`pinkfloydFR/cybergames`, dont ce clone est un sous-dossier sur le serveur : `/home/docker/_BARO/cybergames/cody`), un seul conteneur nginx pour tous les jeux
de l'enseignant. Son `Dockerfile` copie `tracage.html`, `manutention.html`, `vue.html`, `tortue.css`, `js/`,
`fonts/`, `media/` et `version.txt` ; nginx les sert sous `/tracage/` et `/manutention/` (mêmes fichiers),
et renvoie `/tracage/index.html` et `/manutention/index.html` vers la page des jeux : le bouton « Menu »
(`href="index.html"`) y ramène sans changer ce dépôt. `index.html` (accueil à deux cartes) ne sert plus
qu'hors ligne. Mettre à jour : `./deploy/deployer.sh` **dans le dossier cybergames** (pull des dépôts,
`version.txt` de Cody, reconstruction). En-têtes et CSP : `deploy/nginx.conf` de cybergames.
**Nouveau fichier servi** (page, dossier) : l'ajouter au `Dockerfile` de cybergames. Les chemins doivent rester
**relatifs**. Le `localStorage` est partagé avec les autres jeux du portail (même site) : préfixer les clés.

- **Toujours à jour** : tout est servi en `Cache-Control: no-cache`. Le numéro s'affiche à côté de
  « Cody » (« v41 »). `surveillerVersion` (`atelier.js`) relit `version.txt` chaque minute : s'il change,
  « Cody » clignote (un clic recharge), et la page se recharge seule si l'onglet est caché, sinon après
  30 s sans geste, sans programme en cours, fenêtre ouverte ni second écran. Rien n'est perdu (tout est
  en `localStorage`). Sans `version.txt` (local) : rien.

## Interface (choix de l'enseignant)

- Public : préados, ados, adultes. « Atelier technique » : ardoise et blanc cassé, accent bleu pétrole,
  pas de décor enfantin. Police Luciole. Cible : PC en 1920×1080. Consignes : verbe à l'infinitif en
  majuscules (champ `verbe`), tutoiement.
- **Thème sombre par défaut** (28/11/2026) : bouton clair / sombre dans la barre (`changerTheme`, clé
  `cody-theme`, commune aux deux ateliers, à `vue.html` et à tout le portail cybergames, qui la lit aussi) ; `A.sombre` imite un MediaQueryList.
- **Accueil** du site (`index.html`, 29/11/2026) : deux cartes (Traçage, Manutention) avec dessin, phrase
  et étoiles gagnées. Le traçage s'appelait `index.html` avant (devenu `tracage.html`).
- **Barre du haut** (52 px) : « Cody » et version, bouton « Menu » (retour à l'accueil), logo Python (code, avec Copier), boutons
  **PDF**, **Prof**, thème, puis « Aide » et les niveaux (rangée au traçage ; à la manutention, un menu
  par groupe « LVL1 »… avec nom du groupe et étoiles gagnées). Sur l'accueil, aucun niveau en avant.
- **Accueil** (`#intro`, première visite : `tortue-intro-vue`, `manut-intro-vue`) : très court, car
  l'ancienne page d'aide servant d'accueil faisait peur (28/11/2026). Trois étapes (« Glisse tes ordres,
  dans l'ordre, sous le bloc gris DÉPART »), la règle du jeu en mots simples, bouton « C'est parti ! »
  (rouvre le niveau en cours). Aucune ligne coupée en 1920×1080.
- **Aide** (bouton « Aide », caché sur l'accueil ; `<dialog id="aide">` de chaque page, `A.aide`) : pour
  grands débutants (« que ma maman comprenne »), un sujet à la fois, onglets à gauche. Seuls les sujets
  utiles au niveau ouvert sont proposés (`data-blocs`, `data-variables`). Images du quotidien, blocs
  miniatures en CSS (`.mb-*`, couleurs d'`atelier.js`), « Revoir l'accueil ». Traçage : blocs, avancer et
  tourner, répéter, crayon ; manutention : blocs, caisses, préparer la machine, répéter, choisir,
  variables. **La tenir à jour quand une règle change** ; elle doit tenir en 1920×1080. Au traçage,
  c'est le **crayon** qui dessine (plus de tortue dans les textes).
- **Score en 3 étoiles** : 3 si nb de blocs ≤ `opt`, 2 si ≤ `opt + 2`, sinon 1 (`A.noter`, `A.bareme`).
  **Réussite** (`A.feter`) : étoiles, feu d'artifice, « Retenter », « Rejouer au maximum »
  (`departMaximum`), « Niveau suivant » (rien en création libre ni en cas d'échec ; Échap ferme).
- **Indice** : bouton « ? » ambre à droite du titre (`A.boutonIndice`), fenêtre au milieu de l'écran.
- Sous la scène : « Exécuter » (joue le départ affiché tant qu'il n'a pas été joué, sinon en tire un
  nouveau : variable `neuf`), « Configuration » (nouveau départ ; « Réinitialiser » au traçage),
  « Recommencer le niveau » (efface le programme après confirmation, garde les étoiles).
- Puis **pas à pas** : « Pause » / « Lecture » (un seul bouton, grisé hors exécution) et « Action
  suivante » (lance le programme en pause si rien ne tourne ; joue un bloc au traçage, une action à la
  manutention, puis surligne la suivante). Vitesse à crans 0,1× à 2× (pas plus : demande de
  l'enseignant ; `A.vitesse`, affichée à côté, retenue : `cody-vitesse`) ; 1× = 6 pas par image (traçage),
  420 ms par action. Le pas à pas joue **toujours à 0,5×**. Tests navigateur : `codyTestInstantane`.
- **Écrans peu hauts** (tablette 1280 x 800, portable 1366 x 768 ; `min-width:1001px` et `max-height:900px`,
  29/11/2026) : mise en page compacte (barre du haut sur une ligne, consigne, objectif et polices réduits), la scène prend la hauteur restante (160 px minimum), commandes sur
  une ligne, « Recommencer le niveau » abrégé (`.long`, titre au survol). Hauteur en `100dvh` (barre
  d'adresse Android). Menus de niveaux « 1 » à « 6 » (`.lvl` masqué) ;
  au traçage, menus « 1–5 », « 6–10 », « 11–13 » (`.menu-reduit`) au lieu de la rangée (`.niv-rangee`). `COMPACT` (`atelier.js`, même requête) :
  ascenseurs Blockly de 15 px (25 sur tactile) et marge de la boîte à blocs de 4 px. La tablette agrandit la
  page d'environ 18 % : tester en **1085 x 590** (bloc `max-width:1180px`). Les boutons PDF / Prof (icône + texte) ne prennent pas la largeur fixe de `.btn-icone`.
- « Ton programme » : « Supprimer les blocs grisés » (`A.boutonNettoyer`, un seul groupe d'événements,
  Ctrl+Z les rend). Manutention : colonnes 5/7, blocs à l'échelle 1/1,2 (1,1 au traçage).

## Blocs (`js/atelier.js`) — surcharges de Blockly **à revérifier à chaque mise à jour**

- Rendu `cody` = thrasos + prise femelle au fond des boucles et conditions (`drawStatementInput_`),
  « sinon » d'une branche vide centré sur sa partie (`InfoCody.getElemCenterline_`). `MetriquesCody`
  (`getPaddedContent_`) : pas de marge en haut et à gauche. Ascenseurs seulement si le programme dépasse
  (`majAscenseurs`). Poubelle centrée sous le zoom (`centrerPoubelle`). Tout est redessiné une fois
  Luciole chargée (sinon police de secours plus étroite sous Windows : texte qui déborde).
- Bloc en cours : cadre jaune + halo (`.blocklyHighlighted`). **Bloc fautif** (`A.marquerErreur`) : copie
  du contour posée par-dessus (`.contour-fautif`, sinon le bloc suivant en cache le bas), clignote 3 fois
  puis reste ; retirée au prochain essai, au changement de niveau ou dès que le programme change.
- **Explication au survol** (`A.expliquer` dans chaque fichier de blocs ; infobulle restylée, 0,4 s,
  `**mot**` en gras, une phrase par ligne avec `\n`). Boucles : « les blocs rangés DEDANS »
  (`A.TEXTE_REPETER`) : un débutant croyait que « répéter » rejouait les blocs du dessus.
- Couleurs distinctes pour répéter, tant que et si ; partie « sinon » plus foncée (`teinterSinon`,
  `manutention.js`). « DÉPART » non supprimable ; `disableOrphans` grise les blocs non accrochés.
  `A.cadrer` place le programme à 16 px du coin haut gauche. **Aucun son** (`sounds: false`, pas de
  `media/*.mp3`).
- Animations (bras, fête, bloc fautif) : « mouvements réduits » **volontairement ignoré** (souvent coupé
  dans Windows à l'insu de l'élève).

## Atelier Traçage (`js/tortue.js`)

- Blocs `tortue_*` : `depart`, `avancer`, `reculer`, `tourner` (droite/gauche, degrés), `repeter`,
  `stylo`, `couleur` (8 pastilles), `epaisseur`. Nombres en champs dans le bloc.
- 13 niveaux **classés par difficulté** : carré, carré rouge, triangle, escalier, carré bicolore,
  étoile, pointillés, triangle tricolore, escalier coloré, rosace, maison, rosace bicolore, création
  libre (`prog: null`, `opt: 0` : ni étoiles dans les menus ni barème ; consigne « Bravo, tu as fini tous
  les niveaux… », indice titré « Une idée » (`idee: true`) : des élèves prenaient l'exemple pour un but, 29/11/2026). Champs : titre, `verbe` + `texte`, indice, `depart [x, y, cap]`, `prog`
  (mini-DSL `R(n, …)`, `fd`, `rt`, `lt`, `up`, `dn`, `co`), `opt`, `blocs` (boîte à outils).
- **Pas d'eval** : `compiler()` produit des commandes (`av`, `tr`, `st`, `co`, `ep`, `hl`) ; limite 20 000.
- Repère de Python `turtle` (cap en degrés, 0 = est), toile logique 400 × 400 centrée, canevas ×2.
  Calques : fond (grille 10 / 50 pas, axes, modèle en pointillés), encre, dessus (crayon, écarts).
- **Vérification** : modèle et dessin tracés en noir (10 px) sur une toile cachée ; réussi si écart
  < 5 % des pixels du modèle (calques rouge = manque, violet = dépasse). Niveaux à couleurs
  (`couleurs: true` : 2, 5, 8, 9, 12) : ensuite un masque par couleur (écart max 8 %). Les consignes
  **nomment** les couleurs (daltonisme) ; jamais deux couleurs superposées dans un modèle. Épaisseur ignorée.
- Python : code `turtle` (en-tête `goto` / `setheading`). Mémoire : `tortue-etoiles`, `tortue-niveau`,
  `tortue-prog-<n>` (dans PlayTP : autosave). `window.tortueTest` pour les tests.

## Atelier Manutention : commun (`js/manutention.js`)

- **Noms des niveaux** (29/11/2026) : numéro du groupe + lettre, « 1A » à « 6J » (`n.code`), partout où un
  niveau est affiché (menus, en-tête, second écran, PDF, espace prof). Le rang (0 à 36) reste la clé des
  sauvegardes ; les numéros 1 à 37 de ce fichier sont ces rangs.
- **Relevé** sous la scène : une ligne, hauteur fixe ; `ajusterReleve` réduit la police si elle dépasse
  (9 px au moins ; seulement à la baisse pendant un niveau), sinon la scène sautait.
- 37 niveaux : bras (1 à 12, « Piles » et « Tapis »), centre de tri (13 à 18, « Convoyeurs »), bras
  pivotant (19 à 23, « Pivot »), pivot sur rail (24 à 27, « Pivot + rail »), variables (28 à 37, bras).
  `kit` vaut `KitBras`, `KitTri`, `KitPivot` ou `KitRail` (même interface : moteur, compiler,
  etatDepart, fixe, image, dessin2D, objectif, releve, textes) ; `machine(niv)` d'après le groupe.
- Caisses : un **numéro** et le nom de leur couleur ; numéros = ordre (de bas en haut ou d'arrivée),
  sauf au niveau 12 (numéro de sortie attendu). Vignette « Objectif » : schéma plat.
- **Départs aléatoires** (`niv.hasard(alea)`) vérifiés **en plus** des `configs` fixes (cas limites).
  Si l'échec vient d'un cas caché, il est joué **et annoncé** (« le départ a changé »). Les consignes
  disent ce qui varie : les garder cohérentes avec les bornes des tirages.
- **Initialisation obligatoire** : l'état de la machine au lancement (pince, plateaux, bras) est
  inconnu ; `verifier` contrôle toutes les positions (`reussiDepuis`) ; la position qui échoue est rejouée.
- Réussite : postes identiques à l'objectif (ordre compris), pince vide, variables contrôlées (`varsFin`)
  justes. Erreur : arrêt et bloc fautif ; 500 instructions max. `executer()` calcule la trace,
  l'interface l'anime.
- La 3D reçoit les mêmes « vues » que le 2D ; 2D de secours si WebGL échoue ou avec `?2d`.
- **Second écran** : bouton (deux moniteurs) en haut à gauche de la scène, masqué sur tablette
  (`pointer: coarse` et `hover: none`) ou si `getScreenDetails()` (autorisé) ne voit qu'un écran (`screen.isExtended` ment dans Brave). Ouvre
  `vue.html` sur l'autre écran (autorisation « gestion des fenêtres » ; sinon fenêtre à déplacer,
  1280 x 720 sous Firefox) ; vues par postMessage (`init`, `vue`), encart « Ramener la vue ici »,
  « Plein écran ». Fermer la fenêtre ramène la vue.
- Python en lecture seule. Mémoire : `manut-notes-2`, `manut-niveau`, `manut-prog-<n>`.

## Bras sur rail (niveaux 1 à 12, `manutention-moteur.js`, `manutention-3d.js`)

- Postes : entrée `E` (file), piles `1` à `3` (4 caisses), sortie `S` (6, ordre de livraison, on
  n'y reprend rien). Sur chaque tapis, 2 caisses visibles, les autres sous le capot.
- Blocs `manut_*` : aller, saisir, poser, repeter, tantque (« tant qu'il y a une caisse ici »),
  sicaisse (« s'il y a une caisse ici … sinon », proposé partout où `tantque` l'est : sans lui, les
  élèves prenaient la boucle pour une condition), si (couleur).
- Optima 4, 12, 20, **14**, 6, 6, 8, 6, 6, 10, 12, 20. Niveau 4 : solution en 12, objectif assoupli de
  2 (champ `marge`, jugé trop dur à l'essai le 27/11/2026). Niveau 10 = tri à trois couleurs (`si`
  imbriqués). Départs aléatoires aux niveaux 6, 7 et 9 à 12. Pince : 5 positions de départ.

## Centre de tri (niveaux 13 à 18, `tri-moteur.js`, `tri.js`, `tri-3d.js`)

- Entrée (file) -> plateau 1 (droit, A, attente) -> plateau 2 (droit, B) -> C. Attente = pile de 4
  sans issue ; sorties de 6. Rien n'avance sans instruction.
- **Alignement obligatoire** : une caisse ne monte que sur un plateau aligné avec son tapis
  (entrer -> plateau 1 « droit » ; rappeler -> plateau 1 « attente » ; 1 -> 2 : plateau 2 « droit »).
- La valeur interne `droit` s'affiche **« le plateau 2 »** (plateau 1) ou **« la sortie C »**
  (plateau 2), jamais « tout droit » (demande de l'enseignant). La liste des directions dépend du
  plateau choisi (`DIRECTIONS` et extension `tri_directions` dans `tri.js`).
- Initialisation : 6 combinaisons d'orientations (`POSITIONS` « d1,d2 »). Optima 5, 9, 11, 12, 12, 20 ;
  départs aléatoires partout. Une seule attente inverse un ordre sans pouvoir le rétablir : ne pas
  créer de niveau qui l'exige.

## Bras pivotant et pivot sur rail (niveaux 19 à 27, `pivot-moteur.js`, `pivot.js`, `pivot-3d.js`)

- Design : `docs/superpowers/specs/2026-11-27-bras-pivotant-design.md`. `pivot-moteur.js` fabrique deux
  machines (`fabriquer`) : `Pivot` (sur place) et `Pivot.Rail` ; un « plan » associe « cran,orientation »
  au poste atteint. `pivot-3d.js` construit les deux scènes (toiles `c-pivot`, `c-rail`).
- Rotation par **quart de tour** ; pince et caisse restent alignées avec les tapis. « Il y a une caisse
  ici » regarde du côté visé, sorties comprises : dans une boucle, revenir face à l'entrée.
- Sur place : entrée ouest, sorties N, E, S (6). 4 départs ; bloc « répéter jusqu'à être face à
  l'ouest ». Pas de capot au tapis sud (il masquerait le bras). Optima 6, 7, 10, 12, 19 (minimum prouvé
  aux 19 et 20 ; 23 : meilleure solution connue).
- Sur rail : 3 crans ; entrée à l'ouest du cran 1 ; A, B, C au nord ; D à l'est du cran 3 ; attente (4,
  on y reprend) au sud du cran 2 ; ailleurs, saisir ou poser est une erreur. 12 départs ; blocs
  `pivot_glisser`, `pivot_jusquarail` (« face à l'ouest » / « au bout ouest du rail »). La pince se
  relève au-dessus de la pile d'attente (`levee`). Optima 9, 13, 15, 24 (recherche bornée, partielle).
  Caméra limitée par la hauteur (`max(29.5, 56 / aspect)`) : gagner de la hauteur agrandit la scène.
- Niveaux 19 à 27 : pas encore validés par l'enseignant (au 27/11/2026).

## Variables (niveaux 28 à 37, groupe « Variables », LVL6 ; 27/11/2026, demande de l'enseignant)

- Même bras sur rail (`machine` = « bras »), niveaux dans `M.VARIABLES` (`manutention-moteur.js`),
  ajoutés en fin de liste par `manutention.js`. Tests : `tests/variables.test.js`.
- Une ou plusieurs variables **nommées** par niveau (`variables: ["rouges", "bleues"]`). Blocs (style
  `variable`, bleu) : `manut_mettre`, `manut_ajouter`, `manut_retirer` (de N), `manut_tantquevar` et
  `manut_sivar` (comparaison `>` `<` `=` `≠` à un nombre), `manut_tantquevar2` et `manut_sivar2` (à une
  autre variable, champ `W` ; la boîte les propose avec les deux premières variables du niveau),
  `manut_repetervar` (« répéter [variable] fois », valeur lue au début de la boucle). Liste des noms :
  champ `field_variable_cody`, limité aux variables du niveau ouvert (toutes dans un espace caché, pour
  le PDF des solutions).
- Consignes et indices : `{nom}` marque une variable, affichée en `<var class="nom-var">` (italique, gras,
  bleu des blocs variable ; `A.riche`), accolades retirées dans le PDF (demande de l'enseignant).
- Chaque cas porte `vars` (valeurs au lancement) et, si contrôlées, `varsFin` (motif d'échec
  « variables » : « compteur vaut 9 au lieu de 5 »). Sauf celles listées dans `donnees` (niveaux 28, 30,
  32, 36 : la valeur est l'énoncé, affichée dans l'objectif « Départ : … »), la valeur de départ est
  quelconque (1 à 9) : il faut l'initialiser. « Rejouer au maximum » prend aussi les plus grandes valeurs
  des variables `donnees` (niveau 28 : nombre = 3). Valeurs dans le relevé, en titre de l'écran 3D
  (`vue.variables`) et en haut du 2D.
- Niveaux (optimum), **classés par difficulté** (27/11/2026, remarque de l'enseignant : l'ancien 35 était
  bien plus facile que le 34) : 28 commande en double (10 ; « répéter nombre fois », lire une variable) ;
  29 compter les caisses (8) ; 30 la commande (6) ; 31 deux piles (10) ; 32 piles sur mesure (2 variables
  données, 12) ; 33 rouges et bleues (2 variables, 11) ; 34 contrôle qualité (une sur trois, 11) ;
  35 autant de vertes (14 ; l'ordre de la sortie interdit d'alterner sans variable) ; 36 bon de commande
  (7 ; `commande` ne doit pas changer, ce qui interdit de la décompter) ; 37 couleur majoritaire (22 ;
  `retirer` et `sivar` absents de la boîte, sinon une seule variable « écart » suffisait).
  Reclassement : `manut-variables-ordre` déplace étoiles, programmes et niveau ouvert (`manutention.js`).
  Optima = solutions écrites, non prouvés minimaux. Départs aléatoires partout. Testés par l'enseignant
  le 27/11/2026 : piles sur mesure, autant de vertes (consigne reprise : « PUIS le MÊME nombre »),
  commande en double.

## Rendu 3D : règles et performances (27/11/2026)

- Les trois rendus **recopient matières et caisses** : reporter toute retouche dans les trois fichiers.
- **Noms peints** (`marquage`, recopiée dans les trois) : numéro sur les plateaux de pile, nom du tapis sur le
  toit de chaque capot (29/11/2026) ; posés dans le monde, lisibles depuis la caméra. Aussi debout sur les murs
  des capots (`nomsCapot`) et « ATTENTE » sur la table d'attente du rail. Pas sur ce qui a déjà un dessin.
  `
` = plusieurs lignes : entrée des pivots « ENTRÉE / OUEST ». Panneaux qui répètent un nom peint :
  désactivés par `ETIQUETTES_DOUBLEES = false` (bras, tri, pivot, rail ; code gardé, essai). Gardés : SUD,
  ATTENTE, PLATEAU, plaques 1 / 2 / 3 des piles (numéro peint caché par les caisses).
- Une scène n'est créée qu'à la première ouverture d'un niveau de sa machine (`moteur(nom)`).
- `Commun3D.fusionner(racine, mobiles)` fusionne les pièces fixes (une par matière) en fin de `creer`,
  et chaque caisse. **Toute nouvelle pièce qui bouge doit être ajoutée à `mobiles`** (sinon elle est
  figée dans le décor), ses sous-groupes mobiles aussi. Pièces plates au sol : sans ombre portée.
- Animation plafonnée à 60 images/s (30 en mode léger). Mesuré : le coût venait des appels de dessin
  (~800 par image) et des 4 scènes créées au chargement, pas des ombres ni de l'anticrénelage.
- **Mode léger** : rendu sans carte graphique détecté (SwiftShader, llvmpipe…), `?leger` ou
  `localStorage["cody-3d"] = "leger"` ; `?complet` l'interdit ; bascule automatique (`alleger`, une
  fois) sous ~22 images/s. Ombres PCF 1024, 30 images/s ; résolution, anticrénelage et filtrage gardés.
  **Ne pas descendre sous la résolution de l'écran** : à ×0,7, numéros des caisses illisibles.
- **Avertissement** `#alerte-3d` si le navigateur dessine sans carte graphique (`Commun3D.sansCarte`) :
  où activer l'accélération matérielle (cas réel : option coupée dans Chrome). « Fermer » : pour l'onglet.
  La console dit pourquoi le mode léger s'active.

## Export PDF et espace prof (27/11/2026)

- **PDF de l'élève** (bouton « PDF ») : image de ses blocs (thème clair, Luciole intégrée), atelier,
  numéro et nom du niveau, consigne, barème, nombre de blocs, adresse du jeu (lien), date.
- **Espace prof** (bouton « Prof ») : mot de passe, puis niveaux à cocher par groupe ; une page par
  solution (`prog` converti en blocs par `versBlocs`, dans `tortue.js` et `manutention.js`, une règle
  par machine). Création libre : « Pas de solution ». Accès retenu pour l'onglet (« cody-prof »).
  « Visualiser » affiche dans la fenêtre les solutions des niveaux cochés (images des blocs, sans PDF).
  « Appliquer la correction du niveau N » (deux clics) remplace le programme du niveau courant par la
  solution (option `appliquer(etat)` d'`Atelier.exports`) ; grisé en création libre.
- **Mot de passe** : seule son empreinte SHA-256 est dans le code (`EMPREINTE_PROF`, `atelier.js`) ;
  **ne jamais l'écrire en clair**. Pour le changer, remplacer l'empreinte. C'est un rideau, pas un verrou.
- Rendu : `Atelier.imageBlocs` charge l'état dans un espace Blockly caché (`.export-blocs`), copie le
  calque des blocs dans un SVG autonome (styles de la page + `defs`) puis sur une toile ; `export-pdf.js`
  compose des pages A4 à 150 ppp et écrit le PDF (image compressée sans perte par `CompressionStream`).

## Tests

- `node --test tests/*.test.js` : 289 tests (bras 103, tri 44, pivot 43, rail 37, variables 62) ;
  chaque solution modèle doit réussir avec `opt` blocs (moins `marge` s'il y en a).
- `tests/navigateur-*.js` (traçage, manutention, tri, pivot, rail) : à évaluer dans la page (console) ;
  ils construisent les solutions en blocs et relèvent les verdicts. **Ils écrasent les programmes
  sauvegardés** du navigateur utilisé.

## Pistes

- Niveau 23 plus dur que le 22 (aucune information sur la caisse : la place dans le programme sert de
  mémoire) : proposé de le réduire à une alternance nord / est ou de le rendre facultatif ; sans réponse.
- Retours des élèves sur le style et la difficulté des niveaux.
- Blocs à ajouter : compteur de boucle, variables au traçage, « aller à x y », formes toutes faites ; mode texte
  (Python) pour les plus avancés ; bras et tapis orientables (idée non conçue).
- Notation : score seulement, ou lien avec une compétence (C08 Coder) ?

## Intégration prévue dans PlayTP (rien n'est commencé)

Suivre le CLAUDE.md de PlayTP (« Nouveau bloc `:::` du format ») : `app/tp_format/blocks.py` (dataclass
`Tortue`) → `parser.py` (`_BLOCS`, `_valider_ouverture`, `_fermer`) → `templates/blocs/tortue.html`
(+ `blocs/papier/`) → styles dans `base.css` **et** `pdf.css` → `docs/CONVERSION_TP.md`. Déployer
l'appli avant de publier un TP qui l'utilise.

- **CSP stricte** (`style-src 'self'`) : Blockly depuis `app/static/js/vendor/`, `Blockly.inject(…,
  {css: false})` avec sa CSS dans un fichier ; garder l'interpréteur (jamais d'eval).
- **Anti-triche** : n'envoyer que le dessin modèle (segments calculés) ou les départs et objectifs,
  **jamais `prog`** ; c'est aussi ce qui rendrait l'espace prof vraiment protégé.
- **Réponse de l'élève** : nouveau type de champ (programme en JSON, réussite, nb de blocs), autosave,
  progression du sommaire (orange / vert). **PDF** : image du dessin final (comme `:::capture`).
- **Accessibilité** : Luciole, cibles ≥ 2,75 rem, couleurs dans les trois thèmes de `theme.css`.

Syntaxe envisagée (à arrêter) :

````markdown
:::tortue id=q3 depart="-50 -50 90" blocs="avancer|tourner|repeter" optimal=3
Fais tracer à la tortue un carré de 100 pas de côté.
:::
````
