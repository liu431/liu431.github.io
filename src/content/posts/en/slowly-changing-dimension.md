---
title: "Data Warehouse — Slowly Changing Dimension"
description: "SCD types for managing history in a data warehouse, with SQL examples for types 1, 2 and 3."
date: 2022-10-16
keywords: ["data warehouse", "数据仓库", "SCD", "缓慢变化维", "SQL"]
category: data
sourceUrl: https://medium.com/@liliu.data/data-warehouse-slowly-changing-dimension-4b849962107e
sourceName: Medium
cover: /images/posts/slowly-changing-dimension-1.jpg
---

![](/images/posts/slowly-changing-dimension-1.jpg)

*Photo by [Carlos Muza](https://unsplash.com/@kmuza?utm_source=medium&utm_medium=referral) on [Unsplash](https://unsplash.com?utm_source=medium&utm_medium=referral)*

## Different types

Slowly Changing Dimension is a technique to manage history and change of dimension values that got changed slowly and unpredictably. It enables the data warehouse to appropriately manage history regardless of policies in transactional databases. It also allows for analytics reporting on value changes. There are 3 main types for managing historical data:

- Type 1: overwrite old data; no history retention
- Type 2: maintain unlimited history with a new row
- Type 3: maintain limited history with new columns

Other policies:

Type 0: always retaining original value and is useful for dimension attributes that never change

Type 4: add history table: one keeps the current data and the other keeps the changes

Type 5: combines the approaches of types 1 and 4

Type 6: combines the approaches of types 1, 2 and 3

## Designing 3 main SCD types

**Design a Type 1 SCD**

- Replace old value with new value at the same place
- Simplest, but no history maintained
- Common for correct errors or updating information that historical values don’t matter to analytics
- Table structures remain the same, so would only affect the downstream queries results

**Design a Type 2 SCD**

- The existing row remains as-is; common for new/update attribute value
- Most architecturally complex, but unlimited representation of history
- A new row is added to the dim table and reflects the current state of all attributes
- Best handled through careful “multi-step” SQL between dim tables and fact tables
- Indicate the order of versions
- Use \`Current\_Flag\`
- Use \`effective/expiration dates\`
- **Kimball (DW Toolkit): use both flag and effective/expiration dates**

**Design a Type 3 SCD**

- Add new column rather than a new row to reflect changes
- “Old value” column and “current value” column
- For flexible but limited reporting
- Use case where every row in a dim table is changed at the same time, such as reorganization

## Code Example

Link to online codepad on SQL Fiddle: [http://sqlfiddle.com/#!9/a5d8bda](http://sqlfiddle.com/#!9/a5d8bda)

Suppose we have a dimension table to track the product prices, we can create the table with some values using the following:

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

Due to the inflation and rising cost of production, the company has to raise 25% of all product prices.

**Scenario 1: we don’t care about the old prices (Type 1 SCD)**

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

Result table:

![](/images/posts/slowly-changing-dimension-2.png)

**Scenario 2: we need to track all price changes (Type 2 SCD)**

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

Result table:

![](/images/posts/slowly-changing-dimension-3.png)

**Scenario 3: we only care about current and previous prices (Type 3 SCD)**

```sql
-- Type 3: use two columns
ALTER TABLE Product_Price CHANGE price previous_price DECIMAL(8,2);
ALTER TABLE Product_Price ADD current_price DECIMAL(8,2);
UPDATE Product_Price SET effective_date = '2022-1-8';
UPDATE Product_Price SET current_price = previous_price * 1.25;
```

Result table:

![](/images/posts/slowly-changing-dimension-4.png)

**References**

- Note from Alan Simon’s Data Warehouse Fundamentals for Beginners course on Udemy ([https://www.udemy.com/course/data-warehouse-fundamentals-for-beginners/](https://www.udemy.com/course/data-warehouse-fundamentals-for-beginners/))
- Wiki page on Slowly changing dimension ([https://en.wikipedia.org/wiki/Slowly\_changing\_dimension#Type\_5](https://en.wikipedia.org/wiki/Slowly_changing_dimension#Type_5))
