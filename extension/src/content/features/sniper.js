// Page « Sniper » : enchères du marché dont la mise minimale est sous le prix du marché de la carte.
// Lecture seule : aucune mise n'est faite ici, chaque enchère s'ouvre sur sa page du site. La page
// s'ouvre par l'entrée « Sniper » du menu du site et s'affiche à la place du contenu de la page en
// cours (adresse terminée par #sniper, features/site-page.js).
//
// Réseau : une page du marché (50 enchères, paramètres du site) à l'ouverture, au changement de tri
// ou de raretés et sur « Charger la suite », jamais d'elle-même. Le marché ne donne aucun prix : ceux
// des cartes passent par la file commune de state/prices.js, comme des cartes affichées (une dizaine
// par minute au plus). Un prix déjà en cache sert tout de suite, même ancien ; les cartes au prix
// inconnu sont lues d'abord, les moins chères de leur rareté en tête (sniperOrder), une enchère sur
// le point de finir est sautée, et les lectures d'une liste quittée (autre tri, autres raretés) sont
// abandonnées.
import {site} from "../api/site";
import {createStore} from "../lib/store";
import {loadPrices, entryOf, hasFreshPrice} from "../state/prices";
import {nextBid, isMySale, isLeading} from "./market";
import {createSitePage} from "./site-page";
import {rarityRank} from "../../../../core/prices";

// Tris du site pour /api/marketplace
export const SNIPER_SORTS = ["ending_soon", "price_asc", "price_desc", "recent"];
// Liste gardée quand on quitte la page et qu'on y revient dans ce délai (mêmes tri et raretés)
const KEEP = 60 * 1000;

export const auctionRarity = (a) => a.snapshot_rarity || a.card?.rarity;

// Bonnes affaires parmi les enchères, dans leur ordre : enchère en cours d'un autre joueur, prix du
// marché fiable (priceOf(cardId, rarity), null sinon) et remise d'au moins minDiscount %. La remise
// porte sur la mise minimale à proposer (nextBid : prix de départ, ou mise actuelle + 10 %), ce que
// le joueur paierait au mieux. [{auction, price, bid, discount, end, leading : ma mise est en tête}]
export function findDeals(auctions, priceOf, {minDiscount = 0, now = Date.now()} = {}) {
  const deals = [];
  for (const auction of auctions) {
    const end = new Date(auction.end_at).getTime();
    if (!(end > now) || (auction.status && auction.status !== "active") || isMySale(auction)) continue;
    const price = priceOf(auction.card_id, auctionRarity(auction));
    const bid = Number(nextBid(auction));
    if (!(price > 0) || !Number.isFinite(bid)) continue;
    const discount = Math.floor(((price - bid) / price) * 100);
    if (discount >= minDiscount) deals.push({auction, price, bid, discount, end, leading: Boolean(isLeading(auction))});
  }
  return deals;
}

// Ordre de lecture des prix : cartes sans prix connu d'abord (un prix ancien suffit pour afficher la
// remise, il est relu ensuite), puis de la mise la plus basse à la plus haute par rapport à la mise
// médiane de sa rareté dans la liste (là où une bonne affaire est la plus probable), la plus rare
// d'abord à égalité. known(cardId) : un prix est en cache. [{id, rarity}] sans doublon
export function sniperOrder(auctions, known) {
  const bids = new Map();
  for (const a of auctions) {
    const r = auctionRarity(a);
    (bids.get(r) || bids.set(r, []).get(r)).push(Number(nextBid(a)) || 0);
  }
  const median = new Map([...bids].map(([r, list]) => [r, list.sort((x, y) => x - y)[Math.floor(list.length / 2)] || 1]));
  const items = new Map();
  for (const a of auctions) {
    const rarity = auctionRarity(a);
    const ratio = (Number(nextBid(a)) || 0) / median.get(rarity);
    const prev = items.get(a.card_id);
    if (!prev || ratio < prev.ratio) items.set(a.card_id, {id: a.card_id, rarity, ratio, known: Boolean(known(a.card_id))});
  }
  return [...items.values()]
    .sort((a, b) => a.known - b.known || a.ratio - b.ratio || rarityRank(b.rarity) - rarityRank(a.rarity))
    .map(({id, rarity}) => ({id, rarity}));
}

// auctions : enchères lues (pages 1 à page), query : tri et raretés de la lecture
export const sniperState = createStore({auctions: [], page: 0, hasMore: false, loading: false, error: null, query: null, at: 0});

// Prix des cartes de la liste, par lots de 5 pour garder l'ordre de sniperOrder dans la file commune
// (qui sert sinon les plus rares d'abord), ordre recalculé à chaque lot : une enchère qui se termine
// avant la lecture de son prix (MIN_LEFT) n'en coûte pas. Arrêtés quand la liste change (signal).
const BATCH = 5;
const MIN_LEFT = 30 * 1000;
let pricing = null;
const known = (id) => Boolean(entryOf(id) && !entryOf(id).err);
async function readPrices(auctions, signal) {
  const asked = new Set();
  while (!signal.aborted) {
    const soon = Date.now() + MIN_LEFT;
    const live = auctions.filter((a) => new Date(a.end_at).getTime() > soon && !asked.has(a.card_id));
    const batch = sniperOrder(live, known).filter((it) => !hasFreshPrice(it.id)).slice(0, BATCH);
    if (!batch.length) return;
    for (const it of batch) asked.add(it.id);
    await loadPrices(batch, {signal}).catch(() => {});
  }
}

const queryOf = (sort, rarities) => `${sort}|${[...rarities].sort().join(",")}`;
let reading = 0;

// Première page pour ce tri et ces raretés (gardée KEEP si elle vient d'être lue, sauf force), ou la
// page suivante (more). Une lecture plus ancienne encore en cours est ignorée à son retour.
export async function loadSniper({sort = "recent", rarities = [], more = false, force = false} = {}) {
  if (!SNIPER_SORTS.includes(sort)) return;
  const s = sniperState.get();
  const query = queryOf(sort, rarities);
  if (more) {
    if (s.query !== query || !s.hasMore || s.loading) return;
  } else if (!force && s.query === query && !s.error && (s.loading || Date.now() - s.at < KEEP)) return;
  const read = ++reading;
  const page = more ? s.page + 1 : 1;
  if (!more) {
    pricing?.abort();
    pricing = new AbortController();
  }
  const {signal} = pricing;
  sniperState.set(more ? {loading: true, error: null} : {auctions: [], page: 0, hasMore: false, loading: true, error: null, query});
  try {
    const res = await site.marketplaceSearch({page, rarities, sort});
    if (read !== reading) return;
    const known = more ? sniperState.get().auctions : [];
    const seen = new Set(known.map((a) => a.id));
    const fresh = (Array.isArray(res?.auctions) ? res.auctions : []).filter((a) => a?.id && a.card_id && !seen.has(a.id));
    sniperState.set({auctions: [...known, ...fresh], page, hasMore: Boolean(res?.hasMore), loading: false, at: Date.now()});
    readPrices(fresh, signal);
  } catch (e) {
    if (read === reading) sniperState.set({loading: false, error: e?.message || String(e)});
  }
}

// --- Ouverture de la page (features/site-page.js)
const route = createSitePage("#sniper");
export const sniperPage = route.page;
export const isSniperOpen = route.isOpen;
export const openSniper = route.open;
export const closeSniper = route.close;
export const startSniperRoute = route.startRoute;
