// @ts-check
// 侧边栏按整理后的目录显式定义（不再自动生成），新增文档需要在此登记。
// 结构参考原站 sidebars.js，并按当前整理要求裁剪。

// 侧边栏顶部引导卡：改文案只改这段模板字符串，不需要时删除该数组项。
const sidebarIntro = `
<div class="sidebar-intro">
  <div class="sidebar-intro__head">
    <img class="sidebar-intro__logo" src="/img/icon.png" alt="WAK Docs" />
    <div>
      <div class="sidebar-intro__title">WAK Docs</div>
      <div class="sidebar-intro__meta">我爱看搭建文档#</div>
    </div>
  </div>
  <p class="sidebar-intro__desc">从项目概念到部署配置，按顺序阅读即可完成搭建。</p>
  <div class="sidebar-intro__links">
    <a href="/install/Pro-AikanProAPI/">安装部署</a>
    <a href="/config/config-port/">配置说明</a>
  </div>
</div>`;

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
    docsSidebar: [
        {type: 'html', value: sidebarIntro, defaultStyle: false},

        // 1. 项目概念
        'intro',

        // 2. 许可协议 / 免责声明（移到第二位置）
        {type: 'doc', id: 'UserGS', label: '许可协议 / 免责声明'},

        // 3. 安装部署
        {
            type: 'category',
            label: '安装部署',
            link: {type: 'doc', id: 'install/index'},
            items: [
                {type: 'doc', id: 'install/Pro-WAKAPI', label: '1、安装 WAK 后台'},
                {type: 'doc', id: 'install/Pro-WAKApp', label: '2、打包安卓App'},
                {type: 'doc', id: 'install/Pro-WAKImg', label: '4、设置图片上传'},
            ],
        },

        // 4. 配置说明
        {
            type: 'category',
            label: '配置说明',
            link: {type: 'doc', id: 'config/index'},
            items: [
                {type: 'doc', id: 'config/config-debug', label: '验证码登录'},
                {type: 'doc', id: 'config/config-port', label: '启动端口'},
                {type: 'doc', id: 'config/config-db', label: '数据库配置'},
                {type: 'doc', id: 'config/cos', label: '腾讯云配置EdgeOne'},
            ],
        },

        // 5. 功能介绍
        {
            type: 'category',
            label: '功能介绍',
            link: {type: 'doc', id: 'feature/index'},
            items: [
                {type: 'doc', id: 'feature/product', label: '产品特色'},
                {type: 'doc', id: 'feature/intr', label: '实图介绍'},
                {type: 'doc', id: 'feature/text', label: '更新计划'},
            ],
        },

        // 6. 高级功能
        {
            type: 'category',
            label: '高级功能',
            link: {type: 'doc', id: 'advanced/index'},
            items: [
                {type: 'doc', id: 'advanced/api', label: 'API 命令表'},
                {type: 'doc', id: 'advanced/icon', label: '图标跳转配置教程'},
                {type: 'doc', id: 'advanced/adve', label: '激励广告'},
            ],
        },

        // 7. 常见问题
        {
            type: 'category',
            label: '常见问题',
            link: {type: 'doc', id: 'question/index'},
            items: [
                {type: 'doc', id: 'question/reset-password', label: '忘记管理员密码怎么办？'},
                {type: 'doc', id: 'question/start-fail', label: '启动失败 / 无法访问怎么办？'},
                {type: 'doc', id: 'question/bind-domain', label: '如何用域名访问？'},
                {type: 'doc', id: 'question/upload-fail-baota', label: '媒体上传失败怎么办？'},
                {type: 'doc', id: 'question/download-log', label: '如何查看 / 下载日志？'},
            ],
        },

        // 8. 更新日志（点分类标题进入 /changelog/ 卡片索引页）
        {
            type: 'category',
            label: '更新日志',
            link: {type: 'doc', id: 'changelog/index'},
            items: [
                {type: 'doc', id: 'changelog/app', label: 'APP'},
                {type: 'doc', id: 'changelog/pro', label: '后台API'},
            ],
        },

        // 9. 支持与服务
        {type: 'doc', id: 'support/support', label: '技术支持'},
    ],
};

module.exports = sidebars;
