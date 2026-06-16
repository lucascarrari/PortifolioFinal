import { SkillGroup } from '@models/portfolio.models';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend',
    description: 'Construção de interfaces responsivas, acessíveis e orientadas a componentes.',
    icon: 'FE',
    skills: [
      { name: 'Angular', level: 88, category: 'Frontend' },
      { name: 'TypeScript', level: 86, category: 'Frontend' },
      { name: 'JavaScript', level: 84, category: 'Frontend' },
      { name: 'HTML5', level: 92, category: 'Frontend' },
      { name: 'CSS3', level: 90, category: 'Frontend' },
      { name: 'SCSS', level: 86, category: 'Frontend' },
      { name: 'Bootstrap', level: 82, category: 'Frontend' },
      { name: 'APIs REST', level: 80, category: 'Frontend' }
    ]
  },
  {
    title: 'Backend',
    description: 'Base para automações, integrações e lógica de apoio a sistemas internos.',
    icon: 'BE',
    skills: [
      { name: 'Python', level: 78, category: 'Backend' },
      { name: 'Java', level: 68, category: 'Backend' },
      { name: 'Spring Boot', level: 64, category: 'Backend' },
      { name: 'MVC', level: 72, category: 'Backend' }
    ]
  },
  {
    title: 'Banco de Dados',
    description: 'Modelagem, consultas e apoio a soluções corporativas baseadas em dados.',
    icon: 'DB',
    skills: [
      { name: 'SQL', level: 76, category: 'Banco de Dados' },
      { name: 'MySQL', level: 72, category: 'Banco de Dados' }
    ]
  },
  {
    title: 'Ferramentas',
    description: 'Fluxo de versionamento, colaboração e manutenção de projetos.',
    icon: 'TL',
    skills: [
      { name: 'Git', level: 84, category: 'Ferramentas' },
      { name: 'GitHub', level: 82, category: 'Ferramentas' }
    ]
  },
  {
    title: 'Infraestrutura',
    description: 'Vivência com suporte técnico, redes, ativos e ambientes corporativos.',
    icon: 'IT',
    skills: [
      { name: 'Redes', level: 74, category: 'Infraestrutura' },
      { name: 'Linux', level: 70, category: 'Infraestrutura' },
      { name: 'Redes de Computadores', level: 74, category: 'Infraestrutura' },
      { name: 'Suporte técnico', level: 82, category: 'Infraestrutura' },
      { name: 'Ativos de rede', level: 76, category: 'Infraestrutura' }
    ]
  }
];
