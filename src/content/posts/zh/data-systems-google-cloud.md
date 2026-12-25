---
title: "在 Google Cloud 上设计数据系统：原则与案例"
description: "从可扩展、可靠、安全、成本、数据管道到实时处理六大原则，附 Wayfair、Walmart、Home Depot 案例。"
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

可扩展性指系统能在不牺牲性能的前提下应对不断增长的数据量和负载。Google Cloud 提供了多种服务和策略来实现横向与纵向扩展。

**横向扩展**：把负载分散到多个实例。

- **Google Kubernetes Engine (GKE)**：管理容器化应用，按 CPU 或内存自动横向扩缩；配合蓝绿部署和金丝雀发布。
- **Cloud Load Balancing**：把流量分发到多个 Compute Engine 实例，按需选择全局或区域负载均衡。
- **Pub/Sub**：实时消息与组件解耦，让数据接入和处理服务可以横向扩展。

**纵向扩展**：增加单个实例的资源。

- **自定义机型**：让配置精确匹配负载需求，并根据性能指标调整。
- **内存优化型实例**：用于内存数据库、数据分析等内存密集场景。

**Serverless**：按需自动扩缩，无需管理底层设施。

- **Cloud Functions**：事件驱动、无状态应用。
- **Cloud Run**：按请求量自动扩缩的容器服务，适合微服务和 API。

### 2\. 可靠性与可用性

即使发生故障或需求激增，系统仍应可用。

**冗余**：跨区域数据冗余。

- **Cloud Spanner**：全球分布、强一致的 SQL 数据库，支持自动复制和多区域。
- **Cloud Bigtable**：低延迟、高吞吐的 NoSQL 数据库，内置跨区域复制。

**容灾**

- **自动备份**：为 Cloud SQL 等配置自动备份，支持时间点恢复。
- **Cloud Storage**：用版本控制和生命周期管理保留多版本并自动归档。

**监控与告警**

- **Cloud Monitoring**：收集指标、日志和链路，建看板和告警。
- **Cloud Logging**：汇总分析日志，快速排障。

### 3\. 安全

**数据加密**：静态与传输中都要加密。

- **Cloud KMS**：管理密钥，加密静态敏感数据。
- **SSL/TLS**：在负载均衡和实例上配置传输加密。

**身份与访问管理**

- **Cloud IAM**：定义角色和权限，遵循最小权限原则。
- **OAuth 2.0**：保护 API 和服务。

**安全审计**

- **Security Command Center**：评估安全态势、识别威胁、确保合规。

### 4\. 成本效率

**资源优化**

- **Pricing Calculator**：估算成本、规划预算。
- **Recommender**：获取资源优化和降本建议。

**Spot / 抢占式实例**

- 非关键、可容错的短任务使用抢占式 VM，计算成本最多可省 80%。
- 做好中断处理和检查点。

**账单与预算**

- **账单告警**：费用异常增长时通知。
- **用 BigQuery 分析账单**：发现节省机会。

### 5\. 数据管道与管理

**ETL 管道**

- **Dataflow**：流批处理，用 Apache Beam SDK 定义复杂转换和聚合。

**用 Cloud Composer 编排**：它是基于 Apache Airflow 的全托管工作流编排服务。

- **环境配置**：选择合适机型、环境变量，用 requirements.txt 管理依赖。
- **DAG 设计**：用有向无环图定义流程，借助丰富的 operator（BigQueryOperator、DataflowTemplateOperator 等）对接各服务。
- **任务依赖**：用调度和依赖管理功能，用 sensor 等待条件满足。
- **错误处理与重试**：避免瞬时问题导致整个流程失败。
- **监控告警**：追踪任务执行和失败，并接入 Cloud Monitoring。

**数据湖与数仓**

- **Cloud Storage**：低成本数据湖，存原始和非结构化数据。
- **BigQuery**：全托管数仓；用联邦查询直接分析 Cloud Storage、Bigtable 等处的数据。

**元数据管理**

- **Data Catalog**：发现、管理和治理元数据，提升质量与一致性。

### 6\. 实时处理

**流处理**

- **Pub/Sub**：可靠的实时消息和事件接入，解耦生产者与消费者。
- **Dataflow**：与 Pub/Sub 结合做窗口和聚合计算。

**分析与洞察**

- **BigQuery ML**：直接在 BigQuery 里训练和部署模型。
- **Data Studio**：做交互式看板。

### 公司案例

#### Wayfair：增强数据分析与客户体验

线上家居零售商 Wayfair 用 Google Cloud 提升分析能力和客户体验。

- **数据整合**：把网站分析、客户互动、供应链等数据汇入 Cloud Storage 数据湖。
- **数据处理**：用 Dataflow 实时处理转换。
- **BigQuery 分析**：在 PB 级数据上分析客户行为、销售趋势和库存，快速做数据驱动决策。
- **BigQuery ML**：直接建模优化推荐和个性化，无需在系统间搬数据。

技术收益：高效可扩展的处理与存储；实时洞察；个性化推荐提升体验。

#### Walmart：供应链优化与实时分析

- **数据接入**：POS、供应商数据库、物流平台的数据汇入 Cloud Storage。
- **Dataflow 流处理**：实时处理销售和库存更新，即时响应、优化供应链。
- **BigQuery 数仓**：分析销售规律、预测需求、优化库存。
- **Cloud Composer 编排**：管理复杂的 ETL 流程，保证数据一致性。

技术收益：实时分析提升供应链效率；可扩展的数仓；自动编排与监控简化流程。

#### The Home Depot：实时分析

- **数据接入**：交易系统、客户互动、IoT 设备数据写入 BigQuery。
- **实时处理**：用 Dataflow 处理流数据。
- **分析洞察**：在 TB 级数据上查询客户行为、销售趋势和库存。

技术收益：高效的数据分析；实时决策；更简单的数据整合与管理。

### 参考资料

- [Google Cloud 客户案例](https://cloud.google.com/customers)
- [Google Cloud Architecture Framework: System design](https://cloud.google.com/architecture/framework/system-design)
- [Cloud Data Engineer Professional Certificate](https://www.coursera.org/professional-certificates/gcp-data-engineering)
