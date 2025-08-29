import { t } from "i18next";
import {
  eclairage_bureau,
  armoire_industrielle,
  poste_transformateur,
  pose_groupe,
  eclairage_indus,
  batterie_condensateur_anti_harmonique,
  coffret_eclairage,
  armoire_eclairage,
  poste_aerien,
  TGBT,
  unite_cogeneration,
  Cellules,
  analyseur,
  test_tens,
  essai_huile,
  reg_huile,
} from "./constants";
export const productsAndServices = [
  {
    title: "Armoire Électrique Industrielle",
    description:
      "Fabrication, montage et installation d'armoires électriques adaptées aux besoins industriels.",
    image: armoire_industrielle,
  },
  {
    title: "Groupes Électrogènes",
    description:
      "Maintenance et réparation des groupes électrogènes pour assurer une performance optimale.",
    image: pose_groupe,
  },
  {
    title: "Éclairage Bureau",
    description:
      "Installation de solutions d'éclairage adaptées aux besoins des entreprises.",
    image: eclairage_bureau,
  },
  {
    title: "Eclairage Industrille",
    description:
      "Installation de solutions d'éclairage  adaptées aux besoins industriels.",
    image: eclairage_indus,
  },
  {
    title: "Batterie Condensateur Anti Harmonique",
    description:
      "permet de corriger le facteur de puissance et de filtrer les harmoniques, améliorant ainsi la qualité de l’énergie électrique et la performance des installations industrielles.",
    image: batterie_condensateur_anti_harmonique,
  },
  {
    title: "Coffret Eclairage",
    description:
      "centraliser et protéger les circuits d'éclairage.",
    image: coffret_eclairage,
  },
  {
    title: "Armoire Eclairage",
    description:
      "gère la distribution de l'énergie sur les différents départs et permet la visualisation des états des disjoncteurs depuis un superviseur.",
    image: armoire_eclairage,
  },
  {
    title: "Poste Aérien",
    description:
      "reçoivent l'énergie électrique puis la transforment pour passer d'une tension à une autre, avant de la répartir vers d'autres lignes jusqu'aux distributeurs et aux clients industriels.",
    image: poste_aerien,
  },
  {
    title: "Tableau Général Basse Tension",
    description:
      "permet la distribution et la protection de l’énergie électrique en basse tension dans un bâtiment industriel, tertiaire ou résidentiel.",
    image: TGBT,
  },
  {
    title: "Unité De Cogénération",
    description:
      "produire simultanément électricité et chaleur à partir d’un même combustible (gaz naturel, biogaz, diesel, etc.).",
    image: unite_cogeneration,
  },
  {
    title: "Poste Transformateur",
    description:
      "modifier la tension du courant électrique pour l’adapter aux besoins des utilisateurs finaux. Il joue un rôle clé dans la distribution de l’électricité, que ce soit dans les réseaux publics ou les installations industrielles.",
    image: poste_transformateur,
  },


];

export const references = [
  {
    year: 2023,
    client: "Technopole Monastir",
    details:
      "Construction et équipement de 2 postes 250 kVA, pose de câble MT souterrain 240 mm².",
  },

  {
    year: 2023,
    client: "LAND’OR (TUNIS)",
    details:
      "Réalisation des travaux électriques HTA unité de cogénération 1 MVA (Sous l’assistance de la société CLARKE ENERGY).",
  },
  {
    year: 2022,
    client: "SIP Confection",
    details:
      "Fourniture et installation des armoires électriques, divers travaux d’électrification.",
  },
  {
    year: 2022,
    client: "SOPAT",
    details:
      "Installation électrique pour groupe électrogène, construction et équipements de postes transfos aériens, rénovation des armoires électriques.",
  },
  {
    year: 2021,
    client: "BCM (Briqueterie de centre Menzel Hayet)",
    details:
      "Construction et équipement d’un nouveau poste de livraison, équipement du poste de cogénération (sous assistance de la société PARENIN).",
  },
  {
    year: 2021,
    client: "Aéroport de Monastir",
    details:
      "Réfection du câble MT, réfection de cellule MT, entretien et mise en état du poste transfos, installation et raccordement des onduleurs.",
  },
  {
    year: 2020,
    client: "Sancella (KSAR HELAL)",
    details: "Entretien général des postes transfos.",
  },
  {
    year: 2020,
    client: "SOTUFAB (BANNENE)",
    details:
      "Construction et équipements du poste de livraison et poste transfos 2x1000 kVA.",
  },
  {
    year: 2020,
    client: "Promens (Monastir)",
    details:
      "Réaménagement du poste de transfos, construction et équipements d’un nouveau poste de livraison 2x630 kVA + 1x1250 kVA.",
  },
  {
    year: 2019,
    client: "Groupe DEMCO (Z.I MOKNINE)",
    details:
      "Réaménagement et modification de la cellule mesure suite à l’installation de panneaux photovoltaïques (400KWC), construction et équipements du poste 1x1000 kVA.",
  },
  {
    year: 2019,
    client: "Leiber International (BOUFICHA)",
    details:
      "Installation électrique de l’usine (5000m²), installation de groupe électrogène, construction et équipements du poste 800 kVA, réalisation et installation des armoires électriques (puissance et domotique).",
  },
  {
    year: 2018,
    client: "Draxlmaier (ELJEM)",
    details:
      "Construction et équipements du poste de livraison en cellules préfabriquées SCHNEIDER SM6, construction et équipements du poste de transfos 2x1000 kVA (transfos secs).",
  },
  {
    year: 2017,
    client: "SOPAT (MAHDIA)",
    details:
      "Aménagement du poste de livraison et du poste de transfos 2x1000 kVA, réalisation et installation d’un nouveau TGBT de puissance, installation et mise en service d’un groupe électrogène CATERPILLAR de 630 kVA.",
  },
  {
    year: 2016,
    client: "Vitalait (CLM MAHDIA)",
    details:
      "Poste de transfos 1000 et 1600 kVA, poste de cogénération 2.5 MVA, aménagement du poste de livraison en cellules préfabriquées mod. SM6.",
  },
  {
    year: 2016,
    client: "Novation City (Z.I ENFIDHA)",
    details:
      "Aménagement et électrification de la zone industrielle Enfidha (1ère tranche), pose de câble MT 7 km, pose de cabines préfabriquées, maintenance et réfection du réseau d’éclairage public.",
  },
  {
    year: 2015,
    client: "BLC",
    details:
      "Aménagement du poste classique en postes cabines préfabriquées.",
  },
];

export const equipements = [
  {
    title: "Analyseur de Puissance",
    description:
      "mesurer et analyser divers paramètres électriques des systèmes de distribution d’énergie. Il joue un rôle essentiel dans la surveillance et l’assurance de l’efficacité, de la stabilité et de la sécurité des réseaux électriques.",
    image: analyseur,
  },
  {
    title: "Testeur de tension",
    description:
      "tester les tensions dans les circuits électriques. Il fait partie des instruments de sécurité essentiels pour les électriciens et les techniciens de maintenance afin de s'assurer qu'il n'y a pas de courant électrique dans les installations avant de commencer des travaux.",
    image: test_tens,
  },
  {
    title: "Unité De Régénération D'huile De Transformateur",
    description:
      "est un dispositif utilisé pour traiter et purifier l'huile isolante des transformateurs électriques.",
    image: reg_huile,
  }, 
  {
    title: "Appareil d’essai d’huile diélectrique",
    description:
      "tester les propriétés isolantes des huiles diélectriques, qui sont couramment utilisées dans les transformateurs électriques et autres équipements. L'objectif est de mesurer la résistance diélectrique de l'huile, qui est cruciale pour évaluer sa capacité à résister à des tensions élevées sans se décomposer.",
    image: essai_huile,
  },
  

];
