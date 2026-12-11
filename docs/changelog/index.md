---
id: index
title: 更新日志
sidebar_label: 更新日志
slug: /changelog
hide_title: true
---

<div className="cl-hero">
  <p className="cl-hero__eyebrow">CHANGELOG / 版本记录</p>
  <h1 className="cl-hero__title">更新日志</h1>
  <p className="cl-hero__desc">客户端与服务端分线维护。每条记录只写用户能感知的变化，以及上线必须知道的事。</p>
  <div className="cl-hero__meta">
    <span className="cl-badge">最近更新 · 2026-12-11</span>
    <span className="cl-badge">2 条版本线</span>
    <span className="cl-badge">按版本倒序</span>
  </div>
</div>

<div className="cl-lines">

  <a className="cl-line" href="/changelog/app/">
    <div className="cl-line__head">
      <span className="cl-line__kind">客户端</span>
      <span className="cl-line__date">2026-12-11</span>
    </div>
    <p className="cl-line__name">APP 更新日志</p>
    <p className="cl-line__version">v2.1.1 <span>2210</span></p>
    <p className="cl-line__desc">新增支持上传提现二维码通过，优化提现逻辑。</p>
    <span className="cl-line__more">查看全部记录 <span aria-hidden="true">→</span></span>
  </a>

  <a className="cl-line" href="/changelog/pro/">
    <div className="cl-line__head">
      <span className="cl-line__kind">服务端</span>
      <span className="cl-line__date">2026-12-11</span>
    </div>
    <p className="cl-line__name">后台 API 更新日志</p>
    <p className="cl-line__version">v1.0.86 <span>VERSION 1.0.86</span></p>
    <p className="cl-line__desc">优化提现逻辑与开发上传提现二维码通道。</p>
    <span className="cl-line__more">查看全部记录 <span aria-hidden="true">→</span></span>
  </a>

</div>

<div className="cl-foot">
  <strong>发版口径</strong>
  <p>客户端功能依赖服务端接口时，先部署后端、再发客户端；未发布的内部版本按最终发布版合并记录，作废版本不进发布序列。</p>
</div>

{/* 维护提示：版本号、日期与最近更新摘要为手写，发版后同步上方两处卡片及页头徽章。 */}
