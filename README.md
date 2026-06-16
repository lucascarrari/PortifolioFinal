# Portfólio Profissional - Lucas Carrari

Projeto Angular standalone para o portfólio profissional de Lucas Carrari, com arquitetura escalável, dados centralizados e visual moderno em tema escuro.

## Stack

- Angular 19+
- TypeScript
- SCSS
- Componentes standalone
- Angular Signals
- SEO com Title e Meta services
- Estrutura preparada para crescimento futuro

## Como Executar

```bash
npm install
npm start
```

A aplicação ficará disponível em:

```text
http://localhost:4200
```

Para gerar build de produção:

```bash
npm run build
```

## Estrutura

```text
src/app
├── components
├── core
├── data
├── features
├── layouts
├── models
├── services
└── shared
```

## Manutenção de Conteúdo

Toda informação exibida pela interface fica centralizada em:

- `src/app/data/profile.data.ts`
- `src/app/data/projects.data.ts`
- `src/app/data/skills.data.ts`
- `src/app/data/experience.data.ts`
- `src/app/data/education.data.ts`
- `src/app/data/certifications.data.ts`
- `src/app/data/social-links.data.ts`

Para adicionar um projeto, atualize `projects.data.ts`. Para alterar links sociais, atualize `social-links.data.ts`. Para substituir a foto de perfil, troque o arquivo em `public/assets/images/lucas-carrari-profile.jpeg` e ajuste o caminho em `profile.data.ts` se necessário.

## Evolução Planejada

A estrutura já está preparada para receber:

- Blog técnico
- Área de artigos
- Dashboard administrativo
- Integração com GitHub API
- Integração com LinkedIn API
- Sistema de temas Dark/Light
- Internacionalização PT-BR / EN-US
- Backend próprio
- CMS
- Analytics
- Área de estudos
- Área de certificados

## Observações

O PDF em `public/assets/documents/lucas-carrari-curriculo.pdf` é um placeholder e deve ser substituído pelo currículo oficial.
