import type { Profile } from '../types/content'

export const profile: Profile = {
  name: 'Harini Dasari',
  headline: 'Python & Full-Stack Developer | AI/ML Enthusiast',
  location: 'Hyderabad, Telangana, India',
  summary:
    'B.Tech CSE (Data Science) student building practical solutions with Python, web technologies, and machine learning.',
  about: [
    'I am Harini Dasari, a B.Tech Computer Science (Data Science) student at Princeton Institute of Engineering and Technology for Women, Hyderabad (CGPA: 8.26). I enjoy turning real problems into working software.',
    'My interests span Python development, full-stack web applications, and AI/ML. I have hands-on project experience building FastAPI backends, React interfaces, and machine-learning solutions, and I have explored open-source development through Swecha Telangana.',
    'I am looking for opportunities where I can contribute as a Python / Full-Stack / Software / AI-ML developer while continuing to learn and build impactful products.',
  ],
  email: 'dasariharini04@gmail.com',
  photo: {
    src: '/images/profile/harini-dasari.jpg',
    alt: 'Harini Dasari',
  },
  // Place your resume PDF at this path (public/resume/Harini_Dasari_Resume.pdf)
  resumeUrl: '/resume/Harini_Dasari_Resume.pdf',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Harini17072004', kind: 'github' },
    { label: 'GitLab', href: 'https://code.swecha.org/Dasari_Harini', kind: 'gitlab' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/harini-dasari2004', kind: 'linkedin' },
    { label: 'Email', href: 'mailto:dasariharini04@gmail.com', kind: 'email' },
  ],
}
