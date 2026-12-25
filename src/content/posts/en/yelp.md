---
title: "Class Project: Inferring Customer Characteristics and Predicting Satisfaction from Reviews"
description: "Eight models that estimate satisfaction even for customers who leave no review."
date: 2019-06-30
category: data
cover: /images/covers/yelp.svg
keywords: ["Yelp", "machine learning", "机器学习", "satisfaction", "满意度"]
links:
  - { label: "Paper (PDF)", url: "/files/yelp-paper.pdf" }
  - { label: "Code", url: "https://nbviewer.jupyter.org/github/liu431/ResearchProjects/blob/master/Modeling%20Customer%20Satisfaction%20from%20Yelp%20Data/Yelp_satisfaction_project.ipynb" }
---

I used the Yelp data to provide a new measure of customer satisfaction level by reviews and rating stars. Using the restaurants in Las Vegas as an example, this project uses 8 machine learning models with scikit-learn to predict the satisfaction of all customers. The model only uses features that are available for all customers, so that we can predict even when they don't leave the reviews. The key insight is that the customer heterogeneity variables (gender, date of visits, with group or not, etc), extracted from data, are not predictive for the satisfaction level.








<img src="/images/posts/old/yelpposter.png" alt="" loading="lazy" />
