/* Page d'accueil (index.html) : thème, version et étoiles gagnées dans chaque atelier.
   Sans Blockly : ne charge pas atelier.js. */
{
  const lire = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } };

  /* Même thème que les ateliers (« cody-theme », sombre par défaut) */
  if (lire("cody-theme", "sombre") === "clair") document.documentElement.dataset.theme = "light";

  /* Étoiles gagnées : { numéro de niveau: note } (« tortue-etoiles », « manut-notes-2 ») */
  for (const el of document.querySelectorAll(".atelier-score")) {
    /* data-notes : niveaux notés (la création libre du traçage n'a pas d'étoiles) */
    const notes = lire(el.dataset.cle, {}), niveaux = Number(el.dataset.niveaux), notes3 = Number(el.dataset.notes || niveaux);
    const gagnees = Object.values(notes || {}).reduce((t, n) => t + (Number(n) || 0), 0);
    if (gagnees) el.textContent = `${niveaux} niveaux · ★ ${gagnees} / ${notes3 * 3}`;
  }

  /* Numéro de version à côté de « Cody » (version.txt, écrit par deployer.sh ; absent en local) */
  if (location.protocol !== "file:") {
    fetch("version.txt", { cache: "no-store" }).then((r) => (r.ok ? r.text() : null)).then((t) => {
      if (!t) return;
      const [numero, commit] = t.trim().split(/\s+/);
      const v = document.createElement("span");
      v.className = "version";
      v.textContent = "v" + numero;
      v.title = `Version ${numero}${commit ? ` (${commit})` : ""}`;
      document.querySelector(".barre h1").append(v);
    }).catch(() => {});
  }
}
