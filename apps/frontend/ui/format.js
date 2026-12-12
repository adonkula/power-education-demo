export function esc(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
export function statusClass(t) {
  return /À |Priorité|Demain|Attente|Brouillon|Non activé/i.test(t)
    ? "warning"
    : /Nouveau|Publié|Disponible|Démo|Simulé/i.test(t)
      ? "blue"
      : /Payé|Confirmé|Présent|Actif|Validé|Rapproché|Activé|Terminé|Justifiée|Remis|Saisie|Opérationnel|Lu/i.test(
            t,
          )
        ? "success"
        : "neutral";
}
