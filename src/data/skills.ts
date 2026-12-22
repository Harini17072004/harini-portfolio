import type { SkillGroup } from '../types/content'

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: [
      { id: 'python', name: 'Python', category: 'Languages', kind: 'technology', aliases: ['python'] },
      { id: 'sql', name: 'SQL', category: 'Languages', kind: 'technology', aliases: ['sql'] },
    ],
  },
  {
    category: 'Web Development',
    items: [
      { id: 'html', name: 'HTML', category: 'Web Development', kind: 'technology', aliases: ['html', 'html5'] },
      { id: 'css', name: 'CSS', category: 'Web Development', kind: 'technology', aliases: ['css', 'css3'] },
      { id: 'react', name: 'React', category: 'Web Development', kind: 'technology', aliases: ['react', 'reactjs', 'react.js'] },
    ],
  },
  {
    category: 'Backend & APIs',
    items: [
      { id: 'fastapi', name: 'FastAPI', category: 'Backend & APIs', kind: 'technology', aliases: ['fastapi', 'fast api'] },
      { id: 'rest-apis', name: 'REST APIs', category: 'Backend & APIs', kind: 'technology', aliases: ['rest apis', 'rest api', 'restful apis', 'restful api'] },
    ],
  },
  {
    category: 'Databases',
    items: [
      { id: 'mysql', name: 'MySQL', category: 'Databases', kind: 'technology', aliases: ['mysql'] },
    ],
  },
  {
    category: 'Data & Machine Learning',
    items: [
      { id: 'numpy', name: 'NumPy', category: 'Data & Machine Learning', kind: 'technology', aliases: ['numpy'] },
      { id: 'pandas', name: 'Pandas', category: 'Data & Machine Learning', kind: 'technology', aliases: ['pandas'] },
      { id: 'matplotlib', name: 'Matplotlib', category: 'Data & Machine Learning', kind: 'technology', aliases: ['matplotlib'] },
      {
        id: 'machine-learning-fundamentals',
        name: 'Machine Learning fundamentals',
        category: 'Data & Machine Learning',
        kind: 'concept',
        aliases: ['machine learning fundamentals', 'machine learning', 'ml fundamentals', 'ml'],
      },
      {
        id: 'deep-learning-fundamentals',
        name: 'Deep Learning fundamentals',
        category: 'Data & Machine Learning',
        kind: 'concept',
        aliases: ['deep learning fundamentals', 'deep learning', 'dl fundamentals', 'dl'],
      },
    ],
  },
  {
    category: 'AI & Tools',
    items: [
      {
        id: 'generative-ai-fundamentals',
        name: 'Generative AI fundamentals',
        category: 'AI & Tools',
        kind: 'concept',
        aliases: ['generative ai fundamentals', 'generative ai', 'genai'],
      },
      { id: 'git', name: 'Git', category: 'AI & Tools', kind: 'tool', aliases: ['git'] },
      { id: 'github', name: 'GitHub', category: 'AI & Tools', kind: 'platform', aliases: ['github'] },
      { id: 'excel', name: 'Excel', category: 'AI & Tools', kind: 'tool', aliases: ['excel', 'microsoft excel'] },
      { id: 'power-bi', name: 'Power BI', category: 'AI & Tools', kind: 'tool', aliases: ['power bi', 'powerbi'] },
    ],
  },
]

export const skills = skillGroups.flatMap((group) => group.items)
