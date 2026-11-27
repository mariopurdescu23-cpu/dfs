export const services = [
  {
    slug: 'asistenta-tehnica', title: 'Asistență tehnică', category: 'Asistență tehnică',
    image: { file: 'servicii/asistenta-tehnica.webp', alt: 'Ilustrație cu doi mecanici lucrând la compartimentul hidraulic al unui utilaj de foraj' },
    intro: 'Intervenții tehnice pentru utilaje de foraj și echipamente folosite la fundații speciale.',
    description: 'Reparații pentru utilaje de foraj, de la întreținere curentă la reparații capitale.',
    features: [
      ['Întreținere curentă', 'Verificări și intervenții pentru uzura și problemele apărute în exploatarea utilajului.'],
      ['Reparații', 'Intervenții asupra ansamblurilor și componentelor care afectează funcționarea.'],
      ['Reparații capitale', 'Evaluarea utilajului și stabilirea lucrărilor necesare pentru o reparație amplă.'],
      ['Identificarea pieselor', 'Identificarea componentelor și pieselor necesare intervenției.'],
    ],
  },
  {
    slug: 'diagnoza', title: 'Diagnoză', category: 'Diagnoză',
    image: { file: 'servicii/diagnoza.webp', alt: 'Ilustrație cu un tehnician folosind un laptop de diagnoză la tabloul de comandă al utilajului' },
    intro: 'Localizarea cauzei unei defecțiuni, pornind de la simptomele observate în exploatare.',
    description: 'Identificarea defecțiunilor electrice, electronice, hidraulice și mecanice.',
    features: [
      ['Sisteme electrice', 'Verificarea alimentării, a conexiunilor și a circuitelor relevante.'],
      ['Sisteme electronice', 'Analiza erorilor, a semnalelor și a componentelor implicate în comandă.'],
      ['Sisteme hidraulice', 'Verificarea circuitelor și a componentelor implicate în pierderi de presiune sau mișcări neuniforme.'],
      ['Sisteme mecanice', 'Evaluarea uzurii, jocurilor și a componentelor care pot genera vibrații sau zgomote.'],
    ],
  },
  {
    slug: 'punere-in-functiune', title: 'Punere în funcțiune', category: 'Asistență tehnică',
    image: { file: 'servicii/punere-in-functiune.webp', alt: 'Ilustrație cu doi tehnicieni verificând un utilaj de foraj după montaj' },
    intro: 'Pentru utilaje noi, relocate sau reinstalate, împreună clarificăm etapele necesare înainte de începerea lucrului.',
    description: 'Montaj, instalare și punere în funcțiune a utilajelor.',
    features: [
      ['Montaj', 'Asamblarea și pregătirea ansamblurilor pentru instalare.'],
      ['Instalare', 'Conectarea și verificarea sistemelor necesare operării.'],
      ['Probe de funcționare', 'Verificări în timpul pornirii și probelor de lucru.'],
    ],
  },
  {
    slug: 'consultanta-tehnica', title: 'Consultanță tehnică', category: 'Consultanță',
    image: { file: 'servicii/consultanta-tehnica.webp', alt: 'Ilustrație cu doi ingineri consultând planul unei lucrări pe șantier' },
    intro: 'Sprijin pentru deciziile care țin de starea unui utilaj, recepția lui sau utilizarea în șantier.',
    description: 'Suport în șantier, verificări tehnice și teste de recepție.',
    features: [
      ['Suport în șantier', 'Discuții și verificări la fața locului, în funcție de utilaj și de etapa lucrării.'],
      ['Verificări tehnice', 'Evaluarea stării și a aspectelor observate în exploatare.'],
      ['Teste de recepție', 'Suport la verificări și probe cu ocazia recepției unui utilaj.'],
    ],
  },
  {
    slug: 'piese-de-schimb', title: 'Piese de schimb', category: 'Asistență tehnică',
    image: { file: 'servicii/piese-de-schimb.webp', alt: 'Ilustrație cu o carcasă de rulment, racorduri hidraulice și un furtun pe un raft de atelier' },
    intro: 'Poți trimite modelul utilajului, seria, codul de piesă sau o fotografie pentru identificare.',
    description: 'Furnizare de componente, echipamente și piese de schimb pentru utilaje.',
    features: [
      ['Identificare', 'Verificarea codurilor, seriilor și a datelor disponibile despre componentă.'],
      ['Compatibilitate', 'Verificarea informațiilor despre model, versiune și configurația utilajului.'],
      ['Furnizare', 'Clarificarea disponibilității componentelor și a opțiunilor de furnizare.'],
    ],
  },
  {
    slug: 'intermediere-comerciala', title: 'Intermediere comercială', category: 'Consultanță',
    image: { file: 'servicii/intermediere-comerciala.webp', alt: 'Ilustrație cu două persoane inspectând șasiul unui utilaj de foraj second-hand' },
    intro: 'Suport pentru cumpărarea sau vânzarea unui utilaj industrial, în funcție de specificații și de starea echipamentului.',
    description: 'Intermediere la cumpărarea și vânzarea de utilaje industriale.',
    features: [
      ['Cumpărare', 'Clarificarea tipului de utilaj și a cerințelor de utilizare.'],
      ['Vânzare', 'Prezentarea utilajului pe baza datelor sale tehnice și a stării declarate.'],
      ['Evaluare tehnică', 'Posibilitatea de a discuta verificările relevante înaintea unei decizii.'],
    ],
  },
  {
    slug: 'foraje', title: 'Foraje', category: 'Consultanță',
    image: { file: 'servicii/foraje.webp', alt: 'Ilustrație cu un utilaj pe șenile executând un foraj pentru fundații' },
    intro: 'Pentru o cerere de lucrări, indică amplasamentul, tipul fundației și documentația tehnică disponibilă.',
    description: 'Execuție de lucrări de foraj și fundații.',
    features: [
      ['Lucrări de foraj', 'Discutăm cerințele de execuție pe baza documentației din proiect.'],
      ['Fundații', 'Clarificăm tipul de lucrare și datele disponibile despre amplasament.'],
      ['Condiții de șantier', 'Luăm în calcul accesul și etapa proiectului când stabilim ce este posibil.'],
    ],
  },
  {
    slug: 'inchiriere-utilaje', title: 'Închiriere utilaje', category: 'Consultanță',
    image: { file: 'servicii/inchiriere-utilaje.webp', alt: 'Ilustrație cu un utilaj de foraj compact pe o remorcă de transport' },
    intro: 'Trimite tipul lucrării, amplasamentul și perioada în care ai nevoie de utilaj.',
    description: 'Închiriere de utilaje de foraj și echipamente de șantier.',
    features: [
      ['Utilaje de foraj', 'Discutăm cerințele utilajului în funcție de lucrările pe care le ai de executat.'],
      ['Echipamente de șantier', 'Verificăm ce echipamente sunt necesare pentru utilizarea planificată.'],
      ['Perioadă și disponibilitate', 'Clarificăm intervalul și condițiile de lucru înainte de confirmarea disponibilității.'],
    ],
  },
];
