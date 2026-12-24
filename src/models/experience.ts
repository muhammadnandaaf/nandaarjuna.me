import type { SystemAccent } from '../components/ExpandingSystemPanels';

export interface ExperienceHighlight {
  id: string;
  shortName: string;
  name: string;
  category: string;
  summary: string;
  techStack: readonly string[];
  accent: SystemAccent;
  logoUrl?: string;
  url?: string;
  isInternal?: boolean;
  bullets?: readonly string[];
}

export interface ExperiencePhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface WorkExperienceItem {
  id: number;
  company: string;
  logoUrl: string;
  industry: string;
  role: string;
  period: string;
  summary: string;
  highlights: readonly ExperienceHighlight[];
  techStack: readonly string[];
  photos: readonly ExperiencePhoto[];
}

export const workExperiencesData: readonly WorkExperienceItem[] = [
  {
    id: 1,
    company: 'PT. Menumbar Kaltim',
    logoUrl: '/nandaarjuna.me/logo/mk.png',
    industry: 'Ship Building, Docking & Ship Repairs',
    role: 'Staff Software Engineer',
    period: 'March 2026 - Present',
    summary:
      'Full-stack engineer developing core enterprise applications, automated operational systems, and real-time dashboards for shipyard and corporate teams.',
    highlights: [
      {
        id: 'gams',
        shortName: 'GA-MS',
        name: 'GA-MS (Management System)',
        category: 'Enterprise Asset Lifecycle',
        summary:
          'Architected an enterprise asset lifecycle platform featuring QR Code tracking with UUIDv4, multi-tier approval workflows via signed URLs, and real-time WebSocket alerts.',
        techStack: ['Laravel', 'Vue.js 3', 'Reverb', 'MySQL'],
        accent: 'blue',
        logoUrl: '/nandaarjuna.me/work_section/menumbar_kaltim/favicon-ga.ico',
        url: 'https://gams-mk.menumbarkaltim.com/',
        isInternal: true,
        bullets: [
          'UUIDv4 QR Code tracking for corporate assets & vehicles',
          'Signed-URL multi-tier approval workflows with Reverb alerts',
        ],
      },
      {
        id: 'hse',
        shortName: 'HSE-MK',
        name: 'HSE-MK (K3LH Digital Portal)',
        category: 'Health, Safety & Environment',
        summary:
          'Modern Laravel 12 (PHP 8.4) and Vue 3 + Inertia.js monolith for HSE department operations with Axweb2 auth integration, Reverb alerts, and Blade PDF reporting.',
        techStack: ['Laravel 12', 'Vue.js 3', 'Inertia.js', 'Reverb'],
        accent: 'emerald',
        logoUrl: '/nandaarjuna.me/work_section/menumbar_kaltim/logo-hse2.jpg',
        url: 'https://hse-mk.menumbarkaltim.com/login',
        isInternal: true,
        bullets: [
          'Domain-organized VILT modules (Auth, SPL, Investigation)',
          'K3LH attachment storage, Supervisor queues & Blade PDF export',
        ],
      },
      {
        id: 'efile',
        shortName: 'E-File',
        name: 'E-File (Workforce Management)',
        category: 'Enterprise HR & Attendance',
        summary:
          'Digitized complex HR workflows including attendance, leave applications, overtime permits, and compensatory holiday tracking across departments.',
        techStack: ['Laravel 7', 'CodeIgniter 3', 'MySQL'],
        accent: 'cyan',
        logoUrl: '/nandaarjuna.me/work_section/menumbar_kaltim/favicon.png',
        url: 'https://efile.menumbarkaltim.com/app',
        isInternal: true,
        bullets: [
          'Attendance, leave, overtime & compensatory holiday tracking',
          'PKWT monitoring, SOP portal & department KPI dashboards',
        ],
      },
      {
        id: 'axweb',
        shortName: 'AxWeb',
        name: 'AxWeb (Vessel Operations)',
        category: 'Shipyard Docking & Tracking',
        summary:
          'Built a dedicated web system to document vessel lifecycles from docking to undocking, featuring a real-time operational tracking dashboard.',
        techStack: ['Laravel', 'JavaScript', 'MySQL', 'Apache'],
        accent: 'rose',
        logoUrl: '/nandaarjuna.me/work_section/menumbar_kaltim/logo.png',
        url: 'https://axweb2-mk.menumbarkaltim.com/',
        isInternal: true,
        bullets: [
          'End-to-end vessel docking to undocking lifecycle logs',
          'Real-time shipyard operational status dashboard',
        ],
      },
      {
        id: 'tlbot',
        shortName: 'TL-Bot',
        name: 'Automated Notification System',
        category: 'Real-Time Approval Bot',
        summary:
          'Developed an automated Python Telegram bot to streamline real-time document approval notifications and maintain searchable delivery logs.',
        techStack: ['Python', 'Telegram API', 'MySQL'],
        accent: 'cyan',
        url: 'https://tl-bot.menumbarkaltim.com/logs',
        isInternal: true,
        bullets: [
          'Instant Telegram dispatch for E-File approval requests',
          'Searchable chat delivery log console & status auditing',
        ],
      },
    ],
    techStack: [
      'Laravel',
      'CodeIgniter 3',
      'Vue.js 3',
      'Inertia.js',
      'Python',
      'MySQL',
      'Laravel Reverb',
      'Apache',
    ],
    photos: [
      {
        src: '/nandaarjuna.me/work_section/menumbar_kaltim/work_section2.jpeg',
        alt: 'Muhammad Nandaarjuna F. at PT. Menumbar Kaltim office',
        caption: 'PT. Menumbar Kaltim Office',
      },
      {
        src: '/nandaarjuna.me/work_section/menumbar_kaltim/work_section1.jpeg',
        alt: 'PT. Menumbar Kaltim team outbound gathering',
        caption: 'Company Outbound',
      },
      {
        src: '/nandaarjuna.me/work_section/menumbar_kaltim/work_section3.jpeg',
        alt: 'PT. Menumbar Kaltim shipyard community activity',
        caption: 'Shipyard Activity',
      },
    ],
  },
];
