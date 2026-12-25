---
title: "Python 处理时间数据"
description: "Python 日期和时间处理速查：date、time、datetime 和 pandas。"
date: 2022-10-03
keywords: ["Python", "datetime", "time", "时间处理"]
category: data
sourceUrl: https://medium.com/@liliu.data/python-handle-time-data-dd3b41d7e71e
sourceName: Medium
cover: /images/posts/python-time-data-1.jpg
translated: true
---

时间数据无处不在。好在 Python 有不少强大的包，可以帮我们处理时间数据、从中提取有用信息。

> *“时间是神秘的东西。它很强大，一旦被干预，就很危险。”——阿不思·邓布利多*

![](/images/posts/python-time-data-1.jpg)

*Photo by [Jon Tyson](https://unsplash.com/@jontyson?utm_source=medium&utm_medium=referral) on [Unsplash](https://unsplash.com?utm_source=medium&utm_medium=referral)*

`date` 包

`date` 类的 `fromisoformat()` **方法**用来把一个字符串参数（ISO 格式）转换成 `date` 对象。它接收字符串，转成 ISO 日历的 `date` 实例。标准的 ISO 日期时间格式是 `YYYY-MM-DD HH:MM:SS`。

```python
# Number of Days Between Two Dates
d1, d2 = date.fromisoformat(date1), date.fromisoformat(date2)
abs((d1 - d2).days)
```

`time` 包

```python
import time
startTime = time.time()
# Pause the process
time.sleep(60) # Delay process
endTime = time.time()
print('Minutes:',round(((endTime - startTime)/60),0))
```

`datetime` 包

```python
from datetime import date, time, datetime, timedelta

# Create a date object
x = datetime(2021, 1, 2)
x2 = datetime(2021, 1, 1)
x > x2 # True
datetime(year=2022, month=10, day=1, hour=1, minute=2, second=3)

# Format date objects
## Get component
x.strftime("%B") # January
x.strftime("%m") # 01
x.strftime("%Y") # 2021
x.strftime("%d") # 02
## Convert to ISO
date_string = "01-31-2022 1:2:3"
format_string = "%m-%d-%Y %H:%M:%S"
datetime.strptime(date_string, format_string) # datetime.datetime(2022, 1, 31, 1, 2, 3)

# Convert between month name and month number
## Abbreviated month name
month_name = "Jan"
month_number = datetime.strptime(month_name, "%b").month # 1

## Full month names
month_name = "January"
month_number = datetime.strptime(month_name, "%B").month # 1

## Now
### method 1
date.datetime.now().strftime('%Y-%m-%H-%M')
### method 2
today = date.today() # instance that has only the year, month, and day
now = datetime.now() # instance that has the year, month, day, hour, minute, second, and microseconds
current_time = time(now.hour, now.minute, now.second) # instance that has the hour, minute, and second set to the same values as now
datetime.combine(today, current_time)

## ISO 8601 format (ex. 2022-11-11T00:00:00.000Z)
### To ISO 
datetime.now().replace(microsecond=0).isoformat()
### From ISO
date.fromisoformat("2022-1-3")

# Time differences
yesterday = datetime.now() - timedelta(days=1) # Get yesterday's date
abs((datetime.strptime(date2, '%Y-%m-%d').date() - datetime.strptime(date1, '%Y-%m-%d').date()).days)
datetime(year=2025, month=1, day=2, hour=8) - datetime.now() # countdown to a future date

# Get days difference in pandas
## method 1
import pandas
pd.to_datetime(df['timestamp1'], format='%Y-%m-%d') - pd.to_datetime(df['timestamp2'], format='%Y-%m-%d')
## method 2:
df= df.groupby('id')['timestamp'].agg({'min', 'max'})
df[['min','max']] = df[['min','max']].apply(pd.to_datetime) 
(df['max'] - df['min']).dt.days
```
