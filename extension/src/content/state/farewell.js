// Fin du projet : la Toolbox n'est plus maintenue. Un message d'adieu s'affiche à chaque chargement
// d'une page du site (index.jsx), avant toute fonctionnalité ; il propose de désactiver la Toolbox,
// puis de retirer l'extension du navigateur. Désactivée, elle ne démarre plus rien : ni bloc dans les
// pages, ni lecture du site, ni indexation ; seul le message d'adieu reste.
import {persistentStore} from "../lib/storage";
import {createStore} from "../lib/store";

// disabledAt : date (ms) à laquelle le joueur a désactivé la Toolbox
export const farewell = persistentStore("farewell", {disabledAt: null});

export const isDisabled = () => Boolean(farewell.get().disabledAt);
// Fenêtre affichée : à chaque chargement, ou à la demande (popup)
export const farewellView = createStore({open: false});

// La fenêtre reste ouverte : elle montre ensuite comment retirer l'extension
export function disableToolbox() {
  farewell.set({disabledAt: Date.now()});
}

export function closeFarewell() {
  farewellView.set({open: false});
}
