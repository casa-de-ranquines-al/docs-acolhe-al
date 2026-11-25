// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Acolhe.AL',
  tagline: 'Guia do usuário do sistema de acolhimento',
  favicon: 'img/logo.svg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: process.env.SITE_URL ?? 'https://casa-de-ranquines-al.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: process.env.BASE_URL ?? '/docs-acolhe-al/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'casa-de-ranquines-al',
  projectName: 'docs-acolhe-al',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  markdown: {
    mermaid: true,
    // future.v4 desliga comentários HTML; o roteiro usa <!-- truncate --> nos posts
    mdx1Compat: {comments: true},
  },
  themes: ['@docusaurus/theme-mermaid'],

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/casa-de-ranquines-al/docs-acolhe-al/tree/main/',
        },
        blog: {
          blogTitle: 'Novidades',
          blogDescription: 'O que mudou no Acolhe.AL e neste guia',
          blogSidebarTitle: 'Publicações recentes',
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/casa-de-ranquines-al/docs-acolhe-al/tree/main/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // imagem de pré-visualização ao compartilhar o link
      image: 'img/rotina-diaria/painel.png',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Acolhe.AL',
        logo: {
          alt: 'Logo do Acolhe.AL',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Guia do usuário',
          },
          {to: '/blog', label: 'Novidades', position: 'left'},
          {to: '/sobre', label: 'Sobre', position: 'left'},
          {
            href: 'https://github.com/casa-de-ranquines-al/docs-acolhe-al',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {label: 'Primeiros passos', to: '/docs/category/primeiros-passos'},
          {label: 'Perguntas frequentes', to: '/docs/ajuda/perguntas-frequentes'},
          {label: 'Glossário', to: '/docs/ajuda/glossario'},
          {
            label: 'GitHub',
            href: 'https://github.com/casa-de-ranquines-al/docs-acolhe-al',
          },
        ],
        copyright: `© ${new Date().getFullYear()} Marina Medeiros Correia de Paffer e Pedro Roberto Chicuta da Silva — IFAL. Feito com Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
