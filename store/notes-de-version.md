# Notes de version

Une section par version, la plus récente en premier. Pour chaque version :

- **Note complète** : message du commit de version (`vX.Y.Z : …`) et description de la release GitHub.
- **Firefox Add-ons** : à coller dans *Notes de version* au dépôt du paquet (texte brut, une langue par
  champ : anglais par défaut, puis français). Depuis la 2.5.0, générées par `npm run release-notes` à
  partir de `extension/changelog.json`, qui alimente aussi l'onglet Nouveautés de l'extension.
- Le Chrome Web Store n'a pas de champ de notes de version : rien à saisir.

## 2.13.0

### Note complète

```
v2.13.0 : projet archivé, message d'adieu à chaque chargement

- Message d'adieu (state/farewell.js, ui/Farewell.jsx) affiché à chaque
  chargement d'une page du site, avant l'avertissement ; rien ne démarre tant
  qu'il est ouvert. « Désactiver la Toolbox » l'arrête pour de bon
  (disabledAt) : ni fonctionnalité, ni panneau, ni réponse du site transmise ;
  le message explique ensuite comment retirer l'extension. Popup : relire le
  message ; une fois désactivée, plus que ce bouton.
- Projet archivé : résumés du manifeste, fiches du Chrome Web Store et de
  Firefox Add-ons et README annoncent l'archivage et déconseillent fortement
  l'utilisation de l'extension.
```

### Firefox Add-ons : notes de version (anglais)

```
What's new in 2.13.0

Toolbox
- The Toolbox is coming to an end. A farewell message shows each time you open the site: it explains why, and offers to turn the Toolbox off before you remove the extension from your browser. Thank you for everything.
```

### Firefox Add-ons : notes de version (français)

```
Nouveautés de la 2.13.0

Toolbox
- La Toolbox s'arrête. Un message d'adieu s'affiche à chaque ouverture du site : il explique pourquoi, et propose de désactiver la Toolbox avant de retirer l'extension de votre navigateur. Merci pour tout.
```

## 2.12.1

### Note complète

```
v2.12.1 : « Tout ouvrir » repris après la vérification anti-robot, site avec ou sans 3D (issue 20)

Paquets
- « Nouvelle expérience 3D » du site devenue optionnelle (issue 20) : paquet
  de l'accueil reconnu dans les deux versions (paquet à déchirer ou bouton
  « Ouvrir »), « Tout ouvrir » placé sous le paquet, « Ouvrir le prochain »
  passe par le même paquet.
- Révélation : table des cartes (3D) ou compteur « Carte n / N »
  (classique) ; suspense, roulette et panneau d'étiquettes dans les deux.
  Panneau sous le bouton du bas en 3D, à droite de la carte sans 3D s'il y a
  la place ; ombre de la carte cachée pendant le suspense ; début et fin du
  retournement signalés au site (sons, feux d'artifice, reflet d'une shiny).
- « Tout ouvrir » repris après la vérification anti-robot : le paquet rouvert
  par le site (POST /api/packs/open observé) ou, à défaut, la vérification
  réussie (POST /api/human-check observé, puis 4 s) reprend l'ouverture
  interrompue, une seule fois, dans les 10 min. Même scène, récapitulatif de
  toute l'ouverture, statistiques comptées une fois ; « Ne pas reprendre »
  l'annule.

Tests (248), guide, README, AGENTS.md, cahier des charges, routes du site et
notes de version mis à jour.
```

### Firefox Add-ons : notes de version (anglais)

```
What's new in 2.12.1

Packs
- If the site asks for an anti-bot check during "Open all", complete it: opening then resumes on its own with the remaining packs, on the same scene, and the recap covers the whole opening. No need to click "Open all" again.
- The "Open all" button is back on the Packs page, below the site's pack, with or without the site's new 3D experience. "Open next" in the recap opens the next pack again.
- The last-card roulette and the reveal suspense work again, with the site's new 3D experience as well as the classic one. Once the card is revealed, the site plays its own effects (fireworks for a Legendary, shine for a shiny card).
- With the site's new 3D experience, the tags and favorite panel shows below the card during the reveal: the pack's other cards fill the space on either side. Without 3D, it stays to the right of the card when there is room.
```

### Firefox Add-ons : notes de version (français)

```
Nouveautés de la 2.12.1

Paquets
- Si le site demande une vérification anti-robot pendant « Tout ouvrir », faites-la : l'ouverture reprend ensuite d'elle-même avec les paquets restants, sur la même scène, et le récapitulatif reprend toute l'ouverture. Plus besoin de cliquer de nouveau sur « Tout ouvrir ».
- Le bouton « Tout ouvrir » revient sur la page Paquets, sous le paquet du site, avec ou sans la nouvelle expérience 3D du site. « Ouvrir le prochain » du récapitulatif ouvre de nouveau le paquet suivant.
- La roulette de la dernière carte et le suspense à la révélation fonctionnent de nouveau, avec la nouvelle expérience 3D du site comme avec la présentation classique. Une fois la carte révélée, le site joue ses propres effets (feux d'artifice d'une Légendaire, reflet d'une shiny).
- Avec la nouvelle expérience 3D du site, le panneau des étiquettes et du favori s'affiche sous la carte pendant la révélation : les autres cartes du paquet occupent ses côtés. Sans la 3D, il reste à droite de la carte quand la place le permet.
```

## 2.12.0

### Note complète

```
v2.12.0 : page Sniper, « Tout ouvrir » sans confirmation, indexation sans relire la collection

Marché
- Page Sniper dans le menu du site (contribution de 0xEBO, PR 17, reprise
  dans la PR 18) : enchères dont la mise minimale est sous le prix du marché
  de la carte, avec la remise et le temps restant ; filtres par rareté et
  remise, tri du site, page suivante sur demande. Une page du marché par
  action ; prix par la file commune (lots de 5, moins chères de leur rareté
  d'abord, enchères finissant dans moins de 30 s sautées, lectures d'une
  liste quittée abandonnées). Page partagée avec Stonks (site-page.js).

Paquets
- « Tout ouvrir » démarre au clic, sans confirmation ; compteur « n / N »
  du site remis à jour ; à une vérification anti-robot, le bouton « Ouvrir »
  du site est déclenché une fois pour l'afficher, le joueur la fait lui-même.

Prix
- Indexation : la liste des cartes à indexer est gardée 48 h dans le
  navigateur (PR 19) ; la collection n'est plus relue à chaque chargement.

Tests (245), guide, README, AGENTS.md, fiches des stores et notes de
version mis à jour.
```

### Firefox Add-ons : notes de version (anglais)

```
What's new in 2.12.0

Market
- New Sniper page in the site's menu: market auctions whose minimum bid is below the card's market price, with the discount and time left. Filter by rarity and discount, sort as on the market, then open the auction to bid. (Contributed by 0xEBO)

Packs
- On the Packs page, "Open all" starts on the first click, without an extra confirmation. (Contributed by 0xEBO)
- The available-pack count updates after "Open all". If the site asks for a bot check, the Packs page displays it for you to complete yourself. (Contributed by 0xEBO)
```

### Firefox Add-ons : notes de version (français)

```
Nouveautés de la 2.12.0

Marché
- Nouvelle page Sniper dans le menu du site : les enchères du marché dont la mise minimale est sous le prix du marché de la carte, avec la remise et le temps restant. Filtrez par rareté et par remise, triez comme sur le marché, puis ouvrez l'enchère pour miser. (Contribution de 0xEBO)

Paquets
- Sur la page Paquets, « Tout ouvrir » commence dès le premier clic, sans confirmation supplémentaire. (Contribution de 0xEBO)
- Le compteur de paquets disponibles se met à jour après « Tout ouvrir ». Si le site demande une vérification anti-robot, la page Paquets affiche son contrôle pour que vous le validiez vous-même. (Contribution de 0xEBO)
```

## 2.9.0

### Note complète

```
v2.9.0 : indexation des prix accélérée sur deux routes, choix des raretés, priorité aux paquets

Prix et indexation
- Indexation sur les deux routes de l'onglet Marché d'une carte : /price-history
  pour les cartes L, UR, SR (et toute carte avec 5 ventes ou plus sur 12 semaines)
  et /sales (les 5 dernières ventes conclues) pour les cartes R, PC et C, qui ont
  presque toujours moins de 5 ventes récentes (core/prices.js : summarizeSales,
  historyFromSales, RECENT_SALES_LIMIT ; api/site.js : cardSales ; hook et bus :
  lecture passive de /sales).
- Vitesse d'indexation doublée : 1 lecture toutes les 4 s en normale (21 600 / j)
  et 1 toutes les 2 s en rapide (43 200 / j), réparties entre les deux routes.
- Choix des raretés à indexer (priceIndexRarities dans state/settings.js,
  state/price-index.js, onglet Prix et Réglages → Marché) : toutes par défaut,
  au moins une gardée ; décocher PC et C réduit fortement le nombre de cartes à lire.
- Priorité immédiate aux ouvertures de paquet, fiches de carte, échanges et ventes
  (PRIO.high : HIGH_CONCURRENCY = 5 lectures en parallèle sans blocage de rafale,
  repli sur /sales en cas de limitation sur /price-history, indicateur de chargement
  dans ui/CardDetail.jsx).
- Pause après un refus 403 réduite de 15 minutes à 1 minute (PAUSE_BLOCKED), levée
  dès qu'une réponse passive arrive du site ; l'indexation reprend après la pause
  sans se désactiver.

Tests (222), routes du site (docs/site-api.md), guide, README, AGENTS.md,
fiches des stores et notes de version mis à jour.
```

### Firefox Add-ons : notes de version (anglais)

```
What's new in 2.9.0

Prices
- In the Prices tab and in the settings (Market), background price indexing is twice as fast (one read every 4 seconds in normal speed, every 2 seconds in fast) and you can choose which card rarities to index.

Packs
- Prices for cards in a pack you just opened and for the card whose details you open are loaded right away with top priority, without waiting for indexing or other cards on screen.
```

### Firefox Add-ons : notes de version (français)

```
Nouveautés de la 2.9.0

Prix
- Dans l'onglet Prix et dans les réglages (Marché), l'indexation en arrière-plan est deux fois plus rapide (une lecture toutes les 4 secondes en vitesse normale, toutes les 2 secondes en rapide) et vous pouvez choisir les raretés de cartes à indexer.

Paquets
- Les prix des cartes d'un paquet que vous venez d'ouvrir et de la carte dont vous ouvrez la fiche sont lus immédiatement en priorité, sans attendre l'indexation ni les autres cartes affichées.
```

## 2.5.0

### Note complète

```
v2.5.0 : onglet Nouveautés, filtres dans la fenêtre d'échange, récapitulatif en cartes, taux de drop du jour

Nouveautés
- Journal des versions écrit pour les joueurs, en français et en anglais (extension/changelog.json) :
  onglet Nouveautés (ui/tabs/NewsTab.jsx), notes de version de Firefox (npm run release-notes,
  extension/release-notes.mjs). « Activer » allume l'option citée (champ feature), « Voir » ouvre
  l'onglet concerné (tab) ou les réglages sur l'option, soulignée un instant (settingsFocus).
- Après une mise à jour : message une fois par version et point vert sur l'entrée Toolbox du menu du
  site, l'onglet Nouveautés et la popup, jusqu'à l'ouverture de l'onglet. Nouvelle installation :
  bloc d'accueil, sans historique. Mise à jour depuis une version sans Nouveautés : seule la version
  installée est signalée (state/news.js : initNews, unseenReleases).
- Réglages : recherche (majuscules et accents ignorés), mention « Nouveau » sur les options citées par
  les deux dernières versions mineures (recentFeatures) ; les autres blocs sont masqués pendant une
  recherche, pas retirés (une modification en cours de l'éditeur de thèmes est gardée).
- Bouton « Guide » dans l'en-tête du panneau : section du guide de l'onglet affiché (GUIDE_ANCHORS).
- useStore rattrape un changement survenu entre le premier rendu et l'abonnement : un message envoyé
  au démarrage n'apparaissait jamais.

Échanges
- Filtres dans la fenêtre « Échanger avec … » du site (features/trade-filter.js,
  ui/islands/TradeFilter.jsx) sur toute la collection de l'onglet ouvert : prix (comme la ligne
  « Ventes » des filtres de la collection), mots du nom ou de la description, thème, raretés, cartes
  que je n'ai pas, hors favoris, doublons, ordre. La liste remplace la grille du site ; ajout à
  l'offre sur clic. Collection de l'ami lue par la même route et le même cache que la recherche
  d'échanges (friendCollection exportée, avancement et délai entre pages).

Paquets
- Récapitulatif en lignes ou en cartes comme sur le site (ui/SiteCard.jsx), fenêtre de détail d'une
  carte (ui/CardDetail.jsx : attaque, défense, Q-Score, vues, prix, relus dans cards si absents).
- « Tout ouvrir » : prix du marché de chaque carte retournée et valeur cumulée, prix lus dès
  l'arrivée du paquet.
- Taux de drop du jour (interrupteur « Aujourd'hui ») : pullStats.today, remis à zéro au premier
  paquet d'un autre jour local.

Réseau
- Refus du site pour automatisation (AutomationBlockedError) : aucun réessai, plus aucune lecture
  du site jusqu'au rechargement de la page, joueur prévenu une fois. Lectures du site espacées
  (délai entre départs du limiteur, pages lues par 2) ; les lots de prix n'utilisent plus la route
  du site carte par carte.

Tests (188), guide, README, architecture, AGENTS.md, publication (store) et notes de version mis à jour.
```

### Firefox Add-ons : notes de version (anglais)

```
What's new in 2.5.0

Trades
- Filters in the site's "Échanger avec …" window: search your friend's whole collection (or yours) by price, name, theme, rarity, cards you don't have, non-favorites or duplicates, then add the cards found to the offer in one click.

Packs
- The pack recap can be shown as rows or as cards, like on the site. Clicking a card opens its details: summary, attack, defense, Q-Score, views and market price.
- "Open all" shows the market price of each flipped card and the running value of the cards pulled.
- Today's drop rates: the "Today" switch only counts the packs opened today.

Toolbox
- New "What's new" tab: after each update, the Toolbox tells you what changed, with a link to each new feature and a button to turn new options on.
- Search in the settings: type a word to find an option. Recently added options are marked "New".
- "Guide" button at the top of the panel: opens the part of the guide that explains the current tab.
- If WikiMasters asks for a bot check, the Toolbox stops reading the site and offers to reload the page.
```

### Firefox Add-ons : notes de version (français)

```
Nouveautés de la 2.5.0

Échanges
- Filtres dans la fenêtre « Échanger avec … » du site : cherchez dans toute la collection de l'ami (ou la vôtre) par prix, nom, thème, rareté, cartes que vous n'avez pas, hors favoris ou doublons, puis ajoutez les cartes trouvées à l'offre en un clic.

Paquets
- Le récapitulatif d'un paquet s'affiche en lignes ou en cartes, comme sur le site. Un clic sur une carte ouvre sa fiche détaillée : résumé, attaque, défense, Q-Score, vues et prix du marché.
- « Tout ouvrir » affiche le prix du marché de chaque carte retournée et la valeur cumulée des cartes tirées.
- Taux de drop du jour : l'interrupteur « Aujourd'hui » ne compte que les paquets ouverts aujourd'hui.

Toolbox
- Nouvel onglet Nouveautés : après chaque mise à jour, la Toolbox vous signale ce qui a changé, avec un lien vers chaque nouveauté et un bouton pour activer les nouvelles options.
- Recherche dans les réglages : tapez un mot pour retrouver une option. Les options apparues récemment portent la mention « Nouveau ».
- Bouton « Guide » en haut du panneau : ouvre la partie du guide qui explique l'onglet affiché.
- Si WikiMasters demande une vérification anti-robot, la Toolbox arrête de lire le site et vous propose de recharger la page.
```

## 2.3.0

### Note complète

```
v2.3.0 : scène d'ouverture pour « Tout ouvrir », cartes révélées paquet après paquet

Paquets
- « Tout ouvrir » n'ouvre plus les paquets en silence : une scène (ui/OpenAllStage.jsx) montre chaque
  paquet reçu. Ses cartes sont distribuées face cachée puis retournées l'une après l'autre ; à partir de
  Super Rare, le dos se charge à la couleur de la rareté (aura, texture du site, tremblement) avant de se
  retourner, la carte arrive avec éclair, ondes et reflet, et une Ultra Rare ou une Légendaire se soulève
  dans un halo (rayons pour la Légendaire). Shiny irisée, mention « Nouvelle ».
- Compteurs par rareté et nouvelles cartes mis à jour carte retournée par carte retournée ; pile des
  paquets précédents ; un clic sur la table retourne tout le paquet ; déroulé accéléré si la scène prend
  du retard (déroulé calculé par features/open-all.js : packTimeline, bestCards).
- « Arrêter » termine le paquet en cours sans en ouvrir d'autre (stopOpenAll de features/packs.js) ; la
  croix ou Échap réduit la scène sans arrêter l'ouverture, le bouton « Tout ouvrir » la rouvre et
  affiche la progression.
- À la fin : meilleures cartes (rareté, shiny, nouvelles), toutes les cartes tirées et « Voir le
  récapitulatif ». Erreur ou vérification anti-robot affichée dans la scène. Moins d'animations
  demandées par le système : cartes affichées directement, face visible.
- openAllState transmet les cartes de chaque paquet (batches, isNew estimé avec la collection en
  mémoire), le total de paquets et la demande d'arrêt.

Tests (173), guide, README, architecture, cahier des charges (K3), AGENTS.md et notes de version mis à jour.
```

### Firefox Add-ons : notes de version (anglais)

```
New in 2.3.0

Packs
- "Open all" now shows the opening: each pack's cards are dealt face down, then flipped one by one, with effects based on rarity (charge-up from Super Rare, halo for Ultra Rare and Legendary).
- Live counters by rarity and new cards, a pile of the cards already opened, and a click on the table flips the whole pack.
- "Stop" finishes the current pack and opens no more; the scene can be minimized while opening continues.
- At the end: your best cards, all the cards pulled, and a link to the summary.
```

### Firefox Add-ons : notes de version (français)

```
Nouveau dans la 2.3.0

Paquets
- « Tout ouvrir » montre l'ouverture : les cartes de chaque paquet sont distribuées face cachée, puis retournées une à une, avec des effets selon la rareté (charge à partir de Super Rare, halo pour les Ultra Rare et Légendaires).
- Compteurs par rareté et nouvelles cartes en direct, pile des cartes déjà ouvertes, et un clic sur la table retourne tout le paquet.
- « Arrêter » termine le paquet en cours sans en ouvrir d'autre ; la scène peut être réduite pendant que l'ouverture continue.
- À la fin : vos meilleures cartes, toutes les cartes tirées et un lien vers le récapitulatif.
```

## 2.2.2

### Note complète

```
v2.2.2 : récapitulatif après la roulette, arrêt de la roulette n'importe où sur le dos

Paquets
- Le récapitulatif du paquet s'affichait dès le passage du bouton du site à « Continuer », donc pendant
  la roulette ou le suspense de la dernière carte, qu'il dévoilait. Il attend maintenant la fin de sa
  révélation (ensureRevealExtras rend l'état de la carte cachée à ensurePullsWidgets).
- Roulette : le repère s'arrête n'importe où sur le dos de la carte (±46 % de sa largeur, plus souvent
  loin du centre, parfois à un cheveu du dos d'avant ou d'après) au lieu de ±40 %, et la bande reste
  immobile 0,42 s à l'endroit de l'arrêt (phase « stop ») avant de se recentrer. Environ 7 s en tout.

Tests (169), guide, cahier des charges (K1, K7) et notes de version mis à jour.
```

### Firefox Add-ons : notes de version (anglais)

```
Changed in 2.2.2

Packs
- The pack summary now appears only once the last card has been revealed, after the roulette or the suspense.
- The roulette can stop anywhere on the card back, often close to an edge, and pauses there for a moment before centering.
```

### Firefox Add-ons : notes de version (français)

```
Modifié dans la 2.2.2

Paquets
- Le récapitulatif du paquet n'apparaît qu'une fois la dernière carte révélée, après la roulette ou le suspense.
- La roulette peut s'arrêter n'importe où sur le dos de la carte, souvent près d'un bord, et y reste un instant avant de se recentrer.
```

## 2.2.1

### Note complète

```
v2.2.1 : le son de la Légendaire ne dévoile plus la carte pendant la roulette ou le suspense

Paquets
- Le site joue son son de Légendaire (legendary-reveal) dans le clic qui passe à la carte, avant de
  l'afficher : pendant la roulette (6 s) ou le suspense, il dévoilait la rareté. Le script de la page
  (hook/main-world.js) reconnaît ce son à son fichier et le retient tant que la Toolbox cache la carte,
  puis le joue à la révélation ; quitter la carte avant l'oublie. Retenue posée d'avance tant qu'une
  Légendaire du paquet reste à révéler (holdsLegendarySound de features/suspense.js, syncLegendarySound
  de site-dom.js) et dès l'ouverture d'un paquet. Les autres sons du site ne changent pas.

Tests (168), guide, architecture, site-api (sons du site), cahier des charges (K8) et AGENTS.md mis à jour.
```

### Firefox Add-ons : notes de version (anglais)

```
Fixed in 2.2.1

Packs
- The site's Legendary sound no longer gives the card away during the roulette or the suspense: it now plays when the card is revealed.
```

### Firefox Add-ons : notes de version (français)

```
Corrigé dans la 2.2.1

Paquets
- Le son de la Légendaire du site ne dévoile plus la carte pendant la roulette ou le suspense : il est joué à sa révélation.
```

## 2.2.0

### Note complète

```
v2.2.0 : roulette pour la dernière carte d'un paquet, avec son cliquetis ou un son importé

Paquets
- Roulette pour la dernière carte (option, désactivée par défaut) : la dernière carte d'un paquet est
  révélée comme une caisse qu'on ouvre, à la place du suspense (les autres cartes le gardent). La lumière
  de la page baisse ; une bande de 56 dos de cartes (texture de rareté et logo du site, liseré de rareté)
  défile sous un repère, ralentit pendant 5,4 s et s'arrête sur le dos de la rareté de la carte, souvent
  un peu à côté de son centre, avant de s'y recentrer. Dos tirés selon les taux de drop du joueur (ses
  tirages, sinon la répartition de sa collection) ; une fois sur deux, le dos suivant est plus rare
  (quasi-raté). Le dos de la carte grandit à sa place avec le nom de sa rareté (irisé pour une shiny),
  puis se révèle comme au suspense (retournement, ou flash dès Ultra Rare). Environ 6 s ; un clic passe le
  défilement, un deuxième la révélation ; rien ne se joue si le système demande moins d'animations.
  features/roulette.js, ui/islands/Roulette.jsx.
- Cliquetis à chaque dos qui passe : clic mécanique synthétisé par la Toolbox, ou son importé par le
  joueur dans les réglages (« Son du cliquetis » : écouter, importer un fichier audio de 300 Ko au plus,
  revenir au son par défaut). Le son importé est vérifié, gardé dans le navigateur uniquement et joué
  0,6 s au plus. features/roulette-sound.js.

Tests (163), README, guide, architecture, cahier des charges, AGENTS.md et fiches des stores mis à jour.
```

### Firefox Add-ons : notes de version (anglais)

```
New in 2.2.0

Packs
- Roulette for the last card (option, off by default): the last card of a pack is revealed like a case being opened. A strip of card backs, drawn from your drop rates, scrolls under a marker with a clicking sound, slows down and stops on the card's rarity, which is then revealed. Replaces the suspense for that card only. One click skips the wait.
- Click sound: the Toolbox's mechanical click, or import your own short sound in the settings (kept in your browser only).
```

### Firefox Add-ons : notes de version (français)

```
Nouveautés de la 2.2.0

Paquets
- Roulette pour la dernière carte (option, désactivée par défaut) : la dernière carte d'un paquet se révèle comme une caisse qu'on ouvre. Une bande de dos de cartes, tirés selon vos taux de drop, défile sous un repère avec un cliquetis, ralentit et s'arrête sur la rareté de la carte, qui se révèle. Remplace le suspense pour cette carte seulement. Un clic passe l'attente.
- Son du cliquetis : le clic mécanique de la Toolbox, ou votre propre son court importé dans les réglages (gardé dans votre navigateur uniquement).
```

## 2.1.0

### Note complète

```
v2.1.0 : suspense à la révélation, étiquettes pendant la révélation, récapitulatif gardé, enchères d'une même carte, rangement des familles, étiquette Favori

Paquets
- Suspense à la révélation (activé par défaut sur une nouvelle installation ; option à activer dans les
  réglages après une mise à jour). Chaque carte jamais vue reste face cachée : son dos (texture de rareté
  et logo du site) se charge palier par palier, de Commune jusqu'à sa rareté (texture, anneau de six
  segments, nom de la rareté, battement, onde, reflet). Aura croissante, rayons dès Super Rare, lumière de
  la page baissée, flottement et braises dès Ultra Rare. Paliers de même durée quelle que soit la rareté
  finale : on ne sait pas où la montée s'arrête. Puis charge (tremblement, fissures de lumière, particules
  aspirées) et révélation : jusqu'à Super Rare, le dos se retourne et la carte enchaîne le retournement ;
  en Ultra Rare et Légendaire, la carte sort surexposée d'un flash, avec ondes de choc et gerbe. Reflet
  final sur la carte, irisé pour une shiny. De 0,24 s (Commune) à 1,9 s (Légendaire) d'attente ; un clic
  passe l'attente ; rien ne se joue si le système demande moins d'animations. Remplace l'animation du site
  (ses sons sont gardés). features/suspense.js, ui/islands/Suspense.jsx.
- Étiquettes et favori à côté de la carte révélée (option, activée) : nouveauté, prix, étoile du site et
  étiquettes en un clic (thème calculé, dernières étiquettes utilisées, recherche ou création). Les mêmes
  boutons dans chaque ligne du récapitulatif. features/quick-tags.js, ui/QuickTags.jsx.
- Récapitulatif gardé après « Continuer » (« Paquet précédent ») jusqu'au paquet suivant ou à sa
  fermeture, y compris après un rechargement de la page ou un redémarrage du navigateur.
- Récapitulatif et taux de drop à placer à gauche, dessous ou à droite : à côté du contenu, le bloc reste
  fixe dans la marge ; il revient dessous faute de place. features/pack-dock.js, ui/DockPicker.jsx.
- « Doublons » ne coche plus les cartes mises en favori.

Marché
- Analyse d'une enchère : prévient quand vous misez déjà sur une autre enchère de la même carte (en tête
  ou surenchéri, mises, temps restant, lien) et quand vous vendez déjà un exemplaire.
- « Prochaines enchères de cette carte » : toutes les enchères en cours de la carte, de la fin la plus
  proche à la plus lointaine, avec mise, prochaine mise possible, prix du marché, écart, temps restant et
  votre position. ui/CardAuctions.jsx.

Tri
- Réglage « Étiquette Favori » (désactivé par défaut) : `Favori` sur les exemplaires mis en favori,
  retirée quand l'étoile l'est, recalculée à chaque tri comme `Doublon`, pour filtrer ses favoris dans la
  collection du site. Nom réservé. core/tag-sync.js : withFavorites.

Familles
- Ordre de la liste : mon ordre (glisser-déposer par une poignée, à la souris, au doigt ou au clavier),
  nom, complétion, récentes.
- Ordre des cartes d'une famille : mon ordre, nom, rareté, prix. Le rangement fait partie du code de
  partage et survit à l'actualisation d'une famille intelligente. ui/sortable.js.

Tests (156), README, guide, architecture, site-api, cahier des charges, AGENTS.md et fiches des stores
mis à jour.
```

### Firefox Add-ons : notes de version (anglais)

```
New in 2.1.0

Packs
- Suspense on reveal: each new card stays face down and charges up rarity by rarity, then bursts open with an effect that grows with its rarity (flash, shockwaves, light rays; iridescent sheen for shiny cards). On by default for new installs; turn it on in the settings after an update. One click skips the wait.
- Tags and favorite next to the revealed card: tag a card or star it in one click while the pack is revealed, and from each row of the recap.
- The pack recap stays on screen as "Previous pack" after the site's "Continuer" button, even after reloading the page.
- Place the recap and drop rates on the left, below or on the right.
- "Duplicates" no longer selects starred cards.

Market
- An auction's analysis warns you when you already bid on another auction of the same card, or already sell a copy of it.
- "Upcoming auctions for this card": every running auction of the card, with bids, market price and time left.

Sorting
- Optional "Favori" tag on your starred cards, to filter them in your collection.

Families
- Order families and the cards in a family your way (drag and drop) or by name, completion, rarity or price.
```

### Firefox Add-ons : notes de version (français)

```
Nouveautés de la 2.1.0

Paquets
- Suspense à la révélation : chaque nouvelle carte reste face cachée et se charge de rareté en rareté, puis éclate avec un effet qui grandit avec sa rareté (flash, ondes de choc, rayons ; reflet irisé pour une shiny). Activé par défaut sur une nouvelle installation ; à activer dans les réglages après une mise à jour. Un clic passe l'attente.
- Étiquettes et favori à côté de la carte révélée : étiquetez ou mettez en favori en un clic pendant la révélation, et depuis chaque ligne du récapitulatif.
- Le récapitulatif du paquet reste affiché après « Continuer », même après un rechargement de la page.
- Récapitulatif et taux de drop à placer à gauche, dessous ou à droite.
- « Doublons » ne coche plus les cartes en favori.

Marché
- L'analyse d'une enchère prévient si vous misez déjà sur une autre enchère de la même carte, ou si vous en vendez déjà un exemplaire.
- « Prochaines enchères de cette carte » : toutes les enchères en cours de la carte, avec mises, prix du marché et temps restant.

Tri
- Étiquette « Favori » en option sur vos cartes en favori, pour les filtrer dans votre collection.

Familles
- Familles et cartes d'une famille rangées à votre goût (glisser-déposer) ou par nom, complétion, rareté ou prix.
```
