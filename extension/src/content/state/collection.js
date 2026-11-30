// Ma collection (exemplaires), lue dans Supabase. Gardée en mémoire quelques minutes ; les ids des
// cartes possédées sont aussi enregistrés pour les badges « possédée ». Défausse d'un exemplaire.
import {fetchAll, rest} from "../api/supabase";
import {site} from "../api/site";
import {ensureSession} from "../lib/session";
import {runAll} from "../lib/http";
import {createStore} from "../lib/store";
import {load, save} from "../lib/storage";
import {withLock} from "../lib/locks";
import {on} from "../lib/bus";

const MAX_AGE = 10 * 60 * 1000;
const SELECT = "id,card_id,count,starred,is_shiny,snapshot_rarity,obtained_at";
const CARD_FIELDS = "id,wikipedia_title,category,rarity,image_url,wikipedia_url,pageviews,hide_image";

export const owned = createStore({ids: new Set(), loadedAt: 0});
load("ownedCardIds", null).then((saved) => {
  if (saved && !owned.get().loadedAt) owned.set({ids: new Set(saved.ids), loadedAt: saved.at});
});

let cache = null;
let tagsCache = null;
let inflight = null;
// Incrémentée à chaque invalidation : une lecture commencée avant (paquet ouvert, tri appliqué…)
// ne remplace pas le cache par des données périmées.
let generation = 0;

// copies : [{id, card_id, count, starred, rarity, card: {…}}] ; withSummary : résumé Wikipédia inclus
export async function loadMyCollection({withSummary = false, force = false, onProgress} = {}) {
  if (!force && cache && Date.now() - cache.at < MAX_AGE && (cache.withSummary || !withSummary)) return cache.copies;
  if (!force && inflight && inflight.gen === generation && (!withSummary || inflight.withSummary)) return inflight.promise;
  const gen = generation;
  const fields = withSummary ? `${CARD_FIELDS},summary` : CARD_FIELDS;
  // Les cartes d'un même paquet partagent la même date : `id` départage pour une pagination stable
  const promise = fetchAll(`user_cards?select=${SELECT},cards(${fields})&order=obtained_at.desc,id.asc`, {onPage: onProgress, key: "id"}).then((rows) => {
    const copies = rows
      .filter((r) => r.cards)
      .map((r) => ({
        id: r.id,
        card_id: r.card_id,
        count: Math.max(1, Number(r.count) || 1),
        starred: Boolean(r.starred),
        is_shiny: Boolean(r.is_shiny),
        obtained_at: r.obtained_at,
        rarity: r.snapshot_rarity || r.cards.rarity,
        card: {...r.cards, image_url: r.cards.hide_image ? null : r.cards.image_url},
      }));
    if (gen === generation) {
      // Une lecture sans résumé ne remplace pas une lecture plus complète
      if (!(cache?.withSummary && !withSummary)) cache = {at: Date.now(), withSummary, copies};
      const ids = new Set(copies.map((c) => c.card_id));
      owned.set({ids, loadedAt: Date.now()});
      save("ownedCardIds", {ids: [...ids], at: Date.now()}).catch(() => {});
    }
    return copies;
  });
  const entry = {withSummary, promise, gen};
  inflight = entry;
  try {
    return await promise;
  } finally {
    if (inflight === entry) inflight = null;
  }
}

// Exemplaires réduits à la carte, à la rareté et au nombre ([{card_id, rarity, count}]), pour
// l'indexation des prix : la collection en mémoire si elle est fraîche, sinon une lecture limitée à
// ces champs (bien plus légère que celle de loadMyCollection, qui porte de quoi afficher les cartes).
export async function loadOwnedCards() {
  const brief = (c) => ({card_id: c.card_id, rarity: c.rarity, count: c.count});
  if (cache && Date.now() - cache.at < MAX_AGE) return cache.copies.map(brief);
  const gen = generation;
  const rows = await fetchAll("user_cards?select=id,card_id,count,snapshot_rarity,cards(rarity)&order=obtained_at.desc,id.asc", {key: "id"});
  const copies = rows.filter((r) => r.cards).map((r) => ({card_id: r.card_id, rarity: r.snapshot_rarity || r.cards.rarity, count: Math.max(1, Number(r.count) || 1)}));
  if (gen === generation) {
    const ids = new Set(copies.map((c) => c.card_id));
    owned.set({ids, loadedAt: Date.now()});
    save("ownedCardIds", {ids: [...ids], at: Date.now()}).catch(() => {});
  }
  return copies;
}

export function invalidateCollection() {
  generation++;
  cache = null;
  tagsCache = null;
}

// Étiquettes du joueur et leurs associations : {tags: [{id, name, color}], links: Map(id de
// user_cards → Set(id d'étiquette))}. Lecture étiquette par étiquette (une lecture de user_card_tags
// sans filtre dépasse le délai du serveur), 3 à la fois ; gardée en mémoire comme la collection et
// oubliée avec elle (tri appliqué, étiquette posée en un clic…).
export async function loadCollectionTags({force = false} = {}) {
  if (!force && tagsCache && Date.now() - tagsCache.at < MAX_AGE) return tagsCache.promise;
  const promise = (async () => {
    const session = await ensureSession();
    const tags = await rest(`tags?select=id,name,color&user_id=eq.${session.userId}&order=name.asc`, {retries: 3});
    const links = new Map();
    await runAll(
      tags,
      async (tag) => {
        const rows = await fetchAll(`user_card_tags?select=user_card_id&tag_id=eq.${tag.id}&order=user_card_id.asc`, {key: "user_card_id"});
        for (const {user_card_id: id} of rows) (links.get(id) ?? links.set(id, new Set()).get(id)).add(String(tag.id));
      },
      {concurrency: 3},
    );
    return {tags: tags.map((t) => ({...t, id: String(t.id)})), links};
  })();
  tagsCache = {at: Date.now(), promise};
  promise.catch(() => {
    if (tagsCache?.promise === promise) tagsCache = null;
  });
  return promise;
}

// Nouvelles cartes vues dans un paquet : la collection en mémoire n'est plus à jour
// (les ids possédés sont complétés par features/packs.js, qui a besoin de l'état d'avant).
on("pack-opened", ({method}) => method === "POST" && invalidateCollection());
// Défausse ou mise aux enchères faite avec les boutons du site (fenêtre d'une carte)
on("copy-discarded", () => invalidateCollection());
on("marketplace", ({method, path}) => method === "POST" && path === "/api/marketplace" && invalidateCollection());

export function addOwned(cardIds) {
  const ids = owned.get().ids;
  for (const id of cardIds) ids.add(id);
  owned.set({ids});
}

// Dernier exemplaire d'une carte défaussé
export function removeOwned(cardIds) {
  const ids = owned.get().ids;
  for (const id of cardIds) ids.delete(id);
  owned.set({ids});
}

// Défausse d'un exemplaire (id de user_cards) contre 1 WikiBidou, sur clic du joueur après
// confirmation. Sous le verrou du tri : une écriture d'étiquettes en cours (tri automatique des
// cartes tirées, tri appliqué) se termine avant que l'exemplaire disparaisse. Jamais rejouée ; sans
// réponse du site (e.uncertain), la défausse a peut-être eu lieu : la collection en mémoire est invalidée.
export async function discardCopy(userCardId) {
  try {
    await withLock("sort", () => site.discard(userCardId), {wait: true});
  } catch (e) {
    if (e.uncertain) invalidateCollection();
    throw e;
  }
  invalidateCollection();
  // Le site met à jour le solde de WikiBidous affiché quand il reçoit cet événement
  window.dispatchEvent(new CustomEvent("wikimasters:wikibidous-balance-refresh"));
}
