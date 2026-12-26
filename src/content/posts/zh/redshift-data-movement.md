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

Amazon Redshift 是最早流行起来的云数仓，在 AWS 上做数据方案绕不开它。这篇总结它的特点，以及数据怎么进、怎么出。

### 特点

- 基于 PostgreSQL；**OLAP（在线分析处理）**
- **列式存储**的大规模并行处理数据仓库
- 磁盘 I/O 和读盘数据量都大幅减少
- 负载分摊到多个节点
- 架构
- a) 一个 leader 节点，负责生成查询计划、汇总结果
- b) 多个 compute 节点执行查询，结果交回 leader
- 数据落在基于 S3 的 Redshift 托管存储里，热数据以压缩列存格式缓存在计算节点的本地 SSD
- 表数据按 slice 切分，以逻辑块链的方式存放
- 结构：`Cluster -> Database → Schema → Tables → Data partition`
- 适合批量写入和聚合查询
- 备份恢复由服务托管
- 安全：VPC、访问集群用 IAM、加密用 KMS
- 用 CloudWatch 监控

### 数据怎么进来？

用 COPY 命令从 S3 导入

- Airflow 的 `S3ToRedshiftOperator` 会生成把 S3 对象复制到 Redshift 表的命令
- Enhanced VPC Routing：让集群和数据源之间的 COPY、UNLOAD 流量全部走 VPC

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

- Redshift 不支持用一条 *merge* 语句（即 *upsert*）完成插入和更新。
- 常规做法：先载入暂存表，再和目标表 join，分别执行 UPDATE 和 INSERT。
- `upsert` 的效果是行已存在就更新，避免表里出现重复记录。

联邦查询（Federation）

- 直接查 Amazon RDS 里的数据，不用复制、不用同步
- 比查物化表慢一些

Spectrum

- 直接查 S3 上的文本、JSON、Parquet、Avro 等文件
- S3 便宜，省 Redshift 存储空间，数据湖场景常用
- 文件没有针对查询做存储优化，会慢一些

### 数据怎么出去？

BI 工具

- 例如 Looker、QuickSight、Tableau、Power BI
- 配好带凭证的连接串即可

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
