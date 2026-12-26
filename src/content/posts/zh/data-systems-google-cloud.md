---
title: "在 Google Cloud 上设计数据系统：原则与案例"
description: "可扩展、可靠、安全、成本、数据管道、实时处理六项原则，附 Wayfair、Walmart、Home Depot 案例。"
date: 2024-07-14
keywords: ["system design", "系统设计", "data engineering", "数据工程", "Google Cloud", "architecture", "架构"]
category: data
sourceUrl: https://medium.com/@liliu.data/principles-and-case-studies-of-designing-data-systems-on-google-cloud-670354cffa80
sourceName: Medium
cover: /images/posts/data-systems-google-cloud-1.jpg
translated: true
---

![](/images/posts/data-systems-google-cloud-1.jpg)

*图片来自 [Mitchell Luo](https://unsplash.com/@mitchel3uo) / [Unsplash](https://unsplash.com)*

### 设计原则

### 1\. 可扩展性

数据量和负载一直在涨，系统要扛得住，性能还不能掉。Google Cloud 在横向和纵向扩展上都有现成的服务和做法。

**横向扩展**：把负载摊到多个实例上。

- **Google Kubernetes Engine (GKE)**：容器化应用按 CPU 或内存用量自动扩缩容；配合蓝绿部署、金丝雀发布，扩容过程更平稳。
- **Cloud Load Balancing**：把入站流量分给多个 Compute Engine 实例，保证高可用；按需选全球或区域负载均衡器。
- **Pub/Sub**：实时消息传递，解耦各组件，接入和处理服务可以各自横向扩展。

**纵向扩展**：给单个实例加 CPU、内存等资源。

- **Compute Engine 自定义机型**：按负载的实际需求配资源，再根据性能指标调整规格。
- **内存优化实例**：内存数据库、数据分析这类吃内存的负载用它。

**无服务器**：按需自动伸缩，不用管底层基础设施。

- **Cloud Functions**：事件驱动的无状态应用，随事件量自动伸缩。
- **Cloud Run**：部署容器化应用，随请求量自动伸缩，很适合微服务和 API。

### 2\. 可靠性与可用性

出故障、流量暴涨时，系统仍然要能用。

**冗余**：跨区域多副本，保证高可用。

- **Cloud Spanner**：全球分布、强一致的 SQL 数据库，自带自动复制和多区域支持。
- **Cloud Bigtable**：低延迟、高吞吐的 NoSQL 数据库，内置跨区域复制容错。

**灾难恢复**：出事时数据保得住、恢复得回来。

- **自动备份**：Cloud SQL 等数据库开启自动备份和时间点恢复，把数据丢失降到最低。
- **Cloud Storage**：开启版本控制和生命周期管理，保留对象历史版本，自动归档。

**监控与告警**：持续盯住系统健康和性能。

- **Cloud Monitoring**：采集应用和基础设施的指标、日志和链路追踪，配看板和告警，问题早发现早处理。
- **Cloud Logging**：集中分析所有服务的日志，排障和应急响应更快。

### 3\. 安全

敏感数据要守住，合规要过得去。

**数据加密**：静态数据和传输中的数据都要加密。

- **Cloud KMS**：管理密钥，加密落盘的敏感数据。
- **SSL/TLS**：在 Cloud Load Balancing 和 Compute Engine 实例上配置，加密传输。

**身份与访问管理**：做细粒度访问控制。

- **Cloud IAM**：按资源定义角色和权限，坚持最小权限原则。
- **OAuth 2.0**：用于 API 和服务的授权与认证。

**安全审计**：定期排查漏洞。

- **Security Command Center**：评估安全态势、识别威胁，对照最佳实践检查。

### 4\. 成本

成本控不住，系统就很难长期扩展下去。

**优化资源配置**

- **Pricing Calculator**：上线前估算成本、做预算。
- **Recommender**：根据实际用量给出省钱建议。

**Spot 和抢占式实例**：非关键负载用便宜算力。

- **抢占式虚拟机**：适合容错的短任务，算力成本最多省 80%。
- **中断处理**：数据处理作业要做好中断处理和检查点，被抢占了能接着跑。

**账单与预算**

- **账单告警**：费用异常上涨时通知你。
- **BigQuery 账单分析**：把账单数据导进 BigQuery，找出可以省的地方。

### 5\. 数据管道与管理

数据要一致、好取用，靠的是扎实的集成和管理。

**ETL 管道**：接入、转换、加载全流程要稳。

- **Dataflow**：流批一体，用 Apache Beam SDK 写复杂的转换和聚合。

**用 Cloud Composer 做编排**：Cloud Composer 是基于 Apache Airflow 的全托管工作流编排服务，可以创建、调度、监控跨服务、跨环境的复杂工作流。几点实践经验：

- **环境配置**：按需求选机型、配环境变量，用 requirements.txt 管理 Python 依赖。
- **DAG 设计**：用有向无环图定义工作流，通过 Airflow operator 调用 Google Cloud 服务（如 BigQueryOperator、DataflowTemplateOperator、GCSBucketOperator）。
- **任务依赖**：用调度和依赖管理控制执行顺序，用 sensor 等条件或事件满足后再跑下游。
- **错误处理与重试**：配好重试和自定义错误处理，别让一次瞬时故障拖垮整个流程。
- **监控与告警**：用 Airflow 日志和监控跟踪执行情况与失败任务，高级告警和可视化接 Cloud Monitoring。

**数据湖与数据仓库**

- **Cloud Storage**：低成本数据湖，存原始数据和非结构化数据。
- **BigQuery**：全托管数仓，用 SQL 分析大数据集；联邦查询可以直接查 Cloud Storage、Bigtable 里的数据，不用搬。

**元数据管理**

- **Data Catalog**：发现、管理、治理各类数据资产的元数据，提升数据质量和一致性。

### 6\. 实时处理

有些应用要求数据一到就能分析、能响应。

**流处理**

- **Pub/Sub**：可靠地接入实时事件，解耦生产者和消费者。
- **Dataflow**：接 Pub/Sub 做实时计算，用窗口和聚合从数据流里提取信息。

**分析与洞察**

- **BigQuery ML**：直接在 BigQuery 里训练和部署模型，做预测分析。
- **Data Studio**：做交互式看板，把结论直观地呈现出来。

### 企业案例

#### Wayfair：数据分析与客户体验

在线家居零售商 **Wayfair** 用 Google Cloud 加强数据分析、改善客户体验。

- **数据集成**：网站分析、客户互动、供应链系统的数据汇入 Cloud Storage 上的统一数据湖。
- **数据处理**：Dataflow 实时清洗转换，保证报表用的数据及时、准确。
- **分析**：BigQuery 在 PB 级数据上跑复杂查询，快速看清客户行为、销售趋势和库存，支撑决策。
- **机器学习**：直接用 BigQuery ML 建模，改进商品推荐和个性化体验。数据不用在系统间来回搬，数据科学家迭代和上线都快。

技术收益：

- 数据处理和存储高效、可扩展。
- 实时掌握客户行为和运营状况。
- 个性化推荐改善了客户体验。

#### Walmart：供应链优化与实时分析

**Walmart** 是全球最大的零售商之一，用 Google Cloud 优化供应链、加强实时分析。

- **数据接入**：销售点系统、供应商数据库、物流平台的数据统一进 Cloud Storage。
- **流处理**：Dataflow 实时处理销售交易和库存更新，供应链一有变化马上能应对。
- **数据仓库**：BigQuery 支撑海量数据上的复杂查询，用于分析销售模式、预测需求、优化库存。
- **流程编排**：Cloud Composer 编排 ETL，数据按时集成、转换、入仓，各系统保持一致。

技术收益：

- 实时处理提升了供应链效率。
- 数仓可扩展，支撑大规模分析。
- 编排和监控自动化，数据工作流简化。

#### The Home Depot：实时分析

The Home Depot 用 BigQuery 做实时分析，改善客户体验和运营。

- **数据接入**：交易系统、客户互动、物联网设备的数据进 BigQuery。
- **实时处理**：Dataflow 处理数据流并写入 BigQuery。
- **分析**：在 TB 级数据上做复杂查询，看客户行为、销售趋势和库存。

技术收益：

- 分析能力高效、可扩展。
- 决策能跟上实时数据。
- 数据集成和管理更简单。

### 参考资料

[**Google Cloud customer stories and case studies**](https://cloud.google.com/customers?hl=en&sr=In4IAxI1EhdBSSBhbmQgTWFjaGluZSBMZWFybmluZxoaUFJPRFVDVF9DQVRFR09SWV9BSV9BTkRfTUwSMRIORGF0YSBBbmFseXRpY3MaH1BST0RVQ1RfQ0FURUdPUllfREFUQV9BTkFMWVRJQ1MaEFByb2R1Y3QgQ2F0ZWdvcnkiNwgEEisSDVUuUy4gJiBDYW5hZGEaGlJFR0lPTl9HUk9VUF9VU19BTkRfQ0FOQURBGgZSZWdpb24iJQgBEiEaH0NPUlBVU19UWVBFX0NVU1RPTUVSX0NBU0VfU1RVRFkoDDoIGgQKAmVuKAE)

[Google Cloud Architecture Framework: System design](https://cloud.google.com/architecture/framework/system-design)

[Preparing for Google Cloud Certification: Cloud Data Engineer Professional Certificate](https://www.coursera.org/professional-certificates/gcp-data-engineering)
