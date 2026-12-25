---
title: "我为什么、以及如何考下这些云认证"
description: "从 Azure、AWS 到 Google Cloud：考证带给我的机会，以及具体的备考方法和要点。"
date: 2025-01-11
keywords: ["cloud", "云计算", "certificate", "认证", "career", "职业", "AWS", "Azure", "GCP"]
category: career
sourceUrl: https://medium.com/@liliu.data/why-and-how-did-i-obtain-the-cloud-certificates-6caec821f021
sourceName: Medium
cover: /images/posts/cloud-certificates-1.jpg
translated: true
---

![](/images/posts/cloud-certificates-1.jpg)

*图片来自 [Hazel Z](https://unsplash.com/@hazelz) / [Unsplash](https://unsplash.com)*

### 我的云认证之路

2021 年春天，我第一次接触云计算，考下了 **Microsoft Azure Fundamentals** 认证。凭着学到的知识，我主动在工作中把新应用部署到 Azure，并把一个本地数据库迁移到了 Azure SQL。这让我成了那家小公司里最懂 Azure 的人，也赢得了主导类似项目的信任。

2022 年秋天，新工作需要用 AWS，于是我考了 **AWS Solution Architect Associate**。经理们为这个成果感到高兴，鼓励我组织分享会，帮数据团队的其他同事熟悉 AWS。

2024 年秋天，团队开始把本地 Hadoop 上的任务迁移到 Google Cloud。为了支持迁移，我在三个月内拿下了 **Google Cloud Data Engineer**、**ML Engineer** 和 **Cloud Architect** 三个认证。这让我快速掌握了 GCP，赢得了团队信任，也为项目做出了重要贡献。

以我的经验，备考认证是提升技能、学到超出当前工作范围的实用知识的好方法。另外在过去的面试经历里我发现，当工作或项目经验有限时，中小公司（尤其是咨询公司）很看重认证。在职场中，有认证的人也往往得到更多认可和机会，特别是在云技能很关键的时候。

### 如何准备

**公司内部**

- 最好的方式是读内部文档和 wiki 里关于各种云场景的内容。
- 有公司赞助的培训和学习课程就去参加。
- 向已经在用云的团队学习他们的设计。
- 在自己或其他团队里寻找可以优化、提升云使用效率的地方——这往往才是学云的最终目的。

**外部资源**

- 浏览云厂商官网上的应用案例和客户故事。
- 读一些核心服务的官方文档，建立整体认识。
- 初学者可以用 **Skills Boost**、书籍和 **Pluralsight**，虽然节奏有时偏慢，但打基础很有帮助。

掌握基础后，动手做几个解决真实问题的云上小项目。过程中你会思考取舍与设计，也能获得第一手经验。备考最后阶段，找一些模拟题练习、查漏补缺。

### Google Cloud 认证小贴士

下面是 DE / MLE / Architect 三个认证的一些细节和高效备考方法。

**Data Engineer**

重点考 Dataflow（大规模的流批一体数据处理服务）

- 很多公司并不常用
- 理解它的适用场景和关键特性
- [Dataflow 官方概览](https://cloud.google.com/dataflow/docs/overview)

数据存储的取舍

- 重点是 BigQuery 和 Cloud Storage
- 成本优化选项，例如 Storage 的不同层级

数据治理

- 何时用 Data Loss Prevention 处理敏感数据
- 跨团队、跨域的权限管理

数据库比较

- 关系型：Cloud SQL、Spanner、BigQuery
- NoSQL：Firestore、Bigtable、Datastore

**ML Engineer**

非常侧重 Vertex AI 和 BigQuery ML

- Vertex AI 功能：feature store、AutoML、推理
- BigQuery ML：什么时候用、有什么好处

熟悉各种图像和文本 API

理解关键的 MLOps 概念

- 监控：skew 和 drift 检测
- 模型再训练
- 批处理 vs 实时

最好有 ML 基础知识

- 预测 vs 聚类
- 训练数据质量
- 评估指标

需要大致了解 TensorFlow 和 TensorBoard 的使用场景

**Cloud Architect**

约 50 题里有 10 题左右出自两个案例分析（从官方考试页面的 4 个案例中抽取）

- 要用架构师思维（客户的业务价值），而不是工程师思维（技术实现）
- [官方考试页面](https://cloud.google.com/learn/certification/guides/professional-cloud-architect)
- 考前务必读透这些案例

网络知识很重要

- 需要掌握：VPC、隧道、Private Service Connect、Network Peering、CDN、负载均衡、网关、防火墙、Dedicated Interconnect

很多题考分析系统设计（BigQuery、Dataflow、Storage、Looker 等）

部分题考本地迁移和混合云

- 大批量数据迁移
- 保证混合云中数据私网传输的网络配置

这门考试对 ML/AI 涉及不多
