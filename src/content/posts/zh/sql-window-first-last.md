---
title: "SQL 窗口函数：FIRST_VALUE 和 LAST_VALUE"
description: "取每组的第一个和最后一个值、默认窗口范围的坑，附一道 Leetcode 例题。"
date: 2022-10-09
keywords: ["SQL", "window function", "窗口函数", "FIRST_VALUE", "LAST_VALUE"]
category: data
sourceUrl: https://medium.com/@liliu.data/sql-window-function-first-value-and-last-value-193505b2fe16
sourceName: Medium
cover: /images/posts/sql-window-first-last-1.jpg
translated: true
---

做分析报表时，我们经常要找出每组里最极端的值，比如订单最少的客户、客户最近购买的商品等。`FIRST_VALUE` 和 `LAST_VALUE` 这两个窗口函数可以帮我们生成带有这类信息的新列。

![](/images/posts/sql-window-first-last-1.jpg)

*Photo by [Mick Haupt](https://unsplash.com/@rocinante_11?utm_source=medium&utm_medium=referral) on [Unsplash](https://unsplash.com?utm_source=medium&utm_medium=referral)*

## 窗口函数

`FIRST_VALUE` 和 `LAST_VALUE` 是两种窗口函数。简单说，窗口函数在与当前行相关的一组表行上做计算并返回结果。

查询通常包含：

`OVER()`：表明这是一个窗口函数

`PARTITION BY()`：把窗口从整个数据集缩小到各个分组

- 如果要多次使用，可以用窗口别名简化

`ORDER BY`

- frame\_clause：在使用 ORDER BY 时进一步限定函数窗口里的行；不适用于排名函数；默认值：`ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`

常用的窗口函数有：

统计类：`MAX()`、`MIN()`、`SUM()`、`COUNT()`、`AVG()`、`NTILE()`

排名类：`RANK()`、`DENSE_RANK()`（排名不跳号）、`ROW_NUMBER()`

比较类：`LAG()`（前一行）、`LEAD()`（后一行）

## FIRST_VALUE 和 LAST_VALUE

`FIRST_VALUE`：返回指定表达式在窗口范围内第一行的值

`LAST_VALUE`：返回表达式在窗口范围内最后一行的值

- 不小心的话这里会出问题（详见[这里](https://stackoverflow.com/questions/42299101/window-functions-last-valueorder-by-asc-same-as-last-valueorder-by-d)）。窗口子句的默认规则会排除掉本来想要的值。解决办法是
- `LAST_VALUE(ID) OVER (PARTITION BY ID, DATE(TIME) ORDER BY TIME ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)`
- `FIRST_VALUE(ID) OVER (PARTITION BY ID, DATE(TIME) ORDER BY TIME DESC)`

**语法**（Postgres）

```sql
FIRST_VALUE | LAST_VALUE
( expression [ IGNORE NULLS | RESPECT NULLS ] ) OVER
(
[ PARTITION BY expr_list ]
[ ORDER BY order_list frame_clause ]
)
```

## 例题：Leetcode 1972. First and Last Call On the Same Day

**数据**：一张表，字段为 (caller\_id, recipient\_id, call\_time)

**问题**：写一条 SQL，找出在**任意一天**里第一通和最后一通电话都是和**同一个人**的用户 ID。无论是主叫还是被叫都算。

**分析**：

- 主叫和被叫构成一个（无方向的）配对 → 用 `UNION` 得到所有 (caller\_id, recipient\_id) 和 (recipient\_id, caller\_id)
- 对每个用户，要知道他们每天给谁打了电话 → 用 `FIRST_VALUE` 和 `LAST_VALUE`
- 条件是“同一个人” → 用 `WHERE` 过滤结果

**示例查询：**

```sql
# MySQL
WITH ALL_CALLS AS (
    SELECT CALLER_ID, RECIPIENT_ID, CALL_TIME
    FROM CALLS
    UNION
    SELECT RECIPIENT_ID, CALLER_ID, CALL_TIME
    FROM CALLS
),

FIRST_LAST_CALLS AS (
    SELECT 
        DISTINCT CALLER_ID,
        FIRST_VALUE(RECIPIENT_ID) OVER (PARTITION BY CALLER_ID, DATE(CALL_TIME) ORDER BY CALL_TIME) AS FRIST_CALL,
        LAST_VALUE(RECIPIENT_ID) OVER (PARTITION BY CALLER_ID, DATE(CALL_TIME) ORDER BY CALL_TIME ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS LAST_CALL
    FROM ALL_CALLS
)

SELECT 
    DISTINCT CALLER_ID AS user_id
FROM FIRST_LAST_CALLS
WHERE FRIST_CALL = LAST_CALL
```

参考资料：

[https://docs.aws.amazon.com/redshift/latest/dg/r\_WF\_first\_value.html](https://docs.aws.amazon.com/redshift/latest/dg/r_WF_first_value.html)

[https://docs.aws.amazon.com/redshift/latest/dg/r\_Window\_function\_synopsis.html](https://docs.aws.amazon.com/redshift/latest/dg/r_Window_function_synopsis.html)

[https://mode.com/sql-tutorial/sql-window-functions/#basic-windowing-syntax](https://mode.com/sql-tutorial/sql-window-functions/#basic-windowing-syntax)

[https://leetcode.com/problems/first-and-last-call-on-the-same-day/](https://leetcode.com/problems/first-and-last-call-on-the-same-day/)
