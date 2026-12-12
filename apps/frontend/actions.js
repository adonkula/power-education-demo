import { roles } from "../../packages/demo-data/roles.js";
import { orgs } from "../../packages/demo-data/organizations.js";
import { state } from "./state.js";
import { session } from "./session.js";
import { go } from "./navigation.js";
import { render } from "./views/layout.js";
import { ic } from "./ui/icons.js";
import { esc } from "./ui/format.js";
import { openModal } from "./ui/dialog.js";
import { showToast } from "./ui/toast.js";

const { getRows, completed, mark } = session;

export function doAction(action, idx = null) {
  let r = roles[state.role],
    org = orgs[state.org];
  if (action === "menu") {
    state.side = !state.side;
    render();
    return;
  }
  if (action === "data") {
    state.lowData = !state.lowData;
    render();
    showToast(
      state.lowData
        ? "Mode léger activé pour la démonstration."
        : "Mode léger désactivé.",
    );
    return;
  }
  if (action === "guide") {
    openModal(
      "Bienvenue dans la démonstration",
      "Choisissez un réseau et un profil pour explorer la plateforme. Les exemples ne contiennent aucune donnée réelle.",
      '<div class="modal-note">Essayez : Parent → justifier une absence → simuler un paiement ; Enseignant → faire l’appel ; Direction → examiner une inscription ; Propriétaire → comparer les écoles. Tout reste simulé.</div>',
    );
    return;
  }
  if (action === "notifications") {
    openModal(
      "Notifications",
      "Voici les alertes fictives de votre espace.",
      r.actions
        .slice(0, 3)
        .map(
          (a) =>
            '<div class="calendar-line">' +
            ic(a[0]) +
            "<div><strong>" +
            esc(a[1]) +
            "</strong><p>" +
            esc(a[2]) +
            "</p></div></div>",
        )
        .join(""),
    );
    return;
  }
  if (action === "summary") {
    openModal(
      "Synthèse intelligente — exemple",
      "Aperçu simulé de l’assistance à la décision. Aucun service IA en direct.",
      '<div class="modal-note"><b>' +
        esc(r.label) +
        " · " +
        esc(org.name) +
        "</b><br>" +
        r.metrics
          .map((a) => esc(a[1]) + ": <b>" + esc(a[2]) + "</b>")
          .join("<br>") +
        "<br><br>Priorité proposée : " +
        esc(r.actions[0][1]) +
        ". Les recommandations devront être validées par l’utilisateur.</div>",
    );
    return;
  }
  if (action === "row") {
    let a = r.actions[idx];
    if (!a) return;
    go(a[5]);
    let map = {
      Justifier: "justify",
      Payer: "pay",
      "Faire l’appel": "attendance",
      Remettre: "homework",
      Saisir: "grade",
      Enregistrer: "pay",
      Publier: "message",
    };
    if (map[a[4]]) doAction(map[a[4]]);
    return;
  }
  if (action === "view") {
    let d = getRows(),
      row = d.items[idx];
    if (!row) return;
    openModal(
      "Détails de " + row[0],
      "Fiche de démonstration",
      d.headers
        .map(
          (h, i) =>
            '<div class="calendar-line"><b>' +
            esc(h) +
            "</b><span>" +
            esc(row[i]) +
            "</span></div>",
        )
        .join(""),
    );
    return;
  }
  const input = (n, l, v = "", type = "text") =>
    "<label>" +
    l +
    '</label><input name="' +
    n +
    '" type="' +
    type +
    '" value="' +
    esc(v) +
    '" required>';
  const textArea = (n, l) =>
    "<label>" +
    l +
    '</label><textarea name="' +
    n +
    '" placeholder="Saisir un exemple fictif…" required></textarea>';
  let finish = (msg, markLabel) => {
    if (markLabel) mark(markLabel);
    render();
    showToast(msg);
  };
  switch (action) {
    case "justify":
      openModal(
        "Justifier une absence",
        "Ce motif sera transmis à l’établissement dans le scénario de démonstration.",
        textArea("motif", "Motif de l’absence"),
        "Envoyer la justification",
        () => {
          session.justifyAbsence();
          finish("Justification enregistrée dans la maquette.", "Justifier");
        },
      );
      break;
    case "pay":
      if (state.role === "parent" && completed("Payer")) {
        showToast("Cette facture a déjà été réglée dans la démonstration.");
        break;
      }
      let amount =
        state.role === "parent" && state.child === "B"
          ? "20 000 FC"
          : "35 000 FC";
      openModal(
        "Simuler un paiement",
        "Aucun argent ne sera débité. Ceci illustre le parcours de paiement et le reçu.",
        input("reference", "Référence fictive", "F-2026-042") +
          '<label>Montant</label><input value="' +
          amount +
          '" readonly><label>Mode fictif</label><select name="mode"><option>Mobile Money (simulation)</option><option>Caisse scolaire (simulation)</option></select><div class="modal-note">Le reçu, le solde et la ventilation seront calculés par le véritable système après confirmation du paiement.</div>',
        "Confirmer la simulation",
        () => {
          session.confirmPayment();
          finish("Paiement simulé : reçu DEMO-042 généré.", "Payer");
        },
      );
      break;
    case "attendance":
      openModal(
        "Appel — Classe 6e A",
        "Modifiez les présences fictives avant d’enregistrer.",
        '<label>Élève A</label><select name="a"><option>Présent</option><option>Absent</option><option>Retard</option></select><label>Élève B</label><select name="b"><option>Présent</option><option>Absent</option><option>Retard</option></select><label>Élève C</label><select name="c"><option>Absent</option><option>Présent</option><option>Retard</option></select>',
        "Enregistrer",
        (v) => {
          session.saveAttendance(v);
          finish("Appel de démonstration enregistré.", "Faire l’appel");
        },
      );
      break;
    case "grade":
      openModal(
        "Saisir une note",
        "Saisie fictive pour une évaluation de mathématiques.",
        input("note", "Note sur 20", "16", "number"),
        "Enregistrer",
        (v) => {
          if (!session.saveGrade(v.note)) {
            showToast("La note doit être comprise entre 0 et 20.");
            return false;
          }
          finish("Note fictive enregistrée.", "Saisir");
        },
      );
      break;
    case "enrol":
      openModal(
        "Nouvelle inscription",
        "Créer un dossier avec des identifiants fictifs.",
        input("name", "Identifiant candidat", "Candidat DEMO-004") +
          '<label>Classe demandée</label><select name="classe"><option>6e A</option><option>5e A</option><option>4e B</option></select>',
        "Créer le dossier",
        (v) => {
          session.addEnrollment(v);
          finish("Dossier fictif ajouté.");
        },
      );
      break;
    case "homework":
      openModal(
        state.role === "eleve"
          ? "Remettre un devoir"
          : "Devoir de mathématiques",
        "Exercices sur les fractions. Échéance : 11 décembre.",
        state.role === "eleve"
          ? textArea("answer", "Réponse fictive")
          : '<div class="modal-note">Exercice : simplifier 6/12 et expliquer le résultat.</div>',
        state.role === "eleve" ? "Remettre" : "Fermer",
        state.role === "eleve"
          ? () => {
              session.submitHomework();
              finish("Travail fictif remis.", "Remettre");
            }
          : null,
      );
      break;
    case "message":
      openModal(
        "Composer un message",
        "Le message reste dans la maquette, aucun envoi externe.",
        input("recipient", "Destinataire fictif", "Équipe scolaire") +
          textArea("msg", "Message"),
        "Simuler l’envoi",
        (v) => {
          session.sendMessage(v);
          finish("Message simulé, aucun envoi réel.", "Publier");
        },
      );
      break;
    case "validate":
    case "budget":
    case "reconcile":
      openModal(
        action === "validate"
          ? "Valider les bulletins"
          : action === "budget"
            ? "Examiner le budget"
            : "Rapprocher le reversement",
        "Confirmation de démonstration uniquement.",
        '<div class="modal-note">Cette action serait réservée à un rôle habilité dans le produit final.</div>',
        "Confirmer",
        () => {
          session.validate(action);
          finish("Validation simulée.");
        },
      );
      break;
    case "school":
    case "org":
      openModal(
        "Ajouter " +
          (action === "school" ? "un établissement" : "une organisation"),
        "Créez un exemple dans ce tenant de démonstration.",
        input(
          "name",
          "Nom fictif",
          action === "school" ? "École Démo" : "Réseau Démo",
        ),
        "Créer",
        (v) => {
          session.addOrganizationEntry(
            v.name,
            action === "school" ? org.coord : "Indépendant",
          );
          finish("Nouvelle entrée fictive créée.");
        },
      );
      break;
    case "schoolDetail":
      doAction("view", 0);
      break;
    case "module":
      openModal(
        "Activer un module",
        "Configuration fictive par organisation.",
        '<label>Module</label><select name="module"><option>IA assistée</option><option>Bibliothèque</option><option>Transport</option></select>',
        "Activer",
        (v) => {
          session.activateModule(v.module);
          finish("Module activé dans la maquette.");
        },
      );
      break;
    default:
      showToast("Action de démonstration.");
  }
}
