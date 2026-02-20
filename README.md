# Portfolio - Desenvolvedor de Software

Portfolio profissional construído com React, TypeScript e Tailwind CSS. Arquitetura baseada em dados JSON estáticos para fácil atualização de conteúdo.

![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)

## Tecnologias

- **React 18+** — Biblioteca UI
- **TypeScript** — Tipagem estática
- **Vite** — Build tool e dev server
- **React Router DOM** — Navegação SPA
- **Tailwind CSS** — Estilização utility-first

## Funcionalidades

- Design moderno e responsivo (mobile-first)
- Navegação SPA com React Router
- Dados gerenciados via arquivos JSON
- Filtro de projetos por tecnologia
- SEO otimizado com meta tags
- Acessibilidade (HTML semântico, aria-labels)
- Animações sutis com CSS
- Performance otimizada (lazy loading de imagens)

## Como Rodar Localmente

```bash
# Clonar o repositório
git clone https://github.com/seuusuario/portfolio.git
cd portfolio

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## Como Atualizar Conteúdo

Todo o conteúdo do portfolio é gerenciado através de arquivos JSON em `src/data/`:

| Arquivo | Conteúdo |
|---------|----------|
| `profile.json` | Nome, bio, links, avatar |
| `skills.json` | Linguagens, frameworks, ferramentas, bancos de dados |
| `projects.json` | Projetos com descrição, tecnologias e links |
| `education.json` | Formação acadêmica e certificações |
| `experience.json` | Experiência profissional e conquistas |

Para atualizar o conteúdo, basta editar o arquivo JSON correspondente. As alterações serão refletidas automaticamente.

### Adicionar Imagens

Coloque suas imagens na pasta `public/images/`:
- Avatar: `public/images/avatar.jpg`
- Projetos: `public/images/projects/nome-do-projeto.jpg`

## Estrutura do Projeto

```
portfolio/
├── src/
│   ├── components/     # Componentes reutilizáveis
│   ├── pages/          # Páginas da aplicação
│   ├── data/           # Arquivos JSON com conteúdo
│   ├── lib/            # Funções utilitárias
│   ├── types/          # Interfaces TypeScript
│   ├── App.tsx         # Componente raiz com rotas
│   ├── main.tsx        # Entry point
│   └── index.css       # Estilos globais + Tailwind
├── public/
│   └── images/         # Imagens estáticas
├── index.html          # HTML base com meta tags SEO
├── vite.config.ts      # Configuração do Vite
├── tailwind.config.js  # Configuração do Tailwind
└── tsconfig.app.json   # Configuração do TypeScript
```

## Deploy

### Vercel

1. Faça push do código para o GitHub
2. Importe o projeto na [Vercel](https://vercel.com)
3. O framework será detectado automaticamente
4. Clique em "Deploy"

### Netlify

1. Faça push do código para o GitHub
2. Importe o projeto na [Netlify](https://netlify.com)
3. Configure:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Clique em "Deploy"

## Licença

MIT
