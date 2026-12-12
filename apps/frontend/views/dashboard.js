import { schoolRows } from "../../../packages/demo-data/tables.js";
import { state } from "../state.js";
import { session } from "../session.js";
import { ic } from "../ui/icons.js";
import { esc, statusClass } from "../ui/format.js";

const { completed } = session;

export function dashboard(r, org) {
  let m = r.metrics.map((x) => [...x]);
  if (state.role === "parent" && state.child === "B") {
    m[0][2] = "85 %";
    m[1][2] = "98 %";
    m[2][2] = "1";
    m[3][2] = "20 000 FC";
  }
  if (state.role === "parent" && completed("Payer")) {
    m[3][2] = "0 FC";
    m[3][3] = "Réglé dans la démo";
  }
  let pct =
    state.role === "parent" && state.child === "B"
      ? 85
      : state.role === "plateforme"
        ? 99
        : state.role === "comptabilite"
          ? 92
          : state.role === "coordination"
            ? 88
            : state.role === "direction"
              ? 94
              : 78;
  let controls =
    state.role === "parent"
      ? '<select id="childSelect" aria-label="Choisir un enfant"><option value="A" ' +
        (state.child === "A" ? "selected" : "") +
        '>Enfant A (6e A)</option><option value="B" ' +
        (state.child === "B" ? "selected" : "") +
        ">Enfant B (4e B)</option></select>"
      : '<span class="badge neutral">' + esc(org.coord) + "</span>";
  return (
    '<section class="welcome"><div><div class="eyebrow">Jeudi 10 décembre · Année scolaire 2026–2027</div><h1>' +
    esc(r.greet) +
    "</h1><p>" +
    esc(r.subtitle) +
    '</p></div><div class="welcome-controls">' +
    controls +
    '<button class="secondary" data-action="summary">' +
    ic("spark") +
    ' Synthèse intelligente</button></div></section><section class="hero"><div class="hero-copy"><span class="eyebrow">' +
    (state.role === "parent"
      ? "Suivi de " + (state.child === "A" ? "l’enfant A" : "l’enfant B")
      : "Votre tableau de bord") +
    "</span><h2>" +
    esc(r.hero) +
    "</h2><p>" +
    esc(r.desc) +
    '</p><button class="primary" data-page="' +
    esc(r.heroPage) +
    '">' +
    esc(r.heroAction) +
    '</button></div><div class="hero-visual"><div class="hero-mini"><small>' +
    esc(org.school) +
    "</small><h3>" +
    esc(r.mini) +
    '</h3><div class="progress-track"><i style="width:' +
    pct +
    '%"></i></div><div class="mini-stats"><span>Vue de démonstration</span><strong>' +
    pct +
    ' %</strong></div></div></div></section><section class="metrics">' +
    m
      .map(
        ([i, l, v, u]) =>
          '<div class="metric"><div class="metric-icon">' +
          ic(i) +
          '</div><div><div class="metric-label">' +
          esc(l) +
          "</div><strong>" +
          esc(v) +
          "</strong><small>" +
          esc(u) +
          "</small></div></div>",
      )
      .join("") +
    '</section><div class="grid"><div><section class="panel"><div class="panel-head"><div><h3>À votre attention</h3><small>Les actions importantes à traiter</small></div><span class="badge">' +
    r.actions.length +
    ' actions</span></div><div class="action-list">' +
    r.actions
      .map(
        ([i, title, detail, st, action, page], idx) =>
          '<button class="action-row" data-action="row" data-idx="' +
          idx +
          '"><div class="row-icon ' +
          ["warning", "blue", "purple", ""][idx % 4] +
          '">' +
          ic(i) +
          '</div><div class="row-text"><span class="action-title">' +
          esc(title) +
          '</span><span class="row-detail">' +
          esc(
            state.role === "parent" && state.child === "B" && action === "Payer"
              ? "20 000 FC · 15 décembre"
              : detail,
          ) +
          '</span></div><span class="badge ' +
          (completed(action) ? "success" : statusClass(st)) +
          '">' +
          (completed(action) ? "Terminé" : esc(st)) +
          "</span>" +
          ic("chevron") +
          "</button>",
      )
      .join("") +
    "</div></section>" +
    (["direction", "coordination", "proprietaire", "plateforme"].includes(
      state.role,
    )
      ? schoolsPanel()
      : '<section class="panel section-space"><div class="panel-head"><h3>Progression par matière</h3><span class="badge neutral">Période 1</span></div><div class="panel-body">' +
        [
          ["Mathématiques", 75],
          ["Français", 80],
          ["Sciences", 85],
        ]
          .map(
            ([n, v]) =>
              '<div class="school-row"><div class="row-text"><b>' +
              n +
              '</b><div class="progress-track" style="margin-top:8px"><i style="width:' +
              v +
              '%;background:var(--teal)"></i></div></div><b>' +
              v +
              " %</b></div>",
          )
          .join("") +
        "</div></section>") +
    '</div><div><section class="panel"><div class="panel-head"><div><h3>Prochainement</h3><small>Votre calendrier scolaire</small></div><button class="quiet" data-page="' +
    esc(
      r.nav.find((x) => /Agenda|Emploi du temps/.test(x[1]))?.[1] ||
        r.nav[1][1],
    ) +
    '">Voir tout</button></div><div class="panel-body">' +
    [
      ["11", "DÉC", "Devoir de mathématiques", "Remise avant 16 h"],
      ["15", "DÉC", "Échéance financière", "Frais et reversements"],
      ["18", "DÉC", "Clôture de la période", "Résultats et bulletins"],
    ]
      .map(
        ([a, b, c, d]) =>
          '<div class="calendar-line"><div class="datebox"><b>' +
          a +
          "</b><small>" +
          b +
          "</small></div><div><strong>" +
          c +
          "</strong><p>" +
          d +
          "</p></div></div>",
      )
      .join("") +
    '</div></section><div class="assist">' +
    ic("spark") +
    '<span>Assistant de démonstration<br><b>Vos informations résumées</b></span><button data-action="summary">Ouvrir</button></div></div></div>'
  );
}
function schoolsPanel() {
  return (
    '<section class="panel section-space"><div class="panel-head"><h3>Vue des établissements</h3><span class="badge neutral">Exemple fictif</span></div><div class="panel-body">' +
    schoolRows
      .slice(0, 3)
      .map(
        ([n, c, e, p]) =>
          '<div class="school-row"><div class="mini-school">' +
          ic("school") +
          "</div><div><b>" +
          esc(n) +
          "</b><small>" +
          esc(c) +
          " · " +
          esc(e) +
          '</small></div><div class="school-bar"><b>' +
          p +
          '</b><div class="progress-track"><i style="background:var(--teal);width:' +
          p +
          '"></i></div></div></div>',
      )
      .join("") +
    "</div></section>"
  );
}
