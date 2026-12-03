// All site content lives here. Source: Tahsin's CV.
export const profile = {
  name: 'Tahsin Islam Rakin',
  role: 'Aspiring Backend Developer',
  location: 'Chittagong, Bangladesh',
  email: 'rakin6262@gmail.com',
  phone: '01878220692',
  phoneHref: 'tel:+8801878220692',
  github: 'https://github.com/Rawwkin',
  linkedin: 'https://www.linkedin.com/in/tahsinrakin',
  resume: './Tahsin_Rakin_Resume.pdf',
  summary:
    'I’m an aspiring backend developer with a basic understanding of web development and a strong willingness to learn. I enjoy exploring new technologies, solving problems, and improving my skills by building practical projects.',
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export const skillGroups = [
  { title: 'Languages', items: ['C', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'] },
  { title: 'Web / Backend', items: ['Node.js', 'Express.js', 'React', 'Next.js', 'Prisma ORM', 'Authentication'] },
  { title: 'Databases', items: ['PostgreSQL'] },
  { title: 'Tools / Platforms', items: ['Git', 'GitHub', 'Postman'] },
]

export const learning = ['Next.js', 'Backend Architecture', 'Docker', 'DevOps', 'Go', 'AI Engineering']

export const projects = [
  {
    name: 'MediDispatch',
    subtitle: 'Emergency Ambulance Dispatch System',
    tags: ['TypeScript', 'Express.js', 'Prisma', 'PostgreSQL', 'Stripe'],
    points: [
      'Built role-based backend for callers, dispatchers, and admins with JWT auth.',
      'Implemented emergency requests, ambulance/driver/hospital management, dispatch workflow, and Stripe payments.',
      'Developed REST endpoints for dispatch assignment and request status transitions.',
    ],
  },
  {
    name: 'GearUp',
    subtitle: 'Rental Platform Backend',
    tags: ['TypeScript', 'Express.js', 'Prisma', 'PostgreSQL', 'Stripe/SSLCommerz'],
    points: [
      'Built role-based backend functionality for customers, providers, and administrators.',
      'Implemented gear/category management, rental orders, reviews, payments, and provider order workflows.',
      'Developed REST endpoints for provider gear management and rental-order status transitions.',
    ],
  },
  {
    name: 'Press Platform',
    subtitle: 'Backend',
    tags: ['TypeScript', 'Express.js', 'Prisma', 'PostgreSQL'],
    points: [
      'Developed backend APIs for users, posts, comments, authentication, roles, and subscription-related functionality.',
      'Practiced cookie/Bearer authentication, database modeling, Prisma ORM, and API testing with Postman.',
    ],
  },
]

export const thesis = {
  title: 'Vessel-Aware Dual-Branch Network for Multi-Class Eye Disease Classification',
  description:
    'Developed and evaluated VesXNet, a dual-branch CNN integrating fundus image and retinal vessel features for 9-class ocular disease classification, with cross-validation, ablation, reproducibility, and interpretability analysis.',
}

export const education = {
  degree: 'BSc in Computer Science & Engineering',
  school: 'International Islamic University Chittagong',
}

// The CV gives no dates, so entries are labelled by type.
export const journey = [
  {
    label: 'Currently Learning',
    title: 'Backend Architecture, DevOps & AI Engineering',
    text: 'Expanding my skills in Next.js, backend architecture, Docker, DevOps, Go and AI engineering.',
    tags: learning,
  },
  {
    label: 'Projects',
    title: 'Backend Development Practice',
    text: 'Built MediDispatch, GearUp and a Press Platform backend, practising role-based access, authentication, database modeling and API testing.',
    tags: ['TypeScript', 'Express.js', 'Prisma', 'PostgreSQL', 'Postman'],
  },
  {
    label: 'Thesis',
    title: 'Research in Eye Disease Classification',
    text: 'Developed and evaluated VesXNet, a dual-branch CNN for 9-class ocular disease classification.',
    tags: [],
  },
  {
    label: 'Education',
    title: education.degree,
    text: education.school,
    tags: [],
  },
]
