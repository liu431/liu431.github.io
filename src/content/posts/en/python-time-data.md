---
title: "Python — Handle Time Data"
description: "A cheat sheet for dates and times in Python: date, time, datetime and pandas."
date: 2022-10-03
keywords: ["Python", "datetime", "time", "时间处理"]
category: data
sourceUrl: https://medium.com/@liliu.data/python-handle-time-data-dd3b41d7e71e
sourceName: Medium
cover: /images/posts/python-time-data-1.jpg
---

Time data are everywhere. Luckily, there are various powerful packages in Python that could help us handle the time data and extract useful information from it.

> *“Mysterious thing, Time. Powerful, and when meddled with, dangerous.” ― Albus Dumbledore*

![](/images/posts/python-time-data-1.jpg)

*Photo by [Jon Tyson](https://unsplash.com/@jontyson?utm_source=medium&utm_medium=referral) on [Unsplash](https://unsplash.com?utm_source=medium&utm_medium=referral)*

`date` package

The `fromisoformat()` **method** from the `date`class is used to generate a `date`object to convert the argument string (ISO format). It takes a string argument and converts it into an ISO calendar `date`instance. The standard ISO date format is `YYYY-MM-DD HH:MM:SS`.

```python
# Number of Days Between Two Dates
d1, d2 = date.fromisoformat(date1), date.fromisoformat(date2)
abs((d1 - d2).days)
```

`time` package

```python
import time
startTime = time.time()
# Pause the process
time.sleep(60) # Delay process
endTime = time.time()
print('Minutes:',round(((endTime - startTime)/60),0))
```

`datetime` package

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
