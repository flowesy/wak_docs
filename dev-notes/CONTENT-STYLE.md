# 内容与排版约定

## 一、总原则

1. **默认遵循 Markdown 原生排版**：标题、段落、列表、代码、图片、表格都不做全局居中，`#`、`##`、`###` 一律左对齐。
2. **居中逐条授权**：只有被明确点名"把某块居中"时，才为那一处单独写规则；没有点名的一律不动。
3. **最小作用域**：一次改动只命中目标块，不得写成整类元素选择器（例如禁止 `.markdown h2 { text-align: center }`）。

## 二、默认对齐（不需要任何标记）

| 元素 | 默认 |
|---|---|
| 页面标题 `#`、章节标题 `##` `###` `####` | 左对齐 |
| 正文段落、导语首段 | 左对齐 |
| 无序 / 有序列表、步骤 | 左对齐 |
| 代码块、命令行、提示块 | 左对齐 |
| 图片 | 左对齐（两侧不留自动边距） |
| 表格 | 撑满内容宽度，单元格文字左对齐 |

## 三、需要居中时怎么做

### 1. 首选 A：结构定位

用结构上下文精确命中目标，Markdown 不动：

```css
/* 只命中「技术栈」这一节的标题与紧随的表格 */
.markdown h2#技术栈 { text-align: center; }
.markdown h2#技术栈 + table { display: table; width: auto; margin: 0 auto; }
```

判据：目标在页面上唯一，且前后结构稳定，用 A。

### 2. 兜底 B：类名

结构定位不唯一、或容易因内容增删失效时，在 Markdown 里加一次性类名：

```mdx
<p className="doc-center">这是一段需要居中的短说明。</p>
```

```mdx
<div className="doc-center">
  这里只能放 HTML，不要再写 Markdown——MDX 不会解析 JSX 块内的 Markdown。
</div>
```

判据：同类元素多处出现，或结构选择器可能命中旁人，用 B。

### 3. 已授权清单

所有例外必须登记在这里，新增条目要写明位置、选择器与授权时间。目前只有一条：

| 位置 | 选择器 | 授权时间 |
|---|---|---|
| 项目概念 · 技术栈 | `.markdown h2#技术栈`、`.markdown h2#技术栈 + table`（含 `th` / `td`） | 2026-12-07 |

清单为空时，全站就是纯原生排版。

## 四、组件自带的居中（不属于标题规则）

以下居中是组件自身设计的一部分，随组件生效，不受第一节约束，也不应为了"统一"去关掉：

- `.doc-hero`：首页首屏（图标、标题、定位句、按钮）
- `.shot-card figcaption`：截图图注
- `.next-card`：下一步入口卡片
- `.doc-license`：页脚许可说明
- `.doc-center`：显式工具类，只在被使用时生效

## 五、卡片与按钮类名

复用现有类，不要临时写内联样式：

- `.doc-hero`、`.doc-hero__badges`、`.doc-hero__actions`
- `.shot-pairs`、`.shot-pair`、`.shot-pair__label`、`.shot-pair__grid`、`.shot-card`
- `.next-grid`、`.next-card`
- `.doc-btn`、`.doc-btn--primary`

## 六、截图成对分组

手机截图一律**两张一组**，不要平铺成一整片网格。组内间距 18px，组间距 34px，每组顶部写一句主题标签（不加序号）：

```mdx
<div className="shot-pairs">
  <div className="shot-pair">
    <p className="shot-pair__label">浏览与播放</p>
    <div className="shot-pair__grid">
      <figure className="shot-card"><img src="/img/intro/screens/02-home.jpg" alt="首页推荐" /><figcaption>首页推荐</figcaption></figure>
      <figure className="shot-card"><img src="/img/intro/screens/04-video.jpg" alt="沉浸式视频" /><figcaption>沉浸式视频</figcaption></figure>
    </div>
  </div>
</div>
```

规则：

- 每组固定 2 张，成对的两个页面要有共同主题，不要随意拼；
- 标签只写主题名，不写编号，保持 4～6 个字；
- 屏幕宽度 ≤420px 时组内自动变单列，无需额外处理。

## 七、页面结构模板

1. H1 标题（全页仅一个，左对齐）
2. 一段不超过两行的导语（左对齐）
3. 正文章节：H2 + 正文 / 列表 / 代码 / 表格
4. 相关链接或「下一步」入口卡片

## 八、新增页面检查清单

- [ ] 页面有且仅有一个 H1
- [ ] 标题下第一段是导语，且不超过两行
- [ ] 没有为"好看"给标题或表格加居中；需要居中时已在第三节登记
- [ ] 所有图片写了 `alt`
- [ ] 图片目录符合 [`IMAGE-GUIDE.md`](./IMAGE-GUIDE.md)
- [ ] 代码块、步骤列表保持左对齐

## 九、为什么这样约定

手册页的标题后面跟的是段落和命令，标题居中会让每段文字的起点在左右之间跳动，读起来更累；展示型页面才需要居中轴线。既然两类页面混在同一个站点里，就不存在一条对所有页面都正确的全局规则，因此改为**默认原格式、按指令局部调整**。

代价是每处居中都要显式声明，好处是任何一页的排版都不会被另一页的需求改变。
