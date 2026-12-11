# Portfólio — Paulo Henrique Belarmino

Portfólio pessoal desenvolvido para apresentar meus projetos, habilidades e experiências como Desenvolvedor Full Stack.

🔗 **Site no ar:** https://portifolio-pag.vercel.app

## Sobre o projeto

Portfólio construído com **Next.js 16, React 19, TypeScript e Tailwind CSS 4**, com tema escuro, animações de revelação ao rolar a página e seções de Sobre, Skills, Projetos e Experiência. O conteúdo do site (projetos, experiências e habilidades) fica centralizado em `lib/data.ts`.

### Seções

- **Hero** — apresentação e foto de perfil
- **Sobre Mim** — resumo profissional e estatísticas
- **Skills** — tecnologias organizadas por categoria
- **Projetos** — cards com descrição, tecnologias, status, demo e código
- **Experiência** — linha do tempo profissional

## Tecnologias utilizadas

- **Next.js 16** — framework React com App Router
- **React 19** — componentes e interface
- **TypeScript** — tipagem estática
- **Tailwind CSS 4** — estilização
- **react-icons** — ícones
- **Vercel** — deploy e hospedagem
- **Git / GitHub** — controle de versão

## Estrutura do projeto

```
Portifolio/
├── app/                  # App Router (layout, página inicial, estilos globais)
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/           # Componentes das seções do site
├── lib/
│   └── data.ts           # Conteúdo do site: projetos, experiências, skills
├── public/               # Arquivos estáticos (foto de perfil, logos dos projetos)
├── next.config.mjs
├── package.json
└── README.md
```

## Como executar

### Pré-requisitos

- Node.js 18+ e npm

### Instalação

```bash
git clone https://github.com/Phcode007/Portifolio.git
cd Portifolio
npm install
npm run dev
```

Abra http://localhost:3000 no navegador.

### Build de produção

```bash
npm run build
npm start
```

## Autor

**Paulo Henrique Belarmino Santos**

- LinkedIn: [paulo-henrique-belarmino-ads](https://www.linkedin.com/in/paulo-henrique-belarmino-ads)
- GitHub: [@Phcode007](https://github.com/Phcode007)
- Portfólio: [portifolio-pag.vercel.app](https://portifolio-pag.vercel.app)
