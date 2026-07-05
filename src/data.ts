/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Service } from './types';

export const PERSONAL_INFO = {
  name: 'Marlon Almeida',
  role: 'Desenvolvedor Web',
  email: 'nit.marlon@gmail.com',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  twitter: 'https://twitter.com',
  telegram: 'https://telegram.org',
  instagram: 'https://instagram.com',
  whatsapp: 'https://wa.me/5521985808050?text=Ol%C3%A1!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar.',
  avatarUrl: '/src/assets/images/marlon_green_polo_1783211309658.jpg',
  location: 'Rio de Janeiro, Brasil',
  bio: 'Desenvolvedor Full-Stack apaixonado por criar experiências digitais de alta performance, interfaces refinadas e soluções web escaláveis de ponta a ponta.',
  aboutDetailed: [
    'Olá! Eu sou Marlon Almeida, um Desenvolvedor Web focado em criar soluções sofisticadas que conectam um design excepcional a um código limpo e performático. Com mais de 2 anos de experiência sólida no desenvolvimento de aplicações modernas, adoro resolver desafios de arquitetura e otimização de interfaces.',
    'Acredito que a tecnologia deve ser invisível e mágica para o usuário. Por isso, invisto tempo refinando cada animação, garantindo responsividade impecável e otimizando o carregamento ao extremo.',
    'Atuo principalmente com o ecossistema moderno do JavaScript/TypeScript: React, Node.js, Next.js, Express e Tailwind CSS. Minha paixão é criar softwares de alta qualidade que resolvem problemas reais e elevam o patamar digital das empresas.'
  ],
  stats: [
    { label: 'Anos de Experiência', value: '2+' },
    { label: 'Projetos Entregues', value: '24+' },
    { label: 'Clientes Satisfeitos', value: '15+' },
    { label: 'Tecnologias Dominadas', value: '12+' }
  ]
};

export const SERVICES: Service[] = [
  {
    id: 'web-design',
    title: 'Web Design',
    description: 'Criação de layouts modernos, intuitivos e focados na usabilidade, garantindo que sua marca se destaque com uma identidade visual forte, elegante e altamente funcional.',
    iconName: 'Layout',
    color: '#f97316' // Orange
  },
  {
    id: 'web-development',
    title: 'Desenvolvimento Web',
    description: 'Desenvolvimento de aplicações web completas, rápidas e seguras utilizando tecnologias modernas como React, TypeScript e Tailwind CSS, focadas na melhor performance.',
    iconName: 'Code',
    color: '#ea580c' // Darker Orange
  },
  {
    id: 'seo',
    title: 'SEO',
    description: 'Otimização avançada para mecanismos de busca (SEO) e velocidade de carregamento (Web Vitals), posicionando seu site no topo do Google para atrair tráfego orgânico.',
    iconName: 'Search',
    color: '#f97316'
  },
  {
    id: 'git-github',
    title: 'Git & GitHub',
    description: 'Versionamento de código profissional, organização ágil de repositórios, integração de fluxos CI/CD e colaboração colaborativa limpa e segura.',
    iconName: 'GitBranch',
    color: '#ea580c'
  },
  {
    id: 'responsivity',
    title: 'Responsividade',
    description: 'Desenvolvimento focado em Mobile-First, garantindo que a aplicação seja absolutamente impecável em smartphones, tablets, laptops e telas ultra-wide.',
    iconName: 'Smartphone',
    color: '#f97316'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'project-1',
    title: 'Portal de Agência Criativa',
    subtitle: 'Focado em Design & Identidade',
    description: 'Uma plataforma interativa para agências de publicidade exibirem seus portfólios com animações fluidas, efeitos de paralaxe e transições ultra-rápidas.',
    longDescription: 'Este projeto foi desenvolvido com foco total em estética e performance. Ele conta com carregamento inteligente de imagens (lazy loading), transições de página fluidas com motion/react e um sistema de gerenciamento de portfólio dinâmico. É uma vitrine digital desenhada para prender a atenção do usuário e converter visitas em contatos comerciais.',
    imageUrl: '/src/assets/images/project_design_dashboard_1782587753269.jpg',
    tags: ['React', 'Tailwind CSS', 'Motion', 'Vite'],
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Motion/react', 'Vite'],
    liveUrl: 'https://github.com',
    githubUrl: 'https://github.com',
    stats: [
      { label: 'Aumento de Conversão', value: '45%' },
      { label: 'Score no Lighthouse', value: '98/100' },
      { label: 'Tempo de Carregamento', value: '0.4s' }
    ]
  },
  {
    id: 'project-2',
    title: 'Painel CineStream',
    subtitle: 'Aplicação Web Cinematográfica',
    description: 'Uma interface cinematográfica espetacular para streaming, com controle de reprodução integrado, sistema de favoritos e analytics para criadores.',
    longDescription: 'O CineStream é uma plataforma de streaming e gerenciamento de conteúdo multimídia com uma interface rica em detalhes e totalmente imersiva. Conta com um player de vídeo personalizado, painel de análise de engajamento do usuário, visualizações com gráficos dinâmicos e sistema de busca ultra-rápida. Desenhado especialmente em uma paleta escura cinematográfica com efeitos de iluminação brilhantes (neon glow) que melhoram o foco do usuário.',
    imageUrl: '/src/assets/images/project_cinematic_web_1782587765410.jpg',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Recharts'],
    techStack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Recharts (D3)', 'Framer Motion', 'Node.js'],
    liveUrl: 'https://github.com',
    githubUrl: 'https://github.com',
    stats: [
      { label: 'Usuários Ativos', value: '12k+' },
      { label: 'Retenção Média', value: '82%' },
      { label: 'Taxa de Buffer', value: '0.1%' }
    ]
  },
  {
    id: 'project-3',
    title: 'Suíte SaaS Corporativa',
    subtitle: 'Painel Analytics Corporativo',
    description: 'Painel corporativo de alta performance focado na gestão financeira e controle de faturamento em tempo real para médias e grandes empresas.',
    longDescription: 'Um dashboard financeiro altamente analítico projetado para o mercado B2B corporativo. Ele unifica fontes de faturamento complexas, exibe gráficos de séries temporais de alta precisão, gerencia faturas recorrentes (SaaS) e permite exportar relatórios customizados em PDF e CSV. A experiência do usuário foi desenvolvida para apresentar grande densidade de dados com facilidade de navegação, usando menus inteligentes e filtros avançados.',
    imageUrl: '/src/assets/images/project_corporate_web_1782587779307.jpg',
    tags: ['React', 'D3.js', 'Express', 'TypeScript'],
    techStack: ['React 19', 'TypeScript', 'Express', 'D3.js', 'Tailwind CSS', 'PostgreSQL'],
    liveUrl: 'https://github.com',
    githubUrl: 'https://github.com',
    stats: [
      { label: 'Transações Processadas', value: 'R$ 2.4M' },
      { label: 'Redução de Tempo de Relatório', value: '75%' },
      { label: 'Uptime do Backend', value: '99.99%' }
    ]
  }
];
