---
title: "数据仓库：缓慢变化维（SCD）"
description: "数据仓库里管理历史数据的几种 SCD 类型，附类型 1、2、3 的 SQL 示例。"
date: 2022-10-16
keywords: ["data warehouse", "数据仓库", "SCD", "缓慢变化维", "SQL"]
category: data
sourceUrl: https://medium.com/@liliu.data/data-warehouse-slowly-changing-dimension-4b849962107e
sourceName: Medium
cover: /images/posts/slowly-changing-dimension-1.jpg
translated: true
---

![](/images/posts/slowly-changing-dimension-1.jpg)

*Photo by [Carlos Muza](https://unsplash.com/@kmuza?utm_source=medium&utm_medium=referral) on [Unsplash](https://unsplash.com?utm_source=medium&utm_medium=referral)*

## 不同类型

缓慢变化维（Slowly Changing Dimension）是一种管理维度值历史和变化的方法，这些值变化缓慢且不可预测。它让数据仓库无论业务数据库采用什么策略，都能妥善管理历史，也支持对数值变化做分析报表。管理历史数据主要有 3 种类型：

- 类型 1：覆盖旧数据，不保留历史
- 类型 2：新增一行，保留完整历史
- 类型 3：新增列，保留有限历史

其他策略：

类型 0：始终保留原始值，适用于永不变化的维度属性

类型 4：增加历史表：一张表存当前数据，另一张存变更记录

类型 5：结合类型 1 和 4 的做法

类型 6：结合类型 1、2、3 的做法

## 设计 3 种主要的 SCD 类型

**设计类型 1 SCD**

- 在原位置用新值替换旧值
- 最简单，但不保留历史
- 常用于纠错，或更新历史值对分析无关紧要的信息
- 表结构不变，只影响下游查询结果

**设计类型 2 SCD**

- 原有行保持不变；常用于新增或更新属性值
- 架构上最复杂，但可以无限保存历史
- 在维度表中新增一行，反映所有属性的当前状态
- 最好在维度表和事实表之间用仔细设计的“多步”SQL 处理
- 标明版本顺序
- 使用 \`Current\_Flag\`
- 使用\`生效/失效日期\`
- **Kimball（DW Toolkit）：标志位和生效/失效日期一起用**

**设计类型 3 SCD**

- 通过新增列而不是新增行来反映变化
- “旧值”列和“当前值”列
- 用于灵活但有限的报表
- 适用于维度表中所有行同时变化的场景，例如组织架构调整

## 代码示例

SQL Fiddle 在线示例：[http://sqlfiddle.com/#!9/a5d8bda](http://sqlfiddle.com/#!9/a5d8bda)

假设有一张跟踪产品价格的维度表，可以这样建表并写入一些值：

```sql
CREATE TABLE Product_Price (
id int NOT NULL PRIMARY KEY AUTO_INCREMENT,
product_id INT NOT NULL,
price DECIMAL(8,2) NOT NULL,
effective_date DATE NOT NULL
);

INSERT INTO Product_Price(product_id, price, effective_date) VALUES
(1, 100, '2022-1-1'),
(2, 120, '2022-1-1'),
(3, 150, '2022-1-1');
```

由于通胀和生产成本上升，公司必须把所有产品价格上调 25%。

**场景 1：不关心旧价格（类型 1 SCD）**

```sql
-- Type 1: overwrite old data
UPDATE Product_Price 
SET price=100*1.25, effective_date='2022-1-8' 
WHERE id='1';
UPDATE Product_Price 
SET price=120*1.25, effective_date='2022-1-8' 
WHERE id='2';
UPDATE Product_Price 
SET price=150*1.25, effective_date='2022-1-8' 
WHERE id='3';
```

结果表：

![](/images/posts/slowly-changing-dimension-2.png)

**场景 2：需要跟踪所有价格变化（类型 2 SCD）**

```sql
-- Type 2: use both flag and effective/expiration dates
ALTER TABLE Product_Price
ADD expiration_date DATE,
ADD current_flag BOOLEAN;

UPDATE Product_Price 
SET expiration_date='2022-1-8', current_flag=False  
WHERE product_id='1';
UPDATE Product_Price 
SET expiration_date='2022-1-8', current_flag=False   
WHERE product_id='2';
UPDATE Product_Price 
SET expiration_date='2022-1-8', current_flag=False  
WHERE product_id='3';

INSERT INTO Product_Price(product_id, price, effective_date, current_flag) VALUES
(1, 100*1.25, '2022-1-8', True),
(2, 125*1.25, '2022-1-8', True),
(3, 150*1.25, '2022-1-8', True);
```

结果表：

![](/images/posts/slowly-changing-dimension-3.png)

**场景 3：只关心当前价格和上一次价格（类型 3 SCD）**

```sql
-- Type 3: use two columns
ALTER TABLE Product_Price CHANGE price previous_price DECIMAL(8,2);
ALTER TABLE Product_Price ADD current_price DECIMAL(8,2);
UPDATE Product_Price SET effective_date = '2022-1-8';
UPDATE Product_Price SET current_price = previous_price * 1.25;
```

结果表：

![](/images/posts/slowly-changing-dimension-4.png)

**参考资料**

- Udemy 上 Alan Simon 的 Data Warehouse Fundamentals for Beginners 课程笔记（[https://www.udemy.com/course/data-warehouse-fundamentals-for-beginners/](https://www.udemy.com/course/data-warehouse-fundamentals-for-beginners/)）
- 维基百科 Slowly changing dimension 条目（[https://en.wikipedia.org/wiki/Slowly\_changing\_dimension#Type\_5](https://en.wikipedia.org/wiki/Slowly_changing_dimension#Type_5)）
