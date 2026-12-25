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

可扩展性是数据系统设计的关键，让系统能应对不断增长的数据量和工作负载而不牺牲性能。Google Cloud 提供多种服务和策略来实现横向和纵向扩展。

**横向扩展**：把工作负载分布到多个实例，处理大规模任务。

- **Google Kubernetes Engine (GKE)**：用 GKE 管理可按 CPU 或内存用量自动横向扩展的容器化应用。采用蓝绿部署、金丝雀发布等部署策略保证平滑扩展。
- **Cloud Load Balancing**：把进来的网络流量分发到多个 Compute Engine 实例，保证高可用和可靠。按应用需要使用全球或区域负载均衡器。
- **Pub/Sub**：用 Pub/Sub 做实时消息传递、解耦系统组件，让数据接入和处理服务可以横向扩展。

**纵向扩展**：增加单个实例的资源（CPU、内存等）以承受更高负载。

- **Compute Engine 自定义机器类型**：配置自定义机型，精确匹配工作负载的资源需求。根据性能指标动态调整机型和规格。
- **内存优化实例**：对需要大内存的负载（如内存数据库、数据分析应用）使用内存优化实例。

**无服务器选项**：按需求自动伸缩资源，无需管理底层基础设施。

- **Cloud Functions**：用于事件驱动的无状态应用，按进来的事件数量自动伸缩。
- **Cloud Run**：部署容器化应用，按请求量自动伸缩，很适合微服务和 API 端点。

### 2\. 可靠性与可用性

可靠性和可用性确保数据系统在故障或需求激增时依然有韧性、可访问。

**冗余**：跨多个区域做数据冗余，保证高可用。

- **Cloud Spanner**：全球分布、强一致的 SQL 数据库，提供自动复制和多区域支持。
- **Cloud Bigtable**：面向低延迟、高吞吐负载的 NoSQL 数据库，内置跨区域复制以实现容错。

**灾难恢复**：保证故障时的数据保护和恢复。

- **自动备份**：为 Cloud SQL 等数据库配置自动备份，支持时间点恢复，尽量减少数据丢失。
- **Cloud Storage**：启用版本控制和生命周期管理，保留对象的多个版本并自动归档数据。

**监控与告警**：持续监控系统健康和性能。

- **Cloud Monitoring**：收集应用和基础设施的指标、日志和链路追踪。搭建看板和告警，主动发现并解决问题。
- **Cloud Logging**：汇总分析所有服务的日志，便于快速排障和响应事故。

### 3\. 安全

安全对保护敏感数据、确保合规至关重要。

**数据加密**：对静态和传输中的数据加密，防止未授权访问。

- **Cloud KMS**：用密钥管理服务管理加密密钥，加密静态敏感数据。
- **SSL/TLS 加密**：通过 Cloud Load Balancing 和 Compute Engine 实例配置 SSL/TLS，加密传输中的数据。

**身份与访问管理**：实施细粒度访问控制。

- **Cloud IAM**：为资源定义角色和权限。贯彻最小权限原则，限制对敏感数据和资源的访问。
- **OAuth 2.0**：用 OAuth 2.0 做授权和认证，保护 API 和服务。

**安全审计**：定期做安全审计，找出漏洞。

- **Security Command Center**：评估安全态势、识别威胁，确保符合安全最佳实践。

### 4\. 成本效率

优化成本是维持可持续、可扩展数据系统的关键。

**优化资源分配**：用工具预测成本、优化资源使用。

- **Pricing Calculator**：用 Google Cloud 价格计算器估算成本、规划基础设施预算。
- **Recommender**：利用 Recommender 获取优化资源用量、降低成本的洞察和建议。

**Spot 和抢占式实例**：对非关键负载使用更便宜的算力以降低成本。

- **抢占式虚拟机**：用于容错、短时的负载，算力成本最多可省 80%。
- **作业中断处理**：在数据处理作业中实现中断处理和检查点，有效应对抢占。

**账单与预算管理**：监控和控制支出。

- **账单告警**：设置告警，在成本意外上涨时通知你。
- **BigQuery 账单分析**：用 BigQuery 分析账单数据，找出省钱机会、优化资源分配。

### 5\. 数据管道与管理

高效的数据集成和管理，对保证数据一致性和可访问性至关重要。

**ETL 管道**：为数据接入、转换和加载设计稳健的 ETL 流程。

- **Dataflow**：用于流处理和批处理，支持实时和定时数据处理管道。用 Apache Beam SDK 定义复杂的转换和聚合。

**用 Cloud Composer 做数据编排**：Cloud Composer 是基于 Apache Airflow 的全托管工作流编排服务，可以创建、调度和监控跨多个服务和环境的复杂工作流。以下是使用它的一些技术细节和最佳实践：

- **环境配置**：按具体需求配置 Cloud Composer 环境，包括选择合适的机型、配置环境变量、通过 requirements.txt 管理 Python 依赖。
- **DAG 设计**：设计有向无环图（DAG）来定义工作流。用 Airflow 丰富的 operator 与 Google Cloud 服务交互（如 BigQueryOperator、DataflowTemplateOperator、GCSBucketOperator）。
- **任务依赖**：用 Airflow 的调度和依赖管理功能管理任务依赖。用 sensor 等待特定条件或事件后再执行下游任务。
- **错误处理与重试**：在 DAG 中实现稳健的错误处理和重试，避免瞬时问题导致工作流失败。利用 Airflow 内置重试机制和自定义错误处理逻辑。
- **监控与告警**：为工作流设置监控告警。用 Airflow 的日志和监控功能跟踪任务执行、性能和失败。接入 Cloud Monitoring 做高级告警和可视化。

**数据湖与数据仓库**：实现可扩展的数据存储方案。

- **Cloud Storage**：作为经济高效的数据湖，存放原始和非结构化数据。
- **BigQuery**：全托管数据仓库，支持对大数据集做 SQL 分析。用联邦查询分析 Cloud Storage、Bigtable 等来源的数据而无需搬移。

**元数据管理**：保证数据治理和质量。

- **Data Catalog**：发现、管理和治理各数据资产的元数据，提升数据质量和一致性。

### 6\. 实时处理

对需要即时洞察和行动的应用，实时处理能力必不可少。

**流处理**：实现实时数据处理流程。

- **Pub/Sub**：用于可靠的实时消息和事件接入，解耦数据生产者和消费者。
- **Dataflow**：Pub/Sub 配合 Dataflow 做实时处理，用窗口和聚合函数从流数据中提取洞察。

**分析与洞察**：从数据中得出可执行的洞察。

- **BigQuery ML**：直接在 BigQuery 内构建和部署机器学习模型，做高级分析和预测建模。
- **Data Studio**：创建交互式看板和可视化，以易懂的形式呈现洞察。

### 企业应用案例

#### Wayfair：增强数据分析与客户体验

领先的在线家居零售商 **Wayfair** 利用 Google Cloud 增强数据分析能力、改善客户体验。

- **数据集成**：Wayfair 把网站分析、客户互动、供应链系统等各来源的数据汇入 Google Cloud Storage 上的集中数据湖。
- **数据处理**：用 Dataflow 实时处理和转换数据，保证分析和报表所用数据及时准确。
- **用 BigQuery 做分析**：Wayfair 用 BigQuery 做大规模数据分析，快速洞察客户行为、销售趋势和库存管理。能在 PB 级数据上跑复杂查询，使其可以快速做数据驱动决策。
- **用 BigQuery ML 做机器学习**：Wayfair 直接在 BigQuery 内构建和部署模型，增强商品推荐、个性化客户体验。数据科学家无需在系统间搬数据即可快速迭代和部署。

技术收益：

- 可扩展、高效的数据处理和存储。
- 对客户行为和运营表现的实时洞察。
- 通过个性化推荐提升客户体验。

#### Walmart：供应链优化与实时分析

全球最大零售商之一 **Walmart** 利用 Google Cloud 优化供应链、增强实时分析能力。

- **数据接入与集成**：Walmart 把销售点系统、供应商数据库、物流平台等来源的数据接入 Cloud Storage 集中管理。
- **用 Dataflow 做流处理**：实时处理销售交易、库存更新等流数据。这让 Walmart 能即时监控和应对变化，优化供应链运营。
- **用 BigQuery 做数据仓库**：以 BigQuery 为数仓，高效查询大数据集。其处理海量数据和复杂分析查询的能力，帮助 Walmart 分析销售模式、预测需求、优化库存。
- **用 Cloud Composer 做流程编排**：编排 ETL 流程，保证数据顺畅地集成、转换并加载到 BigQuery，高效管理复杂数据工作流、维持各系统数据一致。

技术收益：

- 通过实时数据处理和分析提升供应链效率。
- 支撑大规模分析的可扩展数据仓库。
- 以自动化编排和监控简化数据工作流。

#### The Home Depot 的实时分析

The Home Depot 利用 BigQuery 做实时分析，改善客户体验、优化运营。

- **数据接入**：把交易系统、客户互动、物联网设备等来源的数据接入 BigQuery。
- **实时处理**：用 Dataflow 处理流数据并载入 BigQuery 做实时分析。
- **分析与洞察**：在 TB 级数据上执行复杂查询，洞察客户行为、销售趋势和库存管理。

技术收益：

- 可扩展、高效的数据分析。
- 实时洞察与决策能力。
- 更简单的数据集成和管理。

### 参考资料

[**Google Cloud customer stories and case studies**](https://cloud.google.com/customers?hl=en&sr=In4IAxI1EhdBSSBhbmQgTWFjaGluZSBMZWFybmluZxoaUFJPRFVDVF9DQVRFR09SWV9BSV9BTkRfTUwSMRIORGF0YSBBbmFseXRpY3MaH1BST0RVQ1RfQ0FURUdPUllfREFUQV9BTkFMWVRJQ1MaEFByb2R1Y3QgQ2F0ZWdvcnkiNwgEEisSDVUuUy4gJiBDYW5hZGEaGlJFR0lPTl9HUk9VUF9VU19BTkRfQ0FOQURBGgZSZWdpb24iJQgBEiEaH0NPUlBVU19UWVBFX0NVU1RPTUVSX0NBU0VfU1RVRFkoDDoIGgQKAmVuKAE)

[Google Cloud Architecture Framework: System design](https://cloud.google.com/architecture/framework/system-design)

[Preparing for Google Cloud Certification: Cloud Data Engineer Professional Certificate](https://www.coursera.org/professional-certificates/gcp-data-engineering)
