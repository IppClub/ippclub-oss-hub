import { defineConfig } from 'vitepress'

export default defineConfig({
  // 部署至 GitHub Pages 子路径，仓库名 = ippclub-oss-hub
  // 若使用自定义域名（如 oss.ippclub.org），请改为 base: '/'
  base: '/ippclub-oss-hub/',

  lang: 'zh-CN',
  title: 'I++ OSS Hub',
  description: '东南大学 I++ 俱乐部开源孵化器 — 技术创新的放大器',

  // 开启最后更新时间（依赖 git log）
  lastUpdated: true,

  // 清理 URL，/guide/index.html → /guide/
  cleanUrls: true,

  // ──────────────── Head（Favicon & SEO）────────────────
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/ippclub-oss-hub/logo.svg' }],
    ['link', { rel: 'shortcut icon', href: '/ippclub-oss-hub/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#00d084' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'I++ OSS Hub' }],
    ['meta', { property: 'og:description', content: '东南大学 I++ 俱乐部开源孵化器 — 技术创新的放大器' }],
  ],

  themeConfig: {
    logo: { src: '/logo.svg', alt: 'I++ OSS Hub Logo' },

    // ──────────────── 顶部导航栏 ────────────────
    nav: [
      { text: '首页', link: '/' },
      { text: '孵化大厅', link: '/projects/' },
      { text: '孵化指南', link: '/guide/' },
      {
        text: 'GitHub',
        link: 'https://github.com/ippclub/ippclub-oss-hub',
        target: '_blank',
        rel: 'noopener noreferrer',
      },
    ],

    // ──────────────── 侧边栏 ────────────────
    sidebar: {
      '/guide/': [
        {
          text: '孵化指南',
          items: [
            { text: 'I++ 孵化器宣言', link: '/guide/' },
            { text: '如何提交入孵申请', link: '/guide/rfc-guide' },
            { text: '工程化红皮书', link: '/guide/engineering-standards' },
          ],
        },
      ],
    },

    // ──────────────── 社交链接 ────────────────
    socialLinks: [
      { icon: 'github', link: 'https://github.com/ippclub/ippclub-oss-hub' },
    ],

    // ──────────────── 页脚 ────────────────
    footer: {
      message: '基于 MIT 许可发布',
      copyright: 'Copyright © 2024-present I++ Club, Southeast University',
    },

    // ──────────────── 中文本地化 ────────────────
    docFooter: {
      prev: '上一页',
      next: '下一页',
    },
    outlineTitle: '本页目录',
    darkModeSwitchLabel: '外观',
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',

    // ──────────────── 搜索 ────────────────
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档',
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭',
                },
              },
            },
          },
        },
      },
    },
  },

  // ──────────────── 代码块主题 ────────────────
  markdown: {
    theme: {
      light: 'github-light',
      dark: 'one-dark-pro',
    },
    lineNumbers: true,
  },
})
