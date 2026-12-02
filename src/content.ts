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

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Copy {
  nav: {
    about: string;
    experience: string;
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
    src: '/img/pcb-3d.webp',
    alt: '3D-Render der Seaquenz-Platine mit Kondensator, Spulen und Steckern',
    caption: '3D-Render der Platine',
  },
  {
    src: '/img/pcb-layout.webp',
    alt: 'PCB-Layout mit roten und blauen Kupferflächen',
    caption: 'PCB-Layout',
  },
  {
    src: '/img/pcb-real.webp',
    alt: 'Gefertigte und bestückte Platine in der Hand',
    caption: 'Gefertigte Platine',
  },
  {
    src: '/img/pcb-v2.webp',
    alt: 'Platine v2, SMT-Bestückung in einer Lage',
    caption: 'Platine v2 (single layer SMT)',
  },
  {
    src: '/img/schematic.webp',
    alt: 'Schaltplan in EasyEDA, Details aus Vertraulichkeitsgründen unkenntlich gemacht',
    caption: 'Schaltplan (Details unkenntlich)',
  },
];

const IMAGES_EN: ProjectImage[] = [
  {
    src: '/img/pcb-3d.webp',
    alt: '3D render of the Seaquenz board with capacitor, inductors and connectors',
    caption: '3D render of the board',
  },
  {
    src: '/img/pcb-layout.webp',
    alt: 'PCB layout with red and blue copper areas',
    caption: 'PCB layout',
  },
  {
    src: '/img/pcb-real.webp',
    alt: 'Manufactured and assembled board held in the hand',
    caption: 'Manufactured board',
  },
  {
    src: '/img/pcb-v2.webp',
    alt: 'Board v2, single-layer SMT assembly',
    caption: 'Board v2 (single layer SMT)',
  },
  {
    src: '/img/schematic.webp',
    alt: 'EasyEDA schematic, details redacted for confidentiality',
    caption: 'Schematic (details redacted)',
  },
];

export const content: Record<Lang, Copy> = {
  de: {
    nav: {
      about: 'Über mich',
      experience: 'Erfahrung',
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
