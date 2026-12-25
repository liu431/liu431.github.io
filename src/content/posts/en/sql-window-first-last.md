---
title: "SQL Window Function — FIRST_VALUE and LAST_VALUE"
description: "Finding the first and last value in each group, the default frame pitfall, and a Leetcode example."
date: 2022-10-09
keywords: ["SQL", "window function", "窗口函数", "FIRST_VALUE", "LAST_VALUE"]
category: data
sourceUrl: https://medium.com/@liliu.data/sql-window-function-first-value-and-last-value-193505b2fe16
sourceName: Medium
cover: /images/posts/sql-window-first-last-1.jpg
---

In analytics reporting, we often need to find the most extreme values within groups, such as the customer with the least orders, the latest item that the customer purchased, etc. The two window functions `FIRST_VALUE` and `LAST_VALUE` will be helpful to get this new column with the information we need.

![](/images/posts/sql-window-first-last-1.jpg)

*Photo by [Mick Haupt](https://unsplash.com/@rocinante_11?utm_source=medium&utm_medium=referral) on [Unsplash](https://unsplash.com?utm_source=medium&utm_medium=referral)*

## Window function

`FIRST_VALUE` and `LAST_VALUE` are two types of window functions. Simply put, the window function performs a calculation across a set of table rows that are related to the current row and returns the value.

The query would usually have:

`OVER()`: designates it as a window function

`PARTITION BY()`: narrow the window from the entire dataset to individual groups

- could be simplified using a window alias if you need to apply it multiple times

`ORDER BY`

- frame\_clause: further refines the set of rows in a function’s window when using ORDER BY; doesn’t apply to ranking functions; default: `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`

Some commonly used window functions include:

Statistics: `MAX()`, `MIN()`, `SUM()`, `COUNT()`, `AVG()`, `NTILE()`

Ranking: `RANK()`, `DENSE_RANK()` (no gaps in the returned ranks), `ROW_NUMBER()`

Comparison: `LAG()` (previous row), `LEAD()` (following row)

## FIRST_VALUE and LAST_VALUE

`FIRST_VALUE` : returns the value of the specified expression with respect to the first row in the window frame

`LAST_VALUE`: returns the value of the expression with respect to the last row in the frame

- This actually is problematic if not careful (See more [here](https://stackoverflow.com/questions/42299101/window-functions-last-valueorder-by-asc-same-as-last-valueorder-by-d)). The default rules for windowing clauses remove the values that are intended. So the workaround is
- `LAST_VALUE(ID) OVER (PARTITION BY ID, DATE(TIME) ORDER BY TIME ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)`
- `FIRST_VALUE(ID) OVER (PARTITION BY ID, DATE(TIME) ORDER BY TIME DESC)`

**Syntax** (Postgres)

```sql
FIRST_VALUE | LAST_VALUE
( expression [ IGNORE NULLS | RESPECT NULLS ] ) OVER
(
[ PARTITION BY expr_list ]
[ ORDER BY order_list frame_clause ]
)
```

## Example: Leetcode 1972. First and Last Call On the Same Day

**Data**: Table with fields (caller\_id, recipient\_id, call\_time)

**Question**: Write an SQL query to report the IDs of the users whose first and last calls on **any day** were with **the same person**. Calls are counted regardless of being the caller or the recipient.

**Analysis**:

- The caller and recipient form a pair (undirected) → Use `UNION` to get all pairs of (caller\_id, recipient\_id) and (recipient\_id, caller\_id)
- For each user, we need to know who did they call on each date → Use `FIRST_VALUE` and `LAST_VALUE`
- The criteria is “the same person” → Use `WHERE` to limit the results

**Sample query:**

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

References:

[https://docs.aws.amazon.com/redshift/latest/dg/r\_WF\_first\_value.html](https://docs.aws.amazon.com/redshift/latest/dg/r_WF_first_value.html)

[https://docs.aws.amazon.com/redshift/latest/dg/r\_Window\_function\_synopsis.html](https://docs.aws.amazon.com/redshift/latest/dg/r_Window_function_synopsis.html)

[https://mode.com/sql-tutorial/sql-window-functions/#basic-windowing-syntax](https://mode.com/sql-tutorial/sql-window-functions/#basic-windowing-syntax)

[https://leetcode.com/problems/first-and-last-call-on-the-same-day/](https://leetcode.com/problems/first-and-last-call-on-the-same-day/)
