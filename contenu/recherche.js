// Domaines du laboratoire. L'identifiant (id) sert aussi dans publications.js et dans les projets.
// Dans une formule : _{...} pour un indice, ^{...} pour un exposant.
window.AXES = [
  {
    id: "maths",
    nom: { fr: "Sciences mathématiques", en: "Mathematical sciences" },
    formule: "dX_{t} = b(X_{t}) dt + σ(X_{t}) dW_{t}",
    texte: {
      fr: "Probabilités, processus stochastiques, équations différentielles, optimisation et analyse numérique.",
      en: "Probability, stochastic processes, differential equations, optimisation and numerical analysis.",
    },
  },
  {
    id: "donnees",
    nom: { fr: "Science des données", en: "Data science" },
    formule: "β = (X^{T}X)^{−1} X^{T}y",
    texte: {
      fr: "Inférence statistique, séries temporelles, données de grande dimension et quantification de l'incertitude.",
      en: "Statistical inference, time series, high-dimensional data and uncertainty quantification.",
    },
  },
  {
    id: "finance",
    nom: { fr: "Finance mathématique", en: "Mathematical finance" },
    formule: "C_{0} = e^{−rT} E[(S_{T} − K)^{+}]",
    texte: {
      fr: "Valorisation, gestion des risques, allocation de portefeuille et assurance.",
      en: "Pricing, risk management, portfolio allocation and insurance.",
    },
  },
  {
    id: "ia",
    nom: { fr: "Intelligence artificielle", en: "Artificial intelligence" },
    formule: "θ ← θ − η ∇L(θ)",
    texte: {
      fr: "Apprentissage automatique, réseaux de neurones, traitement des langues et apprentissage par renforcement.",
      en: "Machine learning, neural networks, language processing and reinforcement learning.",
    },
  },
];

// Projets. Tant que la liste est vide, la rubrique est masquée. Modèle à copier entre les crochets :
// {
//   titre: { fr: "Titre du projet", en: "Project title" },
//   axes: ["finance", "donnees"],
//   periode: "2027–2028",
//   texte: { fr: "Description.", en: "Description." },
//   url: "",
// },
window.PROJETS = [
];
