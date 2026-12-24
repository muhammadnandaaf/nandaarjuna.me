export interface ExperienceHighlight {
  name: string;
  summary: string;
  logoUrl?: string;
  url?: string;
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
        name: 'GA-MS (Management System)',
        summary:
          'Enterprise asset lifecycle platform with UUIDv4 QR tracking, signed-URL multi-tier approvals, and real-time WebSocket alerts (Laravel Reverb + Vue.js 3).',
        logoUrl: '/nandaarjuna.me/work_section/menumbar_kaltim/favicon-ga.ico',
        url: 'https://gams-mk.menumbarkaltim.com/',
      },
      {
        name: 'HSE-MK (K3LH Digital Portal)',
        summary:
          'Laravel 12 + Vue 3 (Inertia.js) portal for HSE documentation, safety workflows, Axweb2 integration, and Blade PDF reporting.',
        logoUrl: '/nandaarjuna.me/work_section/menumbar_kaltim/logo-hse2.jpg',
        url: 'https://hse-mk.menumbarkaltim.com/login',
      },
      {
        name: 'E-File (Workforce Management)',
        summary:
          'Digitized HR attendance, leave, overtime, and compensatory holiday tracking using Laravel 7 and CodeIgniter 3.',
        logoUrl: '/nandaarjuna.me/work_section/menumbar_kaltim/favicon.png',
        url: 'https://efile.menumbarkaltim.com/app',
      },
      {
        name: 'AxWeb (Vessel Operations)',
        summary:
          'Dedicated web system documenting vessel lifecycles from docking to undocking with a real-time tracking dashboard.',
        logoUrl: '/nandaarjuna.me/work_section/menumbar_kaltim/logo.png',
        url: 'https://axweb2-mk.menumbarkaltim.com/',
      },
      {
        name: 'Automated Notification System',
        summary:
          'Python Telegram bot streamlining real-time document approval notifications and delivery logs.',
        url: 'https://tl-bot.menumbarkaltim.com/logs',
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

