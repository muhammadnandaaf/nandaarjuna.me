export type SocialId = 'github' | 'linkedin' | 'instagram' | 'whatsapp';

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  id: SocialId;
  name: string;
  url: string;
  handle: string;
}

export interface Profile {
  firstName: string;
  lastName: string;
  fullName: string;
  initials: string;
  brandLogoUrl: string;
  role: string;
  bio: string;
  email: string;
  cvUrl: string;
  avatarUrl: string;
  avatarAlt: string;
  copyrightYear: number;
  navItems: readonly NavItem[];
  socials: readonly SocialLink[];
}

export const profileData: Profile = {
  firstName: 'Muhammad',
  lastName: 'Nandaarjuna F.',
  fullName: 'Muhammad Nandaarjuna F.',
  initials: 'MN',
  brandLogoUrl: '/nandaarjuna.me/logo/logo_profile.jpeg',
  role: 'Full-Stack Software Engineer & Data Science',
  bio: 'Informatics graduate (Universitas Mulawarman) and Staff Software Engineer building enterprise web portals, workflow automation, and applied machine learning systems. Experienced across Laravel, CodeIgniter 3, Vue.js 3, Inertia.js, React, Odoo 17, and MySQL/PostgreSQL for shipyard, HRIS, HSE, and asset management operations, alongside Python, TensorFlow, Scikit-learn, FastAPI, and MLOps tooling (MLflow, Docker, Prometheus, Grafana) for computer vision and predictive analytics.',
  email: 'muhammadnandaaf@gmail.com',
  cvUrl: '/nandaarjuna.me/cv.pdf',
  avatarUrl: '/nandaarjuna.me/pp.jpg',
  avatarAlt: 'Portrait of Muhammad Nandaarjuna F.',
  copyrightYear: 2026,
  navItems: [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ],
  socials: [
    {
      id: 'github',
      name: 'GitHub',
      url: 'https://github.com/muhammadnandaaf',
      handle: '@muhammadnandaaf',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/nandaarjuna',
      handle: 'in/nandaarjuna',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      url: 'https://instagram.com/nandarjuna_',
      handle: '@nandarjuna_',
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      url: 'https://wa.me/6283818561221',
      handle: 'Direct chat',
    },
  ],
};

