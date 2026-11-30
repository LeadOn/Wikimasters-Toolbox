// Repère les enchères dont la mise actuelle est sous le prix moyen connu.
import {useEffect, useMemo, useRef, useState} from "preact/hooks";
import {useStore} from "../../lib/store";
import {site} from "../../api/site";
import {sniperPage} from "../../features/sniper";
import {priceOf, priceStatus, priceVersion, loadPrices} from "../../state/prices";
import {msLeft} from "../../features/market";
import {CardRow, Icon, Notice, Progress, Toggle, duration} from "../components";
import {L} from "../../../shared/i18n";

const SORTS = [
  ["ending_soon", L("Fin imminente", "Ending soon")],
  ["price_asc", L("Prix croissant", "Price: low to high")],
  ["price_desc", L("Prix décroissant", "Price: high to low")],
  ["recent", L("Plus récentes", "Newest")],
];
const RARITIES = ["L", "UR", "SR", "R", "PC", "C"];
const ENDING_WINDOW = 60_000;
const isActiveAuction = (a) => {
  const end = new Date(a.end_at).getTime();
  return (!a.status || a.status === "active") && Number.isFinite(end) && end > Date.now();
};
const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  if (!sorted.length) return null;
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};

export function SniperTab() {
  const [rarities, setRarities] = useState([]);
  const [discount, setDiscount] = useState(25);
  const [autoScan, setAutoScan] = useState(false);
  const [sort, setSort] = useState("recent");
  const [auctions, setAuctions] = useState([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [error, setError] = useState("");
  const [now, setNow] = useState(Date.now());
  const requestId = useRef(0);
  const {open: pageOpen} = useStore(sniperPage);
  useStore(priceVersion);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchPage = async (first = false, background = false) => {
    const request = ++requestId.current;
    setLoading(true); setError("");
    setShowLoader(!background && auctions.length === 0);
    let nextPage = first ? 1 : page + 1;
    const rows = first ? [] : [...auctions];
    let more = true;
    try {
      // Une seule page (50 enchères) et seulement 20 prix étaient examinés : les bonnes affaires
      // étaient donc presque toutes invisibles. Au démarrage, lire jusqu'à trois pages du marché.
      const count = first ? 3 : 1;
      for (let i = 0; i < count; i++) {
        if (i > 0 && autoScan) await new Promise((resolve) => setTimeout(resolve, 1800));
        if (request !== requestId.current) return;
        const res = await site.marketplaceSearch({page: nextPage, rarities, sort});
        if (request !== requestId.current) return;
        rows.push(...(res.auctions || []).filter(isActiveAuction));
        more = Boolean(res.hasMore);
        if (!more) break;
        nextPage++;
      }
      if (request !== requestId.current) return;
      const unique = [...new Map(rows.map((a) => [a.id, a])).values()];
      setAuctions(unique);
      setPage(nextPage - (more ? 1 : 0));
      setHasMore(more);
      // Estime la remise des cartes sans prix à partir de la médiane connue de leur rareté.
      // Les meilleures estimations passent en premier dans la file; le prix réel confirme ensuite.
      const knownByRarity = new Map();
      const bidsByRarity = new Map();
      for (const a of unique) {
        const rarity = a.snapshot_rarity || a.card?.rarity;
        const bid = Number(a.current_bid ?? a.base_amount) || 0;
        if (!bidsByRarity.has(rarity)) bidsByRarity.set(rarity, []);
        bidsByRarity.get(rarity).push(bid);
        const average = priceOf(a.card_id, rarity);
        if (average != null) {
          if (!knownByRarity.has(rarity)) knownByRarity.set(rarity, []);
          knownByRarity.get(rarity).push(average);
        }
      }
      const benchmarks = new Map([...knownByRarity].map(([r, values]) => [r, median(values)]));
      const bidBenchmarks = new Map([...bidsByRarity].map(([r, values]) => [r, median(values)]));
      const rankByCard = new Map();
      for (const a of unique) {
        const rarity = a.snapshot_rarity || a.card?.rarity;
        const bid = Number(a.current_bid ?? a.base_amount) || 0;
        const average = priceOf(a.card_id, rarity) ?? benchmarks.get(rarity);
        // Sans prix de référence disponible, une mise basse dans sa rareté est le meilleur indice.
        const estimate = average > 0 ? (average - bid) / average : -(bid / (bidBenchmarks.get(rarity) || bid || 1));
        rankByCard.set(a.card_id, Math.max(rankByCard.get(a.card_id) ?? -Infinity, 1000 + estimate));
      }
      const items = [...rankByCard].map(([id]) => ({id, rarity: unique.find((a) => a.card_id === id)?.snapshot_rarity || unique.find((a) => a.card_id === id)?.card?.rarity}));
      // Un seul lot agrégé respecte le quota partagé; rank donne la main aux remises estimées les plus fortes.
      loadPrices(items, {rank: (item) => rankByCard.get(item.id) || 0});
    } catch (e) {
      if (request === requestId.current) {
        setAuctions(rows);
        setError(e.message || L("Le marché est indisponible.", "The market is unavailable."));
      }
    }
    finally {
      if (request === requestId.current) {
        setLoading(false);
        setShowLoader(false);
      }
    }
  };

  useEffect(() => { setAuctions([]); setPage(0); setHasMore(true); fetchPage(true); return () => { requestId.current++; }; }, [sort, rarities.join(",")]);

  useEffect(() => {
    if (!pageOpen) { setAutoScan(false); return; }
    if (!autoScan || loading) return;
    // Une pause entre chaque page limite le rythme réseau; après la dernière page, on attend avant
    // de recommencer au début pour repérer les nouvelles enchères.
    const timer = setTimeout(() => fetchPage(!hasMore, true), error ? 30000 : hasMore ? 1800 : 60000);
    return () => clearTimeout(timer);
  }, [pageOpen, autoScan, loading, hasMore, page, sort, rarities.join(",")]);

  const deals = useMemo(() => auctions.map((a) => {
    const avg = priceOf(a.card_id, a.snapshot_rarity || a.card?.rarity, {shiny: a.is_shiny});
    const bid = Number(a.current_bid ?? a.base_amount);
    return {...a, avg, bid, discount: avg > 0 ? Math.floor((avg - bid) / avg * 100) : null};
  }).filter((a) => a.avg > 0 && a.discount >= discount && msLeft(a) > 0 && (sort !== "ending_soon" || msLeft(a) <= ENDING_WINDOW))
    .sort((a, b) => sort === "ending_soon" ? msLeft(a) - msLeft(b) : sort === "price_desc" ? b.bid-a.bid : a.bid-b.bid), [auctions, discount, sort, now, priceVersion.get().v]);
  const waitingForPrices = auctions.filter((a) => priceStatus(a.card_id, a.snapshot_rarity || a.card?.rarity) === "unknown").length;

  return <div class="stack sniper-page">
    <header class="sniper-page-head">
      <span class="sniper-page-logo"><Icon name="sniper" size={25} /></span>
      <div class="sniper-page-intro"><span class="eyebrow">{L("MARCHÉ · BONNES AFFAIRES", "MARKET · DEAL FINDER")}</span><h1>Sniper</h1><p>{L("Repérez les enchères sous leur prix moyen du marché. Seuls les prix fiables déjà connus ou chargés apparaissent.", "Find auctions below their average market price. Only reliable prices already known or loaded are shown.")}</p></div>
    </header>
    <div class="box sniper-filters">
      <div class="sniper-filter-group sniper-rarities">
        <span class="sniper-filter-label">{L("Rareté", "Rarity")}</span>
        <div class="sniper-rarity-list">{RARITIES.map((r) => <button key={r} class={`sniper-rarity${rarities.includes(r) ? " on" : ""}`} style={{"--rarity": `var(--r-${r})`}} aria-pressed={rarities.includes(r)} onClick={() => setRarities(rarities.includes(r) ? rarities.filter((x) => x !== r) : [...rarities, r])}><span class={`rarity ${r}`}>{r}</span></button>)}</div>
      </div>
      <label class="sniper-filter-group sniper-sort"><span class="sniper-filter-label">{L("Trier par", "Sort by")}</span><select value={sort} onChange={(e) => setSort(e.currentTarget.value)}>{SORTS.map(([v, label]) => <option value={v}>{label}</option>)}</select></label>
      <label class="sniper-filter-group sniper-discount"><span class="sniper-filter-label">{L("Remise minimale", "Minimum discount")} <strong>{discount}%</strong></span><input type="range" min="0" max="100" step="5" value={discount} aria-label={L("Remise minimale", "Minimum discount")} onInput={(e) => setDiscount(Number(e.currentTarget.value))} /></label>
      <div class="sniper-auto-scan" title={L("Parcourt le marché page par page et recommence après une pause.", "Scans the market page by page and starts over after a pause.")}><span class="sniper-filter-label">{L("Recherche continue", "Continuous search")}</span><Toggle checked={autoScan} label={L("Activer la recherche continue", "Enable continuous search")} onChange={(enabled) => {setAutoScan(enabled); if (enabled) fetchPage(true);}} /></div>
      <button class="btn sm sniper-refresh" disabled={loading} onClick={() => fetchPage(true)}>{L("Actualiser", "Refresh")}</button>
    </div>
    {error && <Notice type="error">{error}</Notice>}
    {showLoader && loading && <Progress done={0} total={0} label={L("Lecture du marché et des prix…", "Loading market and prices…")} />}
    <div class="small muted">{L(`${auctions.length} enchères parcourues · ${deals.length} bonnes affaires${waitingForPrices ? ` · prix en attente pour ${waitingForPrices} cartes` : ""}`, `${auctions.length} auctions scanned · ${deals.length} deals${waitingForPrices ? ` · prices pending for ${waitingForPrices} cards` : ""}`)}</div>
    {deals.length ? <div class="cards">{deals.map((a) => <CardRow key={a.id} card={a.card} rarity={a.snapshot_rarity} price={a.avg} badges={[{label:`−${a.discount}%`,type:"ok"},{label:`${a.bid.toLocaleString()} ₩`,type:"accent"},{label:duration(msLeft(a)),type:msLeft(a)<120000?"danger":""}]} action={<a class="btn sm primary" href={`/marketplace/${a.id}`}>{L("Voir l'enchère", "View auction")}</a>} />)}</div> : !loading && <p class="help">{L("Aucune enchère correspondante avec un prix fiable connu.", "No matching auctions with a known reliable price.")}</p>}
    {hasMore && <div class="row"><button class="btn" disabled={loading} onClick={() => fetchPage(false)}>{L("Charger la suite", "Load more")}</button></div>}
  </div>;
}
