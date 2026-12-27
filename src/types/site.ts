/** Static identity content migrated verbatim from the Flutter portfolio. */
export const SITE = {
  name: 'Naimur Rahman Arnab',
  nameParts: ['Naimur', 'Rahman', 'Arnab'],
  role: 'Software Developer',
  roleLong: 'Software Developer · Flutter · AI · Web',
  email: 'cookynaimur@gmail.com',
  github: 'https://github.com/Arnaim',
  githubHandle: '@Arnaim',
  linkedin: 'https://www.linkedin.com/in/naimurrahmanarnab',
  cvPath: '/Naimur_Rahman_Arnab_CV.pdf',
  domain: 'naimurrahmanportfolio.netlify.app',
  description:
    'Software developer and IT Executive at TrustBD, working with Flutter apps, AI experiments and website operations.',
} as const;

export const ABOUT = {
  heading: 'A developer who ships',
  paragraphs: [
    "I'm a Computer Science graduate and I build apps with Flutter. I care about clean architecture, mostly because I've had to maintain the messy kind.",
    'I currently work at TrustBD as an IT Executive, supporting website backends and day-to-day IT operations across multiple brands. My software development interests include REST API integration, state management and UI work.',
    "Right now I'm working on my thesis in machine learning. My CV has the full rundown of projects, skills and experience.",
  ],
  certs: [
    { title: "Supervised Machine Learning: Regression & Classification", issuer: "Coursera", url: 'https://drive.google.com/file/d/1AxBZZzSQyLYiOTWXIx35EPBxZb-YZpxj/view' },
    { title: "Advanced Learning Algorithms", issuer: "Coursera", url: 'https://drive.google.com/file/d/1TIapgUSoSlQs1wSStR-G1ZbDZ1nBFmVu/view' },
    { title: "App Development with Flutter — Completion", issuer: "Ostad", url: 'https://drive.google.com/file/d/1zDHIbB6n7D2CEf8mj5XmjjymQKq-gtzm/view' },
    { title: "App Development with Flutter — Assessment", issuer: "Ostad", url: 'https://drive.google.com/file/d/1BfdLL0pi5dbd_RR2s9dKslipWcu47wp4/view' },
    { title: "ICPC Asia Dhaka Regional Site Online Preliminary Contest", issuer: "2021 contest · held in 2022", url: 'https://drive.google.com/file/d/1BUGypPl9X8628LsXymbJgrlzUSG8pFfc/view' },
    { title: "ICPC Asia Dhaka Regional Site Online Preliminary Contest — Honorable Mention", issuer: "2023", url: 'https://drive.google.com/file/d/1ahi-PhFC5K4GQ77izBjjHXdpYBMzZrlQ/view' },
    { title: "NASA International Space Apps Challenge — Galactic Problem Solver", issuer: "2024", url: 'https://drive.google.com/file/d/1SpQTDHT890mBtwmveh333EvxTVTVn14C/view' },
    { title: "Brainstorming", issuer: "", url: 'https://drive.google.com/file/d/1kH_azespxSyBMksgp7a5gz17wzvrol9c/view' },
  ],
} as const;

/** Current professional experience. */
export const EXPERIENCE = {
  employer: 'TrustBD',
  role: 'IT Executive & Website Support',
  period: 'December 2026 – Present',
  brands: ['Guerniss', 'MY SKIN', 'Guerniss Raw', 'Angels Studio'],
  responsibilities: [
    'Monitor and support website backends across four brands.',
    'Assist with website maintenance, troubleshooting and technical operations.',
    'Handle day-to-day IT executive responsibilities.',
  ],
  nextFocus: 'Search engine optimization (SEO) and website visibility improvements.',
} as const;

/** Skills migrated from the Flutter SkillsSection — grouped the same way. */
export const SKILLS: { group: string; items: string[] }[] = [
  {
    // Core dev skills only — no marketing-adjacent items.
    group: 'Development',
    items: [
      'Cross-Platform Mobile Apps',
      'API Integration',
      'Firebase',
      'Basic AI Model Training',
    ],
  },
  {
    group: 'Languages',
    items: ['Dart', 'Python', 'Java', 'C++', 'HTML', 'CSS'],
  },
  {
    group: 'Frameworks & Tools',
    items: ['Flutter', 'Firebase', 'REST APIs'],
  },
];

/** Education — rendered by src/components/Education.astro (homepage, section 03). */
export const EDUCATION = {
  university: 'Bangladesh University of Business and Technology',
  universityShort: 'BUBT',
  degree: 'B.Sc. in Computer Science and Engineering',
  years: '2022 – 2026',
  cgpa: '3.66 / 4.00',
} as const;

/** Homepage hero lines — editorial composition (replaces the Flutter hero copy). */
export const HERO = {
  lineTop: 'Software',
  lineMid: '× Flutter × AI × Web',
  lineBottom: 'Builds things that run.',
  intro:
    'I build cross-platform apps with Flutter, hook them up to real backends, and give some of them on-device AI.',
  index: 'NRA·01',
} as const;
