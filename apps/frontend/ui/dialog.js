import { esc } from "./format.js";

const dialog = document.querySelector("#dialog");
const modal = document.querySelector("#modalContent");
let modalHandler;

export function openModal(
  title,
  description,
  fields = "",
  button = "Confirmer",
  handler = null,
) {
  modal.innerHTML =
    "<h2>" +
    esc(title) +
    "</h2><p>" +
    esc(description) +
    "</p>" +
    fields +
    '<div class="modal-actions"><button class="secondary" value="cancel" type="submit">Fermer</button>' +
    (handler
      ? '<button class="primary" id="modalConfirm" value="confirm" type="submit">' +
        esc(button) +
        "</button>"
      : "") +
    "</div>";
  modalHandler = handler;
  dialog.showModal();
}
function formValues() {
  let o = {};
  modal.querySelectorAll("[name]").forEach((x) => (o[x.name] = x.value));
  return o;
}
export function bindDialog() {
  document.querySelector("#modalForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (e.submitter?.value === "cancel") {
      dialog.close();
      return;
    }
    if (!e.target.reportValidity()) return;
    let handler = modalHandler;
    if (handler) {
      let result = handler(formValues());
      if (result === false) return;
    }
    dialog.close();
  });
}
