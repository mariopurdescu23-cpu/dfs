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
      "Illustration of a technician using a diagnostic laptop at a rig’s control cabinet",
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
      "Ilustración de un técnico usando un portátil de diagnóstico junto al cuadro de control",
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
