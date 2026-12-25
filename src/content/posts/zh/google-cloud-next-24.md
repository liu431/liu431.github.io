---
title: "Google Cloud Next ’24 开幕主题演讲学习笔记"
description: "以开发者视角记录 Google Cloud 的新发布：Gemini、Vertex AI Agent Builder、BigQuery 向量索引。"
date: 2024-04-10
keywords: ["LLM", "大模型", "Gemini", "agent", "智能体", "RAG", "Google Cloud"]
category: ai
sourceUrl: https://medium.com/@liliu.data/learning-note-from-google-cloud-next-24-opening-keynote-65513c25c863
sourceName: Medium
cover: /images/posts/google-cloud-next-24-1.jpg
translated: true
---

以开发者视角记下我看完 Google Cloud Next ’24 [开幕主题演讲](https://www.youtube.com/watch?v=V6DJYGn2SFk)后的笔记。

**一句话总结：用生成式 AI 在 Google Cloud 上构建更多智能体（agent）**

![](/images/posts/google-cloud-next-24-1.jpg)

*图片来自 [Igor Omilaev](https://unsplash.com/@omilaev) / [Unsplash](https://unsplash.com)*

**AI 工具的新统一品牌：Gemini**

- 忘掉旧的名字吧：Bard、PaLM、Duet AI……
- 1.5 Pro：上下文窗口更长（从 12.8 万 token 提升到最高 100 万 token）

**AI 应用示例**

面向消费者：体验更好 → 购买更轻松

- 重点提到的零售商：Carrefour、Etsy、Walmart、Home Depot、Wayfair……
- 例如：用提示词识别商品、推荐搭配购买、简化下单流程

面向员工：提高生产力 → 在低回报事务上花**更少**时间

- **Gemini Code Assist** 提升开发效率（质量、速度、上手、安全、测试覆盖）；对标 GitHub Copilot Enterprise；是否向个人开放尚不确定
- **Google Vids** 制作定制视频；适合做演示想法、产品推介、培训内容的短视频
- **Gmail 加入更多 AI 功能**：语音指令、润色、可作为智能体的上下文
- **Imagen 2** 根据文字生成 4 秒短视频；适合为演示文稿做动图
- 智能体示例：协助处理医保和 401k、查找并预约牙医

**Vertex AI**

- Agent Builder 让人非常轻松快速地搭建对话智能体
- 简单说：由 RAG 驱动、带各种集成来自动化任务的对话应用
- 可同时依靠 RAG API 和向量检索来减少幻觉
- 无代码：可能很快变成难以维护的技术债
- “Grounding”：依靠 Google 搜索提高准确性（但搜索结果未必就是事实）

**BigQuery 向量索引**

- 简单需求不再需要单独的向量数据库
- 备注：LlamaIndex 目前还不支持
- [官方博客](https://cloud.google.com/blog/products/data-analytics/introducing-new-vector-search-capabilities-in-bigquery)
