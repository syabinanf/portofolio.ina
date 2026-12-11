// All content below comes from Syabina's previous portfolio repository
// (github.com/syabinanf/portofolio). Wording is tidied, facts are not changed.

export const profile = {
  name: 'Syabina Nur Pajriyanti',
  email: 'syabinanurpajriyanti@gmail.com',
  phone: '+62 89525289218',
  location: 'Tangerang, Banten',
  linkedin: 'https://www.linkedin.com/in/syabina-nur-pajriyanti-b082aa199/',
  githubs: [
    { label: 'github.com/syabinanf', url: 'https://github.com/syabinanf' },
    { label: 'github.com/sybninanf', url: 'https://github.com/sybninanf' },
  ],
  roles: ['Software & AI Developer', 'Applied AI Trainer', 'Curriculum Developer'],
  summary:
    "I'm a Software & AI Developer, Applied AI Trainer, and Curriculum Developer who turns ideas into useful digital products and practical learning experiences. I build web and mobile solutions, deliver hands-on AI training, and design learning materials that help educators and teams apply technology to real-world work.",
  education: {
    institution: 'Universitas Cendekia Abditama',
    dates: 'August 2020 – July 2024',
    degree: "Bachelor's degree in Informatics Engineering",
    gpa: '3.79/4.00',
  },
  skills: [
    ['Core Skills', 'Training & Curriculum Development, Applied AI Training, Instructional Materials, Workflow Automation, Computational Thinking, Prompting'],
    ['Technical Skills', 'n8n, Copilot-assisted Data Analysis, Python, Kotlin, SQL, React, Flutter, Web Development, Mobile Development, UI/UX Design'],
    ['Tools', 'GitHub, Firebase, Figma, Canva, Google Colab, Microsoft Office'],
    ['Soft Skills', 'Communication, Problem Solving, Analytical Thinking, Adaptability, Time Management, Team Leadership'],
  ],
}

// Machine learning first
export const mlProjects = [
  {
    title: 'Chili Plant Disease Classification',
    img: '/img/chilli-leaf-spot.jpeg',
    photos: [
      { src: '/img/chilli-leaf-spot.jpeg', alt: 'Chili leaf spot example analyzed by the disease classifier' },
      { src: '/img/chilli-training.jpeg', alt: 'Training and validation accuracy and loss charts' },
      { src: '/img/chilli-unknown.jpeg', alt: 'Out-of-domain eyeglasses image reported as unknown' },
    ],
    link: 'https://github.com/syabinanf/chilli-dissease',
    tags: ['TensorFlow/Keras', 'Computer Vision', 'Python'],
    badges: ['Validation ≈ 83–84%', 'UNKNOWN for non-leaf images'],
    desc: 'A computer-vision project that classifies chili plant leaf images with a TensorFlow/Keras model and presents the predicted condition, confidence, and relevant guidance.',
    points: [
      'CNN trained on a Roboflow dataset, with a VGG16 transfer-learning baseline. Labels cover healthy leaves, several chili leaf diseases or pests, and an unknown class for unsupported images.',
      'Upload or camera input; the app shows the predicted class, its confidence, a short description, and suggested treatment where available.',
      'Training and validation accuracy and loss are plotted so the model behaviour is easy to inspect.',
    ],
    honest:
      'Validation accuracy on the training charts sits around 83–84%. The “100%” in one screenshot is the confidence of a single prediction, not the accuracy of the model. The part I care about most is that a photo of eyeglasses comes back UNKNOWN instead of a confident wrong disease.',
  },
  {
    title: 'SkinG — Skin Cancer Detection (Thesis)',
    img: '/img/skinG-crop.png',
    link: 'https://github.com/sybninanf/Skin-Cancer',
    tags: ['CNN', 'Android', 'Thesis'],
    badges: ['University thesis', 'Decision support'],
    desc: 'An Android thesis application that applies a CNN model trained with a Kaggle dataset to analyze skin images and support skin-cancer classification.',
    points: [
      'Convolutional Neural Network image-classification workflow built on a Kaggle skin-image dataset.',
      'The model is presented through an Android app, bringing image-based analysis into a mobile interface.',
      'Developed as a university thesis project exploring machine learning for skin-image analysis.',
    ],
    honest:
      'This is decision support for learning and screening conversations, not a medical diagnosis. A model trained on a public dataset can flag patterns; only a clinician can diagnose.',
  },
  {
    title: 'DINA — Bangkit Academy Capstone (OCR)',
    img: '/img/dina.png',
    link: 'https://github.com/sybninanf/ComposeSubmission',
    tags: ['OCR', 'Mobile', 'Cloud', 'Bangkit'],
    badges: ['OCR accuracy 41.86%', 'Published in JUTIF', 'Presented at SENIKO'],
    desc: 'A digital business card application that uses OCR to extract contact information and API integration to make contact management faster and reduce manual data entry.',
    points: [
      'OCR reads a business card image and converts it into digital contact details, so each field does not have to be typed manually.',
      'API integration keeps captured contacts in one place, combining mobile development, text recognition, and cloud services.',
      'Team capstone at Bangkit Academy, where I also led QA: test cases and end-to-end user acceptance testing.',
    ],
    honest:
      'The OCR accuracy we measured was 41.86% — low, and we wrote it down anyway. The work was published in JUTIF and presented at SENIKO, and the honest number is exactly what made the evaluation useful: it showed where card layouts and photo quality break the pipeline.',
  },
  {
    title: 'Teacher Attendance Using Face Recognition',
    img: '/img/absen.png',
    link: 'https://github.com/sybninanf/presensi-flutter',
    tags: ['Flutter', 'Face Recognition', 'Map Tracking'],
    badges: ['Mobile app'],
    desc: 'A Flutter application for teacher attendance that combines face recognition and map tracking to support attendance recording and class management.',
    points: [
      'Face recognition checks who is checking in, instead of trusting a tapped button.',
      'Map tracking supports where the attendance was recorded, alongside class management.',
    ],
  },
  {
    title: 'Skin Analyst (Face Analyst)',
    img: '/img/face-analyst.svg',
    link: 'https://github.com/syabinanf/Skin-Analyst',
    tags: ['Machine Learning', 'Web', 'Mobile'],
    badges: ['Web + mobile'],
    desc: 'A machine-learning skin analysis application with web and mobile experiences, focused on analyzing facial skin.',
    points: [
      'Machine-learning-assisted analysis of facial skin through the Face Analyst experience.',
      'The same experience is intended to be available on both web and mobile interfaces.',
    ],
  },
]

// Automation, web, and design
export const projects = [
  {
    title: 'AI Reporting Email Automation',
    img: '/img/automation-workflow.png',
    link: 'https://github.com/syabinanf/Automation123/tree/automation-import/Auto%20Reporting%20Email',
    tags: ['n8n', 'Automation', 'Google Sheets', 'Email'],
    desc: 'A scheduled reporting workflow that reads data from Google Sheets, uses AI to prepare a structured summary, then emails the report to the team. It also handles empty-data and workflow-error cases.',
  },
  {
    title: 'Instagram DM Chatbot Automation',
    img: '/img/automation-instagram.png',
    link: 'https://github.com/syabinanf/Automation123/tree/automation-import/Chatbot/Instagram',
    tags: ['Automation', 'Chatbot', 'Instagram', 'AI'],
    desc: 'An AI-assisted Instagram DM chatbot that processes incoming messages, uses recent conversation history to maintain context, and replies to users automatically.',
  },
  {
    title: 'WhatsApp AI Chatbot — Aqua Gas',
    img: '/img/automation-whatsapp-workflow.jpeg',
    link: 'https://github.com/syabinanf/Automation123/tree/automation-import/Chatbot/WhatsApp',
    tags: ['Automation', 'Chatbot', 'WhatsApp', 'AI Agent'],
    desc: 'A WhatsApp AI assistant for Aqua Gas that responds to text inquiries and guides customers through providing the information needed for an order — instructed never to invent prices, stock, or confirmations.',
  },
  {
    title: 'Lead Dashboard Data API & Automation',
    img: '/img/n8n.svg',
    link: 'https://github.com/syabinanf/Automation123/tree/automation-import/Dashboard%20Leads',
    tags: ['n8n', 'Dashboard', 'Lead Management', 'API'],
    desc: 'An n8n workflow that turns Instagram comment interactions into trackable leads in Google Sheets, classifies their funnel stage, and exposes the data through a dashboard API.',
  },
  {
    title: 'AI Inventory & Booking System',
    img: '/img/inventory-booking.svg',
    link: 'https://github.com/syabinanf/Inventory-Booking',
    tags: ['React', 'Firebase', 'Gemini', 'Web App'],
    desc: 'A web application for tracking assets and logistics, checking live availability, and booking resources with automatic overlap prevention and AI assistance.',
  },
  {
    title: 'Telegram Web Scraping Bot — Hermes Agent',
    img: '/img/hermes.jfif',
    link: 'https://github.com/syabinanf/Scrapping-Bot-Telegram-Hermes',
    tags: ['Python', 'Telegram Bot', 'Web Scraping', 'Playwright'],
    desc: 'A Telegram bot built with Hermes Agent that runs controlled website-scraping jobs and returns structured results as CSV or JSON, with rate limits, checkpoints, and an allowlist.',
  },
  {
    title: 'GameForge AI — 2D Game Creation Platform',
    img: '/img/gameforge.svg',
    link: 'https://github.com/syabinanf/GameForge-main-copy',
    tags: ['AI Agents', 'Phaser', 'Claude', 'Game Development'],
    desc: 'A web platform that turns natural-language game ideas into playable 2D browser games, using Claude-powered agents to plan, build, and refine each game.',
  },
  {
    title: 'Customer Satisfaction System Website',
    img: '/img/car.png',
    link: 'https://github.com/sybninanf/kuisioner',
    tags: ['Website', 'SERVQUAL'],
    desc: 'A web-based SERVQUAL questionnaire and analysis system that helps businesses assess customer satisfaction and identify service-quality gaps for improvement.',
  },
  {
    title: 'Landing Page POTIK — Skilvul Project',
    img: '/img/potik.png',
    link: 'https://www.figma.com/proto/FqYRnXfEz9kc4hTxfvjiB3/Landing-Page?page-id=0%3A1&node-id=1-2&p=f&viewport=449%2C116%2C0.05&t=pL0HtUSifymBaKH2-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1%3A2',
    tags: ['UI/UX', 'Figma'],
    desc: 'A landing page from a Skilvul design project on the theme “women and their power”, built around pink as the colour that symbolizes women and the components that accompany her.',
  },
  {
    title: 'GenZ Wellness',
    img: '/img/genz.png',
    link: '',
    tags: ['UI/UX', 'Mental Health'],
    desc: 'A project examining Generation Z mental health: distinctive characteristics, early detection of psychological disorders, early treatment strategies, and when to consult medical professionals, through data-driven interventions relevant to daily life.',
  },
  {
    title: 'Landing Page HI Colleagues',
    img: '/img/collehue.png',
    link: 'https://www.figma.com/proto/frT8op58RGkJoM0DGhW2A3/Landiing-Page-HiCollegers_SyabinaNur?page-id=0%3A1&node-id=101-2&viewport=680%2C263%2C0.06&t=zyuyzS9WnZjrBNzP-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=101%3A2',
    tags: ['UI/UX', 'Figma'],
    desc: 'A case study in creatively redesigning an existing design while keeping the original colours as the main identity — fresher visual ideas without losing brand consistency.',
  },
  {
    title: 'Landing Page Pijar Music — SuitMedia',
    img: '/img/pijar.png',
    link: 'https://www.figma.com/proto/oW2fMW7gKIFUJHgLTtB8gE/Konser-Amal---Syabina-?page-id=0%3A1&node-id=12-64&viewport=313%2C114%2C0.09&t=K5rrATk6wyAFuRWE-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1%3A2',
    tags: ['UI/UX', 'Figma'],
    desc: 'A landing page for the “Pijar Music” charity concert: buy tickets and donate in one place, with performing artists, donation goals, payment methods, and transparency reports on where the money goes.',
  },
]

// Experience, training, organisations
export const experience = [
  {
    title: 'IT Trainer & Curriculum Developer',
    employer: 'MAXY Academy',
    period: 'Jan 2026 – November 2026',
    img: '/img/automation.jpeg',
    desc: 'Developed curricula and delivered practical training in applied AI, workflow automation, data analytics, and computational thinking for educators, civil servants, MSMEs, hospitality teams, and business units.',
    highlights: [
      'Applied AI and Training of Trainer curricula for public-sector programs, including Komdigi and Kemendagri.',
      'Role-based materials on n8n automation, AI-supported sales and data analysis, and data engineering for Adira Finance and Anteraja.',
      'Teacher programs in applied AI, prompting, and computational thinking for Genza and Saint John.',
      'Learning materials for ASEAN MSMEs and a 16-hour WSQ hospitality curriculum.',
    ],
  },
  {
    title: 'Coding and Artificial Intelligence Facilitator (KKA)',
    employer: 'Ministry of Education and Culture',
    period: 'Jul 2025 – Nov 2025',
    img: '/img/5.png',
    desc: 'Facilitated coding and AI training for elementary through high school teachers, with modules and classroom-ready activities on computational thinking, AI ethics, and applied AI. Facilitator certificates cover Serang, West Jakarta, and Bekasi.',
    highlights: [
      'Modules on Introduction to AI, Computational Thinking, AI Ethics, and Applied AI.',
      'Examples and activities adapted so educators can apply coding and AI concepts in real classrooms.',
    ],
  },
  {
    title: 'IT Trainer',
    employer: 'Kodiokids × Kemendikdas (Freelance)',
    period: 'Jun 2025 – Nov 2025',
    img: '/img/1.png',
    desc: 'Delivered coding and artificial intelligence training through Kodiokids’ freelance collaboration with Kemendikdas.',
  },
  {
    title: 'UI/UX Designer (Project-Based Internship)',
    employer: 'GOVOKASI × Videfly',
    period: 'September 2024 – October 2024',
    img: '/img/2.png',
    desc: 'Redesigned Videfly’s startup interface to improve user experience flows, collaborating on the design and presenting project outcomes to stakeholders.',
  },
  {
    title: 'Mobile Developer',
    employer: 'Bangkit Academy, led by Google, Tokopedia, Gojek, and Traveloka',
    period: 'Feb 2023 – Jun 2023',
    img: '/img/dina.png',
    desc: 'Contributed mobile development to a team capstone while completing Bangkit’s hard- and soft-skills curriculum, and led quality assurance through test-case preparation and end-to-end user acceptance testing.',
  },
]

export const trainingQuests = [
  { title: 'Applied AI Teaching & Curriculum Development — Komdigi', img: '/img/komdigi.jpeg', role: 'Lead Applied AI Curriculum Developer', desc: 'An applied AI learning framework and Training of Trainer materials to support AI adoption among Indonesian civil servants (ASN), trimmed from 20+ off-centre topics down to actionable AI and automation skills.' },
  { title: 'AI for MSME Advancement in ASEAN', img: '/img/kumpul.jpeg', link: 'https://aim-asean.kumpul.id/', role: 'Lead Curriculum Developer', desc: 'The “Applied AI for Administration” module helping Indonesian MSMEs automate administrative workflows, supporting a program designed to reach 32,000+ MSMEs across Indonesia.' },
  { title: 'WSQ Leveraging AI to Enhance Service-Led Hospitality', img: '/img/ntuc.jpeg', link: 'https://www.ntuclearninghub.com/en-gb/-/course/wsq-leveraging-ai-to-enhance-service-led-hospitality', role: 'Lead Curriculum Developer · NTUC LearningHub', desc: 'Syllabus and modules for a 16-hour funded AI curriculum on end-to-end guest journey optimization — including exams that explicitly allow devices, internet, and AI tools.' },
  { title: 'Applied AI Teacher Training — Genza', img: '/img/genza.jpeg', role: 'Curriculum Developer & AI Trainer', desc: 'Modules and training connecting AI fundamentals with the everyday needs of teachers, adapted to their specific tasks.' },
  { title: 'AI for Sales & Data Analytics — Adira Finance', img: '/img/adira.jpeg', role: 'AI Curriculum Developer', desc: 'AI learning materials for sales workflows and data analysis, pairing n8n automation with Copilot-assisted analysis.' },
  { title: 'Applied AI for Public Administration — Kemendagri', img: '/img/kemendagri-makassar.jpeg', role: 'Curriculum Developer & AI Trainer', desc: 'Applied AI training tailored to Kemendagri staff responsibilities, in Makassar and Jakarta.' },
  { title: 'Hands-On Robotics with Digital Twins & C++', img: '/img/robotic.jpeg', role: 'Robotics Learner', desc: 'Hands-on robotics learning with digital twins and C++: writing and running code, then watching how it moves the machine.' },
  { title: 'AI Finance Curriculum & Data Engineering — Anteraja', img: '/img/anteraja.jpeg', role: 'Curriculum Developer & Data Engineering Trainer', desc: 'Applied AI materials using n8n for finance workflows, plus data engineering training for learners preparing for an Anteraja internship.' },
  { title: 'n8n Workflow Automation Curriculum & Training', img: '/img/automation.jpeg', role: 'Curriculum Developer & Automation Trainer', desc: 'n8n from fundamentals and nodes to chatbot, dashboard reporting, Gmail, and lead-management workflows.' },
  { title: 'Computational Thinking & Applied AI — Saint John', img: '/img/saint-john.jpeg', role: 'Curriculum Developer & AI Trainer', desc: 'Computational thinking, prompting techniques, and applied AI for Saint John teachers, aimed at repetitive everyday work.' },
  { title: 'Project-Based Programming & Game Development Training', img: '/img/1.png', role: 'Part-Time IT Trainer · Coding Studio', desc: 'Programming and game development for learners aged 6–18 using project-based methods, contributing to an 85% improvement in student understanding.' },
]

export const organisations = [
  {
    title: 'Head of the Communication and Information Division',
    employer: 'BEM FT UCA',
    img: '/img/3.png',
    desc: 'Led a 20-person team in organizational communications and social media management, increasing engagement by 40% through digital campaigns. Designed 20+ digital contents with Canva, Figma, CapCut, and Photoshop, managed the distribution schedule, and grew social media reach to 5,000+ views in 6 months.',
  },
  {
    title: 'Wardah Community Hub',
    employer: 'Novoclub by ParagonCorp · Marketing & Analytics Intern',
    img: '/img/4.png',
    desc: 'Analytics-based market research and digital marketing strategies for the Paragon brand, plus a self-development bootcamp on time management, energy, and personal branding. Increased digital engagement by 30% through designed online campaigns.',
  },
]

export const certificates = [
  ['SENIKO — Presenter', '/img/sertif/presenter.jpeg'],
  ['SENIKO — Author', '/img/sertif/penulis.jpeg'],
  ['GOVOKASI', '/img/sertif/govokasi.jpeg'],
  ['NOVOCLUB', '/img/sertif/novo.jpeg'],
  ['Dicoding — Android', '/img/sertif/android.jpeg'],
  ['Dicoding — Compose', '/img/sertif/compose.jpeg'],
  ['Dicoding — Fundamental', '/img/sertif/fundamental.jpeg'],
  ['Dicoding — Kotlin', '/img/sertif/kotlin.jpeg'],
  ['Dicoding — SOLID', '/img/sertif/solid.jpeg'],
  ['Dicoding — UX', '/img/sertif/ux.jpeg'],
  ['ToT Kemendikdas', '/img/sertif/kem.png'],
  ['Facilitator — Serang 1', '/img/sertif/fasser1.jpg'],
  ['Facilitator — Serang 2', '/img/sertif/fasser2.jpg'],
  ['Facilitator — Serang 3', '/img/sertif/fasser3.jpg'],
  ['Facilitator — West Jakarta', '/img/sertif/jakbar.jpg'],
  ['Facilitator — Bekasi', '/img/sertif/bek.jpg'],
]
