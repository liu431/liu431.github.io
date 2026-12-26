---
title: "Google Cloud Next ’24 开幕主题演讲学习笔记"
description: "从开发者角度看 Google Cloud 的新发布：Gemini、Vertex AI Agent Builder、BigQuery 向量索引。"
date: 2024-04-10
keywords: ["LLM", "大模型", "Gemini", "agent", "智能体", "RAG", "Google Cloud"]
category: ai
sourceUrl: https://medium.com/@liliu.data/learning-note-from-google-cloud-next-24-opening-keynote-65513c25c863
sourceName: Medium
cover: /images/posts/google-cloud-next-24-1.jpg
translated: true
---

看完 Google Cloud Next ’24 [开幕主题演讲](https://www.youtube.com/watch?v=V6DJYGn2SFk)，从开发者角度记几笔。

**一句话总结：在 Google Cloud 上用生成式 AI 多造智能体（agent）**

![](/images/posts/google-cloud-next-24-1.jpg)

*图片来自 [Igor Omilaev](https://unsplash.com/@omilaev) / [Unsplash](https://unsplash.com)*

**AI 工具统一改叫 Gemini**

- 旧名字可以忘了：Bard、PaLM、Duet AI……
- 1.5 Pro：上下文窗口更大（从 12.8 万 token 提到最高 100 万 token）

**AI 应用场景**

面向消费者：体验更好，买东西更省事

- 重点提到的零售商：Carrefour、Etsy、Walmart、Home Depot、Wayfair……
- 例如：用提示词找商品、推荐搭配、简化下单

面向员工：提效，在低价值事务上少花时间

- **Gemini Code Assist** 提升开发效率（质量、速度、上手、安全、测试覆盖），对标 GitHub Copilot Enterprise；是否开放给个人还不清楚
- **Google Vids** 做定制视频，适合演示想法、产品推介、培训用的短视频
- **Gmail 加了更多 AI 功能**：语音指令、润色，邮件还能给智能体当上下文
- **Imagen 2** 按文字生成 4 秒短视频，适合给演示文稿做动图
- 智能体示例：处理医保和 401k、查找并预约牙医

**Vertex AI**

- Agent Builder 搭对话智能体又快又省事
- 说白了就是一个 RAG 驱动、接了各种集成、能自动干活的对话应用
- 可以同时靠 RAG API 和向量检索压低幻觉
- 无代码方案：很可能很快变成没法维护的技术债
- “Grounding”：借 Google 搜索提高准确性（但搜出来的未必是事实）

**BigQuery 向量索引**

- 需求简单的话，不用再单独上向量数据库
- 备注：LlamaIndex 目前还不支持
- [官方博客](https://cloud.google.com/blog/products/data-analytics/introducing-new-vector-search-capabilities-in-bigquery)
