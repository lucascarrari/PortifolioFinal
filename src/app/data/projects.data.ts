import { Project } from '@models/portfolio.models';

export const PROJECTS: Project[] = [
  {
    id: 'taskflow-pro',
    title: 'TaskFlow Pro',
    description:
      'Aplicação Angular para gestão de tarefas, com organização visual, componentização, TypeScript, SCSS e arquitetura preparada para evolução de funcionalidades.',
    image: '/assets/projects/taskflow-pro.png',
    imageAlt: 'Dashboard real do projeto TaskFlow Pro',
    technologies: ['Angular', 'TypeScript', 'SCSS', 'HTML'],
    githubUrl: 'https://github.com/lucascarrari/taskflow-pro',
    featured: true,
    category: 'Produtividade',
    date: '2026'
  },
  {
    id: 'wedding-manager',
    title: 'Wedding Manager',
    description:
      'Sistema Django para organização de casamento, com painel dos noivos, RSVP online, controle financeiro, gestão de convidados e convites via WhatsApp.',
    image: '/assets/projects/wedding-manager.svg',
    imageAlt: 'Interface ilustrativa do projeto Wedding Manager',
    technologies: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/lucascarrari/wedding-manager',
    featured: true,
    category: 'Full-stack',
    date: '2026'
  },
  {
    id: 'ale-carrari-ecommerce',
    title: 'Ale Carrari E-commerce',
    description:
      'Frontend de e-commerce para bolsas e acessórios de luxo, com catálogo dinâmico, busca, filtros, detalhes de produto, carrinho e fluxo de checkout.',
    image: '/assets/projects/ale-carrari-ecommerce.png',
    imageAlt: 'Home real do e-commerce Ale Carrari',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/lucascarrari/Ecomm',
    featured: true,
    category: 'E-commerce',
    date: '2025'
  },
  {
    id: 'detona-ralph',
    title: 'Detona Ralph',
    description:
      'Jogo web estilo Whac-A-Mole com lógica de pontuação, tempo, vidas e interação em JavaScript, explorando manipulação de DOM e eventos.',
    image: '/assets/projects/detona-ralph.svg',
    imageAlt: 'Interface ilustrativa do jogo Detona Ralph',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/lucascarrari/detonaRalph',
    featured: false,
    category: 'Game',
    date: '2025'
  },
  {
    id: 'super-trunfo',
    title: 'Super Trunfo',
    description:
      'Jogo de cartas inspirado no universo do Chaves, desenvolvido com JavaScript, HTML e CSS, com foco em lógica de comparação e interação no navegador.',
    image: '/assets/projects/super-trunfo.png',
    imageAlt: 'Tela real de partida do jogo Super Trunfo',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/lucascarrari/super_trunfo',
    featured: false,
    category: 'Game',
    date: '2024'
  },
  {
    id: 'banda-zeo',
    title: 'Banda ZEO',
    description:
      'Site institucional para banda, com páginas de apresentação, contato e estrutura visual responsiva usando HTML, CSS e JavaScript.',
    image: '/assets/projects/banda-zeo.png',
    imageAlt: 'Home real do site Banda ZEO',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/lucascarrari/banda__zeo',
    featured: false,
    category: 'Site institucional',
    date: '2024'
  }
];
