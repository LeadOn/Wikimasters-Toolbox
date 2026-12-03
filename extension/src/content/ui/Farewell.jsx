// Message d'adieu (state/farewell.js) : affiché à chaque chargement d'une page du site. Propose de
// désactiver la Toolbox ; une fois désactivée, explique comment retirer l'extension du navigateur.
// reload : des fonctionnalités tournent déjà dans la page (fenêtre rouverte depuis la popup) ; seule
// une page rechargée en est débarrassée.
import {useStore} from "../lib/store";
import {farewell, farewellView, isDisabled, disableToolbox, closeFarewell} from "../state/farewell";
import {Mark} from "../../shared/Brand";
import {L} from "../../shared/i18n";

export function Farewell({reload = false}) {
  const {open} = useStore(farewellView);
  useStore(farewell);
  if (!open) return null;
  const disabled = isDisabled();
  const close = () => (disabled && reload ? location.reload() : closeFarewell());
  return (
    <div class="modal-wrap">
      <div class="modal farewell" role="dialog" aria-modal="true" aria-label={L("Merci, et au revoir", "Thank you, and goodbye")}>
        <h3 style={{display: "flex", alignItems: "center", gap: "8px"}}>
          <Mark size={18} /> {L("Merci, et au revoir", "Thank you, and goodbye")}
        </h3>
        <div class="stack">
          <p>
            {L(
              "Après des mois passés à trier, échanger, enchérir et ouvrir des paquets à vos côtés, WikiMasters Toolbox s'arrête.",
              "After months of sorting, trading, bidding and opening packs by your side, WikiMasters Toolbox is coming to an end.",
            )}
          </p>
          <p>
            {L(
              "Cette extension est née d'une envie simple : combler ce qui manquait au jeu pour que chacun s'y sente bien. Trier une collection de milliers de cartes, connaître le juste prix d'une carte, préparer un échange avec un ami, compléter une famille, ne plus manquer la fin d'une enchère… Nous avons construit tout cela parce que le site ne le proposait pas, et parce que nous aimions ce jeu.",
              "This extension was born from a simple wish: to fill in what the game was missing, so that everyone could feel at home in it. Sorting a collection of thousands of cards, knowing a card's fair price, preparing a trade with a friend, completing a family, never missing the end of an auction… We built all of this because the site did not offer it, and because we loved this game.",
            )}
          </p>
          <p>
            {L(
              "Surtout, nous voulions faire vivre la passion des joueurs et de la communauté : celle qui fait vibrer l'ouverture d'un paquet, qui pousse à chercher la carte qui manque, qui fait naître des échanges et des amitiés autour d'articles de Wikipédia. Chacune de vos idées, chacun de vos retours et chacune de vos contributions a façonné la Toolbox. Elle était la vôtre autant que la nôtre.",
              "Above all, we wanted to keep the passion of the players and of the community alive: the thrill of opening a pack, the urge to hunt down the missing card, the trades and friendships born around Wikipedia articles. Every idea, every piece of feedback and every contribution you shared shaped the Toolbox. It was yours as much as ours.",
            )}
          </p>
          <p>
            {L(
              "Mais l'équipe de WikiMasters a fait le choix de réprimander, et parfois de bannir, les joueurs qui cherchaient simplement à améliorer leur expérience de jeu, plutôt que d'améliorer son service et de stabiliser son jeu. Nous refusons qu'un seul d'entre vous perde son compte et sa collection à cause d'un outil que nous avons créé.",
              "But the WikiMasters team chose to reprimand, and sometimes ban, players who simply wanted a better game experience, rather than improving its service and stabilizing its game. We refuse to let a single one of you lose your account and your collection because of a tool we created.",
            )}
          </p>
          <p>
            <strong>
              {L(
                "L'équipe de WikiMasters Toolbox est profondément désolée de devoir arrêter toute activité autour du jeu.",
                "The WikiMasters Toolbox team is deeply sorry to have to stop all activity around the game.",
              )}
            </strong>
          </p>
          {disabled ? (
            <>
              <p>
                <strong>{L("La Toolbox est désactivée.", "The Toolbox is turned off.")}</strong>{" "}
                {L(
                  "Elle n'ajoute plus rien aux pages, ne lit plus rien sur le site et n'écrit plus rien sur votre compte. Pour terminer, retirez l'extension de votre navigateur :",
                  "It no longer adds anything to the pages, reads nothing from the site and writes nothing to your account. To finish, remove the extension from your browser:",
                )}
              </p>
              <ul class="farewell-steps">
                <li>
                  {L(
                    "Chrome, Edge, Brave, Opera : menu Extensions › Gérer les extensions › WikiMasters Toolbox › Supprimer.",
                    "Chrome, Edge, Brave, Opera: Extensions menu › Manage extensions › WikiMasters Toolbox › Remove.",
                  )}
                </li>
                <li>
                  {L(
                    "Firefox : menu › Extensions et thèmes › WikiMasters Toolbox › ⋯ › Supprimer.",
                    "Firefox: menu › Add-ons and themes › WikiMasters Toolbox › ⋯ › Remove.",
                  )}
                </li>
              </ul>
            </>
          ) : (
            <p>
              {L(
                "Pour protéger votre compte, désactivez la Toolbox, puis retirez l'extension de votre navigateur.",
                "To protect your account, turn the Toolbox off, then remove the extension from your browser.",
              )}
            </p>
          )}
          <p class="help">
            {L(
              "Merci pour tout. Prenez soin de vos collections, et de cette passion qui nous a réunis. — L'équipe de WikiMasters Toolbox",
              "Thank you for everything. Take good care of your collections, and of the passion that brought us together. — The WikiMasters Toolbox team",
            )}
          </p>
          <div class="actions">
            {disabled ? (
              <button class="btn primary" onClick={close}>
                {reload ? L("Fermer et recharger la page", "Close and reload the page") : L("Fermer", "Close")}
              </button>
            ) : (
              <>
                <button class="btn" onClick={close}>
                  {L("Fermer", "Close")}
                </button>
                <button class="btn primary" onClick={disableToolbox}>
                  {L("Désactiver la Toolbox", "Turn off the Toolbox")}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
