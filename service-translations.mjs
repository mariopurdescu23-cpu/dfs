import { services } from './services.mjs';

const translations = {
  "en": {
    "asistenta-tehnica": [
      "technical-support",
      "Technical support",
      "Drilling rig repairs, from routine maintenance to major overhauls.",
      "Technical support for drilling rigs and equipment used in special foundations.",
      "Illustration of two mechanics servicing the hydraulic compartment of a drilling rig",
      [
        [
          "Routine maintenance",
          "Inspections and repairs for wear and issues that arise during use."
        ],
        [
          "Repairs",
          "Work on assemblies and components that affect equipment operation."
        ],
        [
          "Major overhauls",
          "Equipment assessment and definition of the work needed for a major overhaul."
        ],
        [
          "Parts identification",
          "Identification of the parts and components needed for the repair."
        ]
      ]
    ],
    "diagnoza": [
      "diagnostics",
      "Diagnostics",
      "Identification of electrical, electronic, hydraulic and mechanical faults.",
      "Finding the cause of a fault based on the symptoms seen in operation.",
      "Image of a technician repairing the electrical control panel of a drilling rig",
      [
        [
          "Electrical systems",
          "Checks of power supply, connections and relevant circuits."
        ],
        [
          "Electronic systems",
          "Analysis of faults, signals and components involved in control."
        ],
        [
          "Hydraulic systems",
          "Checks of circuits and components involved in pressure loss or uneven movement."
        ],
        [
          "Mechanical systems",
          "Assessment of wear, play and components that may cause vibration or noise."
        ]
      ]
    ],
    "punere-in-functiune": [
      "commissioning",
      "Commissioning",
      "Assembly, installation and commissioning of equipment.",
      "For new, relocated or reinstalled equipment, we clarify what needs to happen before the work begins.",
      "Illustration of technicians checking a drilling rig after assembly",
      [
        [
          "Assembly",
          "Assembling and preparing equipment for installation."
        ],
        [
          "Installation",
          "Connecting and checking the systems needed for operation."
        ],
        [
          "Operating tests",
          "Checks during start-up and operating tests."
        ]
      ]
    ],
    "consultanta-tehnica": [
      "technical-consulting",
      "Technical consulting",
      "On-site support, technical checks and acceptance testing.",
      "Support for decisions about equipment condition, acceptance or use on site.",
      "Illustration of two engineers reviewing a site plan",
      [
        [
          "On-site support",
          "On-site discussions and checks based on the equipment and project stage."
        ],
        [
          "Technical checks",
          "Assessment of condition and observations from operation."
        ],
        [
          "Acceptance testing",
          "Support with checks and tests at equipment acceptance."
        ]
      ]
    ],
    "piese-de-schimb": [
      "spare-parts",
      "Spare parts",
      "Supply of components, equipment and spare parts.",
      "Send the equipment model, serial number, part number or a photo to help identify the part.",
      "Illustration of spare hydraulic and machined components on a workshop shelf",
      [
        [
          "Identification",
          "Checking part numbers, serial numbers and available component details."
        ],
        [
          "Compatibility",
          "Checking equipment model, version and configuration details."
        ],
        [
          "Supply",
          "Clarifying component availability and supply options."
        ]
      ]
    ],
    "intermediere-comerciala": [
      "equipment-brokerage",
      "Equipment brokerage",
      "Brokerage for buying and selling industrial equipment.",
      "Help with buying or selling industrial equipment based on its specifications and condition.",
      "Illustration of two people inspecting the chassis of a used drilling rig",
      [
        [
          "Buying",
          "Clarifying the type of machine and its operating requirements."
        ],
        [
          "Selling",
          "Presenting the machine based on its specifications and stated condition."
        ],
        [
          "Technical assessment",
          "Discussing which checks are relevant before making a decision."
        ]
      ]
    ],
    "foraje": [
      "drilling",
      "Drilling",
      "Drilling and foundation work.",
      "For an enquiry, include the location, foundation type and available technical documentation.",
      "Illustration of a tracked rig drilling a pile on a foundation site",
      [
        [
          "Drilling work",
          "Discussing construction requirements based on project documents."
        ],
        [
          "Foundations",
          "Clarifying the work type and available site information."
        ],
        [
          "Site conditions",
          "Taking access and project stage into account when discussing what is feasible."
        ]
      ]
    ],
    "inchiriere-utilaje": [
      "equipment-rental",
      "Equipment rental",
      "Rental of drilling rigs and site equipment.",
      "Send the type of work, the site location and the dates you need the equipment.",
      "Illustration of a tracked drilling rig on a low-loader trailer",
      [
        [
          "Drilling rigs",
          "Discussing machine requirements based on the work you need to complete."
        ],
        [
          "Site equipment",
          "Checking which equipment is needed for the planned use."
        ],
        [
          "Dates and availability",
          "Clarifying dates and operating conditions before confirming availability."
        ]
      ]
    ]
  },
  "es": {
    "asistenta-tehnica": [
      "asistencia-tecnica",
      "Asistencia técnica",
      "Reparación de equipos de perforación, desde mantenimiento habitual hasta grandes reparaciones.",
      "Asistencia técnica para perforadoras y equipos utilizados en cimentaciones especiales.",
      "Ilustración de dos mecánicos reparando el compartimento hidráulico de una perforadora",
      [
        [
          "Mantenimiento habitual",
          "Revisiones e intervenciones por desgaste o averías durante el uso."
        ],
        [
          "Reparaciones",
          "Intervenciones en conjuntos y componentes que afectan al funcionamiento."
        ],
        [
          "Grandes reparaciones",
          "Evaluación del equipo y definición de los trabajos necesarios para una reparación de gran alcance."
        ],
        [
          "Identificación de repuestos",
          "Identificación de las piezas necesarias para la intervención."
        ]
      ]
    ],
    "diagnoza": [
      "diagnostico",
      "Diagnóstico",
      "Identificación de averías eléctricas, electrónicas, hidráulicas y mecánicas.",
      "Localización de la causa de una avería a partir de los síntomas observados durante el funcionamiento.",
      "Imagen de un técnico reparando el cuadro eléctrico de una perforadora",
      [
        [
          "Sistemas eléctricos",
          "Comprobación de alimentación, conexiones y circuitos pertinentes."
        ],
        [
          "Sistemas electrónicos",
          "Análisis de errores, señales y componentes que intervienen en el control."
        ],
        [
          "Sistemas hidráulicos",
          "Revisión de circuitos y componentes relacionados con pérdidas de presión o movimientos irregulares."
        ],
        [
          "Sistemas mecánicos",
          "Evaluación del desgaste, las holguras y los componentes que pueden provocar vibraciones o ruidos."
        ]
      ]
    ],
    "punere-in-functiune": [
      "puesta-en-marcha",
      "Puesta en marcha",
      "Montaje, instalación y puesta en marcha de maquinaria.",
      "En equipos nuevos, trasladados o reinstalados, aclaramos los pasos necesarios antes de empezar a trabajar.",
      "Ilustración de dos técnicos comprobando una perforadora tras su montaje",
      [
        [
          "Montaje",
          "Ensamblaje y preparación de los conjuntos para la instalación."
        ],
        [
          "Instalación",
          "Conexión y comprobación de los sistemas necesarios para el funcionamiento."
        ],
        [
          "Pruebas de funcionamiento",
          "Comprobaciones durante el arranque y las pruebas de trabajo."
        ]
      ]
    ],
    "consultanta-tehnica": [
      "consultoria-tecnica",
      "Consultoría técnica",
      "Asistencia en obra, revisiones técnicas y pruebas de recepción.",
      "Apoyo para decisiones sobre el estado, la recepción o el uso de un equipo en obra.",
      "Ilustración de dos ingenieros revisando un plano en obra",
      [
        [
          "Asistencia en obra",
          "Consultas y comprobaciones en el lugar de trabajo, según el equipo y la fase de la obra."
        ],
        [
          "Revisiones técnicas",
          "Evaluación del estado y de los aspectos observados durante el funcionamiento."
        ],
        [
          "Pruebas de recepción",
          "Apoyo en comprobaciones y pruebas durante la recepción de un equipo."
        ]
      ]
    ],
    "piese-de-schimb": [
      "repuestos",
      "Repuestos",
      "Suministro de componentes, equipos y repuestos.",
      "Envía el modelo, número de serie, referencia de la pieza o una foto para ayudar a identificarla.",
      "Ilustración de repuestos hidráulicos y piezas mecanizadas en un estante",
      [
        [
          "Identificación",
          "Comprobación de referencias, números de serie y datos del componente."
        ],
        [
          "Compatibilidad",
          "Comprobación del modelo, la versión y la configuración del equipo."
        ],
        [
          "Suministro",
          "Consulta de disponibilidad y opciones de suministro."
        ]
      ]
    ],
    "intermediere-comerciala": [
      "intermediacion-comercial",
      "Intermediación comercial",
      "Intermediación en la compra y venta de equipos industriales.",
      "Apoyo durante la compra o venta de maquinaria industrial según sus especificaciones y estado.",
      "Ilustración de dos personas inspeccionando el chasis de una perforadora usada",
      [
        [
          "Compra",
          "Definición del tipo de equipo y de los requisitos de uso."
        ],
        [
          "Venta",
          "Presentación del equipo según sus características y el estado declarado."
        ],
        [
          "Evaluación técnica",
          "Consulta sobre las comprobaciones pertinentes antes de tomar una decisión."
        ]
      ]
    ],
    "foraje": [
      "perforaciones",
      "Perforaciones",
      "Ejecución de trabajos de perforación y cimentación.",
      "Para pedir información, indica el emplazamiento, el tipo de cimentación y la documentación técnica disponible.",
      "Ilustración de una perforadora sobre orugas ejecutando un pilote",
      [
        [
          "Trabajos de perforación",
          "Revisión de los requisitos de ejecución según la documentación del proyecto."
        ],
        [
          "Cimentaciones",
          "Definición del tipo de trabajo y de los datos disponibles sobre el emplazamiento."
        ],
        [
          "Condiciones de obra",
          "Consideración del acceso y la fase del proyecto para determinar qué es viable."
        ]
      ]
    ],
    "inchiriere-utilaje": [
      "alquiler-de-equipos",
      "Alquiler de equipos",
      "Alquiler de perforadoras y equipos de obra.",
      "Envía el tipo de trabajo, el emplazamiento y las fechas en las que necesitas el equipo.",
      "Ilustración de una perforadora sobre orugas en un remolque de cama baja",
      [
        [
          "Equipos de perforación",
          "Revisión de los requisitos del equipo según los trabajos previstos."
        ],
        [
          "Equipos de obra",
          "Comprobación de los equipos necesarios para el uso previsto."
        ],
        [
          "Fechas y disponibilidad",
          "Confirmación del periodo y las condiciones de trabajo antes de confirmar disponibilidad."
        ]
      ]
    ]
  },
  "it": {
    "asistenta-tehnica": [
      "assistenza-tecnica",
      "Assistenza tecnica",
      "Riparazioni di perforatrici, dalla manutenzione ordinaria alle revisioni complete.",
      "Interventi tecnici su perforatrici e attrezzature impiegate nelle fondazioni speciali.",
      "Illustrazione di due meccanici al lavoro sul vano idraulico di una perforatrice",
      [
        ["Manutenzione ordinaria", "Controlli e interventi per l’usura e i problemi che emergono durante l’uso."],
        ["Riparazioni", "Interventi sui gruppi e sui componenti che influiscono sul funzionamento della macchina."],
        ["Revisioni complete", "Valutazione della macchina e definizione degli interventi necessari per una revisione approfondita."],
        ["Identificazione dei ricambi", "Individuazione dei componenti e dei ricambi necessari alla riparazione."]
      ]
    ],
    "diagnoza": [
      "diagnostica",
      "Diagnostica",
      "Individuazione di guasti elettrici, elettronici, idraulici e meccanici.",
      "Individuiamo la causa del guasto a partire dai sintomi riscontrati durante l’uso della macchina.",
      "Immagine di un tecnico che ripara il quadro elettrico di una perforatrice",
      [
        ["Impianti elettrici", "Controllo dell’alimentazione, dei collegamenti e dei circuiti interessati."],
        ["Sistemi elettronici", "Analisi degli errori, dei segnali e dei componenti di comando."],
        ["Impianti idraulici", "Controllo dei circuiti e dei componenti che possono causare cali di pressione o movimenti irregolari."],
        ["Sistemi meccanici", "Valutazione dell’usura, dei giochi meccanici e dei componenti che possono generare vibrazioni o rumori."]
      ]
    ],
    "punere-in-functiune": [
      "messa-in-servizio",
      "Messa in servizio",
      "Montaggio, installazione e messa in servizio dei macchinari.",
      "Per le macchine nuove, trasferite o reinstallate, definiamo insieme i passaggi necessari prima dell’avvio dei lavori.",
      "Illustrazione di due tecnici che controllano una perforatrice dopo il montaggio",
      [
        ["Montaggio", "Assemblaggio dei gruppi e preparazione all’installazione."],
        ["Installazione", "Collegamento e verifica dei sistemi necessari al funzionamento."],
        ["Prove di funzionamento", "Controlli durante l’avviamento e le prove operative."]
      ]
    ],
    "consultanta-tehnica": [
      "consulenza-tecnica",
      "Consulenza tecnica",
      "Assistenza in cantiere, verifiche tecniche e prove di accettazione.",
      "Ti aiutiamo a valutare lo stato della macchina e a prendere decisioni sul collaudo o sull’impiego in cantiere.",
      "Illustrazione di due ingegneri che consultano una planimetria in cantiere",
      [
        ["Assistenza in cantiere", "Confronto e controlli sul posto in base alla macchina e alla fase del progetto."],
        ["Verifiche tecniche", "Valutazione dello stato della macchina e dei problemi osservati durante l’uso."],
        ["Prove di accettazione", "Assistenza durante le verifiche e le prove di accettazione del macchinario."]
      ]
    ],
    "piese-de-schimb": [
      "ricambi",
      "Ricambi",
      "Fornitura di componenti, attrezzature e ricambi per macchinari.",
      "Per facilitare l’identificazione del ricambio, invia il modello, il numero di serie, il codice del componente o una foto.",
      "Illustrazione di componenti idraulici e ricambi meccanici su uno scaffale d’officina",
      [
        ["Identificazione", "Verifica dei codici, dei numeri di serie e delle informazioni disponibili sul componente."],
        ["Compatibilità", "Controllo di modello, versione e configurazione della macchina."],
        ["Fornitura", "Verifica della disponibilità dei componenti e delle opzioni di approvvigionamento."]
      ]
    ],
    "intermediere-comerciala": [
      "intermediazione-macchinari",
      "Intermediazione di macchinari",
      "Intermediazione per l’acquisto e la vendita di macchinari industriali.",
      "Ti aiutiamo ad acquistare o vendere macchinari industriali tenendo conto delle specifiche e dello stato dell’attrezzatura.",
      "Illustrazione di due persone che esaminano il telaio di una perforatrice usata",
      [
        ["Acquisto", "Definizione del tipo di macchina e dei requisiti di utilizzo."],
        ["Vendita", "Presentazione della macchina sulla base delle specifiche tecniche e dello stato dichiarato."],
        ["Valutazione tecnica", "Definizione dei controlli utili da effettuare prima di decidere."]
      ]
    ],
    "foraje": [
      "perforazioni",
      "Perforazioni",
      "Esecuzione di lavori di perforazione e fondazione.",
      "Per richiedere un intervento, indica l’ubicazione del cantiere, il tipo di fondazione e la documentazione tecnica disponibile.",
      "Illustrazione di una perforatrice cingolata che esegue un foro per un palo di fondazione",
      [
        ["Lavori di perforazione", "Esaminiamo i requisiti di esecuzione sulla base dei documenti di progetto."],
        ["Fondazioni", "Chiariamo il tipo di intervento e le informazioni disponibili sul cantiere."],
        ["Condizioni di cantiere", "Valutiamo l’accesso e la fase del progetto per stabilire quali lavori sono realizzabili."]
      ]
    ],
    "inchiriere-utilaje": [
      "noleggio-macchinari",
      "Noleggio di macchinari",
      "Noleggio di perforatrici e attrezzature da cantiere.",
      "Indica il tipo di lavoro, l’ubicazione del cantiere e il periodo in cui ti serve la macchina.",
      "Illustrazione di una perforatrice cingolata su un rimorchio ribassato",
      [
        ["Perforatrici", "Definiamo le caratteristiche della macchina in base ai lavori previsti."],
        ["Attrezzature da cantiere", "Verifichiamo quali attrezzature occorrono per l’uso previsto."],
        ["Periodo e disponibilità", "Chiariamo le date e le condizioni di lavoro prima di confermare la disponibilità."]
      ]
    ]
  },
  "fr": {
    "asistenta-tehnica": [
      "assistance-technique",
      "Assistance technique",
      "Réparation des engins de forage, de l’entretien courant à la révision complète.",
      "Interventions techniques sur les foreuses et les équipements employés pour les fondations spéciales.",
      "Illustration de deux mécaniciens travaillant sur le compartiment hydraulique d’une foreuse",
      [
        ["Entretien courant", "Contrôles et interventions liés à l’usure et aux problèmes constatés en cours d’utilisation."],
        ["Réparations", "Interventions sur les ensembles et les composants qui influent sur le fonctionnement de l’engin."],
        ["Révisions complètes", "Évaluation de l’engin et définition des travaux nécessaires à une révision approfondie."],
        ["Identification des pièces", "Identification des composants et des pièces nécessaires à la réparation."]
      ]
    ],
    "diagnoza": [
      "diagnostic",
      "Diagnostic",
      "Identification des pannes électriques, électroniques, hydrauliques et mécaniques.",
      "Nous recherchons la cause d’une panne à partir des symptômes observés en fonctionnement.",
      "Image d’un technicien réparant l’armoire électrique d’une foreuse",
      [
        ["Systèmes électriques", "Contrôle de l’alimentation, des connexions et des circuits concernés."],
        ["Systèmes électroniques", "Analyse des défauts, des signaux et des composants de commande."],
        ["Systèmes hydrauliques", "Contrôle des circuits et composants susceptibles de provoquer des pertes de pression ou des mouvements irréguliers."],
        ["Systèmes mécaniques", "Évaluation de l’usure, des jeux mécaniques et des composants susceptibles de générer des vibrations ou du bruit."]
      ]
    ],
    "punere-in-functiune": [
      "mise-en-service",
      "Mise en service",
      "Montage, installation et mise en service du matériel.",
      "Pour les engins neufs, déplacés ou réinstallés, nous précisons ensemble les étapes nécessaires avant le début des travaux.",
      "Illustration de deux techniciens contrôlant une foreuse après son montage",
      [
        ["Montage", "Assemblage et préparation des éléments en vue de l’installation."],
        ["Installation", "Raccordement et contrôle des systèmes nécessaires au fonctionnement."],
        ["Essais de fonctionnement", "Vérifications pendant le démarrage et les essais en fonctionnement."]
      ]
    ],
    "consultanta-tehnica": [
      "conseil-technique",
      "Conseil technique",
      "Assistance sur chantier, contrôles techniques et essais de réception.",
      "Nous vous aidons à évaluer l’état d’un engin, à préparer sa réception ou à décider de son utilisation sur chantier.",
      "Illustration de deux ingénieurs consultant un plan sur le chantier",
      [
        ["Assistance sur chantier", "Échanges et vérifications sur place selon l’engin et l’avancement du projet."],
        ["Contrôles techniques", "Évaluation de l’état de l’engin et examen des problèmes constatés pendant son utilisation."],
        ["Essais de réception", "Assistance lors des contrôles et des essais de réception du matériel."]
      ]
    ],
    "piese-de-schimb": [
      "pieces-detachees",
      "Pièces détachées",
      "Fourniture de composants, de matériel et de pièces de rechange pour les engins.",
      "Pour identifier une pièce, envoyez le modèle de l’engin, son numéro de série, la référence de la pièce ou une photo.",
      "Illustration de composants hydrauliques et de pièces mécaniques sur une étagère d’atelier",
      [
        ["Identification", "Vérification des références, des numéros de série et des informations disponibles sur le composant."],
        ["Compatibilité", "Vérification du modèle, de la version et de la configuration de l’engin."],
        ["Fourniture", "Vérification de la disponibilité des composants et des possibilités d’approvisionnement."]
      ]
    ],
    "intermediere-comerciala": [
      "courtage-de-materiel",
      "Courtage de matériel",
      "Intermédiation pour l’achat et la vente d’engins industriels.",
      "Nous vous accompagnons dans l’achat ou la vente de matériel industriel en tenant compte de ses caractéristiques et de son état.",
      "Illustration de deux personnes examinant le châssis d’une foreuse d’occasion",
      [
        ["Achat", "Définition du type d’engin et des exigences d’utilisation."],
        ["Vente", "Présentation de l’engin à partir de ses caractéristiques techniques et de son état déclaré."],
        ["Évaluation technique", "Échanges sur les contrôles utiles avant de prendre une décision."]
      ]
    ],
    "foraje": [
      "forage",
      "Forage",
      "Réalisation de travaux de forage et de fondations.",
      "Pour votre demande, indiquez l’emplacement du chantier, le type de fondations et la documentation technique disponible.",
      "Illustration d’une foreuse sur chenilles réalisant un forage pour un pieu de fondation",
      [
        ["Travaux de forage", "Examen des exigences d’exécution à partir des documents du projet."],
        ["Fondations", "Précisions sur la nature des travaux et les informations disponibles sur le site."],
        ["Conditions de chantier", "Prise en compte des conditions d’accès et de l’avancement du projet pour évaluer la faisabilité."]
      ]
    ],
    "inchiriere-utilaje": [
      "location-de-materiel",
      "Location de matériel",
      "Location de foreuses et d’équipements de chantier.",
      "Indiquez la nature des travaux, l’emplacement du chantier et les dates auxquelles vous avez besoin de l’engin.",
      "Illustration d’une foreuse sur chenilles transportée sur une remorque surbaissée",
      [
        ["Engins de forage", "Définition des caractéristiques de l’engin en fonction des travaux prévus."],
        ["Équipements de chantier", "Vérification du matériel nécessaire pour l’utilisation prévue."],
        ["Dates et disponibilité", "Précisions sur la période et les conditions de travail avant confirmation de la disponibilité."]
      ]
    ]
  }
};

export function servicesFor(locale) {
  return services.map(service => {
    const original = { ...service, key: service.slug, requestName: service.title };
    if (locale === 'ro') return original;
    const [slug, title, description, intro, alt, features] = translations[locale][service.slug];
    return { ...original, slug, title, description, intro, features, image: { ...service.image, alt } };
  });
}
