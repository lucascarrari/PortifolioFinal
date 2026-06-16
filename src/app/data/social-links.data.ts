import { SocialLink } from '@models/portfolio.models';

export const SOCIAL_LINKS: SocialLink[] = [
  {
    type: 'email',
    label: 'Email',
    value: 'lucascarrari@gmail.com',
    url: 'mailto:lucascarrari@gmail.com',
    iconPath: '/assets/icons/email.svg',
    iconAlt: 'Ícone de email'
  },
  {
    type: 'linkedin',
    label: 'LinkedIn',
    value: 'www.linkedin.com/in/lucas-carrari',
    url: 'https://www.linkedin.com/in/lucas-carrari',
    iconPath: '/assets/icons/linkedin.svg',
    iconAlt: 'Logo do LinkedIn'
  },
  {
    type: 'github',
    label: 'GitHub',
    value: 'github.com/lucascarrari',
    url: 'https://github.com/lucascarrari',
    iconPath: '/assets/icons/github.svg',
    iconAlt: 'Logo do GitHub'
  },
  {
    type: 'whatsapp',
    label: 'WhatsApp',
    value: '+55 (21) 96644-7903',
    url: 'https://wa.me/5521966447903',
    iconPath: '/assets/icons/whatsapp.svg',
    iconAlt: 'Logo do WhatsApp'
  }
];
