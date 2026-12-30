/**
 * Everything editable on the site lives in this file.
 * Images: drop files into public/images/ using the names below (png, jpg, jpeg or webp).
 * Links: leave as "" to hide the button. It appears as soon as you add a URL.
 */

export const person = {
  name: 'Aditi Keshri',
  initials: 'AK',
  identity: 'Computer Science undergraduate, software developer and AI/ML enthusiast',
  headline: 'Building Intelligent Solutions. Engineering Meaningful Experiences.',
  intro:
    "I'm a Computer Science undergraduate passionate about software engineering, intelligent systems and building technology that solves real-world problems.",
  availability: 'Open to Software Engineering & AI/ML internships, Summer 2027',
  tagline: 'Designed with curiosity. Built with purpose.',
  email: 'aditi.keshri1806@gmail.com',
  phone: '+91 7319712840', // set to "" to remove it from the public site
  photo: 'images/profile', // public/images/profile.jpg
  resume: '/resume.pdf', // public/resume.pdf
  resumeFileName: 'Aditi_Keshri_Resume.pdf',
}

export const socials = {
  linkedin: 'https://www.linkedin.com/in/aditi-keshri-94a8bb36a',
  github: 'https://github.com/aditikeshri5',
  leetcode: 'https://leetcode.com/u/ElMax_05/',
}

/**
 * Contact form. Get a free access key at https://web3forms.com and paste it here
 * (or set VITE_WEB3FORMS_KEY in Vercel). While empty, the form opens the
 * visitor's email app with the message filled in.
 */
export const web3formsKey: string = import.meta.env.VITE_WEB3FORMS_KEY ?? ''

export const about = [
  "I'm Aditi Keshri, a Computer Science and Engineering undergraduate at Manipal University Jaipur, passionate about building software solutions and exploring the possibilities of intelligent technology.",
  'My interests span Software Engineering, Artificial Intelligence, Machine Learning, Data Science, Backend Development, Android Development and Cybersecurity. I enjoy taking ideas from conception to implementation, understanding complex problems and building applications that provide practical value.',
  "Through my internship, technical projects, academics and leadership roles, I've built a foundation in programming, analytical thinking, collaboration and problem-solving. I coordinate teams and help run technical and organisational events.",
  "I'm always looking for opportunities to learn, collaborate and build something impactful.",
]

export const facts = [
  { value: '8.60/10', label: 'CGPA, B.Tech CSE at Manipal University Jaipur' },
  { value: 'Top 100', label: 'Decode SIH 2026 Finalist, of 3,500 registered teams' },
  { value: "Dean's List", label: '2 consecutive semesters' },
  { value: '2 NPTEL', label: 'Certifications in algorithms and data structures' },
]

export const skills = [
  { title: 'Programming languages', icon: 'code', items: ['Java', 'Python', 'C', 'JavaScript', 'SQL'] },
  { title: 'Application development', icon: 'phone', items: ['Android Studio', 'XML', 'Firebase Authentication', 'Cloud Firestore'] },
  { title: 'Web and backend', icon: 'server', items: ['React.js', 'Node.js', 'Express.js', 'Flask', 'HTML', 'CSS', 'REST APIs'] },
  { title: 'Databases and tools', icon: 'database', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Supabase', 'Git', 'GitHub', 'VS Code', 'IntelliJ', 'Postman', 'Swagger UI'] },
  { title: 'AI/ML and cybersecurity', icon: 'shield', items: ['Machine Learning', 'Scikit-learn', 'TensorFlow', 'Pandas', 'Streamlit', 'NLP', 'LLMs', 'Prompt Engineering', 'Clustering', 'Feature Engineering', 'Data Preprocessing', 'Security-Log Analysis', 'Anomaly Detection'] },
  { title: 'Core computer science', icon: 'cpu', items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS', 'Operating Systems', 'Computer Networks', 'Software Design', 'Automata & Compiler Design', 'Agile Methodologies', 'Predictive Analysis', 'Artificial Intelligence', 'Soft Computing'] },
] as const

export type Shot = { file: string; label: string }
export type Project = {
  slug: string
  name: string
  subtitle: string
  categories: string[]
  featured: boolean
  visual: 'mobile' | 'security' | 'analytics'
  status: string
  summary: string
  problem: string
  solution: string
  tech: string[]
  contributions: string[]
  inProgress: string[]
  planned: string[]
  flow: { title: string; detail: string }[]
  shots: Shot[]
  links: { github: string; demo: string; dashboard: string; resources: string }
}

export const projects: Project[] = [
  {
    slug: 'eventsphere',
    name: 'EventSphere',
    subtitle: 'Personalized Event Discovery & Registration App',
    categories: ['Android development', 'Firebase', 'Personalized recommendations'],
    featured: true,
    visual: 'mobile',
    status: 'In development',
    summary:
      'An Android application designed to simplify college and city-level event discovery, bringing hackathons, workshops, competitions, cultural events and fests together in one personalized platform.',
    problem:
      'Students looking for hackathons, workshops, competitions and fests need one place to find what matches their interests, with the venue, deadline and registration link alongside.',
    solution:
      'First-time users pick their top three interests, which prioritise a scrollable event feed. Each event carries its venue, deadlines and registration link.',
    tech: ['Java', 'XML', 'Android Studio', 'Firebase Authentication', 'Cloud Firestore'],
    contributions: [
      'Developed the Android application in Java and XML for discovering and registering for college and city-level events.',
    ],
    inProgress: [
      'Integrating Firebase Authentication for registration and login.',
      'Integrating Cloud Firestore for user profiles and application data.',
      'Designing the three-interest onboarding and the prioritised event feed with venue, deadlines and registration links.',
    ],
    planned: ['Bookmarks', 'Digital tickets', 'Update notifications'],
    flow: [
      { title: 'Sign in', detail: 'Firebase Authentication' },
      { title: 'Pick 3 interests', detail: 'First-time onboarding' },
      { title: 'Profile and data', detail: 'Cloud Firestore' },
      { title: 'Event feed', detail: 'Ordered by interest' },
    ],
    shots: [
      { file: 'home', label: 'Home screen' },
      { file: 'discovery', label: 'Event discovery' },
      { file: 'details', label: 'Event details' },
      { file: 'saved', label: 'Registration or saved events' },
    ],
    links: { github: '', demo: '', dashboard: '', resources: '' },
  },
  {
    slug: 'firewaalz',
    name: 'Firewaalz',
    subtitle: 'AI-Powered Mobile Banking Security Platform',
    categories: ['Cybersecurity', 'Artificial intelligence', 'Full-stack development'],
    featured: true,
    visual: 'security',
    status: 'In development',
    summary:
      'An AI-powered cybersecurity platform designed to detect suspicious banking applications and protect users through APK permission analysis, malicious URL detection, SMS threat intelligence and intelligent risk scoring.',
    problem:
      'Phishing banking apps imitate trusted ones. Warning signs are spread across app permissions, links and text messages, so users need them brought together and explained.',
    solution:
      'The platform combines APK permission analysis, malicious URL detection and SMS threat intelligence into a risk score, surfaced through a web dashboard and an Android app.',
    tech: ['Java', 'Spring Boot', 'React.js', 'Python', 'PostgreSQL', 'REST APIs', 'Docker', 'Machine Learning'],
    contributions: [
      'Developed the platform to detect phishing banking applications.',
      'Built detection around APK permission analysis, malicious URL detection, SMS threat intelligence and risk scoring.',
    ],
    inProgress: [
      'Architecting a scalable Spring Boot backend exposing secure REST APIs.',
      'Using PostgreSQL for threat intelligence, user authentication and real-time security analytics.',
      'Building a React.js dashboard and Android app for threat reports, risk scores and proactive alerts.',
    ],
    planned: [],
    flow: [
      { title: 'Signals', detail: 'APKs, URLs, SMS' },
      { title: 'Analysis and scoring', detail: 'Python, Machine Learning' },
      { title: 'REST APIs', detail: 'Spring Boot, PostgreSQL' },
      { title: 'Alerts and reports', detail: 'React.js, Android' },
    ],
    shots: [
      { file: 'dashboard', label: 'Main dashboard' },
      { file: 'threats', label: 'Threat detection' },
      { file: 'risk', label: 'Risk analysis' },
      { file: 'app-security', label: 'Application security' },
    ],
    links: { github: '', demo: '', dashboard: '', resources: '' },
  },
  {
    slug: 'aisecmonitor',
    name: 'AISecMonitor',
    subtitle: 'Offline AI-Powered Security Monitoring System',
    categories: ['Cybersecurity', 'Machine learning', 'Data analytics'],
    featured: false,
    visual: 'analytics',
    status: 'Internship project at GRSE',
    summary:
      'An offline AI-powered security monitoring system designed for air-gapped environments, featuring a Python-based log preprocessing and feature-engineering pipeline for large-scale security logs.',
    problem: 'Air-gapped environments cannot depend on online services, so security logs have to be processed and analysed entirely offline.',
    solution: 'A Python pipeline cleans the logs and engineers features, K-Means clustering supports anomaly detection, and a Streamlit dashboard presents the results.',
    tech: ['Python', 'MongoDB', 'Pandas', 'Scikit-learn', 'K-Means Clustering', 'Streamlit'],
    contributions: [
      'Developed the log preprocessing and feature-engineering pipeline.',
      'Processed 1.007M+ cleaned security logs.',
      'Integrated K-Means clustering for anomaly detection, with a silhouette score of 0.9349.',
      'Built a Streamlit dashboard for security-log visualization and analysis.',
    ],
    inProgress: [],
    planned: [],
    flow: [
      { title: 'Security logs', detail: 'Offline source' },
      { title: 'Preprocessing', detail: 'Python, Pandas' },
      { title: 'Clustering', detail: 'K-Means, Scikit-learn' },
      { title: 'Dashboard', detail: 'Streamlit' },
    ],
    shots: [
      { file: 'dashboard', label: 'Monitoring dashboard' },
      { file: 'analytics', label: 'Log analytics' },
      { file: 'anomalies', label: 'Anomaly detection results' },
    ],
    links: { github: '', demo: '', dashboard: '', resources: '' },
  },
]

export const experience = [
  {
    company: 'Garden Reach Shipbuilders & Engineers Ltd. (GRSE)',
    role: 'Intern, Cybersecurity / IT',
    dates: '', // add when you want them shown
    project: 'aisecmonitor',
    description:
      'Worked on an offline AI-powered security monitoring system for air-gapped environments, focusing on security-log preprocessing, feature engineering and machine-learning-based anomaly detection.',
    highlights: ['Large-scale security-log processing', 'Python-based preprocessing pipeline', 'K-Means clustering', 'Security analytics dashboard', 'Machine learning evaluation'],
    metrics: [
      { value: '1.007M+', label: 'cleaned security logs processed' },
      { value: '0.9349', label: 'silhouette score (cluster separation)' },
    ],
  },
]

export const leadership = [
  {
    org: 'IAESTE LC MUJ',
    role: 'Head of Administration',
    description: 'Led cross-functional coordination for GBM and Linguathon, managing operations, documentation and offer workflows for 40+ team members.',
    highlights: ['Administrative coordination', 'Documentation and operations', 'Offer handling', 'Cross-functional coordination', 'Event execution'],
  },
  {
    org: 'Entrepreneurship & Innovation Society',
    role: 'Technical Head',
    description: 'Led technical planning and execution of flagship innovation events, coordinating cross-functional teams to ensure seamless event operations and participant engagement.',
    highlights: [] as string[],
  },
]

export const achievements = [
  { title: 'Decode SIH 2026 Finalist', detail: 'Ranked among the Top 100 teams out of 3,500 registered teams. Organized by OS Community.' },
  { title: "Dean's List Awardee", detail: 'Ranked in the top academic tier of the cohort for 2 of 5 completed semesters.' },
]

export const certifications = [
  { title: 'Data Structures and Algorithms in Java', issuer: 'NPTEL', url: '' },
  { title: 'Design and Analysis of Algorithms', issuer: 'NPTEL', url: '' },
  { title: 'AWS Foundations: Machine Learning Basics', issuer: 'Simplilearn', url: '' },
]

export const education = [
  {
    school: 'Manipal University Jaipur',
    degree: 'B.Tech, Computer Science & Engineering',
    years: '2024 – 2028',
    notes: ['CGPA 8.60/10', "Dean's List, 2 consecutive semesters"],
  },
  { school: "St. Xavier's School", degree: 'ICSE / ISC', years: '2011 – 2024', notes: ['Class X: 92%', 'Class XII: 92.25%'] },
]
