# 图片目录规范

## 核心原则

**一个文档页面 = 一个同名图片目录，文件夹层级与 `docs/` 保持一致。**

规则只有一条：取文档在 `docs/` 下的相对路径，去掉 `.md` 后缀，直接放到 `static/img/` 下。**不要额外加 `docs/` 这一层。**

```
docs/quick-install/backend.md
        ↓
static/img/quick-install/backend/
```

这样任何人看到一张图片的路径，就能立刻知道它属于哪篇文档；删除或迁移文档时，图片目录也能同步处理。

## 完整对应表

| 文档文件 | 图片目录 | 现有图片 |
|---|---|---|
| `docs/intro.md` | `static/img/intro/` | 图标、海报、9 张截图 |
| `docs/install-guide.md` | `static/img/install-guide/` | 预留 |
| `docs/quick-install/backend.md` | `static/img/quick-install/backend/` | 预留 |
| `docs/quick-install/frontend.md` | `static/img/quick-install/frontend/` | 预留 |
| `docs/features/overview.md` | `static/img/features/overview/` | 预留 |
| `docs/config/overview.md` | `static/img/config/overview/` | 预留 |
| `docs/advanced/overview.md` | `static/img/advanced/overview/` | 预留 |
| `docs/faq/overview.md` | `static/img/faq/overview/` | 预留 |
| `docs/changelog/backend.md` | `static/img/changelog/backend/` | 预留 |
| `docs/changelog/frontend.md` | `static/img/changelog/frontend/` | 预留 |

空目录中放了 `.gitkeep`，保证目录结构在版本控制中不会丢失。

## 目录结构

```
static/img/
├── icon.png                      # 品牌图：favicon + 导航栏 logo，不属于任何文档
├── intro/                        # 对应 docs/intro.md
│   ├── app-icon.png
│   ├── share-poster.png
│   └── screens/
│       ├── 01-publish.jpg
│       ├── 02-home.jpg
│       ├── 03-circles.jpg
│       ├── 04-video.jpg
│       ├── 05-messages.jpg
│       ├── 06-profile.jpg
│       ├── 07-notifications.jpg
│       ├── 08-market.jpg
│       └── 09-article-detail.jpg
├── install-guide/                # 对应 docs/install-guide.md
├── quick-install/
│   ├── backend/                  # 对应 docs/quick-install/backend.md
│   └── frontend/                 # 对应 docs/quick-install/frontend.md
├── features/overview/            # 对应 docs/features/overview.md
├── config/overview/
├── advanced/overview/
├── faq/overview/
└── changelog/
    ├── backend/
    └── frontend/
```

## 命名规则

1. **只用小写英文、数字和短横线**，不要中文、空格、大写字母。
   - 正确：`login-page.png`
   - 错误：`登录页面.png`、`Login Page.png`
2. **同一页面多张图用两位序号前缀**，保证排序稳定。
   - `01-overview.png`、`02-config.png`
3. **同一主题的系列图放子目录**，例如 `intro/screens/`。
4. **名称表达内容，不要用 `1.png`、`image1.png` 这类无语义命名**。
5. 品牌图（favicon、导航栏 logo、社交分享图）放 `static/img/` 根目录，不要放进文档图片目录。

## 在文档中引用

以 `/img/` 开头，后面接与文档相同的路径：

```md
![首页推荐瀑布流](/img/intro/screens/02-home.jpg)
```

HTML 写法：

```html
<img src="/img/quick-install/backend/01-panel.png" width="600" alt="后端面板" />
```

## 新增文档时的步骤

1. 在 `docs/` 下创建文档，例如 `docs/quick-install/backend.md`。
2. 在 `static/img/` 下创建相同层级的目录 `quick-install/backend/`（不要加 `docs/`）。
3. 图片按命名规则放入该目录。
4. 文档中用 `/img/quick-install/backend/xxx.png` 引用。
5. 如果目录暂时为空，放一个 `.gitkeep`。

## 为什么不用 `static/img/<项目名>/`

早期曾使用 `static/img/woaikan/` 集中存放，问题是：

- 文档一多，所有图片混在一个目录，无法判断归属；
- 删除或重构文档时，容易留下无主图片；
- 新成员不知道该把图放哪。

改为与 `docs/` 的文件夹层级一一对应后，图片归属由路径本身决定，不需要额外约定。
