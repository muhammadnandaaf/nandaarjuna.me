export interface ExperienceHighlight {
  id: string;
  shortName: string;
  name: string;
  shortTagline: string;
  summary: string;
  workflowTags: readonly string[];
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
  startDate: string;
  endDate?: string;
  summary: string;
  highlights: readonly ExperienceHighlight[];
  techStack: readonly string[];
  photos: readonly ExperiencePhoto[];
}

export function formatExperienceDuration(
  startDate: string,
  endDate?: string,
  now: Date = new Date(),
): string {
  const parseYearMonth = (value: string): { year: number; month: number } | null => {
    const match = /^(\d{4})-(\d{2})$/.exec(value.trim());
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]);
    if (month < 1 || month > 12) return null;
    return { year, month };
  };

  const start = parseYearMonth(startDate);
  if (!start) return '';

  const end = endDate
    ? parseYearMonth(endDate)
    : { year: now.getFullYear(), month: now.getMonth() + 1 };
  if (!end) return '';

  const totalMonths = (end.year - start.year) * 12 + (end.month - start.month) + 1;
  if (totalMonths <= 0) return '< 1 mo';

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];

  if (years > 0) parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`);

  return parts.join(' ');
}

export const workExperiencesData: readonly WorkExperienceItem[] = [
  {
    id: 1,
    company: 'PT. Menumbar Kaltim',
    logoUrl: '/nandaarjuna.me/logo/mk.png',
    industry: 'Ship Building, Docking & Ship Repairs',
    role: 'Staff Software Engineer',
    period: 'March 2026 - Present',
    startDate: '2026-03',
    summary:
      'Developing and maintaining core internal business portals for shipyard and corporate teams across General Affair asset and fleet operations, HSE safety permits, HRIS workforce administration, ERP operational workflows, and automated Telegram approvals.',
    highlights: [
      {
        id: 'gams',
        shortName: 'GA-MS',
        name: 'GA-MS (General Affair Management System)',
        shortTagline: 'Asset Lifecycle, Maintenance (SP2M/SPPA) & Fleet ISO Workflows',
        summary:
          'Digitalizes end-to-end General Affair operations across two pillars: corporate asset and facility management (batch-to-unit registry, public QR tracking, SP2M maintenance, SPPA borrowing and returns, monthly KPI recaps) and company vehicle fleet workflows across 4 ISO forms with Segregation of Duties approvals.',
        workflowTags: ['Asset & QR Tracking', 'SP2M & SPPA', 'Fleet ISO Forms', 'KPI & Legality'],
        logoUrl: '/nandaarjuna.me/work_section/menumbar_kaltim/favicon-ga.ico',
        url: 'https://gams-mk.menumbarkaltim.com/',
        isInternal: true,
        bullets: [
          'Maintenance (SP2M) & Loans (SPPA): Employee submission -> GA verification with field photos -> supervisor/vendor approval via Telegram link -> completion or photo-verified return.',
          'Fleet Operations (4 ISO Forms): Manages P2H inspection (MK-RKM-GA-01), permanent handover (GA-05), daily odometer usage (GA-06), and workshop service with live receipt photos (GA-13).',
          'Governance & Legality Monitoring: Enforces Segregation of Duties (signed approval links + Director verification QR), daily STNK/plate/tax expiry reminders, and monthly asset condition KPI reporting.',
        ],
      },
      {
        id: 'hse',
        shortName: 'HSE-MK',
        name: 'HSE-MK (K3LH Digital Portal)',
        shortTagline: 'Overtime Work Permits (SPL) & 2-Tier K3LH Approval',
        summary:
          'Replaces paper-based safety workflows for shipyard and docking contractors with structured digital Overtime Work Permits (SPL), enforcing 4 mandatory K3LH compliance declarations, 2-tier mobile approvals (PMO to HSE), and a shared Master Approval registry ready for upcoming K3LH modules.',
        workflowTags: ['SPL Safety Permit', 'PMO -> HSE Flow', 'K3LH Compliance', 'Master Approval'],
        logoUrl: '/nandaarjuna.me/work_section/menumbar_kaltim/logo-hse2.jpg',
        url: 'https://hse-mk.menumbarkaltim.com/login',
        isInternal: true,
        bullets: [
          'Compliant SPL Submission: Captures up to 40 contractor workers per A4 sheet, standardized dock/floating work areas, and 4 mandatory K3LH checks (BPJS, rest hours, safe site inspection, Work Permit).',
          '2-Tier Mobile Approval & Revision Loop: Contractor Supervisor -> PIC PMO -> multi-approver PIC HSE (First-Action-Wins) via one-time Telegram links; revisions return directly to the requesting PIC.',
          'Audit & Printable Output: Tracks Telegram delivery status per request, resolves digital signatures into official A4 permits, and centralizes Master Approval for upcoming PTW, CAPA, and Safety Patrol modules.',
        ],
      },
      {
        id: 'efile',
        shortName: 'eFile',
        name: 'eFile (HRIS & Employee Document Portal)',
        shortTagline: 'Employee Lifecycle, Paperless Leave, Attendance & Appraisals',
        summary:
          'Centralizes employee dossiers and Employee Self-Service (ESS) for HR administration, paperless multi-tier approvals (leave, public holidays, permits, business travel, overtime), multi-machine attendance reconciliation, semester performance appraisals, satisfaction surveys, and watermarked corporate SOPs.',
        workflowTags: ['Employee Dossier', 'Leave & PH Flow', 'Attendance Reports', 'Appraisal & SOP'],
        logoUrl: '/nandaarjuna.me/work_section/menumbar_kaltim/favicon.png',
        url: 'https://efile.menumbarkaltim.com/app',
        isInternal: true,
        bullets: [
          'Employee Lifecycle & Early Warnings: Manages onboarding, mutations, PKWT contracts, HR document archives, and automated alerts for expiring contracts (H-30), PH balances, and annual leave (H-3 months).',
          'Paperless Requests & Leave Calculation: Dynamically computes annual leave tiers by tenure anniversary, validates PH overtime (>= 7h actual attendance logs), and routes permits, travel orders, and SPL through SPV -> Manager -> HRD.',
          'Attendance, Performance & Governance: Reconciles Fingerprint and Turnstile logs into department attendance and allowance reports, runs semester appraisals and employee surveys, and serves watermarked company SOPs.',
        ],
      },
      {
        id: 'axweb',
        shortName: 'AXWEB2-MK',
        name: 'AXWEB2-MK (Shipyard Operations & ERP Portal)',
        shortTagline: 'Budgeting, Vessel Costs, MR-to-FPB Inventory & Procurement',
        summary:
          'Bridges field teams, subcontractors, warehouse, finance, and directors with Microsoft Dynamics AX ERP to govern annual department budgets, vessel docking/floating cost controls, material requests and goods issue, procurement approvals, heavy equipment scheduling, and scrap sales.',
        workflowTags: ['Budget & Vessel Cost', 'MR -> FPB Stock', 'PR/PO Procurement', 'FASGAL & Scrap'],
        logoUrl: '/nandaarjuna.me/work_section/menumbar_kaltim/logo.png',
        url: 'https://axweb2-mk.menumbarkaltim.com/',
        isInternal: true,
        bullets: [
          'Budget & Vessel Project Control: Manages annual department budgets and Docking/Floating vessel cost tracking (EBP to RBP), multi-tier FA approvals, and live realization visibility against Dynamics AX.',
          'Inventory & Procurement Flows: Routes Material Requests (MR) across Verificator/PMO, GA/Manager, FA, and Warehouse into Goods Issue (FPB) checked against available stock minus hanging FPB, plus PR/PO approvals by director thresholds.',
          'Field Operations & Scrap Ledger: Schedules heavy equipment (FASGAL, H-1 to H+3 booking with clash prevention), approves outsource Additional Work Orders (WO), and controls scrap metal weighing against prepaid vendor deposits.',
        ],
      },
      {
        id: 'tlbot',
        shortName: 'Telegram Bot',
        name: 'Automated Notification System',
        shortTagline: 'Cross-System Telegram Approval Dispatch & Delivery Audit',
        summary:
          'Streamlines time-sensitive operational decisions across HRIS, HSE, General Affair, and ERP workflows by delivering mobile approval links via Telegram, syncing decision statuses directly in chat, and maintaining a searchable delivery audit log.',
        workflowTags: ['Approval Dispatch', 'Chat Status Sync', 'Scheduled Digests', 'Delivery Audit'],
        url: 'https://tl-bot.menumbarkaltim.com/logs',
        isInternal: true,
        bullets: [
          'Instant Mobile Approval Routing: Delivers approval links directly to supervisors, PMOs, HSE officers, finance, and directors so field approvals proceed without desktop logins.',
          'Real-Time Status Sync & Resend: Automatically updates Telegram messages upon approval or rejection and supports re-sending links when pending approvers need fresh access.',
          'Operational Auditability: Records delivery outcomes across workflows and supports scheduled alerts such as daily vehicle legality expiry reminders.',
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
