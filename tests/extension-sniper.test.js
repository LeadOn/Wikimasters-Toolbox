// Page Sniper : enchères sous le prix du marché (remise sur la mise minimale, enchères finies et mes
// ventes écartées) ; une page du marché par demande, avec les paramètres du site, jamais d'elle-même ;
// prix de ses cartes par la file commune, comme des cartes affichées.
const test = require("node:test");
const assert = require("node:assert/strict");
const {loadExtensionModule, response, fakeJwt, sessionCookie} = require("./helpers/extension");

function fakeBrowser() {
  Object.defineProperty(globalThis.navigator, "locks", {value: undefined, configurable: true});
  const target = new EventTarget();
  globalThis.window = globalThis;
  globalThis.addEventListener = target.addEventListener.bind(target);
  globalThis.removeEventListener = target.removeEventListener.bind(target);
  globalThis.dispatchEvent = target.dispatchEvent.bind(target);
  const exp = Math.floor(Date.now() / 1000) + 3600;
  globalThis.document = {addEventListener() {}, visibilityState: "visible", cookie: sessionCookie({userId: "me", token: fakeJwt({sub: "me", exp}), expiresAt: exp})};
  const data = {};
  globalThis.chrome = {
    runtime: {id: "test"},
    storage: {
      local: {
        get: async (key) => Object.fromEntries([].concat(key).filter((k) => k in data).map((k) => [k, data[k]])),
        set: async (obj) => Object.assign(data, structuredClone(obj)),
        remove: async (key) => [].concat(key).forEach((k) => delete data[k]),
      },
      onChanged: {addListener() {}, removeListener() {}},
    },
  };
}

const NOW = Date.parse("2026-11-30T12:00:00Z");
const at = (min) => new Date(NOW + min * 60e3).toISOString();

test("bonnes affaires : remise sur la mise minimale, prix fiable seulement, enchères finies et mes ventes écartées", () => {
  fakeBrowser();
  const {findDeals} = loadExtensionModule("extension/src/content/features/sniper.js");
  const prices = {c1: 100, c2: 100, c3: 100, c4: null, c5: 100, c6: 100};
  const priceOf = (id) => prices[id] ?? null;
  const auctions = [
    {id: "a1", card_id: "c1", snapshot_rarity: "R", base_amount: 50, end_at: at(5)}, // sans mise : prix de départ
    {id: "a2", card_id: "c2", snapshot_rarity: "R", base_amount: 10, current_bid: 60, end_at: at(5)}, // mise minimale 66
    {id: "a3", card_id: "c3", snapshot_rarity: "R", base_amount: 10, end_at: at(-1)}, // finie
    {id: "a4", card_id: "c4", snapshot_rarity: "R", base_amount: 10, end_at: at(5)}, // pas de prix fiable
    {id: "a5", card_id: "c5", snapshot_rarity: "R", base_amount: 10, end_at: at(5), seller_id: "me"}, // ma vente
    {id: "a6", card_id: "c6", snapshot_rarity: "R", base_amount: 10, current_bid: 20, current_bidder_id: "me", end_at: at(5)}, // je mène
  ];
  const deals = findDeals(auctions, priceOf, {minDiscount: 0, now: NOW});
  assert.deepEqual(
    deals.map((d) => [d.auction.id, d.bid, d.discount, d.leading]),
    [
      ["a1", 50, 50, false],
      ["a2", 66, 34, false],
      ["a6", 22, 78, true],
    ],
    "dans l'ordre du marché",
  );
  assert.deepEqual(findDeals(auctions, priceOf, {minDiscount: 40, now: NOW}).map((d) => d.auction.id), ["a1", "a6"], "remise minimale");
});

function load(pages) {
  fakeBrowser();
  const market = [];
  const priceReads = [];
  globalThis.fetch = async (url) => {
    url = String(url);
    if (url.startsWith("/api/marketplace?")) {
      market.push(new URL(url, "https://www.wiki-masters.com").searchParams);
      return response(200, pages[market.at(-1).get("page")]);
    }
    const m = /\/api\/marketplace\/cards\/([^/]+)\/price-history$/.exec(url);
    if (m) priceReads.push(m[1]);
    return response(200, {computed_at: new Date().toISOString(), by_rarity: {}});
  };
  const mods = loadExtensionModule({sniper: "extension/src/content/features/sniper.js", prices: "extension/src/content/state/prices.js"});
  return {...mods, market, priceReads};
}

const auction = (id, card) => ({id, card_id: card, snapshot_rarity: "R", base_amount: 10, end_at: new Date(Date.now() + 3600e3).toISOString(), card: {id: card, rarity: "R"}});

test("lecture du marché : une page par demande, paramètres du site, gardée un moment, page suivante sur demande", async () => {
  const pages = {
    1: {auctions: [auction("a1", "c1"), auction("a2", "c2")], hasMore: true},
    2: {auctions: [auction("a2", "c2"), auction("a3", "c3")], hasMore: false},
  };
  const m = load(pages);
  await m.prices.ready;
  await m.sniper.loadSniper({sort: "ending_soon", rarities: ["R", "L"]});
  assert.equal(m.market.length, 1);
  const q = m.market[0];
  assert.deepEqual([q.get("page"), q.get("limit"), q.get("sort"), q.getAll("rarity").sort().join()], ["1", "50", "ending_soon", "L,R"]);
  assert.deepEqual(m.sniper.sniperState.get().auctions.map((a) => a.id), ["a1", "a2"]);

  // Même tri et mêmes raretés juste après (page rouverte) : rien n'est relu
  await m.sniper.loadSniper({sort: "ending_soon", rarities: ["L", "R"]});
  assert.equal(m.market.length, 1, "liste gardée");

  await m.sniper.loadSniper({sort: "ending_soon", rarities: ["R", "L"], more: true});
  assert.equal(m.market[1].get("page"), "2");
  assert.deepEqual(m.sniper.sniperState.get().auctions.map((a) => a.id), ["a1", "a2", "a3"], "sans doublon");
  assert.equal(m.sniper.sniperState.get().hasMore, false);
  await m.sniper.loadSniper({sort: "ending_soon", rarities: ["R", "L"], more: true});
  assert.equal(m.market.length, 2, "plus de page suivante");

  // Tri inconnu du site : refusé sans requête
  await m.sniper.loadSniper({sort: "discount"});
  assert.equal(m.market.length, 2);

  // Prix des cartes lues, sans la voie lente (plafond journalier de l'indexation intact)
  const end = Date.now() + 2000;
  while (m.priceReads.length < 3 && Date.now() < end) await new Promise((r) => setTimeout(r, 10));
  assert.deepEqual([...m.priceReads].sort(), ["c1", "c2", "c3"]);
  assert.equal(m.prices.slowBudget.get().count, 0, "voie lente intacte");
});

test("lecture du marché : un changement de tri ignore la réponse d'une lecture plus ancienne", async () => {
  let release;
  const slow = new Promise((r) => (release = r));
  fakeBrowser();
  globalThis.fetch = async (url) => {
    url = String(url);
    if (!url.startsWith("/api/marketplace?")) return response(200, {computed_at: new Date().toISOString(), by_rarity: {}});
    const sort = new URL(url, "https://www.wiki-masters.com").searchParams.get("sort");
    if (sort === "recent") await slow;
    return response(200, {auctions: [auction(`${sort}-1`, `${sort}-c`)], hasMore: false});
  };
  const {loadSniper, sniperState} = loadExtensionModule("extension/src/content/features/sniper.js");
  const first = loadSniper({sort: "recent"});
  await loadSniper({sort: "price_asc"});
  release();
  await first;
  assert.deepEqual(sniperState.get().auctions.map((a) => a.id), ["price_asc-1"]);
  assert.equal(sniperState.get().loading, false);
});

test("ordre de lecture des prix : prix inconnus d'abord, mise la plus basse de sa rareté en tête", () => {
  fakeBrowser();
  const {sniperOrder} = loadExtensionModule("extension/src/content/features/sniper.js");
  const a = (id, card, rarity, base) => ({id, card_id: card, snapshot_rarity: rarity, base_amount: base, end_at: at(5)});
  const auctions = [
    a("1", "sr-cher", "SR", 100),
    a("2", "sr-moyen", "SR", 60),
    a("3", "sr-bas", "SR", 20),
    a("4", "c-bas", "C", 1),
    a("5", "c-moyen", "C", 3),
    a("6", "connu", "SR", 5),
    a("7", "sr-bas", "SR", 90), // même carte, mise plus haute : la plus basse compte ; à égalité, la plus rare d'abord
  ];
  const order = sniperOrder(auctions, (id) => id === "connu").map((it) => it.id);
  assert.deepEqual(order, ["sr-bas", "c-bas", "sr-moyen", "c-moyen", "sr-cher", "connu"]);
});

test("lecture du marché : les prix d'une liste quittée ne sont plus lus", async () => {
  const pages = {1: {auctions: Array.from({length: 30}, (_, i) => auction(`old${i}`, `old-c${i}`)), hasMore: false}};
  const m = load(pages);
  await m.prices.ready;
  await m.sniper.loadSniper({sort: "recent"});
  const end = Date.now() + 2000;
  while (!m.priceReads.length && Date.now() < end) await new Promise((r) => setTimeout(r, 10));
  await new Promise((r) => setTimeout(r, 100));
  const before = m.priceReads.length;
  assert.ok(before > 0 && before < 30, `lecture commencée, au rythme du budget (${before})`);
  // Autre tri : autres enchères ; les cartes de l'ancienne liste quittent la file
  pages[1] = {auctions: [auction("new1", "new-c1")], hasMore: false};
  await m.sniper.loadSniper({sort: "price_asc"});
  await new Promise((r) => setTimeout(r, 200));
  // Au plus les 2 lectures déjà parties (cartes affichées : 2 à la fois) ; la nouvelle carte passe
  // ensuite, avant les 20 et quelques cartes de l'ancienne liste qui attendaient
  const later = m.priceReads.slice(before);
  assert.ok(later.filter((id) => id.startsWith("old-")).length <= 2, `lectures de l'ancienne liste déjà parties seulement (${later})`);
  assert.ok(later.includes("new-c1"), "la carte de la nouvelle liste est lue");
  assert.equal(m.sniper.sniperState.get().auctions[0].id, "new1");
});

test("lecture du marché : une enchère sur le point de finir ne coûte pas de lecture de prix", async () => {
  const soon = {...auction("bientot", "c-bientot"), end_at: new Date(Date.now() + 10e3).toISOString()};
  const m = load({1: {auctions: [soon, auction("a1", "c1")], hasMore: false}});
  await m.prices.ready;
  await m.sniper.loadSniper({sort: "recent"});
  const end = Date.now() + 2000;
  while (!m.priceReads.length && Date.now() < end) await new Promise((r) => setTimeout(r, 10));
  await new Promise((r) => setTimeout(r, 100));
  assert.deepEqual(m.priceReads, ["c1"]);
});
