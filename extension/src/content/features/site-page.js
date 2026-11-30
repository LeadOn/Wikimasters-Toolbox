// Pages de la Toolbox affichées à la place du contenu d'une page du site (Stonks, Sniper), ouvertes
// par leur entrée dans le menu du site (features/site-dom.js). Le site n'a pas de route pour elles :
// leur ancre (#stonks…) est ajoutée à l'adresse de la page en cours, ce qui sert au bouton Retour et
// au rechargement. Une page est ouverte tant que l'adresse se termine par son ancre : Retour, ou un
// lien du site (même vers la page en cours), la ferme.
import {createStore} from "../lib/store";
import {on} from "../lib/bus";

export function createSitePage(hash) {
  const page = createStore({open: false});
  const isOpen = () => page.get().open && location.hash === hash;
  const open = () => {
    if (location.hash !== hash) history.pushState(null, "", hash);
    page.set({open: true});
  };
  // Fermeture par un lien du site : l'adresse perd l'ancre (le site ne navigue pas vers la page où
  // l'on est déjà, son lien n'aurait sinon aucun effet)
  const close = () => {
    if (location.hash === hash) history.replaceState(history.state, "", location.pathname + location.search);
    page.set({open: false});
  };
  const startRoute = () => {
    const sync = () => page.get().open !== (location.hash === hash) && page.set({open: location.hash === hash});
    addEventListener("popstate", sync);
    addEventListener("hashchange", sync);
    // Navigation du site (pushState, sans événement) : vue au changement d'adresse
    on("route", sync);
    sync();
  };
  return {page, isOpen, open, close, startRoute};
}
