import { roles } from "../../../packages/demo-data/roles.js";
import { orgs } from "../../../packages/demo-data/organizations.js";
import { state } from "../state.js";
import { ic } from "../ui/icons.js";
import { esc } from "../ui/format.js";
import { dashboard } from "./dashboard.js";
import { detail } from "./detail.js";

const root = document.querySelector("#app");

function roleSelect() {
  return (
    '<select class="role-select" id="roleSelect" aria-label="Choisir un profil de démonstration">' +
    Object.entries(roles)
      .map(
        ([k, v]) =>
          '<option value="' +
          k +
          '" ' +
          (k === state.role ? "selected" : "") +
          ">" +
          esc(v.label) +
          "</option>",
      )
      .join("") +
    "</select>"
  );
}
function navLink(n, icn, cls = "nav-item") {
  return (
    '<button class="' +
    cls +
    (state.page === n ? " active" : "") +
    '" data-page="' +
    esc(n) +
    '">' +
    ic(icn) +
    "<span>" +
    esc(n) +
    "</span></button>"
  );
}
export function render() {
  let r = roles[state.role],
    org = orgs[state.org];
  document.documentElement.style.setProperty("--teal", org.color);
  root.innerHTML =
    '<div class="demo-top"><span><strong>VistaWiz Éducation</strong> &nbsp; / &nbsp; Prototype interactif</span><span class="badge">Données fictives · Pas de transaction réelle</span><button style="color:#c9e6e1;font-weight:700" data-action="guide">Guide de démo</button></div><div class="shell"><aside class="sidebar ' +
    (state.side ? "open" : "") +
    '"><div class="brand"><div class="brand-icon">' +
    ic("school") +
    '</div><div class="brand-name">VistaWiz<small>Éducation</small></div></div><div class="orgbox"><label for="orgSelect">Organisation</label><select id="orgSelect">' +
    Object.entries(orgs)
      .map(
        ([k, v]) =>
          '<option value="' +
          k +
          '" ' +
          (state.org === k ? "selected" : "") +
          ">" +
          esc(v.name) +
          "</option>",
      )
      .join("") +
    '</select></div><div class="nav-label">Votre espace</div><nav class="nav" aria-label="Navigation">' +
    r.nav.map(([i, n]) => navLink(n, i)).join("") +
    '</nav><div class="sidebar-bottom"><div><b>' +
    esc(org.label) +
    "</b></div><div>" +
    esc(org.school) +
    '</div><div>Année 2026–2027</div><button class="quiet" data-action="data">' +
    ic("wifi") +
    (state.lowData ? "Mode léger activé" : "Mode connexion limitée") +
    '</button></div></aside><main class="main"><header class="topbar"><button class="circle-btn mobile-menu" data-action="menu" aria-label="Ouvrir le menu">' +
    ic("menu") +
    '</button><div class="bread">' +
    esc(org.name) +
    " &nbsp; / &nbsp; <strong>" +
    esc(state.page) +
    '</strong></div><div class="topcontrols">' +
    roleSelect() +
    '<button class="circle-btn" data-action="notifications" aria-label="Notifications">' +
    ic("bell") +
    '<i class="notification-dot"></i></button><div class="profile-info"><div class="avatar">' +
    r.initial +
    "</div><span>" +
    esc(r.label) +
    '<small>Mode démo</small></span></div></div></header><div class="main-content">' +
    (state.lowData
      ? '<div class="notice"><span><b>Mode léger simulé.</b> Interface sans vidéos ni médias lourds. La synchronisation hors ligne reste à développer.</span><button class="quiet" data-action="data">Désactiver</button></div>'
      : "") +
    (state.page === "Aperçu" ? dashboard(r, org) : detail(r, org)) +
    '</div></main></div><div class="mobile-nav">' +
    r.nav
      .slice(0, 4)
      .map(([i, n]) => navLink(n, i, ""))
      .join("") +
    '<button data-action="menu">' +
    ic("menu") +
    "<span>Plus</span></button></div>";
}
