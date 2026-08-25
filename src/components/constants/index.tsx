/**
 * @copyright 2025 David Alves
 * @license Apache-2.0
 */

/**
 * Types
 */
import type {
  ExperienceType,
  LinksType,
  ProjectType,
  ServiceType,
  ToolsType,
} from '@/types';

/**
 * Assets
 */
import {
  Bot,
  BrainCircuit,
  Briefcase,
  Code2,
  Github,
  FileText,
  GitBranch,
  Home,
  Instagram,
  Languages,
  Mail,
  Palette,
  Plug,
  Settings,
  User,
  Workflow,
} from 'lucide-react';

const navLinks: LinksType[] = [
  { label: 'Informações', link: '#hero', icon: Home },
  {
    label: 'Projetos',
    link: '#projects',
    icon: Briefcase,
  },
  { label: 'Sobre mim', link: '#about', icon: User },
  {
    label: 'Serviços',
    link: '#services',
    icon: Settings,
  },
  { label: 'Experiências', link: '#resume', icon: FileText },
  { label: 'Contato', link: '#contact', icon: Mail },
];

const socialLinks: LinksType[] = [
  // {
  //   icon: Linkedin,
  //   label: 'Linkedin',
  //   link: 'https://www.linkedin.com/in/david-alvesads/',
  // },
  {
    icon: Instagram,
    label: 'Instagram',
    link: 'https://www.instagram.com/deivaow/?hl=pt-br',
  },
  {
    icon: Github,
    label: 'Github',
    link: 'https://github.com/davidonedev',
  },
];

const projectsData: ProjectType[] = [
  {
    imgSrc: '/images/estetica-capa.jpg',
    title: 'Full stack music app',
    tags: [
  { label: 'Figma', href: 'https://www.figma.com/proto/5zEj2MVURh7bBBwokxDQ5D/Portf%C3%B3lio---Projetos?page-id=2188%3A3232&node-id=2478-9968&viewport=-473%2C284%2C0.25&t=eJSH0531Pc6Uk5yl-1&scaling=min-zoom&content-scaling=fixed' },

],
    projectLink: 'https://musify-5al0.onrender.com/',
  },
  {
    imgSrc: '/images/capa-vision.jpg',
    title: 'Full stack music app',
    tags: [
  { label: 'Figma', href: 'https://www.figma.com/proto/5zEj2MVURh7bBBwokxDQ5D/Portf%C3%B3lio---Projetos?page-id=2523%3A12646&node-id=2523-20320&viewport=169%2C-42%2C0.04&t=O9JBxXbT0AlmpfXO-1&scaling=min-zoom&content-scaling=fixed' },
],
    projectLink: 'https://musify-5al0.onrender.com/',
  },
  {
    imgSrc: '/images/monoburguer.png',
    title: 'Full stack music app',
    tags: [
  { label: 'Figma', href: 'https://www.figma.com/proto/5zEj2MVURh7bBBwokxDQ5D/Portf%C3%B3lio---Projetos?page-id=2264%3A7849&node-id=2494-10189&viewport=212%2C-179%2C0.17&t=0XSKxeSaLjtzFJqA-1&scaling=min-zoom&content-scaling=fixed' },
],
    projectLink: 'https://musify-5al0.onrender.com/',
  },
  {
    imgSrc: '/images/driveb.jpg',
    title: 'Full stack music app',
    tags: [
/*   { label: 'Figma', href: '' }, */
  { label: 'Website', href: 'https://driveb.com.br/' },
],
    projectLink: 'https://musify-5al0.onrender.com/',
  },
];

const education: ExperienceType[] = [
  {
    year: '06/2023 – 12/2025',
    title: 'Análise e Desenvolvimento de Sistemas',
    institute: 'Centro Universitário UniMetrocamp Wyden',
    desc: '',
  },
  {
    year: '2024 – 2025',
    title: 'Cursos Online',
    institute: 'Alura',
    desc: 'Formação Figma / Formação Design System / Tailwind CSS / React / Javascript / Git e GitHub entre outros.',
  },
];

const experience: ExperienceType[] = [
  // {
  //   year: '06/2024 – 01/12/2025',
  //   title: 'UX Designer & Frontend Developer',
  //   institute: 'Bosch Brasil',
  //   desc: 'Atuando na criação e evolução de interfaces modernas, acessíveis e centradas no usuário. Experiência com Design Systems, prototipação de baixa e alta fidelidade no Figma, reutilização de componentes, manutenção de sistemas e colaboração via Azure, sempre alinhando design, usabilidade e qualidade técnica.',
  // },

];

const tools: ToolsType[] = [
  {
    label: 'Figma',
    imgSrc: '/images/tools/figma.svg',
  },
  {
    label: 'Photoshop',
    imgSrc: '/images/tools/photoshop.svg',
  },
  {
    label: 'Tailwind CSS',
    imgSrc: '/images/tools/tailwindcss.svg',
  },
  {
    label: 'JavaScript',
    imgSrc: '/images/tools/javascript.svg',
  },
  {
    label: 'React',
    imgSrc: '/images/tools/react.svg',
  },
  {
    label: 'TypeScript',
    imgSrc: '/images/tools/type.svg',
  },
  {
    label: 'Azure',
    imgSrc: '/images/tools/azure.png',
  },
  {
    label: 'Git',
    imgSrc: '/images/tools/git.svg',
  },
];

const services: ServiceType[] = [
  {
    title: 'Integrações & APIs',
    desc: 'Experiência com integração de APIs REST, análise de endpoints, documentação e testes de requisições utilizando Swagger.',
    projects: '1 Ano de Experiência',
    icon: <Plug className='h-6 w-6 text-brand' />,
  },
  {
    title: 'CI/CD & Azure DevOps',
    desc: 'Experiência com pipelines de CI/CD, automação de builds, validações e entregas de aplicações utilizando Azure DevOps.',
    projects: '2 Anos e Meio de Experiência',
    icon: <Workflow className='h-6 w-6 text-brand' />,
  },
  {
    title: 'Git & Versionamento',
    desc: 'Experiência com Git para versionamento de código, criação de branches, commits, resolução de conflitos e Pull Requests.',
    projects: '2 Anos de Experiência',
    icon: <GitBranch className='h-6 w-6 text-brand' />,
  },
  {
    title: 'Inglês',
    desc: 'Inglês em nível básico/intermediário, atualmente em desenvolvimento contínuo por meio de aulas particulares e prática regular.',
    projects: '',
    icon: <Languages className='h-6 w-6 text-brand' />,
  },
  {
    title: 'Desenvolvimento de Sistemas',
    desc: 'Atuação no desenvolvimento de softwares desafiadores e soluções modernas, utilizando Inteligência Artificial como apoio na criação, evolução e otimização de aplicações, sempre buscando qualidade, eficiência e boas práticas de desenvolvimento.',
    projects: '2 Anos de Experiência',
    icon: <BrainCircuit className='h-6 w-6 text-brand' />,
  },
  {
    title: 'React, TypeScript & Tailwind CSS',
    desc: 'Experiência no desenvolvimento de aplicações web modernas e responsivas utilizando React, TypeScript e Tailwind CSS, com foco em componentização, organização do código, performance e boa experiência do usuário.',
    projects: '2 Anos de Experiência',
    icon: <Code2 className='h-6 w-6 text-brand' />,
  },
  {
    title: 'UI/UX & Design de Produto',
    desc: 'Conhecimento em UI/UX Design, experiência do usuário, identidade visual, Design Systems, prototipação, jornada do usuário e design de produto, aplicando conceitos visuais e funcionais para criar interfaces intuitivas e consistentes.',
    projects: '2 Anos de Experiência · Photoshop: 6 Anos de Experiência',
    icon: <Palette className='h-6 w-6 text-brand' />,
  },
  {
    title: 'IA & Automação de Processos',
    desc: 'Experiência na criação de automações e POC (Proof of Concept - Prova de Conceito) com Inteligência Artificial para projetos internos, buscando trazer novas ideias de projetos, reduzir tarefas manuais, melhorar processos e aumentar a eficiência das soluções desenvolvidas.',
    projects: '2 Anos de Experiência',
    icon: <Bot className='h-6 w-6 text-brand' />,
  },
];



export {
  socialLinks,
  projectsData,
  education,
  experience,
  tools,
  services,
  navLinks,
};