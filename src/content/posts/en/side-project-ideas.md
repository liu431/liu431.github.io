---
title: "How to Find Ideas and Live Data for Building Production-grade Side Projects"
description: "Start with an interesting question, then find the right live data for it."
date: 2024-03-16
keywords: ["side project", "副业项目", "data engineering", "数据工程", "API", "web scraping"]
category: career
sourceUrl: https://medium.com/@liliu.data/how-to-find-ideas-and-live-data-for-building-production-grade-side-projects-91a5b5ab6e42
sourceName: Medium
cover: /images/posts/side-project-ideas-1.jpg
---

## Introduction

The best way to level up data engineering skills is to build side projects with the live (and messy) data. In this blog, I share my thoughts on the first two steps in building a production-grade side project: start with an interesting question and identify the right data to use.

![](/images/posts/side-project-ideas-1.jpg)

*Photo by [Corinne Kutz](https://unsplash.com/@corinnekutz?utm_source=medium&utm_medium=referral) on [Unsplash](https://unsplash.com?utm_source=medium&utm_medium=referral)*

## Start with an interesting question

The driving force behind completing and taking pride in your side project lies in tackling a problem that resonates with you deeply. If this issue also matters to others, and your solution offers tangible benefits, you’re on the right track. Aim to create something that not only captivates attention but also becomes a highlight you’re eager to discuss in interviews.

To start, you can think and reflect on some inefficiencies or pain points you or others you care about are having. For example, are you a shopper who wants to learn where to find the best deals? are you a sports fan who finds it hard to keep up with your stars’ performance closely? are you planning outdoor adventures and closely monitoring the weather?

Once you have an idea in mind, the next step is to do some simple market research. If you come up with a really good idea, likely, someone has already done something similar. Don’t be discouraged, as this validates your idea is feasible and has value. It is still worthwhile to do it from scratch by learning from existing work. During the process, you may find new ideas to try out and provide new values.

If you don’t find any existing work, then you need to think about who are the target users and get the feedback. Usually, the most interesting ideas for side projects would be creating values for some niche groups you belong to, such as pet owners, bird photographers, marathon runners, etc,

In general, this is similar to the academic research process. Ideas come from previous experience and observation. Then you learn others’ work in similar areas, replicate the paper, and find areas to improve.

## Identify the right data to use.

The key difference between live data and static data is it keeps refreshing to reflect the changes in the world. By using live data, your side project will provide up-to-date insights to benefit users. In this section, I summarize some common approaches to finding live data.

**API**

APIs are the bridges through which different software systems exchange data seamlessly. Many websites you use frequently might provide APIs for developer access, such as GitHub, Medium, YouTube, etc. You may also find lots of free APIs to play around. One popular list is [https://github.com/public-api-lists/public-api-lists](https://github.com/public-api-lists/public-api-lists).

**Pros**:

- Access to real-time data on various topics.
- Standard protocols, such as REST, make it easier to integrate and use them across different platforms and technologies

**Cons**:

- Rate limiting can restrict the amount of data you can collect
- Each API has its schema which also changes sometimes, breaking your data collection scripts suddenly

**Collect your data**

When existing datasets do not meet your specific needs or when you are exploring novel questions that require original data, you could evaluate if you want to collect data from scratch. The survey is the most common way for questions around opinions, experience, and feedback. However, there is also an emerging trend that people are willing to submit their data in exchange for access to the broader data. Glassdoor is one example where you need to tell them your compensation to get more feature access. More recent examples are [levels.fyi](http://levels.fyi) for compensation transparency and [layoffs.fyi](http://layoffs.fyi) for tracking tech layoffs. For this approach, the challenge is to identify people’s incentives to provide you with their data.

**Pros**:

- Offer competitive advantage as only you own this data
- Specific to the problems you want to solve

**Cons**:

- Time and resource intensive. You might expect to spend months to get enough quality data.
- Technical hurdles to set up the raw data collection pipeline

**Website downloads**

Numerous websites, especially governmental ones, offer datasets ready for download. These sources provide a wealth of structured data, from economic indicators to public records. Government agencies are really good and transparent about the data they provide, To name a few, Census, BLS, BEA, IPUMS, [data.gov](http://data.gov), and NYC Government. Another example could be the earnings call or financial disclosures at public companies’ websites’ Investor Relations section.

**Pros**:

- Wide variety of data types, including environmental, economic, and demographic data.
- High-quality and reliable datasets

**Cons**:

- Data may not be updated in real time. It could be monthly, quarterly, or yearly, and you won’t know the exact time it will be refreshed…
- Need a ton of data cleaning and formatting (Many data vendors build businesses by doing this!)

**Web scraping**

There are tons of website data you might be interested in using but they don’t have the API. A common way to collect those data is to scrape those data periodically. You can also pay for the vendors to do this at some cost. For example, it is a common practice at e-commerce companies to collect product availabilities and prices from competitors’ websites. These data are valuable for providing better pricing and market insights.

**Pros**:

- It can give you a unique edge as it will be the data others don’t have easy access
- Access to most updated data as you see it on the website

**Cons**:

- Legal and ethical considerations; need to check user agreement
- Websites can block scrapers or change structure, requiring maintenance of scraping code.

**Data Marketplace**

Data can be exchanged just like products and services. The Snowflake Data Marketplace is one of the most established ones where Snowflake users to access and share live, ready-to-query data from various providers across multiple industries. There are many free datasets available there.

**Pros**:

- Enables direct access to live, curated data from external sources
- Eliminate the need for complex data migration or integration processes

**Cons**:

- Could be exclusive to the platform’s customers; You need to have an account and put down the credit card info
- Costs associated with using certain datasets or extensive data queries can add up

## What’s next?

Once you decide on what data to use, the following steps would be:

- identify the tech stacks
- how to make your project “production-grade”
- set up the data pipelines to extract and load data
- transform data to desired dimensions or enrich data by ML or Gen AI
- set up the UI to present data and define user interaction
- collect user feedback and iterate

Each of these steps deserves a detailed blog itself. Stay tuned, as I’ll dive deeper into each of these critical steps in the upcoming weeks, sharing my thoughts and experience through the intricate process of bringing your data project to life.

— — — — — — — — — — — — — — — — — — — — — — — — — — — — — — — — — — — — — —

Thank you for reading! I am a data & ML engineer passionate about solving impactful problems. Feel free to connect and chat with me on LinkedIn: [https://www.linkedin.com/in/liu431/](https://www.linkedin.com/in/liu431/).
