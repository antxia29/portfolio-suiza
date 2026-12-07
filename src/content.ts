export type Lang = 'de' | 'en';

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  bullets: string[];
  note?: string;
  logo?: string;
  logoAlt?: string;
  images?: ProjectImage[];
  link?: { label: string; text: string; images: ProjectImage[] };
  duo?: ProjectImage[];
  duoLabel?: string;
  mosaic?: ProjectImage[];
  mosaicLabel?: string;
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
    chess: string;
    education: string;
    skills: string;
    contact: string;
  };
  hero: {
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
      chess: 'Schach',
      education: 'Ausbildung',
      skills: 'Kenntnisse',
      contact: 'Kontakt',
    },
    hero: {
      role: 'Student der Physik und Elektrotechnik',
      tagline:
        'Ich baue und teste elektronische Systeme. Zuletzt bei Seaquenz, einem Drohnenunternehmen.',
      cta: 'Kontakt aufnehmen',
      pdf: '/pablo-antxia-portfolio-de.pdf',
      pdfLabel: 'Kurzprofil als PDF',
    },
    about: {
      kicker: 'Über mich',
      title: 'Kurz vorgestellt',
      paragraphs: [
        'Ich studiere Physik und Elektrotechnik im Doppelstudium an der Universidad del País Vasco (UPV/EHU). Ich bin neugierig und will verstehen, wie die Dinge funktionieren.',
        'Ich arbeite methodisch, übernehme Verantwortung und lerne gern Neues dazu. Zuletzt habe ich bei Seaquenz, einem Unternehmen für Drohnen, an der Elektronik eines UAV gearbeitet.',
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
            'KI-Modelle auf der NVIDIA Jetson deployt und später in einen eigenen Cloud-Server verlagert',
            'LiDAR 360 integriert und die Auswertung in die Kameransicht der Bodenstation gelegt, sodass alles ohne Mission Planner läuft',
          ],
          link: {
            label: 'Funkstrecke und VPN',
            text: 'Zuerst lief die Verbindung über 433-MHz-Funk, mit sehr kurzer Reichweite. Danach kam ein 4G-HAT auf einem Raspberry Pi, und die Drohne hing per VPN am Server der Firma. Damit konnte ich den Flug vom Handy aus verfolgen oder aus dem Büro zusehen, während andere draußen flogen. Die Telemetrie lief über dieselbe Leitung wie das Netz im Büro.',
            images: [
              {
                src: '/img/sea-433.webp',
                alt: 'Zwei 433-MHz-Funkmodule mit Antennen und Kabeln',
                caption: 'Vorher: 433-MHz-Funk, kurze Reichweite',
              },
              {
                src: '/img/sea-4g-hat.webp',
                alt: '4G-HAT mit SIM7600-Modul auf einem Raspberry Pi',
                caption: 'Danach: 4G-HAT auf dem Raspberry Pi',
              },
            ],
          },
          duoLabel: 'LiDAR und KI',
          duo: [
            {
              src: '/img/sea-lidar.webp',
              alt: 'Polardiagramm des 360-Grad-LiDAR mit Entfernungsringen',
              caption: 'LiDAR 360 in der Bodenstation',
            },
            {
              src: '/img/sea-ai-thermal.webp',
              alt: 'Bodenstation mit Kamerabild und Wärmebild, in dem Objekte als hot markiert sind',
              caption: 'KI-Erkennung im Wärmebild',
            },
          ],
        },
        {
          role: 'Praktikant – Elektronik',
          org: 'Seaquenz',
          period: 'April 2025 – August 2025',
          logo: '/img/logo-seaquenz.png',
          logoAlt: 'Logo von Seaquenz',
          bullets: [
            'Elektronische Systeme eines von Grund auf neu gebauten UAV konzipiert, aufgebaut und getestet',
            'Flugtests, Logauswertung und Autotune in Mission Planner',
            'Eigene Platine für Stromversorgung und Motorsteuerung entworfen und fertigen lassen',
          ],
          note: 'Das UAV war ein Tailsitter: Start und Landung wie ein Quadrocopter, dann die Transition in den Starrflügelflug. Weil der Rahmen im Haus entstanden ist, gab es keine fertigen Reglerparameter. Ich habe alle PID-Regler von Hand eingestellt, Achse für Achse, mit Flugtests und Logauswertung in Mission Planner. Im Log sieht man sofort, ob eine Achse zu hart oder zu weich reagiert: Schwingen, Überschwingen oder ein Ausschlag genau beim Umschalten. Autotune hat die ersten Werte geliefert, den Rest habe ich über die Logs nachgezogen. Erst danach war die Drohne stabil und schaffte die Transition.',
          images: IMAGES_DE,
          mosaicLabel: 'PID-Tuning: Ausschnitte aus den Logs',
          mosaic: [
            {
              src: '/img/pid-response.webp',
              alt: 'Ausschnitt aus dem Fluglog mit mehreren Regelgrößen als Kurven',
              caption: 'Fluglog: Regelgrößen',
            },
            {
              src: '/img/pid-oscillation.webp',
              alt: 'Logkurven der EKF-Varianz mit starken Ausschlägen',
              caption: 'EKF-Varianz im Fluglog',
            },
            {
              src: '/img/pid-mag.webp',
              alt: 'Logkurven von Magnetometer und Motorausgang im Vergleich',
              caption: 'Kompass und Motorstrom',
            },
            {
              src: '/img/pid-gps.webp',
              alt: 'GPS-Geschwindigkeit über die Zeit mit Markierungen für die Transition',
              caption: 'GPS-Fahrt und EKF-Sprünge',
            },
            {
              src: '/img/pid-airspeed.webp',
              alt: 'Fahrtkurve eines zweiten Flugs mit Markierungen Transition FW done und Transition VTOL done',
              caption: 'Fahrtkurve, zweiter Flug',
            },
            {
              src: '/img/pid-transition.webp',
              alt: 'Fahrtkurve eines Flugs mit den Markierungen Transition FW done und Transition VTOL done',
              caption: 'Transition: Fahrt und Marker',
            },
            {
              src: '/img/pid-autotune.webp',
              alt: 'Logkurven mit Motorausgängen und der Markierung Manual autotune',
              caption: 'Autotune und Motorausgänge',
            },
            {
              src: '/img/pid-yaw.webp',
              alt: 'Logkurven von Pitch und Yaw während des Autotune',
              caption: 'Autotune: Pitch und Yaw',
            },
          ],
        },
      ],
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
            {
              src: '/img/chess-vision-board.webp',
              alt: 'Schachbrett mit erkanntem Rand und aufgespanntem Raster samt Koordinaten',
              caption: 'Brett und Raster mit der Kamera erkannt',
            },
            {
              src: '/img/chess-vision-move.webp',
              alt: 'Zwei Brettstellungen mit erkannten Figuren und dem markierten Zug von g6 nach h7',
              caption: 'Zug erkannt: g6 nach h7',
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
          period: '2022 – Juli 2027',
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
      chess: 'Chess',
      education: 'Education',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      role: 'Physics and Electrical Engineering student',
      tagline:
        'I build and test electronic systems. Most recently at Seaquenz, a drone company.',
      cta: 'Get in touch',
      pdf: '/pablo-antxia-portfolio-en.pdf',
      pdfLabel: 'One-page profile (PDF)',
    },
    about: {
      kicker: 'About',
      title: 'A quick intro',
      paragraphs: [
        "I'm studying Physics and Electrical Engineering at the University of the Basque Country (UPV/EHU). I'm curious and like to understand how things work.",
        "I work methodically, take responsibility and I'm always happy to learn something new. Most recently I worked at Seaquenz, a drone company, on the electronics of a UAV.",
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
            'Deployed AI models on the NVIDIA Jetson and later moved them to an in-house cloud server',
            'Integrated the 360 LiDAR and put its readout into the ground station camera view, so everything runs outside Mission Planner',
          ],
          link: {
            label: 'Radio link and VPN',
            text: 'At first the link ran over 433 MHz radio, with very short range. Then came a 4G HAT on a Raspberry Pi, and the drone was connected to the company server over VPN. That way I could follow the flight from my phone or watch from the office while someone else was flying. Telemetry ran over the same link as the office network.',
            images: [
              {
                src: '/img/sea-433.webp',
                alt: 'Two 433 MHz radio modules with antennas and cables',
                caption: 'Before: 433 MHz radio, short range',
              },
              {
                src: '/img/sea-4g-hat.webp',
                alt: '4G HAT with a SIM7600 module on a Raspberry Pi',
                caption: 'After: 4G HAT on the Raspberry Pi',
              },
            ],
          },
          duoLabel: 'LiDAR and AI',
          duo: [
            {
              src: '/img/sea-lidar.webp',
              alt: 'Polar plot of the 360-degree LiDAR with range rings',
              caption: '360 LiDAR in the ground station',
            },
            {
              src: '/img/sea-ai-thermal.webp',
              alt: 'Ground station with camera feed and thermal image, objects marked as hot',
              caption: 'AI detection on the thermal feed',
            },
          ],
        },
        {
          role: 'Electronics Intern',
          org: 'Seaquenz',
          period: 'April 2025 – August 2025',
          logo: '/img/logo-seaquenz.png',
          logoAlt: 'Seaquenz logo',
          bullets: [
            'Designed, built and tested the electronics of a UAV built from scratch',
            'Flight tests, log analysis and autotune in Mission Planner',
            'Designed my own board for power supply and motor control and had it manufactured',
          ],
          note: 'The aircraft was a tailsitter: take-off and landing like a quadcopter, then a transition into fixed-wing flight. Because the frame was built in-house, there were no ready-made controller parameters. I tuned every PID loop by hand, axis by axis, with flight tests and log analysis in Mission Planner. The log shows immediately whether an axis is too hard or too soft: oscillation, overshoot, or a kick right at the switch-over. Autotune gave me the first set of values; the rest I refined from the logs. Only after that was it stable and able to complete the transition.',
          images: IMAGES_EN,
          mosaicLabel: 'PID tuning: excerpts from the logs',
          mosaic: [
            {
              src: '/img/pid-response.webp',
              alt: 'Excerpt from the flight log with several control values as curves',
              caption: 'Flight log: control values',
            },
            {
              src: '/img/pid-oscillation.webp',
              alt: 'EKF variance log curves with strong spikes',
              caption: 'EKF variance in the flight log',
            },
            {
              src: '/img/pid-mag.webp',
              alt: 'Magnetometer and motor output log curves compared',
              caption: 'Compass and motor current',
            },
            {
              src: '/img/pid-gps.webp',
              alt: 'GPS speed over time with markers for the transition',
              caption: 'GPS speed and EKF jumps',
            },
            {
              src: '/img/pid-airspeed.webp',
              alt: 'Airspeed curve from a second flight marked Transition FW done and Transition VTOL done',
              caption: 'Airspeed, second flight',
            },
            {
              src: '/img/pid-transition.webp',
              alt: 'Airspeed curve from a flight marked Transition FW done and Transition VTOL done',
              caption: 'Transition: speed and markers',
            },
            {
              src: '/img/pid-autotune.webp',
              alt: 'Log curves with motor outputs and the Manual autotune marker',
              caption: 'Autotune and motor outputs',
            },
            {
              src: '/img/pid-yaw.webp',
              alt: 'Pitch and yaw log curves during autotune',
              caption: 'Autotune: pitch and yaw',
            },
          ],
        },
      ],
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
            {
              src: '/img/chess-vision-board.webp',
              alt: 'Chessboard with the detected outline and an overlaid grid with coordinates',
              caption: 'Board and grid detected by the camera',
            },
            {
              src: '/img/chess-vision-move.webp',
              alt: 'Two board positions with detected pieces and the move from g6 to h7 marked',
              caption: 'Move detected: g6 to h7',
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
          period: '2022 – July 2027',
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
