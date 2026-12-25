---
title: "Amazon Redshift 的数据导入与导出方式"
description: "Redshift 的特点，以及把数据导进去、取出来的各种方式。"
date: 2023-01-09
keywords: ["Redshift", "AWS", "data warehouse", "数据仓库", "ETL"]
category: data
sourceUrl: https://medium.com/@liliu.data/amazon-redshift-260d17cf29ef
sourceName: Medium
cover: /images/posts/redshift-data-movement-1.jpg
translated: true
---

![](/images/posts/redshift-data-movement-1.jpg)

*Photo by [Mika Baumeister](https://unsplash.com/@mbaumi?utm_source=medium&utm_medium=referral) on [Unsplash](https://unsplash.com?utm_source=medium&utm_medium=referral)*

Amazon Redshift 是第一个流行起来的云数据仓库，在 AWS 生态里设计数据方案时是个关键组件。这篇文章总结了 Redshift 的产品特点、把数据导入 Redshift 的各种方式，以及访问其中数据的常见方法。

### 特点

- 基于 PostgreSQL；**OLAP（在线分析处理）**
- **列式存储**的大规模并行处理数据仓库
- 大幅降低整体磁盘 I/O 和需要从磁盘读取的数据量
- 把工作负载分布到不同节点
- 组成部分
- a) 一个协调（leader）节点，负责查询规划和结果汇总
- b) 多个工作（compute）节点执行查询，并把结果发给 leader
- 数据存放在以 S3 为底层的 Redshift 托管存储中，并以压缩的列式格式缓存在计算节点本地的 SSD 上
- 表数据被划分为数据切片，以逻辑块链的形式存储
- 结构：`Cluster -> Database → Schema → Tables → Data partition`
- 针对批量加载和聚合读取做了优化
- 托管的备份与恢复
- 安全：VPC、访问集群用 IAM、加密用 KMS
- 用 CloudWatch 监控

### 数据怎么进来？

用 COPY 命令从 S3 导入

- Airflow 的 `S3ToRedshiftOperator` 会生成把 S3 对象复制到 Redshift 表的命令
- 增强型 VPC 路由：强制集群和数据源之间的所有 COPY、UNLOAD 流量走 VPC

```sql
copy customer
from 's3://mybucket/data'
iam_role 'arn:aws:iam::000:role/Role'
```

带 JDBC 驱动的 EC2 实例

Kinesis Data Firehose

DynamoDB

AWS Database Migration Service

Upsert（更新 + 插入）

- Redshift 不支持用单条 *merge* 语句（更新或插入，也叫 *upsert*）从一个数据源插入和更新数据。
- 做法是先把数据加载到暂存表，再用暂存表关联目标表，执行一条 UPDATE 和一条 INSERT。
- `upsert` 在要插入的行已存在时改为更新，这样 Redshift 表里就不会再有重复记录。

联邦查询（Federation）

- 可以直接查询 Amazon RDS 里的数据，不需要复制和同步
- 查询速度比物化表稍慢

Spectrum

- 可以直接查询 S3 里的平面文件、JSON、Parquet、Avro 等
- S3 存储更便宜，能节省 Redshift 空间；常用于数据湖
- 存储没有做优化，查询稍慢

### 数据怎么出去？

BI 工具

- 例如 Looker、QuickSight、Tableau、Power BI
- 用带凭证的连接串连接 Redshift

[用 Python 查询](https://hex.tech/blog/connecting-redshift-python/)

- [Redshift Python 连接器](https://docs.aws.amazon.com/redshift/latest/mgmt/python-connect-examples.html) `redshift_connector`
- Python 的 PostgreSQL 适配器 `psycopg2`
- 可连接任意数据库的 Python 工具包 `SQLAlchemy`

查询编辑器

- Redshift 控制台（适合快速查询）
- SQL 客户端（例如免费的 DBeaver、带插件的 VS Code、付费的 JetBrains DataGrip）

SaaS 工具

- 数据转换：dbt Cloud
- 监控：Monte Carlo
- …
