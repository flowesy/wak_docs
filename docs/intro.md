---
id: intro
title: 项目概念
sidebar_label: 项目概念
slug: /
sidebar_position: 1
hide_title: true
---

<div className="doc-hero">
  <img className="doc-hero__logo" src="/img/intro/app-icon.png" alt="我爱看" />
  <h1 className="doc-hero__title">我爱看</h1>
  <p className="doc-hero__tagline">把图文、视频、圈子与人放在一起的安卓社区</p>
  <p className="doc-hero__desc">看到好内容就存下来，遇到同好就关注，想说什么就评论——从浏览到互动，都在同一个 App 里完成。</p>
  <div className="doc-hero__badges">
    <span className="doc-badge">MIT License</span>
    <span className="doc-badge">Flutter 3</span>
    <span className="doc-badge">Android</span>
    <span className="doc-badge">开源版</span>
  </div>
  <div className="doc-hero__actions">
    <a className="doc-btn doc-btn--primary" href="https://m.qxzhi.com">下载体验包</a>
    <a className="doc-btn" href="/install/Pro-AikanProAPI/">开始部署</a>
  </div>
</div>

## 系统特色

- **图文与视频混排**：首页推荐与五个分组双列自适应，视频作为帖子的一种媒体形态，与图文共享同一信息流。
- **圈子**：按兴趣分类的圈子列表与详情，进入圈子直接看帖子流，发帖自动带上归属。
- **关注与关注流**：关注感兴趣的人，在「关注」页按时间查看他们的更新。
- **@ 与通知**：发帖、评论均可 @ 已关注的人，评论、回复、@、关注统一收进消息页。
- **私信**：WebSocket 实时收发，支持 ack、断线回落与图片消息。
- **创作**：图文支持多段文字与图片混排，视频可选封面与简介，标题限 40 字以内。
- **评论**：图文详情内联滚动，视频浮层可拖拽，支持楼层回复。
- **分享海报**：一句话 + 封面 + 二维码，先预览大图再保存到相册。
- **体验细节**：冷启动开屏、首启协议闸门、相册权限引导、图片放大镜、更新提示频控均已处理。
- **技术取向**：Flutter 3 单一代码库，依赖精简，不引第三方状态管理与 WebView 内核。

## 功能预览

<div className="shot-pairs">

  <div className="shot-pair">
    <p className="shot-pair__label">浏览与播放</p>
    <div className="shot-pair__grid">
      <figure className="shot-card"><img src="/img/intro/screens/02-home.jpg" alt="首页推荐瀑布流" /><figcaption>首页推荐瀑布流</figcaption></figure>
      <figure className="shot-card"><img src="/img/intro/screens/04-video.jpg" alt="沉浸式视频" /><figcaption>沉浸式视频</figcaption></figure>
    </div>
  </div>

  <div className="shot-pair">
    <p className="shot-pair__label">社区与互动</p>
    <div className="shot-pair__grid">
      <figure className="shot-card"><img src="/img/intro/screens/03-circles.jpg" alt="圈子列表" /><figcaption>圈子列表</figcaption></figure>
      <figure className="shot-card"><img src="/img/intro/screens/05-messages.jpg" alt="消息与私信" /><figcaption>消息与私信</figcaption></figure>
    </div>
  </div>

  <div className="shot-pair">
    <p className="shot-pair__label">创作与个人</p>
    <div className="shot-pair__grid">
      <figure className="shot-card"><img src="/img/intro/screens/01-publish.jpg" alt="发布入口" /><figcaption>发布入口</figcaption></figure>
      <figure className="shot-card"><img src="/img/intro/screens/06-profile.jpg" alt="个人中心" /><figcaption>个人中心</figcaption></figure>
    </div>
  </div>

  <div className="shot-pair">
    <p className="shot-pair__label">通知与扩展</p>
    <div className="shot-pair__grid">
      <figure className="shot-card"><img src="/img/intro/screens/07-notifications.jpg" alt="通知中心" /><figcaption>通知中心</figcaption></figure>
      <figure className="shot-card"><img src="/img/intro/screens/08-market.jpg" alt="商城" /><figcaption>商城</figcaption></figure>
    </div>
  </div>

  <div className="shot-pair">
    <p className="shot-pair__label">详情与分享</p>
    <div className="shot-pair__grid">
      <figure className="shot-card"><img src="/img/intro/screens/09-article-detail.jpg" alt="图文详情" /><figcaption>图文详情</figcaption></figure>
      <figure className="shot-card"><img src="/img/intro/share-poster.png" alt="分享海报" /><figcaption>分享海报</figcaption></figure>
    </div>
  </div>

</div>

<p className="doc-center"><em>海报二维码指向 <code>ApiConfig.shareHost</code> 拼出的链接</em></p>

## 技术栈

| 层 | 选型 |
|---|---|
| 客户端 | Flutter 3 + Dart 3 |
| 状态管理 | `ChangeNotifier` / `ValueNotifier`，无第三方状态库 |
| 网络与实时 | `http` + 自建 `ApiClient`，`web_socket_channel` 负责私信 |
| 本地存储 | `shared_preferences`（会话）+ `sqflite`（聊天记录） |
| 媒体与图片 | `video_player`、`just_audio`；COS 直传 + CDN |

<p className="doc-center">依赖刻意保持精简：不引 <code>dio</code>、不引 WebView 内核、不引第三方状态管理。</p>

## 下一步

<div className="next-grid">
  <a className="next-card" href="/install/Pro-AikanProAPI/"><strong>安装部署</strong><span>接口端、后台与客户端三步</span></a>
  <a className="next-card" href="/config/config-port/"><strong>配置说明</strong><span>端口、数据库、抢救模式与存储</span></a>
  <a className="next-card" href="/question/start-fail/"><strong>常见问题</strong><span>启动失败、域名与上传排查</span></a>
</div>

<section className="doc-thanks">
  <div className="doc-thanks__lead">
    <p className="doc-thanks__eyebrow">Acknowledgements</p>
    <h2 className="doc-thanks__title">鸣谢</h2>
    <p className="doc-thanks__desc"> 七北大王、02、Rise、森云、😄
   <br/>（不区分前后，按字母前后排序）</p>
  </div>
  <div className="doc-thanks__cards">
    <article className="doc-thanks__card">
      <p className="doc-thanks__index">01</p>
      <p className="doc-thanks__name">项目维护</p>
      <p className="doc-thanks__role">七北大王、Rise</p>
      <span className="doc-thanks__tag">核心贡献</span>
    </article>
    <article className="doc-thanks__card">
      <p className="doc-thanks__index">02</p>
      <p className="doc-thanks__name">社区反馈</p>
      <p className="doc-thanks__role">😄</p>
      <span className="doc-thanks__tag">共建支持</span>
    </article>
    <article className="doc-thanks__card">
      <p className="doc-thanks__index">03</p>
      <p className="doc-thanks__name">UI美化</p>
      <p className="doc-thanks__role">02、森云</p>
      <span className="doc-thanks__tag">技术基石</span>
    </article>
  </div>
</section>

<p className="doc-license">MIT License © 2026 我爱看</p>
