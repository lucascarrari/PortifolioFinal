import { Experience } from '@models/portfolio.models';

export const EXPERIENCES: Experience[] = [
  {
    company: 'Atuação Autônoma',
    role: 'Desenvolvedor Frontend',
    period: '2024 - Atual',
    location: 'Remoto',
    description:
      'Desenvolvimento de aplicações frontend com foco em interfaces responsivas, componentização, organização de código e integração com APIs REST.',
    activities: [
      'Desenvolvimento de aplicações frontend',
      'Criação de interfaces responsivas',
      'Componentização de telas e fluxos',
      'Integração com APIs REST',
      'Organização e manutenção de código',
      'Versionamento com Git e GitHub'
    ],
    technologies: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Bootstrap', 'APIs REST', 'Git', 'GitHub']
  },
  {
    company: 'Tribunal de Contas do Estado do Rio de Janeiro (TCE-RJ)',
    role: 'Estagiário de TI',
    period: '2022 - 2024',
    location: 'Rio de Janeiro, RJ',
    description:
      'Atuação na Coordenadoria de Infraestrutura e Suporte, realizando atendimento aos usuários, apoio na gestão de redes, infraestrutura de TI e desenvolvimento de sistema interno.',
    activities: [
      'Atendimento a usuários',
      'Suporte técnico',
      'Infraestrutura',
      'Redes',
      'Gestão de redes e infraestrutura de TI',
      'Desenvolvimento de sistema interno',
      'Gerenciamento de ativos de rede',
      'Catálogo de switches e hosts',
      'Manutenção de solução com arquitetura MVC'
    ],
    technologies: ['Python', 'SQL', 'MVC', 'Bootstrap']
  }
];
