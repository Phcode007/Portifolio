import type { IconType } from "react-icons"
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiTypescript,
  SiNextdotjs,
  SiNodedotjs,
  SiNestjs,
  SiPostgresql,
  SiGit,
  SiJest,
  SiPostman,
  SiIntellijidea,
} from "react-icons/si"
import { VscVscode } from "react-icons/vsc"

export type Skill = {
  name: string
  Icon: IconType
  color: string
}

export type SkillCategory = {
  title: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", Icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
    ],
  },
  {
    title: "Frameworks / Libraries",
    skills: [
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF" },
    ],
  },
  {
    title: "Backend / DB",
    skills: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
      { name: "NestJS", Icon: SiNestjs, color: "#E0234E" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
    ],
  },
  {
    title: "Ferramentas",
    skills: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "Jest", Icon: SiJest, color: "#C21325" },
      { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
      { name: "IntelliJ IDEA", Icon: SiIntellijidea, color: "#FE2857" },
      { name: "VS Code", Icon: VscVscode, color: "#007ACC" },
    ],
  },
]

export type Project = {
  title: string
  logo: string
  description: string
  status: "Completo" | "Em Construção"
  tags: string[]
  demoLabel: string
  demoUrl: string
  codeUrl: string
}

export const projects: Project[] = [
  {
    title: "Instant Desk",
    logo: "/projects/instant-desk.svg",
    description:
      "Sistema de Help Desk SaaS com API REST em NestJS: abertura, categorização e priorização de tickets, comentários e anexos, autenticação JWT com perfis (USER, SUPPORT, ADMIN) e isolamento de dados por empresa (multi-tenancy). Documentação Swagger e testes e2e com Jest, em produção no Render.",
    status: "Completo",
    tags: ["NestJS", "TypeScript", "PostgreSQL", "JWT"],
    demoLabel: "Demo",
    demoUrl: "https://instant-desk.onrender.com",
    codeUrl: "https://github.com/Phcode007/instant_desk",
  },
  {
    title: "Blog Pessoal API",
    logo: "/projects/blog-pessoal.svg",
    description:
      "API REST para blog pessoal em NestJS: cadastro e login de usuários com JWT, CRUD de postagens e temas, documentação Swagger e testes com Jest.",
    status: "Completo",
    tags: ["NestJS", "TypeScript", "PostgreSQL", "JWT"],
    demoLabel: "Demo",
    demoUrl: "",
    codeUrl: "https://github.com/Phcode007/blogpessoal",
  },
  {
    title: "Wiki Books",
    logo: "/projects/wikibooks.png",
    description:
      "Plataforma de busca e catalogação de livros utilizando API externa. Sistema de favoritos e listagem dinâmica com filtros avançados.",
    status: "Completo",
    tags: ["React", "TypeScript", "API"],
    demoLabel: "Demo",
    demoUrl: "https://projeto-wiki-books-kld7.vercel.app/",
    codeUrl: "https://github.com/Phcode007/projeto-wiki-books",
  },
  {
    title: "Garoinha",
    logo: "/projects/garoinha.png",
    description:
      "App de previsão do tempo em tempo real. Interface intuitiva que exibe temperatura, condições climáticas e previsões detalhadas via API meteorológica.",
    status: "Completo",
    tags: ["HTML", "CSS", "JavaScript"],
    demoLabel: "Demo",
    demoUrl: "https://garoinha.vercel.app/",
    codeUrl: "https://github.com/Phcode007/garoinha",
  },
]

export type ExperienceItem = {
  date: string
  role: string
  company: string
}

export const experiences: ExperienceItem[] = [
  {
    date: "11/2024 — 06/2025",
    role: "Assistente Técnico de TI",
    company:
      "Avant Soluções (Franquia Linx) — Suporte técnico N1/N2 ao ERP Linx, triagem e investigação de incidentes, levantamento de requisitos, documentação técnica, manuais e base de conhecimento, treinamento de usuários e acompanhamento de chamados.",
  },
  {
    date: "05/2022 — 08/2023",
    role: "Assistente Administrativo (Jovem Aprendiz)",
    company:
      "Ambev — Operação de SAP, controle de documentos e relatórios, monitoramento de KPIs e suporte à logística de entregas e estoque.",
  },
]

export type EducationItem = {
  date: string
  title: string
  institution: string
  description: string
}

export const education: EducationItem[] = [
  {
    date: "10/2024",
    title: "Análise e Desenvolvimento de Sistemas",
    institution: "Unicesumar — Graduação",
    description:
      "Graduação em desenvolvimento de software: programação, banco de dados, engenharia de software e projetos.",
  },
  {
    date: "2025",
    title: "Bootcamp Full Stack — 400h",
    institution: "Generation Brasil",
    description:
      "Formação intensiva full stack com NestJS, TypeScript, PostgreSQL, JWT e Jest, aplicando arquitetura modular e princípios SOLID.",
  },
  {
    date: "07/2023",
    title: "Técnico em Eletrotécnica",
    institution: "IFS — Instituto Federal de Sergipe",
    description: "Formação técnica em eletrotécnica pelo Instituto Federal de Sergipe.",
  },
]

export const stats = [
  { number: "2", label: "Anos de Experiência" },
  { number: "4", label: "Projetos Concluídos" },
  { number: "14", label: "Tecnologias" },
]

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/Phcode007" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/paulo-henrique-belarmino-ads" },
  { name: "Instagram", url: "https://www.instagram.com/paulo.herq/" },
]
