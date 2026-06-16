import { Profile } from '@models/portfolio.models';

export const PROFILE: Profile = {
  name: 'Lucas Carrari',
  role: 'Desenvolvedor Front-end',
  formation: 'Ciência da Computação',
  mainExperience: 'Desenvolvimento Frontend autônomo e estágio em TI no Tribunal de Contas do Estado do Rio de Janeiro (TCE-RJ)',
  location: 'Duque de Caxias, RJ',
  availability: 'Disponível para oportunidades em desenvolvimento front-end',
  summary:
    'Desenvolvedor Frontend formado em Ciência da Computação, com conhecimentos em Angular, TypeScript, JavaScript, HTML, CSS e desenvolvimento de interfaces responsivas. Possui experiência com Git/GitHub, consumo de APIs REST, projetos com boas práticas de organização de código e atuação anterior no TCE-RJ com suporte técnico, infraestrutura, redes e sistema interno em Python, SQL, Bootstrap e MVC.',
  profileImage: '/assets/images/lucas-carrari-profile.jpeg',
  resumeUrl: '/assets/documents/lucas-carrari-curriculo.pdf',
  navigation: [
    { label: 'Início', href: '#inicio', sectionId: 'inicio' },
    { label: 'Sobre', href: '#sobre', sectionId: 'sobre' },
    { label: 'Skills', href: '#skills', sectionId: 'skills' },
    { label: 'Projetos', href: '#projetos', sectionId: 'projetos' },
    { label: 'Experiência', href: '#experiencia', sectionId: 'experiencia' },
    { label: 'Formação', href: '#formacao', sectionId: 'formacao' },
    { label: 'Certificações', href: '#certificacoes', sectionId: 'certificacoes' },
    { label: 'Contato', href: '#contato', sectionId: 'contato' }
  ],
  navigationLabels: {
    primary: 'Navegação principal',
    open: 'Abrir menu de navegação',
    close: 'Fechar menu de navegação'
  },
  hero: {
    eyebrow: 'Portfólio profissional',
    title: 'Lucas Carrari',
    subtitle: 'Desenvolvedor Front-end',
    description:
      'Crio interfaces modernas, responsivas e integradas a APIs REST, conectando experiência de usuário, código limpo e visão prática de ambientes corporativos.',
    actions: [
      { label: 'Ver Projetos', href: '#projetos', variant: 'primary' },
      { label: 'Entrar em Contato', href: '#contato', variant: 'secondary' },
      { label: 'Baixar Currículo', href: '/assets/documents/lucas-carrari-curriculo.pdf', variant: 'ghost', download: true }
    ],
    highlights: ['Angular', 'TypeScript', 'APIs REST', 'Bootstrap', 'Python', 'Git'],
    cardTitle: 'Perfil técnico',
    cardItems: [
      'Frontend com Angular, TypeScript e APIs REST',
      'Vivência em suporte, infraestrutura e redes',
      'Experiência com sistemas internos, Bootstrap, Python e SQL'
    ]
  },
  sections: {
    about: {
      eyebrow: 'Perfil',
      title: 'Sobre Mim',
      description: 'Uma base técnica ampla aplicada à construção de produtos digitais consistentes.'
    },
    skills: {
      eyebrow: 'Competências',
      title: 'Skills',
      description: 'Proficiências organizadas por área para facilitar evolução e manutenção.'
    },
    projects: {
      eyebrow: 'Portfólio',
      title: 'Projetos',
      description: 'Projetos orientados por dados, com filtros por tecnologia e destaque configurável.'
    },
    experience: {
      eyebrow: 'Carreira',
      title: 'Experiência Profissional',
      description: 'Atuação em desenvolvimento frontend, suporte, infraestrutura, redes e sistemas internos.'
    },
    education: {
      eyebrow: 'Formação',
      title: 'Formação Acadêmica',
      description: 'Base acadêmica em computação aplicada ao desenvolvimento de software.'
    },
    certifications: {
      eyebrow: 'Aprendizado contínuo',
      title: 'Certificações',
      description: 'Cursos e formações complementares preparados para expansão contínua.'
    },
    technologies: {
      eyebrow: 'Stack',
      title: 'Tecnologias',
      description: 'Ferramentas e linguagens usadas no desenvolvimento de soluções web e corporativas.'
    },
    timeline: {
      eyebrow: 'Evolução',
      title: 'Timeline Profissional',
      description: 'Marcos profissionais e acadêmicos organizados para crescimento futuro.'
    },
    contact: {
      eyebrow: 'Contato',
      title: 'Vamos Conversar',
      description: 'Canais profissionais centralizados para oportunidades, projetos e networking.'
    }
  },
  about: {
    imageAlt: 'Foto profissional de Lucas Carrari',
    body: [
      'Sou um desenvolvedor frontend formado em Ciência da Computação, com experiência em Angular, TypeScript, JavaScript, HTML, CSS, Bootstrap e consumo de APIs REST.',
      'Atuei como desenvolvedor frontend autônomo e também em ambiente corporativo no TCE-RJ, com suporte técnico, infraestrutura, redes, gerenciamento de ativos e desenvolvimento de sistema interno.',
      'Meu foco é construir interfaces responsivas, claras, acessíveis e escaláveis, sempre com atenção à componentização, organização do código e evolução sustentável do projeto.'
    ],
    stats: [
      { value: '3+', label: 'Anos de experiência', description: 'Vivência em tecnologia da informação e desenvolvimento web.' },
      { value: '6+', label: 'Projetos realizados', description: 'Projetos acadêmicos, pessoais e soluções internas.' },
      { value: '15+', label: 'Tecnologias dominadas', description: 'Stack web, APIs, dados, versionamento e suporte corporativo.' }
    ]
  },
  projectLabels: {
    all: 'Todas',
    featured: 'Destaque',
    filters: 'Filtros de projetos',
    filterBy: 'Filtrar por tecnologia',
    github: 'GitHub',
    demo: 'Demo',
    empty: 'Nenhum projeto encontrado para o filtro selecionado.'
  },
  contactLabels: {
    channels: 'Canais de contato',
    futureFormTitle: 'Formulário preparado para evolução',
    futureFormDescription: 'A estrutura já está pronta para receber validação, integração com backend, CRM ou automações futuras.'
  },
  technologies: [
    { name: 'Angular', icon: 'A', category: 'Frontend', accent: '#dd3f5c' },
    { name: 'TypeScript', icon: 'TS', category: 'Linguagem', accent: '#4aa3ff' },
    { name: 'JavaScript', icon: 'JS', category: 'Linguagem', accent: '#f3c74f' },
    { name: 'HTML', icon: 'H5', category: 'Frontend', accent: '#ff8f70' },
    { name: 'CSS', icon: 'C3', category: 'Frontend', accent: '#74d8ff' },
    { name: 'SCSS', icon: 'SC', category: 'Frontend', accent: '#f17bb3' },
    { name: 'Bootstrap', icon: 'B', category: 'Frontend', accent: '#9b7cff' },
    { name: 'APIs REST', icon: 'API', category: 'Integração', accent: '#37f0a0' },
    { name: 'Python', icon: 'PY', category: 'Backend', accent: '#63d297' },
    { name: 'Java', icon: 'JV', category: 'Backend', accent: '#ff8f70' },
    { name: 'Spring Boot', icon: 'SB', category: 'Backend', accent: '#8bd66f' },
    { name: 'SQL', icon: 'DB', category: 'Dados', accent: '#f6c66a' },
    { name: 'MySQL', icon: 'MY', category: 'Dados', accent: '#74d8ff' },
    { name: 'Linux', icon: 'LX', category: 'Infraestrutura', accent: '#e5edf5' },
    { name: 'Redes', icon: 'NW', category: 'Infraestrutura', accent: '#f17bb3' },
    { name: 'Git', icon: 'G', category: 'Ferramentas', accent: '#ff715b' },
    { name: 'GitHub', icon: 'GH', category: 'Ferramentas', accent: '#e5edf5' }
  ],
  timeline: [
    {
      title: 'Ciência da Computação',
      subtitle: 'Universidade Estácio de Sá',
      period: '2020 - 2024',
      description: 'Formação acadêmica com base em programação, engenharia de software, banco de dados e fundamentos de computação.',
      tags: ['Algoritmos', 'Banco de Dados', 'Engenharia de Software']
    },
    {
      title: 'Desenvolvedor Frontend',
      subtitle: 'Atuação Autônoma',
      period: '2024 - Atual',
      description: 'Desenvolvimento de aplicações frontend com Angular, TypeScript, HTML, CSS, Bootstrap, componentização e integração com APIs REST.',
      tags: ['Angular', 'TypeScript', 'APIs REST']
    },
    {
      title: 'Tecnologia da Informação',
      subtitle: 'Tribunal de Contas do Estado do Rio de Janeiro',
      period: '2022 - 2024',
      description: 'Atuação na Coordenadoria de Infraestrutura e Suporte, com atendimento a usuários, redes, infraestrutura e sistema interno para gerenciamento de ativos.',
      tags: ['Suporte', 'Infraestrutura', 'Python']
    },
    {
      title: 'Portfólio Profissional',
      subtitle: 'Evolução contínua',
      period: 'Atual',
      description: 'Consolidação de projetos, certificações e experiências em uma plataforma preparada para novas integrações.',
      tags: ['Angular', 'Dados centralizados', 'Escalabilidade']
    }
  ],
  footer: {
    copyright: '© Lucas Carrari',
    backToTopLabel: 'Voltar ao topo'
  },
  seo: {
    title: 'Lucas Carrari | Desenvolvedor Front-end',
    description:
      'Portfólio profissional de Lucas Carrari, Desenvolvedor Frontend formado em Ciência da Computação, com experiência em Angular, TypeScript, APIs REST, suporte técnico e soluções corporativas.',
    image: '/assets/images/lucas-carrari-profile.jpeg',
    url: 'https://lucascarrari.dev'
  }
};
