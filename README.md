# My Docs 二次开发脚手架

基于 Docusaurus 3.9.2 的中文文档站脚手架，已清除原 ZFile 项目的文档内容、图片、广告统计、安装向导组件和冗余依赖锁文件。

## 快速开始

```bash
npm install          # 安装依赖（首次或换机器时执行）
npm start            # 本地开发，默认 http://localhost:3002
npm run build        # 构建静态站点，输出到 build/
npm run serve        # 本地预览构建结果
npm run clear        # 清理 Docusaurus 缓存
```

要求 Node.js 20 或更高版本。依赖统一使用 npm，仓库中只保留 `package-lock.json`。

开发规范：命令见 [`dev-notes/COMMANDS.md`](./dev-notes/COMMANDS.md)，图片目录见 [`dev-notes/IMAGE-GUIDE.md`](./dev-notes/IMAGE-GUIDE.md)，居中与排版见 [`dev-notes/CONTENT-STYLE.md`](./dev-notes/CONTENT-STYLE.md)。该目录不在 `docs/` 内，不会被构建发布。

## 目录结构与改哪里

| 路径 | 用途 | 二次开发时要改什么 |
|---|---|---|
| `docusaurus.config.js` | 站点全局配置 | 站名 `title`、域名 `url`、导航栏 `navbar`、页脚 `footer`、语言 `i18n` |
| `sidebars.js` | 侧边栏 | 当前按 `docs/` 目录自动生成；需要精确控制顺序/分组时改为显式列表 |
| `docs/` | 文档正文 | 写 `.md` / `.mdx`；子目录即分组，`sidebar_position` 控制排序 |
| `src/css/custom.css` | 全局样式 | 改 `--ifm-color-primary` 系列变量即可换主题色 |
| `src/pages/` | 独立 React 页面 | 需要不进侧边栏的页面（如首页、登录页）时在此建 `.jsx` |
| `static/` | 静态资源 | 文档图片放 `static/img/<与 docs 相同的文件夹层级>/`；品牌图放 `static/img/` 根目录 |
| `plugins/docusaurus-tailwindcss-loader/` | 本地 PostCSS 插件 | 接入 Tailwind，一般无需改动 |
| `.github/workflows/build.yaml` | CI | 当前只做构建校验并上传产物；按需加部署步骤 |
| `Dockerfile` + `nginx-conf/default.conf` | 容器部署 | 构建后打成 nginx 镜像，按需改域名 |

## 常见改造步骤

1. **换品牌**：修改 `docusaurus.config.js` 中的 `title` / `tagline` / `url` / `navbar.title` / `footer.copyright`。
2. **加文档**：在 `docs/` 下按主题建子目录和文件，例如 `docs/api/index.md`。侧边栏自动更新。
3. **加导航项**：在 `navbar.items` 中增加 `{to: '/api/', label: 'API'}`；外链用 `href`。
4. **加交互组件**：在 `src/components/` 新建 React 组件，在 `.mdx` 中 `import` 后使用。
5. **换主题色**：编辑 `src/css/custom.css` 顶部的 CSS 变量。
6. **部署**：`npm run build` 得到 `build/`，可直接托管；或用 `Dockerfile` 构建镜像，Nginx 配置已包含 SPA 回退规则。

## 本次清理内容

- 删除：全部 ZFile 文档与截图、`install.sh` 安装脚本、旧链接跳转与百度统计脚本、安装向导组件（`component/`）、模板示例页、广告位代码、`yarn.lock`、`node_modules`、`.docusaurus` 缓存。
- 重写：站点配置、侧边栏、样式、CI 工作流、Nginx 配置、首页示例。
- 统一：包管理器改为 npm，`package-lock.json` 由 npm 重新生成。

原始源码备份位于仓库同级的 `_backup_docs-master_20261207/`，需要查阅旧文档或旧组件时从该目录取用。该目录不是 Git 仓库，清理操作不可通过版本控制回滚。
