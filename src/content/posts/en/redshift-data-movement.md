---
title: "Ways to Move Data into and out of Amazon Redshift"
description: "Redshift highlights and the ways to get data in and out of it."
date: 2023-01-09
keywords: ["Redshift", "AWS", "data warehouse", "数据仓库", "ETL"]
category: data
sourceUrl: https://medium.com/@liliu.data/amazon-redshift-260d17cf29ef
sourceName: Medium
cover: /images/posts/redshift-data-movement-1.jpg
---

![](/images/posts/redshift-data-movement-1.jpg)

*Photo by [Mika Baumeister](https://unsplash.com/@mbaumi?utm_source=medium&utm_medium=referral) on [Unsplash](https://unsplash.com?utm_source=medium&utm_medium=referral)*

Amazon Redshift was the first popular cloud data warehouse. It is a key element when designing data solutions within AWS ecosystems. In this article, I summarized the highlights of Redshift’s product offerings, various ways to get data into Redshift, and common ways to access data in Redshift.

### Highlights

- Based on PostgreSQL; **OLAP (online analytical processing)**
- A **column-oriented** massively parallel processing data warehouse
- drastically reduces the overall disk I/O requirements and the amount of data you need to load from the disk.
- distribute workload on different nodes
- Consist of
- a)a single coordinator (leader) node to query planning, results aggregation
- b) multiple worker (compute) node to perform queries, send results to leader
- Data is stored on Redshift Managed Storage, backed by S3, and cached in compute nodes on locally-attached SSDs in a compressed column-oriented format
- A table’s data is partitioned into data slices and stored as logical chains of blocks
- Structure: `Cluster -> Database → Schema → Tables → Data partition`
- Optimized for bulk loading and reading aggregate data
- Backup and restore as a managed service
- Security VPC, IAM for accessing cluster, KMS for encryption
- Monitoring by CloudWatch

### How data can be accessed?

S3 using COPY command

- Airflow’s `S3ToRedshiftOperator` generates the command to copy S3 object to Redshift table
- Enhanced VPC routing: forces all COPY and UNLOAD traffic moving between cluster and data repo through VPCs

```sql
copy customer
from 's3://mybucket/data'
iam_role 'arn:aws:iam::000:role/Role'
```

EC2 instance with JDBC driver

Kinesis data firehouse

DynamoDB

AWS Database Migration Service

Upsert (update + insert) command

- Redshift doesn’t support a single *merge* statement (update or insert, also known as an *upsert*) to insert and update data from a single data source.
- Instead, load your data into a staging table and then join the staging table with your target table for an UPDATE statement and an INSERT statement.
- The `upsert` feature inserts or updates data if the row that is being inserted already exists in the table. By using this operation, the Redshift tables will no longer have duplicate records.

Federation

- Allows querying data in Amazon RDS directly without the need to copy data over and sync
- The query speed is a bit slower than having the materialized table

Spectrum

- Allows Redshift users to query flat files, json objects, parquets, Avro, etc sitting directly in S3
- Save space in Redshift as S3 storage is cheaper; commonly used for Data Lake
- The query speed is a bit slower as the storage is not optimized

### How data can get out?

BI tools

- For example, Looker, QuickSight, Tableau, Power BI
- Can connect to Redshift with the connection string with the credential

[Query from Python](https://hex.tech/blog/connecting-redshift-python/)

- [Redshift Python connector](https://docs.aws.amazon.com/redshift/latest/mgmt/python-connect-examples.html) `redshift_connector`
- PostgreSQL database adapter for Python `psycopg2`
- Database toolkit for connecting to any database from Python `SQLAlchemy`

Query editor

- Redshift console (useful for quick query)
- SQL clients (For example, DBeaver (free), VS Code with Extensions, Jetbrains Datagrip (Paid))

SaaS tools

- Transformation: dbt Cloud
- Monitoring: Monte Carlo
- …
