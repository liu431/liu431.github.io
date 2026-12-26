---
title: "为什么考云认证，以及我是怎么考下来的"
description: "从 Azure、AWS 到 Google Cloud：考证带来了什么机会，怎么备考。"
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

2021 年春天我第一次接触云计算，考下了 **Microsoft Azure Fundamentals**。学完就用上了：我主动把公司的新应用部署到 Azure，还把一个本地数据库迁到了 Azure SQL。那家公司不大，我很快成了最懂 Azure 的人，之后类似的项目也放心交给我主导。

2022 年秋天，新工作要用 AWS，我考了 **AWS Solution Architect Associate**。经理们很高兴，鼓励我组织分享，带数据团队的同事一起上手 AWS。

2024 年秋天，团队开始把本地 Hadoop 上的任务迁到 Google Cloud。为了配合迁移，我三个月内拿下了 **Google Cloud Data Engineer**、**ML Engineer** 和 **Cloud Architect** 三个认证，很快吃透了 GCP，赢得了团队信任，也在项目里发挥了实际作用。

就我的经验，考证是提升技能、学到本职工作之外实用知识的好办法。面试中我也发现，当工作或项目经验不够时，中小公司（尤其是咨询公司）很看重认证。进了公司，有证的人往往也能得到更多认可和机会，特别是团队急需云技能的时候。

### 如何准备

**公司内部**

- 最好的材料是内部文档和 wiki 里的各类云上场景。
- 公司出钱的培训和课程，能上就上。
- 向已经上云的团队请教他们的设计。
- 在自己或别的团队里找能优化用云效率的地方，这往往才是学云的最终目的。

**外部资源**

- 看云厂商官网的应用案例和客户故事。
- 读核心服务的官方文档，先建立整体认识。
- 初学者可以用 **Skills Boost**、书和 **Pluralsight**，节奏有时偏慢，但打基础很管用。

基础打好后，做几个解决实际问题的云上小项目，在过程中体会设计取舍，攒第一手经验。临考前做些模拟题，查漏补缺。

### Google Cloud 认证备考要点

下面是 DE、MLE、Architect 三门考试的重点和高效备考方法。

**Data Engineer**

重头是 Dataflow（大规模流批一体数据处理服务）

- 很多公司平时用得不多
- 要搞清适用场景和关键特性
- [Dataflow 官方概览](https://cloud.google.com/dataflow/docs/overview)

存储选型

- 重点是 BigQuery 和 Cloud Storage
- 成本优化手段，例如 Cloud Storage 的存储层级

数据治理

- 什么时候用 Data Loss Prevention 处理敏感数据
- 跨团队、跨域的权限管理

数据库对比

- 关系型：Cloud SQL、Spanner、BigQuery
- NoSQL：Firestore、Bigtable、Datastore

**ML Engineer**

Vertex AI 和 BigQuery ML 占比很大

- Vertex AI 的功能：feature store、AutoML、推理
- BigQuery ML：什么场景用、好在哪

熟悉各类图像和文本 API

掌握关键的 MLOps 概念

- 监控：skew 和 drift 检测
- 模型重训练
- 批处理与实时的取舍

最好有 ML 基础

- 预测与聚类
- 训练数据质量
- 评估指标

大致知道 TensorFlow 和 TensorBoard 用在什么场景

**Cloud Architect**

约 50 题里有 10 题左右来自两个案例分析（从官方考试页面的 4 个案例中抽取）

- 要用架构师思维（客户的业务价值）答题，而不是工程师思维（技术实现）
- [官方考试页面](https://cloud.google.com/learn/certification/guides/professional-cloud-architect)
- 考前务必把这些案例读透

网络知识很重要

- 要掌握：VPC、隧道、Private Service Connect、Network Peering、CDN、负载均衡、网关、防火墙、Dedicated Interconnect

不少题考分析系统设计（BigQuery、Dataflow、Storage、Looker 等）

还有一部分考本地迁移和混合云

- 大批量数据迁移
- 混合云中让数据走私网传输的网络配置

这门考试很少涉及 ML/AI
