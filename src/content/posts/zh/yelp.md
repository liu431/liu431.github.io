---
title: "课程项目：从评价推断顾客特征、预测满意度"
description: "对比 8 个机器学习模型，没写评价的顾客也能估计满意度。"
date: 2019-06-30
category: data
cover: /images/covers/yelp.svg
keywords: ["Yelp", "machine learning", "机器学习", "satisfaction", "满意度"]
links:
  - { label: "论文 PDF", url: "/files/yelp-paper.pdf" }
  - { label: "代码", url: "https://github.com/liu431/ResearchProjects/blob/master/Modeling%20Customer%20Satisfaction%20from%20Yelp%20Data/Yelp_satisfaction_project.ipynb" }
translated: true
---

我基于 Yelp 的评价文本和星级构造了一个顾客满意度新指标，以拉斯维加斯的餐厅为样本，用 scikit-learn 里的 8 个机器学习模型预测全部顾客的满意度。模型只用人人都有的特征，没写评价的顾客也能预测。主要结论是：性别、到店日期、是否结伴这类顾客特征，预测不了满意度。

<img src="/images/posts/old/yelpposter.png" alt="" loading="lazy" />
