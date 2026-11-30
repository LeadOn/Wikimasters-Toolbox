# Fiche du Chrome Web Store

Les descriptions détaillées servent aussi à la fiche Firefox Add-ons (`firefox.md`).

Textes à copier dans l'onglet **Fiche Play Store / Store listing** du tableau de bord développeur, une
fois par langue (anglais par défaut, puis français : voir « Fiche multilingue » dans `README.md`).
Le nom et le résumé viennent du manifeste (`extension/build.mjs`, `_locales`) : ils ne se saisissent pas ici.

| Champ | Valeur |
|---|---|
| Nom (manifeste) | WikiMasters Toolbox |
| Résumé anglais (`_locales/en`, 132 car. max) | Unofficial tools for WikiMasters: card sorting, market prices, filters, trades, auctions, packs, families and achievements. |
| Résumé français (`_locales/fr`) | Outils non officiels pour WikiMasters : tri des cartes, prix du marché, filtres, échanges, enchères, paquets, familles et succès. |
| Catégorie | Mode de vie › Jeux |
| Langues | Anglais (par défaut, `default_locale`) et français |
| Icône du store | `extension/static/icons/128.png` (128 × 128, marge de 16 px) |
| Captures d'écran (1280 × 800) | `store/images/capture-1.png` à `capture-5.png` (légendes ci-dessous) |
| Petite vignette promotionnelle (440 × 280) | `store/images/promo-440x280.png` |
| Grande vignette (1400 × 560, facultative) | `store/images/promo-1400x560.png` |
| Site officiel / page d'accueil | https://github.com/LeadOn/Wikimasters-Toolbox |
| URL d'assistance | https://github.com/LeadOn/Wikimasters-Toolbox/issues |

## Captures d'écran

Les captures actuelles montrent l'interface en français. La fiche anglaise peut les reprendre en attendant
des captures en anglais (même procédure, interface passée en anglais : voir `README.md`).

À importer dans cet ordre (la première sert d'aperçu dans les résultats de recherche) :

| Fichier | Montre |
|---|---|
| `capture-1.png` | La page Collection : nouvel affichage des cartes et barre Toolbox |
| `capture-2.png` | Les filtres de toute la collection (ici les cartes en GIF), avec vente et défausse sur place |
| `capture-3.png` | Le panneau Toolbox, onglet Prix : valeur de la collection et cartes les plus chères |
| `capture-4.png` | La fiche d'une carte : nouvel affichage et bloc Toolbox (prix du marché, thème, familles) |
| `capture-5.png` | Le panneau Toolbox, onglet Tri : aperçu avant application |

## Description détaillée (français)

```
Extension non officielle, faite par des joueurs pour des joueurs. Elle n'est ni éditée ni approuvée par WikiMasters.

Avertissement : le règlement de WikiMasters interdit les outils d'automatisation et prévoit des sanctions pouvant aller jusqu'au bannissement. La Toolbox demande d'accepter cet avertissement avant de démarrer ; vous l'utilisez en connaissance de cause et sous votre seule responsabilité.

WikiMasters Toolbox ajoute à wiki-masters.com les outils qui manquent pour gérer une grosse collection : directement dans les pages du site, et dans un panneau « Toolbox » ouvert depuis le menu. L'interface est en français ou en anglais selon votre navigateur, et s'adapte aux petits écrans.

UN NOUVEL AFFICHAGE DES CARTES
• L'image occupe toute la carte, encadrée aux couleurs de sa rareté ; titre, étiquettes et statistiques passent en surimpression.
• Sur chaque carte : prix du marché, thème, carte déjà possédée ou nouvelle, lien vers l'article Wikipédia.
• En option : les cartes sans image en reçoivent une, cherchée sur Wikimedia (Wikipédia, Wikidata). Une image masquée par le site n'est jamais remplacée.

TRI AUTOMATIQUE
• Un thème par carte (Histoire, Sciences, Sports, Pop-Culture…), déduit de la description Wikipédia et posé en étiquette WikiMasters.
• « Trier les nouvelles cartes » depuis la page Collection : aperçu, puis application en un clic. Vos corrections et vos étiquettes personnelles ne sont jamais modifiées.
• Étiquette « Doublon » sur les cartes possédées en plusieurs exemplaires, et « Pour : pseudo » sur celles qui intéressent un ami.
• Vous aviez déjà classé vos cartes avec vos propres étiquettes ? Reprenez-les comme thèmes, sans retrier toute la collection.
• Au choix : tri sans thèmes (seulement « Doublon » et « Pour : … »), favoris laissés hors du tri, étiquette « Favori » sur vos cartes en favori (pour les filtrer dans la collection), tri des cartes dès l'ouverture d'un paquet.

FILTRES DE TOUTE LA COLLECTION
• Doublons, cartes sans image, GIF : des critères cumulables, sur toute la collection et pas seulement la page affichée.
• Par vente : cartes jamais vendues, ou vendues entre X et Y ₩.
• Par mots-clés à inclure ou à exclure, par rareté, par thème et par favoris (favoris compris, hors favoris ou favoris seulement).
• Classées par rareté ou par valeur, croissante ou décroissante, et ordre de la page Collection choisi dans les réglages à chaque visite (rareté, nom, favoris ou date d'ajout).
• Les cartes trouvées se mettent aux enchères ou se défaussent une à une ou en lot.

PRIX ET MARCHÉ
• Prix du marché de chaque carte dans sa rareté : prix moyen de la semaine (comme dans l'onglet Marché de la fiche du site), fourchette sur 4 semaines, variation et nombre de ventes au survol, « ≈ » quand la carte s'est trop peu vendue.
• Indexation en arrière-plan des prix de votre collection (en option dans l'onglet Prix), avec choix des raretés à indexer, suivi par rareté et quota de lectures réglable dans les paramètres. L'indexation des prix est extrêmement lente à cause des limitations imposées par le développeur du site depuis la dernière mise à jour, et aucun contournement n'est trouvé à date.
• Export et import des prix dans un fichier : reprenez vos prix sur un autre appareil ou navigateur sans refaire l'indexation. Seuls les prix plus récents que les vôtres sont repris, après un résumé.
• Sur la page d'une enchère : écart entre la mise et le prix du marché, et un avertissement si vous misez déjà sur une autre enchère de la même carte.
• « Prochaines enchères de cette carte » : toutes les enchères en cours de la carte, avec la mise, le prix du marché et le temps restant.
• Le titre de l'onglet d'une enchère affiche le temps restant et si vous êtes en tête (✓) ou surenchéri (✗), et clignote quand quelqu'un surenchérit : surveillez l'enchère depuis un autre onglet.
• Pastilles « bonne affaire » et « trop cher » sur le marché.
• Valeur de votre collection et vos cartes les plus chères.
• Suivi de vos enchères, surenchère en un clic à la mise minimum du site (avec confirmation), alerte avant la fin.

SNIPER : LES ENCHÈRES SOUS LE PRIX DU MARCHÉ
• Une page « Sniper » dans le menu du site : les enchères du marché dont la mise minimale est sous le prix du marché de la carte, avec la remise et le temps restant.
• Filtres par rareté et par remise minimale, tri comme sur le marché, page suivante à la demande.
• Les prix se lisent au fil de la page, les cartes les moins chères de leur rareté d'abord ; un prix lu reste connu pour vos prochaines visites.
• Lecture seule : chaque enchère s'ouvre sur sa page du site, où vous misez vous-même.

STONKS : VOTRE HISTORIQUE DE TRADING
• Une page « Stonks » dans le menu du site : vos achats et ventes aux enchères, par jour, semaine ou mois.
• Plus-value de l'achat-revente : chaque vente est rapprochée de son achat, avec le rendement, la part des reventes gagnantes et la durée de détention.
• Vue « Achat-revente » pour n'afficher que les cartes achetées puis revendues ; ou tout l'historique, avec le flux net et la plus-value latente des cartes achetées encore en stock.
• Garde dans votre navigateur chaque achat et chaque vente qu'elle voit passer, même quand le site ne les montre plus (historique du site disponible à partir de début octobre).
• Historique seulement : aucune action d'achat ou de vente depuis cette page.

ÉCHANGES
• Profils d'intérêts : décrivez ce que vous collectionnez, vos amis importent votre profil avec un code.
• Sur le profil d'un ami : ses cartes qui vous intéressent, les vôtres qui l'intéressent, et une proposition équilibrée en prix du marché.
• Cartes à proposer au choix (celles du profil de l'ami, vos doublons ou toutes celles qui lui manquent) ; « Préparer l'échange » les retrouve dans la fenêtre d'échange du site, avec un bouton Ajouter.
• Dans la fenêtre « Échanger avec … » : filtres sur toute la collection de l'ami (ou la vôtre), et pas seulement la page affichée : prix, nom, thème, rareté, cartes que vous n'avez pas, hors favoris, doublons. Les cartes s'affichent sans attendre les prix, lus seulement pour un filtre de prix ou sur demande. Les cartes trouvées s'ajoutent à l'offre en un clic ; celles que l'ami a mises en favori sont signalées.
• Bilan de l'offre en cours de composition : valeur au prix du marché de ce que vous donnez, de ce que vous recevez, et la différence.
• Valeur de chaque côté des échanges en cours.

PAQUETS
• Suspense à la révélation : chaque nouvelle carte reste face cachée et se charge de rareté en rareté, puis éclate avec un effet qui grandit avec sa rareté (flash, ondes de choc, rayons ; reflet irisé pour une shiny). Un clic passe l'attente.
• Roulette pour la dernière carte (option) : la dernière carte du paquet se révèle comme une caisse qu'on ouvre, une bande de dos de cartes tirés selon vos taux de drop défile avec un cliquetis et s'arrête sur sa rareté. Cliquetis de la Toolbox ou votre propre son.
• Étiquettes et favori en un clic à côté de chaque carte révélée.
• Récapitulatif après chaque paquet : nouveautés, doublons, prix de chaque carte, valeur totale. Il reste affiché jusqu'au paquet suivant, même après un rechargement de la page.
• Récapitulatif en lignes ou en cartes, comme sur le site ; un clic sur une carte ouvre sa fiche détaillée (résumé, attaque, défense, Q-Score, vues, prix du marché).
• Vente ou défausse sur place, carte par carte ou en lot ; « Ouvrir le prochain » pour enchaîner.
• Récapitulatif et taux de drop à placer à gauche, dessous ou à droite.
• Taux de drop par rareté, depuis le début ou pour la seule journée.
• « Tout ouvrir » : seulement sur votre clic. Les cartes de chaque paquet sont distribuées face cachée puis retournées une à une (animation désactivable dans les réglages), avec leur prix du marché, la valeur cumulée et vos meilleures cartes à la fin. « Arrêter » termine le paquet en cours, et le compteur de paquets du site suit les ouvertures. Si le site demande une vérification anti-robot, son bouton « Ouvrir » l'affiche et vous la faites vous-même. Aucune ouverture automatique.

FAMILLES
• Groupes de cartes à compléter, choisies une à une ou remplies par une recherche. Partageables par code.
• Recherche au mot exact : la carte « Mars » et ses homonymes en tête, au lieu de 30 pages de « Marseille » et de « 10 mars ».
• Familles et cartes rangées à votre goût par glisser-déposer, ou par nom, complétion, rareté ou prix.
• Cartes manquantes en vente, ou ajoutées en un clic à votre liste de souhaits : le site vous prévient quand l'une d'elles est mise en vente.

SUCCÈS
• Tous vos succès, leur progression (ex. 10 081 / 30 000 cartes) et leurs récompenses en WikiBidous.
• « Tout réclamer » : toutes les récompenses disponibles en un clic.
• En option : réclamation automatique dès qu'un succès est débloqué.

NOUVEAUTÉS ET AIDE
• Après chaque mise à jour, l'onglet Nouveautés explique ce qui a changé, avec un bouton pour activer chaque nouvelle option.
• Recherche dans les réglages, et bouton « Guide » qui ouvre l'explication de l'onglet affiché.

VOS DONNÉES
• Tout reste dans votre navigateur : aucun serveur, aucun compte, aucune publicité, aucune statistique d'usage.
• L'extension utilise votre session WikiMasters pour lire votre collection et les prix, uniquement auprès de WikiMasters.
• Rien n'est écrit sur votre compte sans un clic de votre part, sauf les options automatiques que vous activez vous-même (tri des cartes tirées, réclamation des succès).
• Si WikiMasters demande une vérification anti-robot, la Toolbox arrête aussitôt de lire le site jusqu'au rechargement de la page.
• Chaque fonction se désactive dans les réglages.

Guide complet, code source et politique de confidentialité : https://github.com/LeadOn/Wikimasters-Toolbox
```

## Captions (English)

| File | Shows |
|---|---|
| `capture-1.png` | The Collection page: new card layout and Toolbox bar |
| `capture-2.png` | Filters across the whole collection (here, GIF cards), with selling and discarding in place |
| `capture-3.png` | The Toolbox panel, Prices tab: collection value and most valuable cards |
| `capture-4.png` | A card's detail window: new layout and Toolbox block (market price, theme, families) |
| `capture-5.png` | The Toolbox panel, Sort tab: preview before applying |

## Detailed description (English)

```
Unofficial extension, made by players for players. It is not published or endorsed by WikiMasters.

Warning: WikiMasters' rules forbid automation tools and provide for sanctions up to an account ban. The Toolbox asks you to accept this warning before starting; you use it knowingly and at your own risk.

WikiMasters Toolbox adds to wiki-masters.com the tools you need to manage a big collection: right inside the site's pages, and in a "Toolbox" panel opened from the menu. The interface is in English or French depending on your browser, and adapts to small screens.

A NEW CARD LAYOUT
• The image fills the whole card, framed in its rarity's colors; title, tags and stats are overlaid.
• On every card: market price, theme, already owned or new, link to the Wikipedia article.
• Optional: cards without an image get one, looked up on Wikimedia (Wikipedia, Wikidata). An image hidden by the site is never replaced.

AUTOMATIC SORTING
• One theme per card (history, science, sports, pop culture…), deduced from the Wikipedia description and stored as a WikiMasters tag. Theme names can be renamed in the settings.
• "Sort new cards" from the Collection page: preview, then apply in one click. Your fixes and your own tags are never changed.
• A "Doublon" tag on cards you own more than once, and "Pour : name" on cards a friend would like.
• Already sorted your cards with your own tags? Turn them into themes instead of re-sorting the whole collection.
• Optional: sorting without themes (only "Doublon" and "Pour : …"), favorites left out of sorting, a "Favori" tag on your starred cards (to filter them in your collection), sorting cards as soon as a pack is opened.

FILTERS ACROSS YOUR WHOLE COLLECTION
• Duplicates, cards without an image, GIFs: combinable criteria, across the whole collection, not just the page shown.
• By sales: cards never sold, or sold between X and Y ₩.
• By keywords to include or exclude, by rarity, by theme and by favorites (all, non-favorites or favorites only).
• Ordered by rarity or by value, high to low or low to high, plus Collection page order chosen in settings on every visit (rarity, name, favorites or date added).
• Matching cards can be put up for auction or discarded one by one or in bulk.

PRICES AND MARKET
• Market price of each card in its rarity: the week's average price (same as in the Market tab of a card's page on the site), with 4-week range, weekly change and sales count on hover, "≈" when a card has sold too rarely.
• Optional background indexing of your collection's prices (Prices tab), with choice of rarities to index, progress by rarity and a configurable read quota in the settings. Price indexing is extremely slow due to the limitations imposed by the site's developer since the last update, and no workaround has been found to date.
• Export and import prices to a file: bring your prices to another device or browser without indexing again. Only prices newer than yours are taken, after a summary.
• On an auction page: gap between the bid and the market price, and a warning when you already bid on another auction of the same card.
• "Upcoming auctions for this card": every running auction of the card, with the bid, market price and time left.
• An auction's tab title shows the time left and whether you lead (✓) or were outbid (✗), and flashes when someone outbids you: keep an eye on it from another tab.
• "Good deal" and "overpriced" badges on the market.
• Your collection's value and your most valuable cards.
• Your auctions at a glance, one-click outbid at the site's minimum bid (with confirmation), alert before the end.

SNIPER: AUCTIONS BELOW MARKET PRICE
• A "Sniper" page in the site menu: market auctions whose minimum bid is below the card's market price, with the discount and time left.
• Filters by rarity and minimum discount, sorting as on the market, next page on demand.
• Prices are read as you browse, the cheapest cards for their rarity first; a price once read stays known for your next visits.
• Read only: each auction opens on its page on the site, where you bid yourself.

STONKS: YOUR TRADING HISTORY
• A "Stonks" page in the site menu: your auction purchases and sales, by day, week or month.
• Resale profit: each sale is matched with its purchase, with the return, the share of winning resales and the holding time.
• A "Resales" view showing only cards bought then resold; or the full history, with net cash flow and the unrealized profit of cards you bought and still hold.
• Keeps every purchase and sale it sees in your browser, even once the site no longer shows them (site history available from early October).
• History only: nothing can be bought or sold from this page.

TRADES
• Interest profiles: describe what you collect, and friends import your profile with a code.
• On a friend's profile: their cards you want, your cards they want, and a balanced offer at market prices.
• Cards to offer, your choice (those matching your friend's profile, your duplicates, or all those they're missing); "Prepare the trade" lists them in the site's trade window, with an Add button.
• In the "Échanger avec …" window: filters across your friend's whole collection (or yours), not just the page shown: price, name, theme, rarity, cards you don't have, non-favorites, duplicates. Cards show up without waiting for prices, which are read only for a price filter or on request. Matching cards are added to the offer in one click; cards your friend has starred are flagged.
• Summary of the offer you are building: market value of what you give, of what you get, and the difference.
• Value of each side of your pending trades.

PACKS
• Suspense on reveal: each new card stays face down and charges up rarity by rarity, then bursts open with an effect that grows with its rarity (flash, shockwaves, light rays; iridescent sheen for shiny cards). One click skips the wait.
• Roulette for the last card (option): the pack's last card is revealed like a case being opened, a strip of card backs drawn from your drop rates scrolls by with a clicking sound and stops on its rarity. Toolbox click or your own sound.
• Tags and favorite in one click next to each revealed card.
• A recap after each pack: new cards, duplicates, price of each card, total value. It stays on screen until the next pack, even after reloading the page.
• The recap shows rows or cards, like on the site; clicking a card opens its details (summary, attack, defense, Q-Score, views, market price).
• Sell or discard in place, card by card or in bulk; "Open next" to keep going.
• Place the recap and drop rates on the left, below or on the right.
• Drop rates by rarity, overall or for today only.
• "Open all": only on your click. Each pack's cards are dealt face down, then flipped one by one (animation can be turned off in the settings), with their market price, the running value and your best cards at the end. "Stop" finishes the current pack, and the site's pack counter follows the openings. If the site asks for a bot check, its "Ouvrir" button shows it and you complete it yourself. Packs are never opened automatically.

FAMILIES
• Sets of cards to complete, hand-picked or filled from a search. Shareable by code.
• Exact word search: the "Mars" card and its namesakes first, instead of 30 pages of "Marseille" and "10 mars".
• Families and their cards ordered your way with drag and drop, or by name, completion, rarity or price.
• Missing cards on sale, or added to your wishlist in one click: the site lets you know when one of them is put up for sale.

ACHIEVEMENTS
• All your achievements, their progress (e.g. 10,081 / 30,000 cards) and their WikiBidou rewards.
• "Claim all": every available reward in one click.
• Optional: claim automatically as soon as an achievement is unlocked.

WHAT'S NEW AND HELP
• After each update, the "What's new" tab explains what changed, with a button to turn each new option on.
• Search in the settings, and a "Guide" button that opens the explanation of the current tab.

YOUR DATA
• Everything stays in your browser: no server, no account, no ads, no usage statistics.
• The extension uses your WikiMasters session to read your collection and prices, only from WikiMasters.
• Nothing is written to your account without a click from you, except the automatic options you turn on yourself (sorting pulled cards, claiming achievements).
• If WikiMasters asks for a bot check, the Toolbox stops reading the site right away until the page is reloaded.
• Every feature can be turned off in the settings.

Full guide (in French), source code and privacy policy: https://github.com/LeadOn/Wikimasters-Toolbox
```
