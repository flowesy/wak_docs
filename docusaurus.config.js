// @ts-check
// 站点全局配置：站名、域名、导航、侧边栏、搜索、主题等集中在此文件。

const lightCodeTheme = require('prism-react-renderer').themes.github;
const darkCodeTheme = require('prism-react-renderer').themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
    title: 'WAK Docs',
    tagline: '我爱看搭建文档',
    url: 'https://example.com',
    baseUrl: '/',
    favicon: 'img/icon.png',
    onBrokenLinks: 'throw',
    markdown: {
        hooks: {
            onBrokenMarkdownLinks: 'warn',
        },
    },
    organizationName: 'your-org',
    projectName: 'WAK Docs',
    i18n: {
        defaultLocale: 'zh-Hans',
        locales: ['zh-Hans'],
    },
    presets: [
        [
            'classic',
            /** @type {import('@docusaurus/preset-classic').Options} */
            ({
                docs: {
                    sidebarPath: require.resolve('./sidebars.js'),
                    routeBasePath: '/',
                },
                blog: false,
                theme: {
                    customCss: require.resolve('./src/css/custom.css'),
                },
                sitemap: {
                    changefreq: 'weekly',
                    priority: 0.5,
                },
            }),
        ],
    ],
    plugins: ['docusaurus-tailwindcss-loader', 'docusaurus-plugin-image-zoom'],
    themes: [
        '@docusaurus/theme-live-codeblock',
        [
            require.resolve('@easyops-cn/docusaurus-search-local'),
            {
                hashed: true,
                indexBlog: false,
                language: ['en', 'zh'],
                docsRouteBasePath: '/',
                highlightSearchTermsOnTargetPage: true,
                explicitSearchResultPath: true,
            },
        ],
    ],
    themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
        ({
            zoom: {
                selector: '.markdown img',
                background: {
                    light: 'rgb(255, 255, 255)',
                    dark: 'rgb(50, 50, 50)',
                },
            },
            docs: {
                sidebar: {
                    hideable: true,
                    // 关闭自动收起：展开一个分组时不再强制关闭其他分组，
                    // 避免侧边栏高度反复变化造成的跳动感。
                    autoCollapseCategories: false,
                },
            },
            colorMode: {
                disableSwitch: false,
                respectPrefersColorScheme: true,
            },
            navbar: {
                title: 'WAK Docs',
                logo: {
                    alt: 'WAK Docs',
                    src: 'img/icon.png',
                },
                items: [
                    {to: '/', label: '我爱看搭建文档', position: 'left'},
                    {href: 'https://qxzhi.com', label: 'PC 演示站', position: 'left'},
                    {href: 'https://m.qxzhi.com', label: '移动端演示站', position: 'left'},
                    {
                        type: 'dropdown',
                        label: 'QQ 交流群',
                        position: 'left',
                        items: [{label: 'QQ 交流群', href: '#'}],
                    },
                    {href: 'https://qxzhi.com', label: '我要提 BUG', position: 'left'},
                    {to: '/support', label: '技术支持', position: 'left'},
                ],
            },
            footer: {
                style: 'dark',
                copyright: `Copyright © ${new Date().getFullYear()} 我爱看. Built with Docusaurus.`,
            },
            prism: {
                theme: lightCodeTheme,
                darkTheme: darkCodeTheme,
                additionalLanguages: ['bash', 'properties'],
            },
        }),
};

module.exports = config;
