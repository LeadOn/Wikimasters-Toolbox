// Route de la page Sniper intégrée aux pages WikiMasters.
import {createStore} from "../lib/store";
import {on} from "../lib/bus";

const HASH = "#sniper";
export const sniperPage = createStore({open: false});
export const isSniperOpen = () => sniperPage.get().open && location.hash === HASH;

export function openSniper() {
  if (location.hash !== HASH) history.pushState(null, "", HASH);
  sniperPage.set({open: true});
}

export function closeSniper() {
  if (location.hash === HASH) history.replaceState(history.state, "", location.pathname + location.search);
  sniperPage.set({open: false});
}

export function startSniperRoute() {
  const sync = () => sniperPage.get().open !== (location.hash === HASH) && sniperPage.set({open: location.hash === HASH});
  addEventListener("popstate", sync);
  addEventListener("hashchange", sync);
  on("route", sync);
  sync();
}
