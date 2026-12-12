import { orgs } from "../../packages/demo-data/organizations.js";
import { globalPages } from "../../packages/demo-data/tables.js";

export function createDemoSession(context) {
  const completedActions = new Set();
  const tables = new Map();

  function scope() {
    return [context.org, context.role, context.child].join("|");
  }

  function tableKey() {
    return scope() + "|" + context.page;
  }

  function completed(label) {
    return completedActions.has(scope() + "|" + label);
  }

  function mark(label) {
    completedActions.add(scope() + "|" + label);
  }

  function getRows() {
    const source = globalPages[context.page] ?? [
      ["Élément", "Périmètre", "Date", "Statut"],
      [
        "Dossier de démonstration",
        orgs[context.org].name,
        "10 déc.",
        "Disponible",
      ],
    ];
    const saved = tables.get(tableKey());
    const items = (saved ?? source.slice(1)).map((row) => [...row]);

    if (!saved && context.role === "parent" && context.child === "B") {
      switch (context.page) {
        case "Finances":
          items[0][2] = "20 000 FC";
          break;
        case "Résultats":
          ["16/20", "17/20", "18/20", "17/20"].forEach((grade, index) => {
            items[index][1] = grade;
          });
          break;
        case "Dossier scolaire":
          items[0][1] = "Identité fictive · 4e B";
          break;
      }
    }
    return { headers: source[0], items };
  }

  function updateRows(edit) {
    const { items } = getRows();
    edit(items);
    tables.set(tableKey(), items);
  }

  function setStatus(row, status) {
    if (row) row[row.length - 1] = status;
  }

  function searchStatus(pattern, status) {
    const { items } = getRows();
    const row = items.find((entry) => pattern.test(entry.at(-1)));
    if (!row) return;
    setStatus(row, status);
    tables.set(tableKey(), items);
  }

  function saveAttendance({ a, b, c }) {
    updateRows((items) => {
      [a, b, c].forEach((status, index) => setStatus(items[index], status));
    });
  }

  function saveGrade(value) {
    const grade = Number(value);
    if (grade < 0 || grade > 20) return false;
    updateRows((items) => {
      items[2][2] = grade + "/20";
      setStatus(items[2], "Saisie");
    });
    return true;
  }

  function addEnrollment({ name, classe }) {
    updateRows((items) => items.push([name, classe, "10 déc.", "À examiner"]));
  }

  function sendMessage({ msg }) {
    updateRows((items) => {
      items.unshift([
        "Vous (démo)",
        msg.slice(0, 45),
        "10 déc.",
        "Envoyé (simulé)",
      ]);
    });
  }

  function addOrganizationEntry(name, category) {
    updateRows((items) => items.push([name, category, "0", "Démo"]));
  }

  function activateModule(module) {
    updateRows((items) => {
      const row = items.find((entry) => entry[0] === module);
      if (row) {
        setStatus(row, "Activé");
        return;
      }
      items.push([module, "Extension", "Par tenant", "Activé"]);
    });
  }

  return {
    completed,
    mark,
    getRows,
    justifyAbsence: () => searchStatus(/À justifier/, "Justifiée"),
    confirmPayment: () => searchStatus(/À régler/, "Payé"),
    submitHomework: () => searchStatus(/À rendre/, "Remis"),
    validate: (action) =>
      searchStatus(
        /À |Brouillon/,
        action === "reconcile" ? "Rapproché" : "Validé",
      ),
    saveAttendance,
    saveGrade,
    addEnrollment,
    sendMessage,
    addOrganizationEntry,
    activateModule,
  };
}
