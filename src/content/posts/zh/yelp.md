---
title: "课程项目：从评价推断顾客特征、预测满意度"
description: "对比 8 个机器学习模型，没写评价的顾客也能估计满意度。"
date: 2019-06-30
category: data
cover: /images/covers/yelp.svg
keywords: ["Yelp", "machine learning", "机器学习", "satisfaction", "满意度"]
links:
  - { label: "论文 PDF", url: "/files/yelp-paper.pdf" }
  - { label: "代码", url: "https://nbviewer.jupyter.org/github/liu431/ResearchProjects/blob/master/Modeling%20Customer%20Satisfaction%20from%20Yelp%20Data/Yelp_satisfaction_project.ipynb" }
translated: true
---

我用 Yelp 数据，从评价和星级里提出了一个衡量顾客满意度的新指标。以拉斯维加斯的餐厅为例，这个项目用 scikit-learn 的 8 个机器学习模型预测所有顾客的满意度。模型只使用每位顾客都有的特征，所以即使顾客没有留下评价也能预测。主要发现是：从数据中提取的顾客差异变量（性别、到店日期、是否结伴等）并不能预测满意度。

<img src="/images/posts/old/yelpposter.png" alt="" loading="lazy" />
