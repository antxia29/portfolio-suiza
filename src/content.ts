export type Lang = 'de' | 'en';

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  bullets: string[];
  logo?: string;
  logoAlt?: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  note?: string;
  logo: string;
  logoAlt: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface TimelineEntry {
  when: string;
  title: string;
  text: string;
  next?: boolean;
  photos?: ProjectImage[];
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Copy {
  nav: {
    about: string;
    experience: string;
    project: string;
    chess: string;
    education: string;
    skills: string;
    contact: string;
  };
  hero: {
    badge: string;
    role: string;
    tagline: string;
    cta: string;
    pdf: string;
    pdfLabel: string;
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
  };
  experience: {
    kicker: string;
    title: string;
    items: ExperienceItem[];
  };
  project: {
    kicker: string;
    title: string;
    intro: string;
    images: ProjectImage[];
  };
  chess: {
    kicker: string;
    title: string;
    intro: string;
    entries: TimelineEntry[];
    figuresLabel: string;
    figures: ProjectImage[];
  };
  education: {
    kicker: string;
    title: string;
    items: EducationItem[];
  };
  skills: {
    kicker: string;
    title: string;
    groups: SkillGroup[];
  };
  contact: {
    kicker: string;
    title: string;
    email: string;
    phone: string;
    phoneHref: string;
    whatsapp: string;
    whatsappHref: string;
    location: string;
    cta: string;
  };
  footer: {
    call: string;
    whatsapp: string;
    phoneHref: string;
    whatsappHref: string;
  };
}

const PHONE = '+34 688 619 453';
const PHONE_HREF = 'tel:+34688619453';
const WHATSAPP_HREF = 'https://wa.me/34688619453?text=';
const EMAIL = 'pabloantxia@gmail.com';

const IMAGES_DE: ProjectImage[] = [
  {
    src: '/img/pcb-real.webp',
    alt: 'Gefertigte und bestückte Platine in der Hand',
    caption: 'Gefertigte Platine',
  },
  {
    src: '/img/pcb-3d.webp',
    alt: '3D-Render der Seaquenz-Platine mit Kondensator, Spulen und Steckern',
    caption: '3D-Vorschau',
  },
  {
    src: '/img/schematic.webp',
    alt: 'Schaltplan in EasyEDA, Details aus Vertraulichkeitsgründen unkenntlich gemacht',
    caption: 'Schaltplan (Details unkenntlich)',
  },
  {
    src: '/img/pcb-v2.webp',
    alt: 'Platine v2, SMT-Bestückung in einer Lage',
    caption: 'Platine v2 (single layer SMT)',
  },
  {
    src: '/img/pcb-layout.webp',
    alt: 'Layout der Platine v1 mit roten und blauen Kupferflächen',
    caption: 'Board v1',
  },
];

const IMAGES_EN: ProjectImage[] = [
  {
    src: '/img/pcb-real.webp',
    alt: 'Manufactured and assembled board held in the hand',
    caption: 'Manufactured board',
  },
  {
    src: '/img/pcb-3d.webp',
    alt: '3D render of the Seaquenz board with capacitor, inductors and connectors',
    caption: '3D preview',
  },
  {
    src: '/img/schematic.webp',
    alt: 'EasyEDA schematic, details redacted for confidentiality',
    caption: 'Schematic (details redacted)',
  },
  {
    src: '/img/pcb-v2.webp',
    alt: 'Board v2, single-layer SMT assembly',
    caption: 'Board v2 (single layer SMT)',
  },
  {
    src: '/img/pcb-layout.webp',
    alt: 'Board v1 layout with red and blue copper areas',
    caption: 'Board v1',
  },
];

const CHESS_IMAGES_DE: ProjectImage[] = [
  {
    src: '/img/chess-layout.webp',
    alt: 'Layout der selbst entworfenen Schachplatine mit zwei Kupferlagen, Pi-Zero-Sockel und Motortreibern',
    caption: 'Layout',
  },
  {
    src: '/img/chess-3d.webp',
    alt: '3D-Vorschau der Schachplatine mit Raspberry Pi Zero, zwei Motortreibern und Stiftleisten',
    caption: '3D-Vorschau',
  },
  {
    src: '/img/chess-schematic.webp',
    alt: 'Schaltplan der Schachplatine in EasyEDA: Raspberry Pi Zero 2W, zwei A4988 und Elektromagnet über TIP120',
    caption: 'Schaltplan',
  },
];

const CHESS_IMAGES_EN: ProjectImage[] = [
  {
    src: '/img/chess-layout.webp',
    alt: 'Layout of the chess board I designed, with two copper layers, Pi Zero socket and motor drivers',
    caption: 'Layout',
  },
  {
    src: '/img/chess-3d.webp',
    alt: '3D preview of the chess board with Raspberry Pi Zero, two motor drivers and pin headers',
    caption: '3D preview',
  },
  {
    src: '/img/chess-schematic.webp',
    alt: 'Chess board schematic in EasyEDA: Raspberry Pi Zero 2W, two A4988 and an electromagnet through a TIP120',
    caption: 'Schematic',
  },
];

export const content: Record<Lang, Copy> = {
  de: {
    nav: {
      about: 'Über mich',
      experience: 'Erfahrung',
      project: 'Projekt',
      chess: 'Schach',
      education: 'Ausbildung',
      skills: 'Kenntnisse',
      contact: 'Kontakt',
    },
    hero: {
      badge: 'Portfolio · Schweiz',
      role: 'Student der Physik und Elektrotechnik',
      tagline:
        'Ich baue und teste elektronische Systeme. Zurzeit im Praktikum bei einem Drohnenunternehmen.',
      cta: 'Kontakt aufnehmen',
      pdf: '/pablo-antxia-portfolio-de.pdf',
      pdfLabel: 'Kurzprofil als PDF',
    },
    about: {
      kicker: 'Über mich',
      title: 'Kurz vorgestellt',
      paragraphs: [
        'Ich studiere Physik und Elektrotechnik im Doppelstudium an der Universidad del País Vasco (UPV/EHU). Ich bin neugierig und will verstehen, wie die Dinge funktionieren.',
        'Ich arbeite methodisch, übernehme Verantwortung und lerne gern Neues dazu. Im Moment mache ich ein Praktikum bei Seaquenz, einem Unternehmen für Drohnen.',
      ],
    },
    experience: {
      kicker: 'Berufserfahrung',
      title: 'Praktika',
      items: [
        {
          role: 'Praktikum & Bachelorarbeiten (TFG)',
          org: 'Ikerlan',
          period: 'Februar 2027 – Juni 2027 (geplant)',
          logo: '/img/logo-ikerlan.png',
          logoAlt: 'Logo von Ikerlan',
          bullets: [
            'Digitaler Zwilling eines PMSM-Motors (Physik + KI), Arbeitssprache Baskisch',
            'Physik: Echtzeit-Zwilling auf PXI/Speedgoed, Abgleich mit realen Messungen; physikalische Modelle, PINN und Residualmodelle',
            'Elektronik: den Zwilling als Basis nutzen, um die Entwicklung KI-basierter Embedded-Systeme zu automatisieren — Testfälle, Validierungskampagnen, Auswertung und Deployment aus Simulink',
            'Ergebnis: eine Demonstrator-Plattform',
          ],
        },
        {
          role: 'Praktikant – Kommunikation & KI',
          org: 'Seaquenz',
          period: 'November 2025 – Juli 2026',
          logo: '/img/logo-seaquenz.png',
          logoAlt: 'Logo von Seaquenz',
          bullets: [
            '4G-Übertragung von Video und Telemetrie umgesetzt',
            'LiDAR integriert',
            'KI-Modelle auf NVIDIA Jetson deployt',
          ],
        },
        {
          role: 'Praktikant – Elektronik',
          org: 'Seaquenz',
          period: 'April 2025 – August 2025',
          logo: '/img/logo-seaquenz.png',
          logoAlt: 'Logo von Seaquenz',
          bullets: [
            'Konzeption und Integration der elektronischen Systeme eines von Grund auf neu gebauten UAV',
            'Aufbau und Test der Elektronik von Anfang an',
          ],
        },
      ],
    },
    project: {
      kicker: 'Projekt',
      title: 'UAV-Elektronik',
      intro:
        'Für Seaquenz habe ich die Elektronik eines UAV von Grund auf mitgebaut: Stromversorgung, Motorsteuerung und die Platine selbst. Hier ein paar Einblicke.',
      images: IMAGES_DE,
    },
    chess: {
      kicker: 'Eigenes Projekt',
      title: 'Schachmaschine',
      intro:
        'Seit Januar 2023 baue ich eine Maschine, die Schachfiguren selbst bewegt. Das ist der Weg bis heute, mit allen Umwegen.',
      figuresLabel: 'Die Platine',
      figures: CHESS_IMAGES_DE,
      entries: [
        {
          when: 'Januar 2023',
          title: 'Der Start',
          text: 'Im zweiten Studienjahr habe ich das Projekt im Netz gefunden: eine offene Anleitung für ein Schachbrett, das die Figuren selbst zieht. Ich habe die Teile bei AliExpress und bei Leroy Merlin bestellt und angefangen, die Anleitung nachzubauen. Je weiter ich kam, desto klarer wurde, dass sie unvollständig war. Niemand in den Kommentaren hatte es geschafft, und der Autor gab selbst Fehler zu, die er nie korrigiert hat. Ein paar Stellen konnten so nicht funktionieren.',
        },
        {
          when: 'Sommer 2023',
          title: 'Erster Aufbau, erster Stopp',
          text: 'Die erste Version stand auf einer grünen Platine, alles von Hand verlötet. Das Kabelgewirr war ein Desaster. Ich habe mit der Hall-Matrix angefangen, also den Sensoren über Multiplexer, und es hat nicht funktioniert. Ich habe die Sensoren wieder ausgebaut und das Projekt erst mal liegen lassen.',
          photos: [
            {
              src: '/img/chess-matrix.webp',
              alt: 'Raster aus Hall-Sensoren, mit Draht und Kleber auf einem Gewebe befestigt',
              caption: 'Hall-Matrix, von Hand verdrahtet',
            },
            {
              src: '/img/chess-perfboard.webp',
              alt: 'Grüne Lochrasterplatine mit Steckern, Treibermodulen und dicken Lötstellen',
              caption: 'Erste Schaltung, alles von Hand gelötet',
            },
          ],
        },
        {
          when: 'April 2025',
          title: 'Zwei Werkzeuge aus dem Praktikum',
          text: 'Im Praktikum bei Seaquenz habe ich ein Bilderkennungsmodell trainiert und eine Platine entworfen. Beides wollte ich hier einsetzen: Die Kamera sollte die Stellung erkennen, die eigene Platine das Kabelgewirr ersetzen. Ich habe auch den Arduino Nano durch einen Raspberry Pi Zero 2W ersetzt, damit die Bilderkennung lokal laufen konnte. Ich habe eine Traverse aus PLA und Aluminium gebaut, die Kamera daran aufgehängt, die Platine entworfen und bestellt. Nach vielen Tests war klar: Auflösung und Training der Kamera waren schwieriger als gedacht, also habe ich es dabei belassen.',
          photos: [
            {
              src: '/img/chess-gantry.webp',
              alt: 'Nahaufnahme der Aluminium-Traverse mit Zahnriemen und Umlenkrolle',
              caption: 'Traverse aus Aluminiumprofil und Zahnriemen',
            },
            {
              src: '/img/chess-rig.webp',
              alt: 'Blick in den Aufbau: Traverse oben, grüne Platine mit drei Treibermodulen und ein Kabelknäuel',
              caption: 'Aufbau mit Treibern und Kabeln',
            },
          ],
        },
        {
          when: 'Sommer 2025',
          title: 'Ein Jahr Pause',
          text: 'Dann bin ich für ein Jahr nach Deutschland gegangen. Die Platine war bestellt, die Traverse stand, die Kamera hing, und das Projekt blieb ein Jahr lang genauso stehen.',
        },
        {
          when: 'Dezember 2026',
          title: 'Neustart, diesmal der Reihe nach',
          text: 'Mit Abstand und mehr Erfahrung habe ich neu angefangen. Zuerst nur die Motoren und die Endschalter: Bewegen sie sich, und lösen die Schalter aus? Danach der Elektromagnet, bis er sicher schaltete. Erst dann habe ich alles aufs Brett gesetzt, die Fahrwege kalibriert und zum Schluss die Peripherie ergänzt: Display, Tasten und die Anzeige, wer am Zug ist. Der Unterschied zu 2023: nicht mehr alles auf einmal bauen und am Ende nicht wissen, wo der Fehler liegt.',
        },
        {
          when: 'Als Nächstes',
          title: 'Version 2',
          next: true,
          text: 'Jeder Zug muss noch von Hand eingegeben werden. In Version 2 soll die Kamera die Stellung selbst erkennen, damit man den Zug nicht mehr eintippen muss.',
        },
      ],
    },
    education: {
      kicker: 'Ausbildung',
      title: 'Studium',
      items: [
        {
          school: 'Universidad del País Vasco (UPV/EHU)',
          degree: 'Doppelstudium Physik und Elektrotechnik',
          period: '2022 – heute',
          note: '4. Jahr',
          logo: '/img/logo-upvehu.svg',
          logoAlt: 'Logo der Universidad del País Vasco',
        },
        {
          school: 'Karlsruher Institut für Technologie (KIT)',
          degree: 'Erasmus-Programm',
          period: '2025 – 2026',
          note: '2 Semester',
          logo: '/img/logo-kit.svg',
          logoAlt: 'Logo des Karlsruher Instituts für Technologie',
        },
      ],
    },
    skills: {
      kicker: 'Kenntnisse',
      title: 'Was ich kann',
      groups: [
        {
          label: 'Programmierung',
          items: [
            'Python – fortgeschritten',
            'Fortran – Experte',
            'Java – fortgeschritten',
            'Arduino – Erfahrung',
          ],
        },
        {
          label: 'Sprachen',
          items: [
            'Spanisch – Muttersprache',
            'Baskisch – Muttersprache',
            'Englisch – C1',
            'Deutsch – B2.1',
          ],
        },
      ],
    },
    contact: {
      kicker: 'Kontakt',
      title: 'Schreib mir',
      email: EMAIL,
      phone: PHONE,
      phoneHref: PHONE_HREF,
      whatsapp: 'WhatsApp',
      whatsappHref: WHATSAPP_HREF + encodeURIComponent('Hallo, ich habe dein Portfolio gesehen.'),
      location: 'Durango, Spanien',
      cta: 'E-Mail schreiben',
    },
    footer: {
      call: 'Anrufen',
      whatsapp: 'WhatsApp',
      phoneHref: PHONE_HREF,
      whatsappHref: WHATSAPP_HREF + encodeURIComponent('Hallo, ich habe dein Portfolio gesehen.'),
    },
  },

  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      project: 'Project',
      chess: 'Chess',
      education: 'Education',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      badge: 'Portfolio · Switzerland',
      role: 'Physics and Electrical Engineering student',
      tagline:
        'I build and test electronic systems. Currently interning at a drone company.',
      cta: 'Get in touch',
      pdf: '/pablo-antxia-portfolio-en.pdf',
      pdfLabel: 'One-page profile (PDF)',
    },
    about: {
      kicker: 'About',
      title: 'A quick intro',
      paragraphs: [
        "I'm studying Physics and Electrical Engineering at the University of the Basque Country (UPV/EHU). I'm curious and like to understand how things work.",
        "I work methodically, take responsibility and I'm always happy to learn something new. Right now I'm interning at Seaquenz, a drone company.",
      ],
    },
    experience: {
      kicker: 'Experience',
      title: 'Internships',
      items: [
        {
          role: 'Internship & Bachelor theses (TFG)',
          org: 'Ikerlan',
          period: 'February 2027 – June 2027 (planned)',
          logo: '/img/logo-ikerlan.png',
          logoAlt: 'Ikerlan logo',
          bullets: [
            'Hybrid digital twin of a PMSM motor (physics + AI), working language Basque',
            'Physics: real-time twin on PXI/Speedgoed, validated against real measurements; physical models, PINNs and residual models',
            'Electronics: using that twin to automate the development of AI-based embedded systems — test cases, validation campaigns, analysis and deployment from Simulink',
            'Outcome: a demonstrator platform',
          ],
        },
        {
          role: 'Communications & AI Intern',
          org: 'Seaquenz',
          period: 'November 2025 – July 2026',
          logo: '/img/logo-seaquenz.png',
          logoAlt: 'Seaquenz logo',
          bullets: [
            'Implemented 4G video and telemetry transmission',
            'Integrated LiDAR',
            'Deployed AI models on NVIDIA Jetson',
          ],
        },
        {
          role: 'Electronics Intern',
          org: 'Seaquenz',
          period: 'April 2025 – August 2025',
          logo: '/img/logo-seaquenz.png',
          logoAlt: 'Seaquenz logo',
          bullets: [
            'Designed and integrated the electronics of a UAV built from scratch',
            'Built and tested the electronics from the ground up',
          ],
        },
      ],
    },
    project: {
      kicker: 'Project',
      title: 'UAV electronics',
      intro:
        'At Seaquenz I helped build the electronics of a UAV from scratch: power supply, motor control and the board itself. Here are a few glimpses.',
      images: IMAGES_EN,
    },
    chess: {
      kicker: 'Own project',
      title: 'Chess machine',
      intro:
        "Since January 2023 I've been building a machine that moves chess pieces by itself. This is how it got here, detours included.",
      figuresLabel: 'The board',
      figures: CHESS_IMAGES_EN,
      entries: [
        {
          when: 'January 2023',
          title: 'The start',
          text: "In my second year at university I found the project online: an open guide for a chessboard that moves the pieces by itself. I ordered the parts on AliExpress and at Leroy Merlin and started rebuilding the guide. The further I got, the clearer it was that the guide was incomplete. Nobody in the comments had got it working, and the author admitted to bugs he never fixed. Some parts simply couldn't work the way they were drawn.",
        },
        {
          when: 'Summer 2023',
          title: 'First build, first stop',
          text: "The first version sat on a green board, everything soldered by hand. The wiring was a mess. I started with the hall matrix, the sensors through multiplexers, and it didn't work. I took the sensors out again and left the project alone for a while.",
          photos: [
            {
              src: '/img/chess-matrix.webp',
              alt: 'Grid of hall sensors fixed to a fabric with wire and glue',
              caption: 'Hall matrix, wired by hand',
            },
            {
              src: '/img/chess-perfboard.webp',
              alt: 'Green perfboard with connectors, driver modules and thick solder joints',
              caption: 'First circuit, soldered by hand',
            },
          ],
        },
        {
          when: 'April 2025',
          title: 'Two tools from the internship',
          text: 'At Seaquenz I trained an image-recognition model and designed a board. I wanted to use both here: the camera to read the position, my own board to replace the wiring. I also swapped the Arduino Nano for a Raspberry Pi Zero 2W so the recognition could run locally. I built a gantry from PLA and aluminium, hung the camera on it, then designed and ordered the board. After a lot of testing it was clear that resolution and camera training were harder than expected, so I left it there.',
          photos: [
            {
              src: '/img/chess-gantry.webp',
              alt: 'Close-up of the aluminium gantry with timing belt and pulley',
              caption: 'Aluminium gantry with belts',
            },
            {
              src: '/img/chess-rig.webp',
              alt: 'Inside the build: gantry on top, green board with three driver modules and a pile of wiring',
              caption: 'Build with drivers and wiring',
            },
          ],
        },
        {
          when: 'Summer 2025',
          title: 'A year on hold',
          text: 'Then I left for a year in Germany. The board was ordered, the gantry was standing, the camera was hanging, and the project stayed exactly like that for a year.',
        },
        {
          when: 'December 2026',
          title: 'Restart, in the right order',
          text: 'With some distance and more experience I started again. First only the motors and the end stops: do they move, and do the switches trigger? Then the electromagnet, until it switched safely. Only after that did I put everything on the board, calibrate the travel and finally add the peripherals: display, buttons and the indicator for whose turn it is. The difference from 2023: not building everything at once and then not knowing where the fault is.',
        },
        {
          when: 'Next up',
          title: 'Version 2',
          next: true,
          text: 'Every move still has to be typed in by hand. In version 2 the camera should read the position itself, so nobody has to type the move any more.',
        },
      ],
    },
    education: {
      kicker: 'Education',
      title: 'Studies',
      items: [
        {
          school: 'University of the Basque Country (UPV/EHU)',
          degree: 'Double degree in Physics and Electrical Engineering',
          period: '2022 – present',
          note: '4th year',
          logo: '/img/logo-upvehu.svg',
          logoAlt: 'University of the Basque Country logo',
        },
        {
          school: 'Karlsruhe Institute of Technology (KIT)',
          degree: 'Erasmus programme',
          period: '2025 – 2026',
          note: '2 semesters',
          logo: '/img/logo-kit.svg',
          logoAlt: 'Karlsruhe Institute of Technology logo',
        },
      ],
    },
    skills: {
      kicker: 'Skills',
      title: 'What I can do',
      groups: [
        {
          label: 'Programming',
          items: [
            'Python – advanced',
            'Fortran – expert',
            'Java – advanced',
            'Arduino – experience',
          ],
        },
        {
          label: 'Languages',
          items: [
            'Spanish – native',
            'Basque – native',
            'English – C1',
            'German – B2.1',
          ],
        },
      ],
    },
    contact: {
      kicker: 'Contact',
      title: 'Say hello',
      email: EMAIL,
      phone: PHONE,
      phoneHref: PHONE_HREF,
      whatsapp: 'WhatsApp',
      whatsappHref: WHATSAPP_HREF + encodeURIComponent('Hi, I saw your portfolio.'),
      location: 'Durango, Spain',
      cta: 'Send an email',
    },
    footer: {
      call: 'Call',
      whatsapp: 'WhatsApp',
      phoneHref: PHONE_HREF,
      whatsappHref: WHATSAPP_HREF + encodeURIComponent('Hi, I saw your portfolio.'),
    },
  },
};
