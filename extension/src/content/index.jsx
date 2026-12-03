// Point d'entrée de WikiMasters Toolbox dans les pages wiki-masters.com (monde isolé).
import {render} from "preact";
import {createStore, useStore} from "./lib/store";
import {ext, extensionAlive} from "./lib/ext";
import {startHookBridge, emit} from "./lib/bus";
import {startRegistry} from "./lib/registry";
import {readSession} from "./lib/session";
import {settings} from "./state/settings";
import {profiles} from "./state/profiles";
import {packsStatus} from "./features/packs";
import {startBidAlerts} from "./features/market";
import {startAuctionTab} from "./features/auction-tab";
import {startAchievements} from "./features/achievements";
import {startSiteDom, watchRoute} from "./features/site-dom";
import {startNotificationSound} from "./features/notify";
import {startStonksRoute} from "./features/stonks";
import {startSniperRoute} from "./features/sniper";
import {planSort} from "./features/sorter";
import {startPriceIndex, indexProgress, indexState} from "./state/price-index";
import {isOn} from "./state/settings";
import {slowBudget, slowSpeed, slowStoppedBy} from "./state/prices";
import {disclaimer, disclaimerView, isAccepted, mustAsk} from "./state/disclaimer";
import {farewell, farewellView, isDisabled} from "./state/farewell";
import {App, openPanel} from "./ui/App";
import {Disclaimer} from "./ui/Disclaimer";
import {Farewell} from "./ui/Farewell";
import {announceNews} from "./ui/tabs/NewsTab";
import {hasNews} from "./state/news";
import {toast, errorMessage} from "./ui/feedback";
import panelCss from "./ui/panel.css";

if (!window.__wmtContent) {
  window.__wmtContent = true;

  // À document_start : écouter le hook avant que le site ne fasse ses premières requêtes. Tant que
  // l'avertissement (state/disclaimer.js) n'est pas accepté, ou si le joueur a désactivé la Toolbox
  // (message d'adieu, state/farewell.js), les réponses du site ne sont transmises à aucune
  // fonctionnalité : les dernières sont seulement gardées, et transmises au démarrage.
  let choiceKnown = false;
  const flushHook = startHookBridge(() => choiceKnown && isAccepted() && !isDisabled());
  startRegistry();
  Promise.all([disclaimer.ready, farewell.ready]).then(() => {
    choiceKnown = true;
    flushHook();
  });

  // Fonctionnalités qui agissent d'elles-mêmes : démarrées une fois l'avertissement accepté et le
  // message d'adieu fermé sans désactiver la Toolbox
  const running = createStore({started: false});
  const startFeatures = () => {
    if (running.get().started || isDisabled()) return;
    running.set({started: true});
    flushHook();
    startNotificationSound();
    startSiteDom();
    watchRoute();
    startStonksRoute();
    startSniperRoute();
    startBidAlerts();
    startAuctionTab();
    startAchievements();
    startPriceIndex();
    announceNews().catch((e) => console.warn("[WikiMasters Toolbox] nouveautés", e));
  };

  // Message d'adieu d'abord, puis l'avertissement ; panneau et blocs de la Toolbox seulement une fois
  // les fonctionnalités démarrées, jamais si elle est désactivée
  const Root = () => {
    useStore(disclaimer);
    useStore(farewell);
    const {open} = useStore(farewellView);
    const {started} = useStore(running);
    return (
      <>
        <Farewell reload={started} />
        {!open && !isDisabled() && <Disclaimer />}
        {started && isAccepted() && !isDisabled() && <App />}
      </>
    );
  };

  const boot = async () => {
    await Promise.all([settings.ready, profiles.ready, disclaimer.ready, farewell.ready]);
    const host = document.createElement("div");
    host.id = "wikimasters-toolbox";
    const attach = () => host.isConnected || (document.body || document.documentElement).append(host);
    attach();
    const root = host.attachShadow({mode: "open"});
    const style = document.createElement("style");
    style.textContent = panelCss;
    root.append(style);
    const mount = document.createElement("div");
    root.append(mount);
    render(<Root />, mount);
    // Si le site reconstruit le <body> (erreur de rendu, changement de mise en page), la Toolbox
    // est raccrochée telle quelle, avec son état
    setInterval(attach, 1500);
    // Message d'adieu à chaque chargement ; la Toolbox ne démarre qu'une fois fermé sans la désactiver
    let asked = false;
    const proceed = () => {
      if (farewellView.get().open || isDisabled()) return;
      if (isAccepted()) startFeatures();
      else if (!asked) {
        asked = true;
        // Premier lancement (ou nouvelle version du texte) : l'avertissement s'affiche d'office
        if (mustAsk()) disclaimerView.set({open: true});
      }
    };
    farewellView.subscribe(proceed);
    disclaimer.subscribe(proceed);
    farewellView.set({open: true});
  };
  // Après le chargement complet : le site (React) doit avoir fini d'hydrater la page avant
  // qu'on y ajoute quoi que ce soit, sinon React signale un décalage et re-rend tout.
  const start = () => setTimeout(() => boot().catch((e) => console.error("[WikiMasters Toolbox] démarrage impossible", e)), 300);
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, {once: true});

  // Messages de la popup d'extension
  if (extensionAlive())
    ext.runtime.onMessage.addListener((msg, _sender, reply) => {
      if (msg?.type === "show-farewell") {
        farewellView.set({open: true});
        reply({ok: true});
        return;
      }
      // Toolbox désactivée : la popup ne peut que rouvrir le message d'adieu
      if (isDisabled()) {
        if (msg?.type === "status") {
          const s = readSession();
          reply({connected: Boolean(s), username: s?.username || null, disabled: true});
          return;
        }
        farewellView.set({open: true});
        reply({ok: true});
        return;
      }
      // Avertissement pas encore accepté : la popup ne peut que le rouvrir
      if (!isAccepted()) {
        if (msg?.type === "status") {
          const s = readSession();
          reply({connected: Boolean(s), username: s?.username || null, accepted: false});
          return;
        }
        disclaimerView.set({open: true});
        reply({ok: true});
        return;
      }
      if (msg?.type === "status") {
        const s = readSession();
        const p = indexProgress();
        const priceIndex = isOn("priceIndex")
          ? {leader: indexState.get().leader, total: p.total, read: p.read, due: p.due, today: slowBudget.get().count, cap: slowSpeed().cap, stopped: Boolean(slowStoppedBy())}
          : null;
        reply({connected: Boolean(s), username: s?.username || null, accepted: true, packs: packsStatus.get().remaining, news: hasNews(), priceIndex});
        return;
      }
      if (msg?.type === "open-panel") {
        openPanel(msg.tab);
        reply({ok: true});
        return;
      }
      if (msg?.type === "sort-new") {
        openPanel("sort");
        planSort({newOnly: true}).catch((e) => toast(errorMessage(e), {type: "error"}));
        reply({ok: true});
        return;
      }
      if (msg?.type === "open-all") {
        emit("open-all", {});
        reply({ok: true});
      }
    });
}
