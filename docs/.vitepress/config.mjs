import { defineConfig } from 'vitepress';
import { fileURLToPath, URL } from 'node:url';
import { getSidebar } from './utils/getSidebar';
export default defineConfig({
  title: "Ni0duann's Blog",
  titleTemplate: 'Ni0duann',
  // md 文件根目录
  srcDir: './src',
  lastUpdated: true,
  description:
    "Ni0duann's tech blog: An undergraduate's journey through frontend development, sharing insights, tips, and experiences in web technologies.",
  head: [
    ['link', { rel: 'icon', href: '/logo.png' }],
    ['script', {}, `
      var _hmt = _hmt || [];
      (function() {
        var hm = document.createElement("script");
        hm.src = "https://hm.baidu.com/hm.js?07fc40943df7f45d97ca7ccc741b594d";
        var s = document.getElementsByTagName("script")[0]; 
        s.parentNode.insertBefore(hm, s);
      })();
    `]
  ],
  themeConfig: {
    logo: '/logo.png',
    // 顶部导航栏
    nav: [
      { text: '👋 About', link: 'AboutMe.md' },
      { text: '💭 Blogs', link: '/Notes/index' },
      { text: '🦄 Projects', link: 'Projects.md' },
      { text: '👫 Friends', link: 'Friends.md' }
    ],
    // 文章页面左侧导航
    sidebar: {
      '/Notes/': getSidebar('/docs/src', '/Notes/')
    },
    // 是否启动搜索功能
    search: {
      provider: 'local'
    },
    // 顶部导航栏左侧的社交平台跳转
    socialLinks: [{ icon: 'github', link: 'https://github.com/Ni0duann' }],
    // 首页底部版权声明
    footer: {
      copyright: 'Copyright © 2024-present Ni0duann'
    },
    // 文章内导航栏标题
    outlineTitle: '导航栏'
  },
  vite: {
    resolve: {
      alias: [
        {
          find: /^.*\/VPDocFooterLastUpdated\.vue$/,
          replacement: fileURLToPath(new URL('./components/UpdateTime.vue', import.meta.url))
        },
        {
          find: /^.*\/VPFooter\.vue$/,
          replacement: fileURLToPath(new URL('./components/Footer.vue', import.meta.url))
        }
      ]
    }
  },
  markdown: {
    math: true
  }
});
