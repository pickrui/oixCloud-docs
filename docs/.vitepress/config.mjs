import { defineConfig } from 'vitepress'
import navigation from './navigation.json' with { type: 'json' }
import { renderSearch, tokenizeSearch } from './search.mjs'
import { writeGuideIndex } from './guide-index.mjs'
import { guideMarkdown } from './markdown.mjs'

export default defineConfig({
  title: 'oixCloud',
  titleTemplate: ':title | oixCloud',
  description: '连接、客户端设置、账户与故障排查 · Setup, client configuration, accounts and troubleshooting',
  base: '/',
  cleanUrls: false,
  markdown: { config: guideMarkdown },
  sitemap: { hostname: 'https://docs.dler.io' },
  buildEnd: writeGuideIndex,
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }]],
  locales: {
    root: {
      label: '简体中文', lang: 'zh-CN', title: 'oixCloud',
      themeConfig: {
        siteTitle: 'oixCloud 使用指南',
        nav: [{ text: '快速开始', link: '/start/' }, { text: '客户端教程', link: '/clients/' }, { text: '账户与服务', link: '/account/' }, { text: '故障排查', link: '/help/' }],
        sidebar: navigation.zh,
        outline: { label: '本页目录', level: [2, 3] },
        docFooter: { prev: false, next: false },
        sidebarMenuLabel: '分类目录', returnToTopLabel: '返回顶部', darkModeSwitchLabel: '外观',
        langMenuLabel: '语言', skipToContentLabel: '跳转到正文',
        footer: {
          message: '<a href="https://oixcloud.com/user">用户中心</a> · <a href="https://oixcloud.com/client">软件中心</a> · <a href="/help/support.html">提交服务单</a>',
          copyright: 'oixCloud 使用指南'
        }
      }
    },
    en: {
      label: 'English', lang: 'en', title: 'oixCloud',
      themeConfig: {
        siteTitle: 'oixCloud User Guide',
        docFooter: { prev: false, next: false },
        nav: [{ text: 'Start here', link: '/en/start/' }, { text: 'Client guides', link: '/en/clients/' }, { text: 'Account & service', link: '/en/account/' }, { text: 'Troubleshooting', link: '/en/help/' }],
        sidebar: navigation.en,
        outline: { label: 'On this page', level: [2, 3] },
        footer: {
          message: '<a href="https://oixcloud.com/user">User center</a> · <a href="https://oixcloud.com/client">Download center</a> · <a href="/en/help/support.html">Contact support</a>',
          copyright: 'oixCloud User Guide'
        }
      }
    }
  },
  themeConfig: {
    socialLinks: [{ icon: 'github', link: 'https://github.com/pickrui/oixCloud-docs' }],
    search: {
      provider: 'local',
      options: {
        _render: renderSearch,
        disableQueryPersistence: true,
        miniSearch: {
          options: {
            tokenize: tokenizeSearch
          },
          searchOptions: {
            combineWith: 'AND',
            // Prefer installation for a platform name while retaining settings and troubleshooting results.
            boostDocument: (id, term) => {
              if (id.endsWith('/flclash/connect.html#downloads') && ['windows', 'android', 'macos', 'linux'].includes(term)) return 2
              if (id.endsWith('/oixflow/connect.html#self-sign') && ['ios', 'iphone', 'ipad', 'ipados'].includes(term)) return 24
              return 1
            },
            boost: { title: 6, text: 1, titles: 1 },
            fuzzy: term => term.length > 4 && !['iphone', 'macos', 'linux', 'windows', 'android', 'ipados'].includes(term) ? 0.15 : false
          }
        },
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索教程', buttonAriaLabel: '搜索教程' },
              modal: { displayDetails: '显示详细内容', resetButtonTitle: '清除搜索', backButtonTitle: '关闭搜索', noResultsText: '未找到相关教程', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } }
            }
          }
        }
      }
    }
  }
})
