// Informations générales du laboratoire.
// Les textes s'écrivent en deux langues : { fr: "...", en: "..." }
window.LABO = {
  // Mettre true pour afficher un bandeau « Maquette » en haut du site.
  maquette: false,

  langueParDefaut: "fr", // "fr" ou "en"

  // Nom court, affiché en haut à gauche à côté de l'emblème (images/embleme.png).
  sigle: { fr: "Zéro Difficulté", en: "Zéro Difficulté" },

  // Nom complet, grand titre de l'accueil.
  nom: {
    fr: "Laboratoire Zéro Difficulté",
    en: "Zéro Difficulté Laboratory",
  },

  // Domaine, affiché sous le nom.
  domaine: {
    fr: "Sciences mathématiques, données, finance et IA",
    en: "Mathematical sciences, data, finance and AI",
  },

  presentation: {
    fr: "Nous nous réunissons le week-end pour présenter et discuter des thèmes de nos domaines : modélisation, statistique, finance et intelligence artificielle.",
    en: "We meet at weekends to present and discuss topics from our fields: modelling, statistics, finance and artificial intelligence.",
  },

  // Coordonnées à compléter. Une ligne laissée à "" est masquée ;
  // si tout est vide, la rubrique Contact et ses liens le sont aussi. "\n" : retour à la ligne.
  email: "",
  telephone: "",
  adresse: {
    fr: "",
    en: "",
  },
  liens: [
    // { nom: "GitHub", url: "https://github.com/..." },
  ],
};
