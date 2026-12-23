// ─────────────────────────────────────────────────────────────
// All portfolio content lives here. Edit this file to update the site.
// Leave a URL as "" and its button shows "Coming soon" instead of a broken link.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Faheem ud Din',
  logo: 'FAHEEM',
  title: 'Frontend & Full Stack Web Developer',
  roles: ['Frontend Developer', 'React Developer', 'Full Stack Developer'],
  intro:
    "I'm a BS Computer Science student and passionate web developer who enjoys building modern, responsive, and user-friendly web applications using modern technologies.",
  email: 'faheemuddin0945@gmail.com',
  location: 'Peshawar, Pakistan',
  // Put your photo in /public (e.g. public/profile.jpg) and set: profileImage: '/profile.jpg'
  profileImage: '/profile.jpg',
  // Replace public/cv.html with your own PDF (e.g. public/Faheem-ud-Din-CV.pdf) and update this path.
  cvUrl: '/cv.html',
  // Small status badge on the hero card. Set to '' to hide it.
  availability: 'Open to opportunities',
}

export const socials = {
  github: 'https://github.com/faheem112109',
  linkedin: '', // add your LinkedIn URL, e.g. 'https://www.linkedin.com/in/your-handle'
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    "I'm a BS Computer Science student at Islamia College Peshawar, currently in my 7th semester. I'm passionate about web development, modern technologies and frontend development, and I enjoy turning ideas into useful digital solutions.",
    'I like building interfaces that feel fast, look clean and work well on every screen size. Alongside the frontend, I am growing my skills across the full stack, from REST APIs with Node.js and Express to working with databases.',
  ],
  highlights: [
    { icon: 'Lightbulb', title: 'Problem-solving mindset', text: 'I break problems into small steps and look for simple, practical solutions.' },
    { icon: 'BookOpen', title: 'Continuous learning', text: 'I keep learning new tools, frameworks and better ways of building for the web.' },
    { icon: 'MonitorSmartphone', title: 'Responsive development', text: 'Layouts that adapt smoothly to mobile, tablet and desktop screens.' },
    { icon: 'Code2', title: 'Clean, reusable code', text: 'Component-based structure that is easy to read, maintain and extend.' },
    { icon: 'Layers', title: 'Full stack interest', text: 'Exploring backends, APIs and databases to build complete applications.' },
  ],
}

export const skills = [
  { category: 'Frontend', icon: 'LayoutTemplate', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap'] },
  { category: 'Backend', icon: 'Server', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { category: 'Database', icon: 'Database', items: ['MongoDB', 'SQL'] },
  { category: 'Tools', icon: 'Wrench', items: ['Git', 'GitHub', 'VS Code', 'Postman'] },
]

export const projects = [
  {
    title: 'AI Vehicle Inspection and Damage Estimation Platform',
    description:
      'An AI-powered vehicle inspection platform designed to identify visible vehicle damage, assist with vehicle condition assessment, and provide structured inspection reports.',
    tech: ['React.js', 'Node.js', 'Express.js', 'Python', 'YOLO', 'OpenCV', 'MongoDB'],
    thumb: 'vehicle',
    featured: true,
    liveUrl: '', // add live demo URL
    githubUrl: '', // add repository URL
  },
  {
    title: 'To-Do Application',
    description: 'A responsive task management application that allows users to manage daily tasks.',
    tech: ['React.js', 'JavaScript', 'CSS'],
    thumb: 'todo',
    liveUrl: '',
    githubUrl: '',
  },
  {
    title: 'Calculator Application',
    description: 'A modern calculator with a clean interface and interactive functionality.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    thumb: 'calculator',
    liveUrl: '',
    githubUrl: '',
  },
]

export const experience = [
  {
    role: 'Web Developer',
    // Add company name and dates here when you have them, e.g. org: 'Company', period: '2025 – Present'
    org: '',
    period: '',
    description:
      'Practical experience in building responsive web interfaces and working with modern web development technologies.',
    points: [
      'Building responsive layouts with HTML, CSS, JavaScript and React.js',
      'Working with component-based UI and Tailwind CSS',
      'Connecting frontends to REST APIs built with Node.js and Express.js',
    ],
  },
]

export const education = [
  {
    degree: 'BS Computer Science',
    school: 'Islamia College Peshawar',
    period: '2023 – 2027',
    note: 'Currently studying in the 7th semester.',
    current: true,
  },
  {
    degree: 'Intermediate',
    school: 'HIST School and College, Hangu',
    period: '2021 – 2023',
    note: '',
  },
]

export const services = [
  { icon: 'MonitorSmartphone', title: 'Responsive Website Development', text: 'Websites that look and work great on phones, tablets and desktops.' },
  { icon: 'Palette', title: 'Frontend Development', text: 'Clean, accessible interfaces built with modern HTML, CSS and JavaScript.' },
  { icon: 'Atom', title: 'React.js Development', text: 'Reusable components and interactive single-page applications with React.' },
  { icon: 'Rocket', title: 'Landing Page Development', text: 'Focused, fast-loading landing pages that present your product clearly.' },
  { icon: 'Layers', title: 'Full Stack Web Development', text: 'Complete apps with React frontends, Node.js/Express APIs and databases.' },
  { icon: 'PenTool', title: 'Website UI Implementation', text: 'Turning Figma or design mockups into pixel-careful, responsive code.' },
]

// Contact form delivery: FormSubmit (https://formsubmit.co) forwards messages to the email above.
// The very first submission sends an "Activate Form" email to that address — click it once.
export const contactEndpoint = `https://formsubmit.co/ajax/${profile.email}`
