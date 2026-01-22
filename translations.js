/**
 * Translations for ENR LUX Calculator
 * Languages: FR (French), EN (English), LB (Luxembourgish), PT (Portuguese)
 */

const translations = {
    fr: {
        // Navigation & Header
        header_title: "Calculateur d'Économies d'Énergie",
        header_subtitle: "Découvrez combien vous pourriez économiser avec les énergies renouvelables",
        progress_text: "Question {current} sur {total}",

        // Questions
        q1_title: "Êtes-vous propriétaire de votre logement?",
        q1_option1: "Oui, je suis propriétaire",
        q1_option2: "Non, je suis locataire",

        q2_title: "Quel type de propriété possédez-vous?",
        q2_option1: "Maison unifamiliale",
        q2_option2: "Appartement",
        q2_option3: "Immeuble multifamilial",

        q3_title: "Quand votre bâtiment a-t-il été construit?",
        q3_option1: "Il y a plus de 10 ans",
        q3_option2: "Moins de 10 ans",
        q3_option3: "Je ne sais pas",
        q3_badge: "Éligible aux subventions maximales",

        q4_title: "Quelles installations vous intéressent?",
        q4_hint: "Vous pouvez sélectionner plusieurs options",
        q4_option1: "Panneaux photovoltaïques",
        q4_option1_desc: "Production d'électricité solaire",
        q4_option2: "Pompe à chaleur",
        q4_option2_desc: "Chauffage et eau chaude",
        q4_option3: "Isolation extérieure",
        q4_option3_desc: "Murs extérieurs",
        q4_option4: "Isolation intérieure",
        q4_option4_desc: "Murs intérieurs",

        q5_title: "Souhaitez-vous ajouter un système de stockage par batterie?",
        q5_hint: "Recommandé pour maximiser l'utilisation de votre énergie solaire",
        q5_option1: "Oui, avec batterie (9 kWh)",
        q5_option2: "Non, pas de batterie",
        q5_badge: "Subvention: €2,250",

        q6_title: "Quel est votre système de chauffage actuel?",
        q6_option1: "Chaudière au gaz",
        q6_option2: "Chaudière au mazout",
        q6_option3: "Chauffage électrique",
        q6_option4: "Bois/Pellets",
        q6_option5: "Autre / Je ne sais pas",

        q7_title: "Quel âge a votre système de chauffage actuel?",
        q7_option1: "Plus de 10 ans",
        q7_option2: "Moins de 10 ans",
        q7_option3: "Je ne sais pas",
        q7_badge: "+50% Bonus de remplacement!",

        q8_title: "Avez-vous une ancienne cuve à mazout?",
        q8_option1: "Oui",
        q8_option2: "Non",
        q8_badge: "Bonus supplémentaire: €2,000",

        q9_title: "Quel type de matériau d'isolation préférez-vous?",
        q9_option1: "Écologique (100% renouvelable)",
        q9_option1_desc: "Subvention la plus élevée: €70-85/m²",
        q9_option2: "Minéral (laine de roche/verre)",
        q9_option2_desc: "Subvention moyenne: €45-60/m²",
        q9_option3: "J'ai besoin de conseil",

        q10_title: "Quelle est approximativement la taille de votre maison?",
        q10_option1: "Petite",
        q10_option1_desc: "Moins de 100m² habitables",
        q10_option2: "Moyenne",
        q10_option2_desc: "100-150m²",
        q10_option3: "Grande",
        q10_option3_desc: "150-250m²",
        q10_option4: "Très grande",
        q10_option4_desc: "Plus de 250m²",

        q11_title: "Combien dépensez-vous actuellement en énergie par an?",
        q11_hint: "Incluez l'électricité + chauffage + eau chaude",
        q11_option1: "€1,500 - €2,500 / an",
        q11_option2: "€2,500 - €4,000 / an",
        q11_option3: "€4,000 - €6,000 / an",
        q11_option4: "Plus de €6,000 / an",
        q11_custom: "Ou entrez le montant exact:",
        q11_placeholder: "€ par an",

        q12_title: "Dans quelle ville habitez-vous?",
        q12_hint: "Sélectionnez votre commune",
        q12_placeholder: "Choisissez votre ville...",

        // Buttons
        btn_next: "Suivant",
        btn_prev: "Retour",
        btn_calculate: "Calculer mes économies",
        btn_new_simulation: "Faire une nouvelle simulation",
        btn_book_audit: "Réserver mon audit gratuit →",

        // Results
        results_title: "Vos Résultats Personnalisés",
        results_total_subsidies: "Total des Subventions:",
        results_annual_savings: "Économies Annuelles:",
        results_prefinancing: "Préfinancement Disponible",
        results_prefinancing_amount: "Montant préfinancé:",
        results_prefinancing_text: "Pas besoin d'avancer les fonds!",
        results_prefinancing_desc: "Cette somme sera déduite directement de votre facture d'installation.",

        // Ineligible
        ineligible_title: "Malheureusement...",
        ineligible_message: "Les subventions Klimabonus sont uniquement disponibles pour les propriétaires.",
        ineligible_contact: "Contactez-nous pour discuter d'autres options qui pourraient vous intéresser.",
        btn_restart: "Recommencer",

        // Homepage - Hero Section
        "hero.title": "Arrêtez de Gaspiller €2,500 par an sur vos Factures d'Énergie",
        "hero.subtitle": "Découvrez combien l'État du Luxembourg vous doit en subventions Klimabonus 2026",
        "hero.cta": "Calculer mes économies →",

        // Homepage - Trust Section
        "trust.stat1_number": "€45,000",
        "trust.stat1_label": "Subventions maximales disponibles",
        "trust.stat2_number": "€12,250",
        "trust.stat2_label": "Préfinancement - Pas d'avance de frais",
        "trust.stat3_number": "60%",
        "trust.stat3_label": "Économies d'énergie possibles",
        "trust.icon1": "Panneaux Solaires",
        "trust.icon2": "Pompes à Chaleur",
        "trust.icon3": "Isolation",

        // Homepage - How It Works
        "howItWorks.title": "Comment ça marche ?",
        "howItWorks.step1_title": "Répondez aux questions",
        "howItWorks.step1_desc": "18 questions simples sur votre habitation et vos projets d'installation",
        "howItWorks.step1_time": "2 minutes",
        "howItWorks.step2_title": "Recevez votre estimation",
        "howItWorks.step2_desc": "Calculateur automatique des subventions et économies personnalisées",
        "howItWorks.step2_time": "Instantané",
        "howItWorks.step3_title": "Obtenez un audit gratuit",
        "howItWorks.step3_desc": "Évaluation énergétique à domicile OFFERTE (valeur €300)",
        "howItWorks.step3_time": "Gratuit",
        "howItWorks.cta": "Commencer maintenant",

        // Homepage - Final CTA
        "finalCta.title": "⏰ Offre Limitée - 7 Jours",
        "finalCta.subtitle": "Réservez votre évaluation gratuite et profitez de tous les avantages",
        "finalCta.benefit1": "Audit énergétique à domicile OFFERT (valeur €300)",
        "finalCta.benefit2": "Devis détaillé sans engagement",
        "finalCta.benefit3": "Accompagnement complet pour vos demandes de subventions",
        "finalCta.benefit4": "Liste des installateurs agréés au préfinancement",
        "finalCta.benefit5": "Support en Français, English, Lëtzebuergesch, Português",
        "finalCta.cta": "Calculer mes subventions",

        // Homepage - Footer
        "footer.about_title": "mesaideenergie.info",
        "footer.about_text": "Votre partenaire en énergies renouvelables au Luxembourg",
        "footer.links_title": "Liens Utiles",
        "footer.copyright": "© 2026 mesaideenergie.info - Tous droits réservés",

        // Navigation
        "nav.home": "Accueil",
        "nav.calculator": "Calculateur",
        "nav.privacy": "Politique de confidentialité"
    },

    en: {
        // Navigation & Header
        header_title: "Energy Savings Calculator",
        header_subtitle: "Discover how much you could save with renewable energy",
        progress_text: "Question {current} of {total}",

        // Questions
        q1_title: "Do you own your home?",
        q1_option1: "Yes, I am the owner",
        q1_option2: "No, I am a tenant",

        q2_title: "What type of property do you own?",
        q2_option1: "Single-family house",
        q2_option2: "Apartment",
        q2_option3: "Multi-family building",

        q3_title: "When was your building constructed?",
        q3_option1: "More than 10 years ago",
        q3_option2: "Less than 10 years ago",
        q3_option3: "I don't know",
        q3_badge: "Eligible for maximum subsidies",

        q4_title: "Which installations interest you?",
        q4_hint: "You can select multiple options",
        q4_option1: "Photovoltaic panels",
        q4_option1_desc: "Solar electricity production",
        q4_option2: "Heat pump",
        q4_option2_desc: "Heating and hot water",
        q4_option3: "Exterior insulation",
        q4_option3_desc: "External walls",
        q4_option4: "Interior insulation",
        q4_option4_desc: "Internal walls",

        q5_title: "Would you like to add a battery storage system?",
        q5_hint: "Recommended to maximize your solar energy usage",
        q5_option1: "Yes, with battery (9 kWh)",
        q5_option2: "No, no battery",
        q5_badge: "Subsidy: €2,250",

        q6_title: "What is your current heating system?",
        q6_option1: "Gas boiler",
        q6_option2: "Oil boiler",
        q6_option3: "Electric heating",
        q6_option4: "Wood/Pellets",
        q6_option5: "Other / I don't know",

        q7_title: "How old is your current heating system?",
        q7_option1: "More than 10 years",
        q7_option2: "Less than 10 years",
        q7_option3: "I don't know",
        q7_badge: "+50% Replacement bonus!",

        q8_title: "Do you have an old oil tank?",
        q8_option1: "Yes",
        q8_option2: "No",
        q8_badge: "Additional bonus: €2,000",

        q9_title: "What type of insulation material do you prefer?",
        q9_option1: "Ecological (100% renewable)",
        q9_option1_desc: "Highest subsidy: €70-85/m²",
        q9_option2: "Mineral (rock/glass wool)",
        q9_option2_desc: "Average subsidy: €45-60/m²",
        q9_option3: "I need advice",

        q10_title: "What is the approximate size of your house?",
        q10_option1: "Small",
        q10_option1_desc: "Less than 100m² living space",
        q10_option2: "Medium",
        q10_option2_desc: "100-150m²",
        q10_option3: "Large",
        q10_option3_desc: "150-250m²",
        q10_option4: "Very large",
        q10_option4_desc: "More than 250m²",

        q11_title: "How much do you currently spend on energy per year?",
        q11_hint: "Include electricity + heating + hot water",
        q11_option1: "€1,500 - €2,500 / year",
        q11_option2: "€2,500 - €4,000 / year",
        q11_option3: "€4,000 - €6,000 / year",
        q11_option4: "More than €6,000 / year",
        q11_custom: "Or enter the exact amount:",
        q11_placeholder: "€ per year",

        q12_title: "In which city do you live?",
        q12_hint: "Select your municipality",
        q12_placeholder: "Choose your city...",

        // Buttons
        btn_next: "Next",
        btn_prev: "Back",
        btn_calculate: "Calculate my savings",
        btn_new_simulation: "Start a new simulation",
        btn_book_audit: "Book my free audit →",

        // Results
        results_title: "Your Personalized Results",
        results_total_subsidies: "Total Subsidies:",
        results_annual_savings: "Annual Savings:",
        results_prefinancing: "Prefinancing Available",
        results_prefinancing_amount: "Prefinanced amount:",
        results_prefinancing_text: "No need to advance the funds!",
        results_prefinancing_desc: "This amount will be deducted directly from your installation invoice.",

        // Ineligible
        ineligible_title: "Unfortunately...",
        ineligible_message: "Klimabonus subsidies are only available for property owners.",
        ineligible_contact: "Contact us to discuss other options that might interest you.",
        btn_restart: "Start over",

        // Homepage - Hero Section
        "hero.title": "Stop Wasting €2,500 per Year on Energy Bills",
        "hero.subtitle": "Discover how much the Luxembourg State owes you in Klimabonus 2026 subsidies",
        "hero.cta": "Calculate my savings →",

        // Homepage - Trust Section
        "trust.stat1_number": "€45,000",
        "trust.stat1_label": "Maximum subsidies available",
        "trust.stat2_number": "€12,250",
        "trust.stat2_label": "Prefinancing - No upfront costs",
        "trust.stat3_number": "60%",
        "trust.stat3_label": "Possible energy savings",
        "trust.icon1": "Solar Panels",
        "trust.icon2": "Heat Pumps",
        "trust.icon3": "Insulation",

        // Homepage - How It Works
        "howItWorks.title": "How does it work?",
        "howItWorks.step1_title": "Answer the questions",
        "howItWorks.step1_desc": "18 simple questions about your home and installation projects",
        "howItWorks.step1_time": "2 minutes",
        "howItWorks.step2_title": "Receive your estimate",
        "howItWorks.step2_desc": "Automatic calculation of subsidies and personalized savings",
        "howItWorks.step2_time": "Instant",
        "howItWorks.step3_title": "Get a free audit",
        "howItWorks.step3_desc": "FREE home energy assessment (€300 value)",
        "howItWorks.step3_time": "Free",
        "howItWorks.cta": "Start now",

        // Homepage - Final CTA
        "finalCta.title": "⏰ Limited Offer - 7 Days",
        "finalCta.subtitle": "Book your free assessment and enjoy all the benefits",
        "finalCta.benefit1": "FREE home energy audit (€300 value)",
        "finalCta.benefit2": "Detailed quote with no obligation",
        "finalCta.benefit3": "Complete support for your subsidy applications",
        "finalCta.benefit4": "List of prefinancing-approved installers",
        "finalCta.benefit5": "Support in Français, English, Lëtzebuergesch, Português",
        "finalCta.cta": "Calculate my subsidies",

        // Homepage - Footer
        "footer.about_title": "mesaideenergie.info",
        "footer.about_text": "Your renewable energy partner in Luxembourg",
        "footer.links_title": "Useful Links",
        "footer.copyright": "© 2026 mesaideenergie.info - All rights reserved",

        // Navigation
        "nav.home": "Home",
        "nav.calculator": "Calculator",
        "nav.privacy": "Privacy Policy"
    },

    lb: {
        // Navigation & Header (Luxembourgish)
        header_title: "Energiespuer Rechner",
        header_subtitle: "Entdeckt wéi vill Dir mat erneierbare Energien spuere kënnt",
        progress_text: "Fro {current} vun {total}",

        // Questions
        q1_title: "Sidd Dir Proprietär vun Ärer Wunneng?",
        q1_option1: "Jo, ech sinn Proprietär",
        q1_option2: "Nee, ech sinn Locataire",

        q2_title: "Wat fir en Typ Immobilie besëtzt Dir?",
        q2_option1: "Eefamilljenhaus",
        q2_option2: "Appartement",
        q2_option3: "Méifamilljenhaus",

        q3_title: "Wéini gouf Ären Gebai gebaut?",
        q3_option1: "Virun méi wéi 10 Joer",
        q3_option2: "Manner wéi 10 Joer",
        q3_option3: "Ech weess et net",
        q3_badge: "Berechtegt fir maximal Subventiounen",

        q4_title: "Wéi eng Installatiounen interesséieren Iech?",
        q4_hint: "Dir kënnt méi Optiounen wielen",
        q4_option1: "Photovoltaik Panneauen",
        q4_option1_desc: "Solarstroum Produktioun",
        q4_option2: "Wärmpomp",
        q4_option2_desc: "Heizung a waarmt Waasser",
        q4_option3: "Baussenisolatioun",
        q4_option3_desc: "Aussemaueren",
        q4_option4: "Bannenisolatioun",
        q4_option4_desc: "Bannemaueren",

        q5_title: "Wëllt Dir e Batterie Späichersystem dobäisetzen?",
        q5_hint: "Recommandéiert fir Äre Solarenergie maximal ze notzen",
        q5_option1: "Jo, mat Batterie (9 kWh)",
        q5_option2: "Nee, keng Batterie",
        q5_badge: "Subventioun: €2,250",

        q6_title: "Wat ass Äert aktuellt Heizungssystem?",
        q6_option1: "Gasheizung",
        q6_option2: "Ölheizung",
        q6_option3: "Elektresch Heizung",
        q6_option4: "Holz/Pellets",
        q6_option5: "Anerer / Ech weess et net",

        q7_title: "Wéi al ass Äert Heizungssystem?",
        q7_option1: "Méi wéi 10 Joer",
        q7_option2: "Manner wéi 10 Joer",
        q7_option3: "Ech weess et net",
        q7_badge: "+50% Ersetze Bonus!",

        q8_title: "Hutt Dir en ale Öltank?",
        q8_option1: "Jo",
        q8_option2: "Nee",
        q8_badge: "Zousätzleche Bonus: €2,000",

        q9_title: "Wéi en Typ Isolatiounsmaterial preferéiert Dir?",
        q9_option1: "Ökologesch (100% erneierbar)",
        q9_option1_desc: "Héchst Subventioun: €70-85/m²",
        q9_option2: "Mineral (Fielswolle/Glaswolle)",
        q9_option2_desc: "Moyenne Subventioun: €45-60/m²",
        q9_option3: "Ech brauch Rotschléi",

        q10_title: "Wéi grouss ass Ären Haus ongewéier?",
        q10_option1: "Kleng",
        q10_option1_desc: "Manner wéi 100m² Wunnfläch",
        q10_option2: "Mëttel",
        q10_option2_desc: "100-150m²",
        q10_option3: "Grouss",
        q10_option3_desc: "150-250m²",
        q10_option4: "Ganz grouss",
        q10_option4_desc: "Méi wéi 250m²",

        q11_title: "Wéi vill gitt Dir aktuell pro Joer fir Energie aus?",
        q11_hint: "Matt Elektrizitéit + Heizung + waarmt Waasser",
        q11_option1: "€1,500 - €2,500 / Joer",
        q11_option2: "€2,500 - €4,000 / Joer",
        q11_option3: "€4,000 - €6,000 / Joer",
        q11_option4: "Méi wéi €6,000 / Joer",
        q11_custom: "Oder gitt de genee Betrag an:",
        q11_placeholder: "€ pro Joer",

        q12_title: "A wéi enger Stad wunnt Dir?",
        q12_hint: "Wielt Är Gemeng",
        q12_placeholder: "Wielt Är Stad...",

        // Buttons
        btn_next: "Weider",
        btn_prev: "Zréck",
        btn_calculate: "Meng Spuerunge berechnen",
        btn_new_simulation: "Nei Simulatioun",
        btn_book_audit: "Gratis Audit reservéieren →",

        // Results
        results_title: "Är Personaliséiert Resultater",
        results_total_subsidies: "Total Subventiounen:",
        results_annual_savings: "Jäerlech Spuerungen:",
        results_prefinancing: "Virfinanzéierung Disponibel",
        results_prefinancing_amount: "Virfinanzéiert Betrag:",
        results_prefinancing_text: "Keng Virschoss néideg!",
        results_prefinancing_desc: "Dëse Betrag gëtt direkt vun Ärer Installatiounsrechnung ofgezunn.",

        // Ineligible
        ineligible_title: "Leider...",
        ineligible_message: "Klimabonus Subventiounen sinn nëmme fir Proprietären disponibel.",
        ineligible_contact: "Kontaktéiert eis fir iwwer aner Optiounen ze schwätzen.",
        btn_restart: "Nei ufänken",

        // Homepage - Hero Section
        "hero.title": "Stoppt €2,500 pro Joer op Energierechnongen ze verschwannen",
        "hero.subtitle": "Entdeckt wéi vill de Lëtzebuerger Staat Iech a Klimabonus 2026 Subventiounen schëlleg ass",
        "hero.cta": "Meng Spuerunge berechnen →",

        // Homepage - Trust Section
        "trust.stat1_number": "€45,000",
        "trust.stat1_label": "Maximal Subventiounen disponibel",
        "trust.stat2_number": "€12,250",
        "trust.stat2_label": "Virfinanzéierung - Keng Virschosskäschten",
        "trust.stat3_number": "60%",
        "trust.stat3_label": "Méiglech Energiespuerungen",
        "trust.icon1": "Solarpanelen",
        "trust.icon2": "Wärmepompelen",
        "trust.icon3": "Isolatioun",

        // Homepage - How It Works
        "howItWorks.title": "Wéi funktionnéiert et?",
        "howItWorks.step1_title": "Beäntwert d'Froen",
        "howItWorks.step1_desc": "18 einfach Froen iwwer Äert Haus an Installatiounsprojet",
        "howItWorks.step1_time": "2 Minutten",
        "howItWorks.step2_title": "Kritt Är Schätzung",
        "howItWorks.step2_desc": "Automatesch Berechnung vu Subventiounen a personaliséierte Spuerungen",
        "howItWorks.step2_time": "Direkt",
        "howItWorks.step3_title": "Kritt gratis Audit",
        "howItWorks.step3_desc": "GRATIS Energiebewäertung doheem (€300 Wäert)",
        "howItWorks.step3_time": "Gratis",
        "howItWorks.cta": "Elo ufänken",

        // Homepage - Final CTA
        "finalCta.title": "⏰ Limitéiert Offer - 7 Deeg",
        "finalCta.subtitle": "Reservéiert Är gratis Bewäertung a profitéiert vun alle Virdeeler",
        "finalCta.benefit1": "GRATIS Energieaudit doheem (€300 Wäert)",
        "finalCta.benefit2": "Detailléiert Devis ouni Verpflichtung",
        "finalCta.benefit3": "Komplett Ënnerstëtzung fir Subventiounsufroe",
        "finalCta.benefit4": "Lëscht vun Installateure mat Virfinanzéierung",
        "finalCta.benefit5": "Ënnerstëtzung op Français, English, Lëtzebuergesch, Português",
        "finalCta.cta": "Meng Subventiounen berechnen",

        // Homepage - Footer
        "footer.about_title": "mesaideenergie.info",
        "footer.about_text": "Äre Partner fir erneierbar Energien zu Lëtzebuerg",
        "footer.links_title": "Nëtzlech Linken",
        "footer.copyright": "© 2026 mesaideenergie.info - All Rechter reservéiert",

        // Navigation
        "nav.home": "Heemecht",
        "nav.calculator": "Rechner",
        "nav.privacy": "Dateschutz"
    },

    pt: {
        // Navigation & Header (Portuguese)
        header_title: "Calculadora de Poupança de Energia",
        header_subtitle: "Descubra quanto pode poupar com energias renováveis",
        progress_text: "Pergunta {current} de {total}",

        // Questions
        q1_title: "É proprietário da sua habitação?",
        q1_option1: "Sim, sou proprietário",
        q1_option2: "Não, sou inquilino",

        q2_title: "Que tipo de propriedade possui?",
        q2_option1: "Moradia unifamiliar",
        q2_option2: "Apartamento",
        q2_option3: "Edifício multifamiliar",

        q3_title: "Quando foi construído o seu edifício?",
        q3_option1: "Há mais de 10 anos",
        q3_option2: "Há menos de 10 anos",
        q3_option3: "Não sei",
        q3_badge: "Elegível para subsídios máximos",

        q4_title: "Que instalações lhe interessam?",
        q4_hint: "Pode selecionar várias opções",
        q4_option1: "Painéis fotovoltaicos",
        q4_option1_desc: "Produção de eletricidade solar",
        q4_option2: "Bomba de calor",
        q4_option2_desc: "Aquecimento e água quente",
        q4_option3: "Isolamento exterior",
        q4_option3_desc: "Paredes exteriores",
        q4_option4: "Isolamento interior",
        q4_option4_desc: "Paredes interiores",

        q5_title: "Gostaria de adicionar um sistema de armazenamento por bateria?",
        q5_hint: "Recomendado para maximizar o uso da sua energia solar",
        q5_option1: "Sim, com bateria (9 kWh)",
        q5_option2: "Não, sem bateria",
        q5_badge: "Subsídio: €2,250",

        q6_title: "Qual é o seu sistema de aquecimento atual?",
        q6_option1: "Caldeira a gás",
        q6_option2: "Caldeira a gasóleo",
        q6_option3: "Aquecimento elétrico",
        q6_option4: "Madeira/Pellets",
        q6_option5: "Outro / Não sei",

        q7_title: "Qual é a idade do seu sistema de aquecimento?",
        q7_option1: "Mais de 10 anos",
        q7_option2: "Menos de 10 anos",
        q7_option3: "Não sei",
        q7_badge: "+50% Bónus de substituição!",

        q8_title: "Tem um tanque de gasóleo antigo?",
        q8_option1: "Sim",
        q8_option2: "Não",
        q8_badge: "Bónus adicional: €2,000",

        q9_title: "Que tipo de material de isolamento prefere?",
        q9_option1: "Ecológico (100% renovável)",
        q9_option1_desc: "Subsídio mais elevado: €70-85/m²",
        q9_option2: "Mineral (lã de rocha/vidro)",
        q9_option2_desc: "Subsídio médio: €45-60/m²",
        q9_option3: "Preciso de aconselhamento",

        q10_title: "Qual é aproximadamente o tamanho da sua casa?",
        q10_option1: "Pequena",
        q10_option1_desc: "Menos de 100m² habitáveis",
        q10_option2: "Média",
        q10_option2_desc: "100-150m²",
        q10_option3: "Grande",
        q10_option3_desc: "150-250m²",
        q10_option4: "Muito grande",
        q10_option4_desc: "Mais de 250m²",

        q11_title: "Quanto gasta atualmente em energia por ano?",
        q11_hint: "Inclua eletricidade + aquecimento + água quente",
        q11_option1: "€1,500 - €2,500 / ano",
        q11_option2: "€2,500 - €4,000 / ano",
        q11_option3: "€4,000 - €6,000 / ano",
        q11_option4: "Mais de €6,000 / ano",
        q11_custom: "Ou insira o valor exato:",
        q11_placeholder: "€ por ano",

        q12_title: "Em que cidade vive?",
        q12_hint: "Selecione o seu município",
        q12_placeholder: "Escolha a sua cidade...",

        // Buttons
        btn_next: "Seguinte",
        btn_prev: "Voltar",
        btn_calculate: "Calcular as minhas poupanças",
        btn_new_simulation: "Fazer uma nova simulação",
        btn_book_audit: "Reservar a minha auditoria gratuita →",

        // Results
        results_title: "Os Seus Resultados Personalizados",
        results_total_subsidies: "Total de Subsídios:",
        results_annual_savings: "Poupanças Anuais:",
        results_prefinancing: "Pré-financiamento Disponível",
        results_prefinancing_amount: "Montante pré-financiado:",
        results_prefinancing_text: "Não precisa de adiantar os fundos!",
        results_prefinancing_desc: "Este montante será deduzido diretamente da sua fatura de instalação.",

        // Ineligible
        ineligible_title: "Infelizmente...",
        ineligible_message: "Os subsídios Klimabonus estão disponíveis apenas para proprietários.",
        ineligible_contact: "Contacte-nos para discutir outras opções que possam interessar-lhe.",
        btn_restart: "Recomeçar",

        // Homepage - Hero Section
        "hero.title": "Pare de Desperdiçar €2,500 por Ano em Contas de Energia",
        "hero.subtitle": "Descubra quanto o Estado do Luxemburgo lhe deve em subsídios Klimabonus 2026",
        "hero.cta": "Calcular as minhas poupanças →",

        // Homepage - Trust Section
        "trust.stat1_number": "€45,000",
        "trust.stat1_label": "Subsídios máximos disponíveis",
        "trust.stat2_number": "€12,250",
        "trust.stat2_label": "Pré-financiamento - Sem custos iniciais",
        "trust.stat3_number": "60%",
        "trust.stat3_label": "Poupanças de energia possíveis",
        "trust.icon1": "Painéis Solares",
        "trust.icon2": "Bombas de Calor",
        "trust.icon3": "Isolamento",

        // Homepage - How It Works
        "howItWorks.title": "Como funciona?",
        "howItWorks.step1_title": "Responda às perguntas",
        "howItWorks.step1_desc": "18 perguntas simples sobre a sua casa e projetos de instalação",
        "howItWorks.step1_time": "2 minutos",
        "howItWorks.step2_title": "Receba a sua estimativa",
        "howItWorks.step2_desc": "Cálculo automático de subsídios e poupanças personalizadas",
        "howItWorks.step2_time": "Instantâneo",
        "howItWorks.step3_title": "Obtenha uma auditoria gratuita",
        "howItWorks.step3_desc": "Avaliação energética domiciliária GRÁTIS (valor €300)",
        "howItWorks.step3_time": "Grátis",
        "howItWorks.cta": "Começar agora",

        // Homepage - Final CTA
        "finalCta.title": "⏰ Oferta Limitada - 7 Dias",
        "finalCta.subtitle": "Reserve a sua avaliação gratuita e aproveite todos os benefícios",
        "finalCta.benefit1": "Auditoria energética domiciliária GRÁTIS (valor €300)",
        "finalCta.benefit2": "Orçamento detalhado sem compromisso",
        "finalCta.benefit3": "Apoio completo para os seus pedidos de subsídios",
        "finalCta.benefit4": "Lista de instaladores aprovados para pré-financiamento",
        "finalCta.benefit5": "Suporte em Français, English, Lëtzebuergesch, Português",
        "finalCta.cta": "Calcular os meus subsídios",

        // Homepage - Footer
        "footer.about_title": "mesaideenergie.info",
        "footer.about_text": "O seu parceiro em energias renováveis no Luxemburgo",
        "footer.links_title": "Links Úteis",
        "footer.copyright": "© 2026 mesaideenergie.info - Todos os direitos reservados",

        // Navigation
        "nav.home": "Início",
        "nav.calculator": "Calculadora",
        "nav.privacy": "Política de Privacidade"
    }
};

// Language management functions
let currentLanguage = localStorage.getItem('selectedLanguage') || 'fr';

function setLanguage(lang) {
    if (translations[lang]) {
        currentLanguage = lang;
        localStorage.setItem('selectedLanguage', lang);
        applyTranslations();
        updateLanguageButtons();
    }
}

function getLanguage() {
    return currentLanguage;
}

function translate(key) {
    // First check if the key exists directly (with dots in the key name)
    if (translations[currentLanguage] && translations[currentLanguage][key]) {
        return translations[currentLanguage][key];
    }

    // If not found as direct key, try navigating as nested object
    const keys = key.split('.');
    let value = translations[currentLanguage];

    for (const k of keys) {
        if (value && typeof value === 'object') {
            value = value[k];
        } else {
            return key; // Return key if translation not found
        }
    }

    return value || key;
}

function applyTranslations() {
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = translate(key);

        if (element.tagName === 'INPUT' && element.type === 'text') {
            element.placeholder = translation;
        } else {
            element.textContent = translation;
        }
    });
}

function updateLanguageButtons() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLanguage);
    });
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
    // Language is already loaded from localStorage at the top of the file
    console.log('Initializing with language:', currentLanguage);

    applyTranslations();
    updateLanguageButtons();

    // Add click handlers to language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            console.log('Language button clicked:', this.dataset.lang);
            setLanguage(this.dataset.lang);
        });
    });
});
