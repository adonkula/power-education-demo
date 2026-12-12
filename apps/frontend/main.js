import { state } from "./state.js";
import { go, setRole } from "./navigation.js";
import { render } from "./views/layout.js";
import { doAction } from "./actions.js";
import { bindDialog } from "./ui/dialog.js";
import { showToast } from "./ui/toast.js";

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-page],[data-action]");
  if (!button) return;

  const { page, action, idx } = button.dataset;
  if (page) {
    go(page);
    return;
  }
  doAction(action, idx === undefined ? null : Number(idx));
});

document.addEventListener("change", ({ target }) => {
  switch (target.id) {
    case "roleSelect":
      setRole(target.value);
      break;
    case "orgSelect":
      state.org = target.value;
      state.page = "Aperçu";
      state.side = false;
      render();
      showToast("Organisation de démonstration sélectionnée.");
      break;
    case "childSelect":
      state.child = target.value;
      render();
      break;
  }
});

document.addEventListener("input", ({ target }) => {
  if (target.id !== "search") return;

  const query = target.value.toLowerCase();
  for (const row of document.querySelectorAll("[data-search]")) {
    row.classList.toggle("hidden", !row.dataset.search.includes(query));
  }
});

bindDialog();
render();
