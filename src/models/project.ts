export type ProjectCategory = 'web' | 'data' | 'academic';

export interface Project {
  id: number;
  category: Exclude<ProjectCategory, 'academic'>;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  detailImage: string;
  features: string[];
  websiteUrl?: string;
  githubUrl?: string;
}

export interface AcademicMetric {
  label: string;
  value: string;
}

export interface AcademicMilestone {
  university: string;
  logoUrl: string;
  degree: string;
  graduated: string;
  gpa: string;
  summary: string;
  journal: string;
  accreditation: string;
  publicationTitle: string;
  doiUrl: string;
  doiLabel: string;
  keyFocus: string;
  resultSummary: string;
  metrics: readonly AcademicMetric[];
  keywords: readonly string[];
  imageUrl: string;
  imageAlt: string;
}

export const PROJECT_CATEGORIES: readonly { id: ProjectCategory; label: string }[] = [
  { id: 'web', label: 'Web Development' },
  { id: 'data', label: 'Data Science & ML' },
  { id: 'academic', label: 'Academic Milestone' },
];

export const academicMilestoneData: AcademicMilestone = {
  university: 'Universitas Mulawarman',
  logoUrl: '/nandaarjuna.me/logo/unmul.webp',
  degree: 'Informatics · Software Engineering & Deep Learning',
  graduated: 'December 2025',
  gpa: '3.76',
  summary:
    'Graduated from Universitas Mulawarman in December 2025. During my studies, I specialized in Software Engineering and Deep Learning applications. As a milestone of my academic journey, I authored and published a peer-reviewed research paper in a SINTA 2 national accredited journal focusing on Computer Vision for Precision Agriculture.',
  journal: 'Journal of Soft Computing Exploration',
  accreditation: 'SINTA 2 Accredited Journal',
  publicationTitle:
    'Comparative of YOLOv5 and YOLOv8 for rice leaf disease detection on diverse image datasets',
  doiUrl: 'https://doi.org/10.52465/joscex.v7i1.19',
  doiLabel: '10.52465/joscex.v7i1.19',
  keyFocus:
    'Evaluated and benchmarked anchor-free object detection models (YOLOv8 vs YOLOv5) using public and field-collected private datasets to identify rice leaf diseases (Brownspot, Hispa, Sheath Blight).',
  resultSummary:
    'Achieved peak performance using YOLOv8 with a Precision of 0.907 and mAP50 of 0.924, proving its robustness in dynamic, real-world agricultural environments.',
  metrics: [
    { label: 'YOLOv8 Precision', value: '0.907' },
    { label: 'YOLOv8 mAP50', value: '0.924' },
  ],
  keywords: ['YOLOv8', 'YOLOv5', 'Computer Vision', 'Deep Learning', 'Precision Agriculture'],
  imageUrl: '/nandaarjuna.me/project_section/journal/journal1.png',
  imageAlt:
    'Journal of Soft Computing Exploration publication page for Comparative of YOLOv5 and YOLOv8 for rice leaf disease detection on diverse image datasets',
};

const TECH_ICON_SLUGS: Readonly<Record<string, string>> = {
  python: 'python',
  pytorch: 'pytorch',
  tensorflow: 'tensorflow',
  keras: 'keras',
  'hugging face': 'huggingface',
  opencv: 'opencv',
  'open cv': 'opencv',
  'scikit-learn': 'scikitlearn',
  mlflow: 'mlflow',
  'odoo 17': 'odoo',
  fastapi: 'fastapi',
  faiss: 'meta',
  pandas: 'pandas',
  numpy: 'numpy',
  postgresql: 'postgresql',
  mysql: 'mysql',
  metabase: 'metabase',
  streamlit: 'streamlit',
  docker: 'docker',
  prometheus: 'prometheus',
  grafana: 'grafana',
  'javascript (es6+)': 'javascript',
  'bootstrap 5': 'bootstrap',
  sweetalert2: 'sweetalert2',
  'react.js': 'react',
  'react + vite': 'vite',
  'tailwind css': 'tailwindcss',
  laravel: 'laravel',
  'laravel reverb': 'laravel',
  'codeigniter 3': 'codeigniter',
  'vue.js 3': 'vuedotjs',
  'inertia.js': 'inertia',
  apache: 'apache',
  'telegram bot api': 'telegram',
  ubuntu: 'ubuntu',
};

export function getTechLogoUrl(tech: string): string {
  const key = tech.trim().toLowerCase();
  const slug = TECH_ICON_SLUGS[key] ?? key.replace(/[^a-z0-9]/g, '');
  return `https://cdn.simpleicons.org/${slug}`;
}

export const projectsData: readonly Project[] = [
  {
    id: 11,
    category: 'web',
    title: 'GA-MS (Management System)',
    subtitle: 'Enterprise Asset Lifecycle Platform',
    description:
      'Architected an enterprise asset lifecycle platform featuring QR Code tracking with UUIDv4, multi-tier approval workflows via signed URLs, monthly KPI asset classification recaps, and real-time WebSocket alerts using Laravel Reverb and Vue.js 3.',
    techStack: ['Laravel', 'Vue.js 3', 'Inertia.js', 'Tailwind CSS', 'MySQL', 'Laravel Reverb'],
    imageUrl: '/nandaarjuna.me/project_section/menumbar_kaltim/gams-mk1.png',
    detailImage: '/nandaarjuna.me/project_section/menumbar_kaltim/gams-mk2.png',
    features: [
      'UUIDv4 QR Code Asset & Vehicle Tracking',
      'Multi-tier Approval Workflows via Signed URLs',
      'Real-time WebSocket Alerts with Laravel Reverb',
      'Monthly Asset Classification KPI Recap & Excel/PDF Export',
    ],
    websiteUrl: 'https://gams-mk.menumbarkaltim.com/',
  },
  {
    id: 12,
    category: 'web',
    title: 'HSE-MK (K3LH Digital Portal)',
    subtitle: 'PT. Menumbar Kaltim · VILT Stack Monolith',
    description:
      'A Laravel 12 (PHP 8.4) and Vue 3 + Inertia.js digital portal for HSE department operations, integrating MySQL with Axweb2 authentication fallback, Laravel Reverb real-time updates, K3LH attachment storage, and domain-organized Blade PDF reporting on Ubuntu/Apache.',
    techStack: [
      'Laravel',
      'Vue.js 3',
      'Inertia.js',
      'Tailwind CSS',
      'MySQL',
      'Laravel Reverb',
      'Apache',
      'Ubuntu',
    ],
    imageUrl: '/nandaarjuna.me/project_section/menumbar_kaltim/hse-mk.png',
    detailImage: '/nandaarjuna.me/project_section/menumbar_kaltim/hse-mk.png',
    features: [
      'Domain-organized VILT Architecture (Auth, SPL, Investigation)',
      'MySQL Eloquent ORM with Axweb2 Integration & Fallback',
      'Real-time Reverb WebSocket & Supervisor Queue Workers',
      'K3LH File Storage & Dedicated Blade PDF Print Templates',
      'Ubuntu + Apache Reverse Proxy & Certbot SSL Deployment',
    ],
    websiteUrl: 'https://hse-mk.menumbarkaltim.com/login',
  },
  {
    id: 13,
    category: 'web',
    title: 'E-File (Workforce Management)',
    subtitle: 'Enterprise HR & Attendance System',
    description:
      'Digitized complex HR workflows, including employee attendance, leave applications, overtime permits, business travel orders, and compensatory holiday tracking using Laravel 7 and CodeIgniter 3.',
    techStack: ['Laravel', 'CodeIgniter 3', 'JavaScript (ES6+)', 'MySQL', 'Apache'],
    imageUrl: '/nandaarjuna.me/project_section/menumbar_kaltim/efile.png',
    detailImage: '/nandaarjuna.me/project_section/menumbar_kaltim/efile.png',
    features: [
      'Attendance, Leave & Overtime Request Workflows',
      'PKWT, Leave & Compensatory Holiday Balance Monitoring',
      'Department SOP, Business Process & Individual KPI Portal',
      'Integrated Corporate Calendar & Company Announcements',
    ],
    websiteUrl: 'https://efile.menumbarkaltim.com/app',
  },
  {
    id: 14,
    category: 'web',
    title: 'Automated Notification System',
    subtitle: 'Real-Time Telegram Approval Bot',
    description:
      'Developed an automated Telegram bot using Python to streamline real-time document approval notifications for corporate HR workflows, backed by a searchable delivery log monitor.',
    techStack: ['Python', 'Telegram Bot API', 'MySQL'],
    imageUrl: '/nandaarjuna.me/project_section/menumbar_kaltim/tlbot-log.png',
    detailImage: '/nandaarjuna.me/project_section/menumbar_kaltim/tlbot-log.png',
    features: [
      'Real-time Approval Alerts via Python Telegram Bot',
      'Automated E-File Leave, Overtime & Permit Notifications',
      'Web Log Console for Delivery Status & Message Auditing',
    ],
    websiteUrl: 'https://tl-bot.menumbarkaltim.com/logs',
  },
  {
    id: 1,
    category: 'web',
    title: 'Overtime Management System (SPL)',
    subtitle: 'Enterprise HR Solution',
    description:
      'A corporate workflow application designed to streamline overtime requests with hierarchical approvals and automated hour calculation.',
    techStack: ['Laravel', 'React.js', 'MySQL', 'Tailwind CSS'],
    imageUrl: '/nandaarjuna.me/project_section/overtime/spl-preview.png',
    detailImage: '/nandaarjuna.me/project_section/overtime/hr-verif.png',
    features: ['Hierarchical Approval', 'Auto-Calculation', 'PDF Generation'],
    githubUrl: 'https://github.com/muhammadnandaaf/OvertimeSystem',
  },
  {
    id: 2,
    category: 'web',
    title: 'Agrolens',
    subtitle: 'AI for Smarter Farming',
    description:
      'AgroLens-LaskarAI is an agriculture platform that diagnoses rice leaf diseases through image classification and provides local-language explanations and treatments using a fine-tuned IndoGPT model.',
    techStack: ['TensorFlow', 'Hugging Face', 'OpenCV', 'FastAPI', 'React + Vite', 'Tailwind CSS'],
    imageUrl: '/nandaarjuna.me/project_section/agrolens/agrolens.png',
    detailImage: '/nandaarjuna.me/project_section/agrolens/agrolens2.png',
    features: [
      'Rice Leaf Disease Detection',
      'Fine-tuned IndoGPT LLM Chatbot',
      'Interactive Web Platform',
    ],
    githubUrl: 'https://github.com/ARusDian/AgroLens-LaskarAI',
  },
  {
    id: 3,
    category: 'web',
    title: 'Badminton Court Rental System',
    subtitle: 'Enterprise Resource Planning (ERP) Module',
    description:
      'An Odoo-based management module for sports facilities featuring a public booking portal, automated session pricing logic, and a conflict prevention engine.',
    techStack: [
      'Odoo 17',
      'Python',
      'PostgreSQL',
      'JavaScript (ES6+)',
      'Bootstrap 5',
      'SweetAlert2',
    ],
    imageUrl: '/nandaarjuna.me/project_section/odoo_court/book-cover.png',
    detailImage: '/nandaarjuna.me/project_section/odoo_court/book-detail2.png',
    features: [
      'Real-time Public Booking Portal',
      'Dynamic Session-based Pricing Logic',
      'Automated Overlap & Conflict Validation',
      'Interactive AJAX-based Price Estimator',
      'Operational Expense & Revenue Tracking',
    ],
    githubUrl: 'https://github.com/muhammadnandaaf/BadmintonRental-OdooSystem',
  },
  {
    id: 6,
    category: 'data',
    title: 'Agrolens',
    subtitle: 'AI for Smarter Farming',
    description:
      'AgroLens-LaskarAI is an agriculture platform that diagnoses rice leaf diseases through image classification and provides local-language explanations and treatments using a fine-tuned IndoGPT model.',
    techStack: ['TensorFlow', 'Hugging Face', 'OpenCV', 'FastAPI', 'React + Vite', 'Tailwind CSS'],
    imageUrl: '/nandaarjuna.me/project_section/agrolens/agrolens.png',
    detailImage: '/nandaarjuna.me/project_section/agrolens/agrolens2.png',
    features: [
      'Rice Leaf Disease Detection',
      'Fine-tuned IndoGPT LLM Chatbot',
      'Interactive Web Platform',
    ],
    githubUrl: 'https://github.com/ARusDian/AgroLens-LaskarAI',
  },
  {
    id: 7,
    category: 'data',
    title: 'HR Analytics Project',
    subtitle: 'Employee Attrition Prediction',
    description:
      'Developed a Random Forest model to predict employee turnover and identify key attrition drivers. Insights were delivered through an interactive dashboard to support HR retention strategies.',
    techStack: ['Python', 'NumPy', 'Pandas', 'TensorFlow', 'Metabase'],
    imageUrl: '/nandaarjuna.me/project_section/dicoding_certification/attrition/attrition-cover.png',
    detailImage:
      '/nandaarjuna.me/project_section/dicoding_certification/attrition/attrition-detail.png',
    features: ['Data Cleaning', 'Model Training', 'Visualization'],
    githubUrl: 'https://github.com/muhammadnandaaf/Attrition-Analysis',
  },
  {
    id: 8,
    category: 'data',
    title: 'Academic Analytics',
    subtitle: 'Student Dropout Prediction',
    description:
      'Developed a machine learning system to predict student dropout risk using a Random Forest model, analyzing academic, demographic, and socioeconomic factors. Delivered insights through an interactive dashboard to support early intervention and improve student retention.',
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Docker', 'Metabase', 'Streamlit'],
    imageUrl: '/nandaarjuna.me/project_section/dicoding_certification/student/student-cover.png',
    detailImage:
      '/nandaarjuna.me/project_section/dicoding_certification/student/student-detail.png',
    features: [
      'Data Pipeline',
      'Dimensionality Reduction',
      'Multi-Model Comparison',
      'Predictive Dashboard',
      'Streamlit Deployment',
    ],
    githubUrl: 'https://github.com/muhammadnandaaf/StudentPerfomance_Analysis',
  },
  {
    id: 9,
    category: 'data',
    title: 'Instagram Review',
    subtitle: 'Sentiment Analysis',
    description:
      'A natural language processing project analyzing user reviews from the Google Play Store to classify sentiment into positive, negative, and neutral categories. The dataset includes review text, star ratings, timestamps, and helpfulness votes, providing insight into user satisfaction and common complaints.',
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'TensorFlow'],
    imageUrl:
      '/nandaarjuna.me/project_section/dicoding_certification/sentiment_analysis/sentiment-cover.png',
    detailImage:
      '/nandaarjuna.me/project_section/dicoding_certification/sentiment_analysis/sentiment-detail.png',
    features: [
      'Data Pipeline',
      'Exploratory Data Analysis',
      'Text Processing',
      'Machine Learning Model',
      'Model Evaluation',
      'Visualization',
    ],
    githubUrl: 'https://github.com/muhammadnandaaf/Analysis-Sentiment_InstagramReview',
  },
  {
    id: 10,
    category: 'data',
    title: 'Loan Approval & Risk Assessment System',
    subtitle: 'End-to-End MLOps Pipeline for Financial Analytics',
    description:
      'Built an automated MLOps pipeline for credit risk assessment. The system processes financial data, trains ensemble models for loan approval and risk scoring, and implements CI/CD for automated retraining. MLflow tracks experiments, while Prometheus and Grafana enable real-time production monitoring and alerting.',
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Prometheus', 'Grafana', 'MLflow'],
    imageUrl: '/nandaarjuna.me/project_section/dicoding_certification/mlops/mlops-cover.png',
    detailImage: '/nandaarjuna.me/project_section/dicoding_certification/mlops/mlops-detail.png',
    features: [
      'End-to-end MLOps implementation',
      'Automated retraining pipeline',
      'Production monitoring & alerting',
    ],
    githubUrl: 'https://github.com/muhammadnandaaf/MSML-FinancialRisk_LoanApproval',
  },
];
