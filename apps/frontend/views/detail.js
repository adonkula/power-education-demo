import { state } from "../state.js";
import { session } from "../session.js";
import { ic } from "../ui/icons.js";
import { esc, statusClass } from "../ui/format.js";

const { getRows } = session;
const primaryPages = {
  Présences: ["Justifier une absence", "justify"],
  Devoirs: ["Voir un devoir", "homework"],
  "Mes devoirs": ["Remettre un devoir", "homework"],
  Finances: ["Simuler un paiement", "pay"],
  Messages: ["Nouveau message", "message"],
  Communications: ["Nouveau message", "message"],
  Directives: ["Nouvelle directive", "message"],
  Appel: ["Enregistrer l’appel", "attendance"],
  Notes: ["Saisir une note", "grade"],
  "Élèves et inscriptions": ["Nouvelle inscription", "enrol"],
  Pédagogie: ["Valider les bulletins", "validate"],
  Paiements: ["Enregistrer un paiement", "pay"],
  Établissements: ["Ajouter un établissement", "school"],
  "Mes établissements": ["Voir un établissement", "schoolDetail"],
  Organisations: ["Ajouter une organisation", "org"],
  Modules: ["Configurer un module", "module"],
  "Budgets et investissements": ["Examiner le budget", "budget"],
  Reversements: ["Rapprocher un reversement", "reconcile"],
};
export function detail(r, org) {
  let data = getRows(),
    act = primaryPages[state.page];
  return (
    '<section class="welcome"><div><div class="eyebrow">' +
    esc(r.label) +
    " · " +
    esc(org.name) +
    "</div><h1>" +
    esc(state.page) +
    '</h1><p>Explorez les données fictives de votre espace et testez les actions disponibles.</p></div><div class="welcome-controls"><button class="secondary" data-page="Aperçu">' +
    ic("home") +
    " Tableau de bord</button>" +
    (act
      ? '<button class="primary" data-action="' +
        act[1] +
        '">' +
        ic("plus") +
        esc(act[0]) +
        "</button>"
      : "") +
    '</div></section><div class="notice"><span>' +
    ic("shield") +
    ' <b>Démonstration :</b> les informations et actions sont simulées et ne sont enregistrées que dans cette session.</span></div><section class="panel"><div class="table-tools"><div><b>' +
    esc(state.page) +
    '</b><div class="row-detail">' +
    data.items.length +
    ' éléments · Données de démonstration</div></div><input class="searchbox" id="search" placeholder="Rechercher..." aria-label="Rechercher dans le tableau"></div><div class="table-wrap"><table class="data-table"><thead><tr>' +
    data.headers.map((h) => "<th>" + esc(h) + "</th>").join("") +
    '<th>Action</th></tr></thead><tbody id="rows">' +
    renderRows(data.items) +
    "</tbody></table></div></section>" +
    (state.page === "Finances" ||
    state.page === "Paiements" ||
    state.page === "Reversements"
      ? '<section class="panel section-space"><div class="panel-head"><h3>Répartition des frais (exemple indicatif)</h3><span class="badge neutral">À paramétrer</span></div><div class="panel-body"><div class="school-row"><b>Part établissement</b><div class="school-bar"><b>80 %</b><div class="progress-track"><i style="background:var(--teal);width:80%"></i></div></div></div><div class="school-row"><b>Part coordination</b><div class="school-bar"><b>20 %</b><div class="progress-track"><i style="background:var(--teal);width:20%"></i></div></div></div><p class="row-detail">Pourcentage fictif, sans engagement. Les règles réelles seront configurées avec l’organisation.</p></div></section>'
      : "") +
    '<div class="assist">' +
    ic("spark") +
    '<span>Fonctionnalités et règles modulables selon le réseau.</span><button data-action="summary">Synthèse</button></div>'
  );
}
function renderRows(rows) {
  return rows
    .map(
      (row, idx) =>
        '<tr data-search="' +
        esc(row.join(" ").toLowerCase()) +
        '">' +
        row
          .map(
            (v, i) =>
              "<td>" +
              (i === row.length - 1
                ? '<span class="badge ' +
                  statusClass(v) +
                  '">' +
                  esc(v) +
                  "</span>"
                : esc(v)) +
              "</td>",
          )
          .join("") +
        '<td><button class="quiet" data-action="view" data-idx="' +
        idx +
        '">Détails</button></td></tr>',
    )
    .join("");
}
