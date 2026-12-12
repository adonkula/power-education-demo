import { state } from "./state.js";
import { render } from "./views/layout.js";

export function go(page) {
  state.page = page;
  state.side = false;
  render();
  window.scrollTo(0, 0);
}
export function setRole(role) {
  state.role = role;
  state.page = "Aperçu";
  state.side = false;
  render();
  window.scrollTo(0, 0);
}
