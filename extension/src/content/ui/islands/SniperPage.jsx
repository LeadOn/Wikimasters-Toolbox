// Page « Sniper » : enchères du marché sous le prix du marché de leur carte. Affichée dans la page du
// site, à la place de son contenu (features/sniper.js). Lecture seule : chaque enchère s'ouvre sur sa
// page du site, où le joueur mise lui-même.
import {useEffect, useMemo, useState} from "preact/hooks";
import {useStore} from "../../lib/store";
import {sniperState, loadSniper, findDeals, auctionRarity, SNIPER_SORTS} from "../../features/sniper";
import {priceOf, priceStatus, priceVersion} from "../../state/prices";
import {CardRow, Icon, Mark, Notice, Progress, Rarity, duration, fmt} from "../components";
import {RARITIES, RARITY_LABEL} from "../../../../../core";
import {L} from "../../../shared/i18n";

const SORT_LABELS = {
  ending_soon: L("Fin imminente", "Ending soon"),
  price_asc: L("Prix croissant", "Price: low to high"),
  price_desc: L("Prix décroissant", "Price: high to low"),
  recent: L("Plus récentes", "Newest"),
};
const DISCOUNTS = [0, 10, 25, 50];

export function SniperPage() {
  const s = useStore(sniperState);
  useStore(priceVersion);
  // Plus récentes : les enchères ont encore du temps devant elles quand leur prix est lu
  const [sort, setSort] = useState("recent");
  const [rarities, setRarities] = useState([]);
  const [minDiscount, setMinDiscount] = useState(25);
  const [now, setNow] = useState(Date.now());
  // Temps restant des enchères affichées
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    loadSniper({sort, rarities});
  }, [sort, rarities.join()]);

  const deals = useMemo(() => findDeals(s.auctions, priceOf, {minDiscount, now}), [s.auctions, minDiscount, now, priceVersion.get()]);
  // Cartes distinctes de la liste, et celles dont le prix n'a encore jamais été lu
  const cards = useMemo(() => new Set(s.auctions.map((a) => a.card_id)).size, [s.auctions]);
  const pending = useMemo(() => new Set(s.auctions.filter((a) => priceStatus(a.card_id, auctionRarity(a)) === "unknown").map((a) => a.card_id)).size, [s.auctions, priceVersion.get()]);
  const toggle = (r) => setRarities(rarities.includes(r) ? rarities.filter((x) => x !== r) : [...rarities, r]);

  return (
    <div class="stonks sniper">
      <header class="stonks-head">
        <Mark size={30} />
        <div style={{flex: 1, minWidth: 0}}>
          <div class="eyebrow">WikiMasters Toolbox</div>
          <h1>Sniper</h1>
        </div>
        <button class="btn sm" disabled={s.loading} onClick={() => loadSniper({sort, rarities, force: true})}>
          <Icon name="refresh" size={14} /> {L("Actualiser", "Refresh")}
        </button>
      </header>
      <p class="stonks-lead">
        {L(
          "Enchères du marché dont la mise minimale est sous le prix du marché de la carte, dans sa rareté. Seules les cartes au prix fiable apparaissent ; la remise compare ce prix à la mise que vous auriez à proposer.",
          "Market auctions whose minimum bid is below the card's market price, in its rarity. Only cards with a reliable price are shown; the discount compares that price with the bid you would have to place.",
        )}
      </p>
      <div class="box stack">
        <div class="filter-row">
          <span class="filter-k">{L("Raretés", "Rarities")}</span>
          <div class="chips" role="group" aria-label={L("Raretés", "Rarities")}>
            {RARITIES.map((r) => (
              <button key={r} class={`chip${rarities.includes(r) ? " on" : ""}`} aria-pressed={rarities.includes(r)} title={RARITY_LABEL[r]} onClick={() => toggle(r)}>
                <Rarity r={r} />
              </button>
            ))}
          </div>
        </div>
        <div class="filter-row">
          <span class="filter-k">{L("Remise", "Discount")}</span>
          <div class="seg" role="group" aria-label={L("Remise minimale", "Minimum discount")}>
            {DISCOUNTS.map((d) => (
              <button key={d} class={minDiscount === d ? "on" : ""} aria-pressed={minDiscount === d} onClick={() => setMinDiscount(d)}>
                {d ? `≥ ${d} %` : L("Toutes", "Any")}
              </button>
            ))}
          </div>
        </div>
        <div class="filter-row">
          <span class="filter-k">{L("Tri", "Sort")}</span>
          <select class="mini-select" aria-label={L("Tri du marché", "Market sort")} value={sort} onChange={(e) => setSort(e.currentTarget.value)}>
            {SNIPER_SORTS.map((id) => (
              <option key={id} value={id}>
                {SORT_LABELS[id]}
              </option>
            ))}
          </select>
        </div>
      </div>
      {s.error && (
        <Notice type="error">
          {L("Marché illisible : ", "Could not read the market: ")}
          {s.error}{" "}
          <button class="btn sm" onClick={() => loadSniper({sort, rarities, force: true})}>
            {L("Réessayer", "Retry")}
          </button>
        </Notice>
      )}
      {s.loading && !s.auctions.length && <Progress done={0} total={0} label={L("Lecture du marché…", "Reading the market…")} />}
      <div class="small muted">
        {L(`${fmt(s.auctions.length)} enchères parcourues · ${fmt(deals.length)} sous le prix du marché`, `${fmt(s.auctions.length)} auctions scanned · ${fmt(deals.length)} below market price`)}
      </div>
      {pending > 0 && (
        <div class="box stack">
          <Progress done={cards - pending} total={cards} label={L("Prix des cartes lus", "Card prices read")} />
          <div class="help">
            {L(
              "Le marché ne donne pas les prix : chaque carte est lue à part, au rythme du quota des prix (une dizaine par minute), les moins chères de leur rareté d'abord. Les bonnes affaires s'ajoutent au fil des lectures ; un prix lu reste connu pour vos prochaines visites.",
              "The market doesn't give prices: each card is read separately, at the pace of the price quota (about ten a minute), the cheapest for their rarity first. Deals are added as prices come in; a price once read stays known for your next visits.",
            )}
          </div>
        </div>
      )}
      {deals.length ? (
        <div class="cards">
          {deals.map(({auction: a, price, bid, discount, end, leading}) => (
            <CardRow
              key={a.id}
              card={a.card}
              rarity={auctionRarity(a)}
              price={price}
              badges={[
                {label: `−${discount} %`, type: "ok"},
                {label: L(`mise ${fmt(bid)} ₩`, `bid ${fmt(bid)} ₩`), type: "accent"},
                {label: duration(end - now), type: end - now < 2 * 60 * 1000 ? "danger" : ""},
                leading && {label: L("en tête", "leading"), type: "me"},
              ]}
              action={
                <a class="btn sm ghost" href={`/marketplace/${encodeURIComponent(a.id)}`} title={L("Ouvrir l'enchère pour miser", "Open the auction to bid")}>
                  {L("Voir", "View")}
                </a>
              }
            />
          ))}
        </div>
      ) : (
        !s.loading && (
          <div class="empty">
            {pending
              ? L("Aucune bonne affaire parmi les prix déjà lus : la liste se complète au fil des lectures.", "No deal among the prices read so far: the list fills in as prices come in.")
              : L("Aucune enchère sous le prix du marché pour ces critères.", "No auction below market price for these filters.")}
          </div>
        )
      )}
      {s.hasMore && (
        <div class="row">
          <button class="btn" disabled={s.loading} onClick={() => loadSniper({sort, rarities, more: true})}>
            {s.loading ? L("Lecture…", "Reading…") : L("Charger la suite", "Load more")}
          </button>
        </div>
      )}
    </div>
  );
}
