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

做分析时经常要取每组里排头或排尾的值，比如订单最少的客户、某个客户最近买的商品。`FIRST_VALUE` 和 `LAST_VALUE` 这两个窗口函数正好干这个。

![](/images/posts/sql-window-first-last-1.jpg)

*Photo by [Mick Haupt](https://unsplash.com/@rocinante_11?utm_source=medium&utm_medium=referral) on [Unsplash](https://unsplash.com?utm_source=medium&utm_medium=referral)*

## 窗口函数

窗口函数就是在“和当前行相关的一组行”上做计算，再把结果返回到当前行。

写法上一般有这几部分：

`OVER()`：声明这是窗口函数

`PARTITION BY()`：按组切窗口，而不是在整个数据集上算

- 同一个窗口要用多次，可以起别名

`ORDER BY`

- frame\_clause：在使用 ORDER BY 时进一步限定函数窗口里的行；不适用于排名函数；默认值：`ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`

常用的窗口函数有：

统计类：`MAX()`、`MIN()`、`SUM()`、`COUNT()`、`AVG()`、`NTILE()`

排名类：`RANK()`、`DENSE_RANK()`（排名不跳号）、`ROW_NUMBER()`

比较类：`LAG()`（前一行）、`LEAD()`（后一行）

## FIRST_VALUE 和 LAST_VALUE

`FIRST_VALUE`：返回指定表达式在窗口范围内第一行的值

`LAST_VALUE`：返回表达式在窗口范围内最后一行的值

- 这里很容易踩坑（详见[这里](https://stackoverflow.com/questions/42299101/window-functions-last-valueorder-by-asc-same-as-last-valueorder-by-d)）。默认的窗口范围会把你想要的值排除在外，解决办法：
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

**数据**：一张通话表，字段是 (caller\_id, recipient\_id, call\_time)

**问题**：写 SQL 找出这样的用户：**某一天**里第一通和最后一通电话是和**同一个人**打的。主叫、被叫都算。

**分析**：

- 通话不分方向 → 用 `UNION` 把 (caller\_id, recipient\_id) 和 (recipient\_id, caller\_id) 合在一起
- 要知道每个用户每天首末两通的对象 → 用 `FIRST_VALUE` 和 `LAST_VALUE`
- “同一个人” → 用 `WHERE` 过滤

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
