// Réglages de la Toolbox : un interrupteur (ou un choix) par fonctionnalité, thèmes de tri, couleur de Doublon.
import {persistentStore} from "../lib/storage";
import {createStore} from "../lib/store";
import {PRICE_DEFAULTS, RARITIES} from "../../../../core/prices";
import {DOUBLON} from "../../../../core/themes";
import {resolveThemes, storeThemes, applyTagColors} from "../../../../core/theme-set";
import {L} from "../../shared/i18n";

export const FEATURES = [
  {key: "cardStyle", group: L("Cartes", "Cards"), label: L("Nouvel affichage des cartes", "New card display"), help: L("Image sur toute la carte, cadre aux couleurs de la rareté, titre et statistiques en surimpression. Désactivez pour retrouver l'affichage du site.", "Full-card image, rarity-colored frame, title and stats overlaid. Turn off to get the site's display back.")},
  {key: "themeBadges", group: L("Cartes", "Cards"), label: L("Pastille du thème", "Theme badge"), help: L("Affiche le thème calculé par le moteur sur les cartes du marché, des amis et du catalogue.", "Shows the theme computed by the engine on market, friend and catalog cards.")},
  {key: "priceBadges", group: L("Cartes", "Cards"), label: L("Prix du marché", "Market price"), help: L("Affiche le prix du marché (pour la rareté de la carte) quand il est connu ; « ≈ » : trop peu de ventes pour qu'il soit fiable.", "Shows the market price (for the card's rarity) when known; \"≈\": too few sales for it to be reliable.")},
  {key: "wikiLink", group: L("Cartes", "Cards"), label: L("Lien Wikipédia", "Wikipedia link"), help: L("Ajoute un bouton « W » qui ouvre l'article.", "Adds a \"W\" button that opens the article.")},
  {key: "ownedBadges", group: L("Cartes", "Cards"), label: L("Possédée / manquante", "Owned / missing"), help: L("Signale, hors de votre collection, les cartes que vous avez déjà.", "Outside your collection, flags the cards you already have.")},
  {key: "missingImages", group: L("Cartes", "Cards"), label: L("Images manquantes", "Missing images"), help: L("Cherche une image sur Wikimedia (Wikipédia, Wikidata, Commons) pour les cartes qui n'en ont pas. Requêtes anonymes, sans cookie ; jamais pour une image masquée par le site.", "Looks for an image on Wikimedia (Wikipedia, Wikidata, Commons) for cards that have none. Anonymous requests, no cookies; never for an image hidden by the site.")},
  {key: "collectionBar", group: L("Pages du site", "Site pages"), label: L("Barre Toolbox sur la collection", "Toolbox bar on the collection"), help: L("Sous les filtres de la page Collection : trier les nouvelles cartes sur place, n'afficher que les cartes sans image ou en GIF, accès aux doublons et aux prix.", "Below the Collection page filters: sort new cards in place, show only cards without an image or with a GIF, quick access to duplicates and prices.")},
  {key: "collectionOrder", group: L("Pages du site", "Site pages"), label: L("Ordre de la collection", "Collection order"), help: L("Ordre de la page Collection à chaque visite : le site revient sinon à l'ordre par rareté. Vous pouvez toujours en changer pendant la visite.", "Order of the Collection page on each visit: otherwise the site goes back to ordering by rarity. You can still change it during the visit."), choices: [
    {id: "rarity", label: L("Rareté", "Rarity")},
    {id: "name", label: L("Nom", "Name")},
    {id: "favorites", label: L("Favoris", "Favorites")},
    {id: "added", label: L("Date d'ajout", "Date added")},
  ]},
  {key: "cardInsight", group: L("Pages du site", "Site pages"), label: L("Infos dans la fiche d'une carte", "Info in a card's details"), help: L("Dans la fenêtre d'une carte : prix du marché, thème, amis intéressés, ajout à une famille.", "In a card's window: market price, theme, interested friends, add to a family.")},
  {key: "auctionInsight", group: L("Pages du site", "Site pages"), label: L("Analyse des enchères", "Auction analysis"), help: L("Sur la page d'une enchère : prix du marché, écart avec la mise, carte déjà possédée ou non, amis intéressés.", "On an auction page: market price, gap with the bid, whether you already own the card, interested friends.")},
  {key: "auctionTab", group: L("Pages du site", "Site pages"), label: L("Enchère dans le titre de l'onglet", "Auction in the tab title"), help: L("Sur la page d'une enchère, le titre de l'onglet indique le temps restant, si vous êtes en tête (✓) ou surenchéri (✗) et la mise actuelle ; il clignote quand quelqu'un surenchérit pendant que vous êtes sur un autre onglet.", "On an auction page, the tab title shows the time left, whether you are winning (✓) or outbid (✗) and the current bid; it blinks when someone outbids you while you are on another tab.")},
  {key: "dealBadges", group: L("Pages du site", "Site pages"), label: L("Bonnes affaires du marché", "Market deals"), help: L("Signale sur le marché les enchères nettement sous le prix du marché (ou très au-dessus).", "Flags auctions on the market well below the market price (or far above).")},
  {key: "friendTrades", group: L("Pages du site", "Site pages"), label: L("Échanges sur le profil d'un ami", "Trades on a friend's profile"), help: L("Sur le profil d'un joueur : cherche ses cartes qui vous intéressent et les vôtres qui l'intéressent.", "On a player's profile: finds their cards you want and your cards they want.")},
  {key: "sortThemes", group: L("Tri", "Sorting"), label: L("Étiquettes de thème", "Theme tags"), help: L("Le tri donne un thème à chaque carte (Sports, Histoire…). Désactivé, il ne pose plus que Doublon et les étiquettes « Pour : … » ; les étiquettes de thème déjà posées restent sur vos cartes et ne sont plus touchées.", "Sorting gives each card a theme (Sports, Histoire…). When off, it only sets Doublon and the \"Pour : …\" tags; theme tags already set stay on your cards and are no longer touched.")},
  {key: "favoriteTag", group: L("Tri", "Sorting"), label: L("Étiquette Favori", "Favori tag"), help: L("Le tri pose l'étiquette « Favori » sur vos exemplaires en favori (étoile du site) et la retire quand l'étoile est retirée, même avec « Ne pas trier les favoris » : la collection du site peut alors être filtrée sur vos favoris. Recalculée à chaque tri, y compris celui des nouvelles cartes. Une étiquette « Favori » que vous auriez créée vous-même est reprise. Désactivé, l'étiquette reste sur vos cartes et n'est plus touchée.", "Sorting puts the \"Favori\" tag on your favorite copies (the site's star) and removes it when the star is removed, even with \"Don't sort favorites\": the site's collection can then be filtered on your favorites. Recomputed on every sort, including the new-cards sort. A \"Favori\" tag you created yourself is taken over. When off, the tag stays on your cards and is no longer touched.")},
  {key: "skipStarred", group: L("Tri", "Sorting"), label: L("Ne pas trier les favoris", "Don't sort favorites"), help: L("Les exemplaires mis en favori (étoile du site) ne reçoivent ni ne perdent aucune étiquette du tri, Doublon compris (seule exception : l'étiquette Favori, si elle est activée). Ils comptent quand même pour signaler les autres exemplaires en Doublon.", "Copies marked as favorites (the site's star) never gain or lose a sorting tag, Doublon included (only exception: the Favori tag, if turned on). They still count when flagging the other copies as Doublon.")},
  {key: "packRecap", group: L("Paquets", "Packs"), label: L("Récapitulatif après un paquet", "Recap after a pack"), help: L("Bloc dans la page Paquets, affiché après la dernière carte révélée : nouveautés, doublons, prix du marché et valeur totale.", "Block on the Packs page, shown after the last card is revealed: new cards, duplicates, market prices and total value.")},
  {key: "packSuspense", group: L("Paquets", "Packs"), label: L("Suspense à la révélation", "Suspense on reveal"), help: L("Pendant la révélation d'un paquet, chaque carte reste face cachée et se charge de rareté en rareté, de Commune à la sienne, avec des effets de plus en plus marqués, puis éclate selon sa rareté. Plus la carte est rare, plus l'attente est longue. Un clic passe l'attente.", "While a pack is revealed, each card stays face down and charges up rarity by rarity, from Common to its own, with stronger effects at each step, then bursts open based on its rarity. The rarer the card, the longer the wait. A click skips the wait.")},
  {key: "packRoulette", group: L("Paquets", "Packs"), label: L("Roulette pour la dernière carte", "Roulette for the last card"), help: L("La dernière carte d'un paquet est révélée comme une caisse qu'on ouvre : une bande de dos de cartes, tirés selon vos taux de drop, défile sous un repère avec un cliquetis, ralentit et s'arrête sur la rareté de la carte, qui se révèle. Remplace le suspense pour cette carte seulement (environ 7 secondes). Un clic passe l'attente.", "The last card of a pack is revealed like a case being opened: a strip of card backs, drawn from your drop rates, scrolls under a marker with a clicking sound, slows down and stops on the card's rarity, which is then revealed. Replaces the suspense for that card only (about 7 seconds). A click skips the wait.")},
  {key: "revealTags", group: L("Paquets", "Packs"), label: L("Étiquettes et favori sous la carte", "Tags and favorite below the card"), help: L("Pendant la révélation, sous la carte (à sa droite sans la 3D du site, quand la place le permet) : son prix, ses étiquettes et l'étoile des favoris, pour la classer en un clic. Les mêmes boutons sont dans le récapitulatif.", "During the reveal, below the card (to its right without the site's 3D, when there is room): its price, its tags and the favorite star, to file it in one click. The same buttons are in the recap.")},
  {key: "pullStats", group: L("Paquets", "Packs"), label: L("Statistiques de tirage", "Pull stats"), help: L("Compte les raretés obtenues et affiche les taux de drop sur la page Paquets.", "Counts the rarities pulled and shows drop rates on the Packs page.")},
  {key: "openAll", group: L("Paquets", "Packs"), label: L("Bouton « Tout ouvrir »", "\"Open all\" button"), help: L("Sur la page Paquets : ouvre tous les paquets disponibles l'un après l'autre dès le clic, sans confirmation, et révèle leurs cartes au fur et à mesure.", "On the Packs page: opens all available packs one after another as soon as you click, without a confirmation, and reveals their cards as they come.")},
  {key: "openAllAnimation", group: L("Paquets", "Packs"), label: L("Animation de « Tout ouvrir »", "\"Open all\" animation"), help: L("Pendant « Tout ouvrir », les cartes de chaque paquet sont distribuées face cachée puis retournées une à une, avec des effets selon leur rareté. Désactivée : les cartes s'affichent directement, face visible.", "During \"Open all\", the cards of each pack are dealt face down then flipped one by one, with effects based on their rarity. Off: the cards are shown straight away, face up.")},
  {key: "autoSortPulls", group: L("Paquets", "Packs"), label: L("Trier automatiquement les cartes tirées", "Auto-sort pulled cards"), help: L("Dès l'ouverture d'un paquet, ajoute aux cartes tirées leur thème, les étiquettes « Pour : … » et Doublon. Seuls les nouveaux exemplaires sont touchés, rien n'est supprimé.", "As soon as a pack is opened, adds their theme, the \"Pour : …\" tags and Doublon to the pulled cards. Only the new copies are touched; nothing is removed.")},
  {key: "sortAfterPack", group: L("Paquets", "Packs"), label: L("Proposer de trier après un paquet", "Offer to sort after a pack"), help: L("Sans tri automatique : bouton pour classer les nouvelles cartes depuis le récapitulatif.", "Without auto-sort: a button to sort the new cards from the recap.")},
  {key: "tradeRecap", group: L("Échanges", "Trades"), label: L("Bilan dans la fenêtre d'échange", "Summary in the trade window"), help: L("Dans la fenêtre « Échanger avec … » du site : valeur au prix du marché de ce que vous donnez et de ce que vous recevez (WikiBidous compris), et la différence.", "In the site's \"Échanger avec …\" window: market value of what you give and what you get (WikiBidous included), and the difference.")},
  {key: "tradeFilter", group: L("Échanges", "Trades"), label: L("Filtre par prix dans la fenêtre d'échange", "Price filter in the trade window"), help: L("Dans la fenêtre « Échanger avec … » du site : filtre toute la collection de l'onglet ouvert (celle de l'ami ou la vôtre) par prix, comme les filtres de la collection, et ajoute les cartes trouvées à l'offre en un clic.", "In the site's \"Échanger avec …\" window: filters the whole collection of the open tab (your friend's or yours) by price, like the collection filters, and adds the cards found to the offer in one click.")},
  {key: "tradeValues", group: L("Échanges", "Trades"), label: L("Valeur des échanges", "Trade values"), help: L("Prix du marché de chaque carte et total de chaque côté des échanges en cours.", "Market price of each card and total for each side of ongoing trades.")},
  {key: "priceIndex", group: L("Marché", "Market"), label: L("Indexer les prix de ma collection", "Index my collection's prices"), help: L("Tient à jour en arrière-plan le prix de toutes les cartes de votre collection (une lecture à la fois, à la cadence du quota réglé, plafonnée chaque jour), tant qu'une page WikiMasters est ouverte. Les cartes affichées à l'écran ont leur prix tout de suite, même sans cette option. Des milliers de lectures par jour peuvent être prises par le site pour de l'automatisation : l'indexation s'arrête d'elle-même au premier refus du site.", "Keeps the price of every card in your collection up to date in the background (one read at a time, at the pace of your configured quota, capped each day), as long as a WikiMasters page is open. Cards shown on screen get their price right away, even without this option. Thousands of reads a day may be taken by the site for automation: indexing stops on its own as soon as the site refuses.")},
  {key: "priceIndexSpeed", group: L("Marché", "Market"), label: L("Vitesse de l'indexation", "Indexing speed"), help: L("Répartie entre les deux routes de l'onglet Marché d'une carte (historique et dernières ventes). Normale : une lecture toutes les 4 secondes (1 toutes les 8 s par route, 900 / h, 21 600 par jour au plus). Rapide : une lecture toutes les 2 secondes (1 toutes les 4 s par route, 1 800 / h, 43 200 par jour au plus). La cadence suit aussi le quota réglé dans « Prix et délais » ci-dessous.", "Split across the two routes of a card's Market tab (price history and recent sales). Normal: one read every 4 seconds (1 every 8 s per route, 900/hr, up to 21,600 a day). Fast: one read every 2 seconds (1 every 4 s per route, 1,800/hr, up to 43,200 a day). The pace also scales with the quota configured under \"Prices and timing\" below."), choices: [
    {id: "normal", label: L("Normale", "Normal")},
    {id: "fast", label: L("Rapide", "Fast")},
  ]},
  {key: "bidAlerts", group: L("Marché", "Market"), label: L("Alerte de fin d'enchère", "Auction ending alert"), help: L("Prévient quand une enchère où vous êtes dépassé se termine bientôt.", "Warns you when an auction where you have been outbid is ending soon.")},
  {key: "stonks", group: L("Marché", "Market"), label: L("Page Stonks", "Stonks page"), help: L("Entrée « Stonks » dans le menu du site : vos achats et ventes au marché par jour, semaine ou mois, et la plus-value de l'achat-revente. Historique seulement.", "\"Stonks\" entry in the site menu: your market purchases and sales by day, week or month, and the profit from flipping. History only.")},
  {key: "sniper", group: L("Marché", "Market"), label: L("Page Sniper", "Sniper page"), help: L("Entrée « Sniper » dans le menu du site : les enchères du marché dont la mise minimale est sous le prix du marché de la carte. Le marché n'est lu qu'à l'ouverture de la page et sur votre demande ; vous misez vous-même, sur la page de l'enchère.", "\"Sniper\" entry in the site menu: market auctions whose minimum bid is below the card's market price. The market is only read when you open the page and when you ask; you bid yourself, on the auction's page.")},
  {key: "autoClaimAchievements", group: L("Succès", "Achievements"), label: L("Réclamer les succès automatiquement", "Claim achievements automatically"), help: L("Réclame d'elle-même la récompense de chaque succès débloqué : au chargement d'une page WikiMasters, toutes les 15 minutes et après un paquet ou un échange. Sans cette option, le bouton « Tout réclamer » de l'onglet Succès le fait en un clic.", "Claims the reward of each unlocked achievement on its own: when a WikiMasters page loads, every 15 minutes and after a pack or a trade. Without this option, the \"Claim all\" button in the Achievements tab does it in one click.")},
  {key: "notificationSound", group: L("Confort", "Comfort"), label: L("Son de notification", "Notification sound"), help: L("Joue un son discret quand une nouvelle notification arrive.", "Plays a subtle sound when a new notification arrives.")},
];

const OFF_BY_DEFAULT = new Set(["packRoulette", "favoriteTag", "missingImages", "notificationSound", "autoSortPulls", "autoClaimAchievements", "skipStarred", "priceIndex"]);

// Activées par défaut pour une nouvelle installation seulement : une installation qui a déjà des
// réglages enregistrés, sans cette option, la garde désactivée (le joueur l'active dans les réglages)
const ON_FOR_NEW_INSTALLS = ["packSuspense"];

// Quota des lectures de prix (par fenêtre de 10 min et par rafale de 30 s, tous onglets compris).
// Par défaut : 60 / 10 min et 10 / 30 s ; modifiable par le joueur dans les Réglages.
export const PRICE_QUOTA_LIMITS = {
  window: {min: 2, max: 1200, default: 60},
  burst: {min: 2, max: 120, default: 10},
};

export function clampQuota(value, bounds) {
  const n = Math.round(Number(value));
  return value === "" || value == null || !Number.isFinite(n) ? bounds.default : Math.min(bounds.max, Math.max(bounds.min, n));
}

// Raretés choisies pour l'indexation des prix : dans l'ordre L → C, toutes par défaut (au moins une gardée)
export function normalizeIndexRarities(list) {
  if (!Array.isArray(list)) return [...RARITIES];
  const valid = RARITIES.filter((r) => list.includes(r));
  return valid.length ? valid : [...RARITIES];
}

export const DEFAULT_SETTINGS = {
  // Interrupteurs ; une option à choix (choices) a sa propre valeur, à sa clé
  features: Object.fromEntries(FEATURES.filter((f) => !f.choices).map((f) => [f.key, !OFF_BY_DEFAULT.has(f.key)])),
  // Ordre de la page Collection : id d'un choix de collectionOrder ("rarity" : celui du site)
  collectionOrder: "rarity",
  // Thèmes de tri modifiés par le joueur (différences avec core/themes.js, voir core/theme-set.js) ; null : par défaut
  themes: null,
  // Couleur de l'étiquette Doublon (celles des thèmes sont dans `themes`)
  themeColors: {},
  // Prix du marché : ventes sur les 12 dernières semaines nécessaires pour qu'il soit fiable
  minSales: PRICE_DEFAULTS.minSales,
  // Quota de lectures de prix (tous onglets compris) : fenêtre de 10 min et rafale de 30 s
  priceQuotaWindow: PRICE_QUOTA_LIMITS.window.default,
  priceQuotaBurst: PRICE_QUOTA_LIMITS.burst.default,
  // Indexation des prix de la collection : id d'un choix de priceIndexSpeed, et raretés à indexer
  priceIndexSpeed: "normal",
  priceIndexRarities: [...RARITIES],
  bidAlertMinutes: 2,
  // Page Paquets : place du récapitulatif et des taux de drop ("below" sous le contenu, "left" / "right" dans la marge)
  packDock: {recap: "below", rates: "below"},
};

// Couleurs de thèmes choisies avant l'éditeur de thèmes (v1.4) : reprises dans la liste des thèmes.
function migrateThemeColors(saved) {
  const themeColors = {...(saved.themeColors || {})};
  const legacy = Object.keys(themeColors).filter((name) => name !== DOUBLON);
  if (!legacy.length) return {themes: saved.themes || null, themeColors};
  const themes = storeThemes(applyTagColors(resolveThemes(saved.themes), themeColors), saved.themes || null);
  for (const name of legacy) delete themeColors[name];
  return {themes, themeColors};
}

// Réglages retirés (v2.7 : prix tirés de l'historique du site, durée de validité fixée par le contexte)
const RETIRED = ["priceMaxAgeHours", "skipFirstSales"];
const withoutRetired = (saved) => Object.fromEntries(Object.entries(saved).filter(([k]) => !RETIRED.includes(k)));

export const settings = persistentStore("settings", DEFAULT_SETTINGS, {
  merge: (saved) => ({
    ...DEFAULT_SETTINGS,
    ...withoutRetired(saved),
    priceQuotaWindow: clampQuota(saved.priceQuotaWindow, PRICE_QUOTA_LIMITS.window),
    priceQuotaBurst: clampQuota(saved.priceQuotaBurst, PRICE_QUOTA_LIMITS.burst),
    priceIndexRarities: normalizeIndexRarities(saved.priceIndexRarities),
    features: {...DEFAULT_SETTINGS.features, ...Object.fromEntries(ON_FOR_NEW_INSTALLS.map((k) => [k, false])), ...(saved.features || {})},
    packDock: {...DEFAULT_SETTINGS.packDock, ...(saved.packDock || {})},
    ...migrateThemeColors(saved),
  }),
});

export const isOn = (key) => settings.get().features[key] !== false;

// Option à montrer à l'ouverture de l'onglet Réglages (lien « Voir » d'une nouveauté)
export const settingsFocus = createStore({key: null});
