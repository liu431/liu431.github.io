---
title: "课程项目：分析开发者在 Stack Overflow 上的行为"
description: "Stack Overflow 的回答是否越来越不友好？用 MapReduce 和 Spark 做的大数据课程项目。"
date: 2019-08-10
category: data
cover: /images/covers/stackoverflow.svg
keywords: ["StackOverflow", "Hadoop", "MapReduce", "Spark", "big data", "大数据", "sentiment", "情感分析"]
links:
  - { label: "论文 PDF", url: "/files/stackoverflow-paper.pdf" }
  - { label: "Slides PDF", url: "/files/stackoverflow-slides.pdf" }
  - { label: "代码", url: "https://github.com/liu431/Big-Data-Project" }
translated: true
---

<img src="/images/posts/old/stackoverflow-networks-wide.png" alt="" loading="lazy" />

### 项目说明

课程：芝加哥大学大数据课程（Computer Science with Applications III）

小组成员：Adam Shelton、Dhruval Bhatt、Li Liu、Sanittawan (Nikki) Tan

数据：Stack Overflow 数据（解压清洗后约 25 GB）

时间：2019 年 4 月至 6 月

### 探索性数据分析

#### 问题 1：用户有多活跃？

约 80% 的用户只提过或答过一个问题。

<img src="/images/posts/old/stackoverflow-active.png" alt="" loading="lazy" />

#### 问题 2：每年最热门的问题是什么？

问题类型也在变。早年高回答量的开放式问题很常见、也被接纳；近几年问题越来越具体，多数是来解决报错的。

<img src="/images/posts/old/stackoverflow-top.png" alt="" loading="lazy" />

#### 问题 3：回答最多的用户来自哪里？

从抽样数据看，最活跃的回答者大多在美国，其他国家人数太少，地图上几乎看不出来。

<img src="/images/posts/old/stackoverflow-spatial.png" alt="" loading="lazy" />

#### 问题 4：最常用的标签有哪些？

下图是前 6 名的语言，JavaScript 的标签量最高。

<img src="/images/posts/old/stackoverflow-tags.png" alt="" loading="lazy" />

#### 问题 5：标签之间如何关联？

下图是跑出来的标签网络，热门语言处在中心节点。

<img src="/images/posts/old/stackoverflow-networks.png" alt="" loading="lazy" />

### 情感与语言热度

<img src="/images/posts/old/stackoverflow-chart.png" alt="" loading="lazy" />

过去 10 年 Python 的热度（浏览量和提问数）稳步上升，情感得分则逐月波动，2010 年以来总体走低。

分析用到的其他语言：

系统工具：Unix、Dataproc、Git

通用语言：C、Java、JavaScript

小众社区语言：SQL、R、Rust

#### 结果与可视化

<details>
<summary>C</summary>
<br>
<img src="/images/posts/old/stackoverflow-c.png" alt="" loading="lazy" />
</details>

<details>
<summary>Git</summary>
<br>
<img src="/images/posts/old/stackoverflow-git.png" alt="" loading="lazy" />
</details>

<details>
<summary>Google-cloud-dataproc</summary>
<br>
<img src="/images/posts/old/stackoverflow-dataproc.png" alt="" loading="lazy" />
</details>

<details>
<summary>Java</summary>
<br>
<img src="/images/posts/old/stackoverflow-java.png" alt="" loading="lazy" />
</details>

<details>
<summary>Javascript</summary>
<br>
<img src="/images/posts/old/stackoverflow-javascript.png" alt="" loading="lazy" />
</details>

<details>
<summary>Python</summary>
<br>
<img src="/images/posts/old/stackoverflow-python.png" alt="" loading="lazy" />
</details>

<details>
<summary>R</summary>
<br>
<img src="/images/posts/old/stackoverflow-r.png" alt="" loading="lazy" />
</details>

<details>
<summary>Rust</summary>
<br>
<img src="/images/posts/old/stackoverflow-rust.png" alt="" loading="lazy" />
</details>

<details>
<summary>SQL</summary>
<br>
<img src="/images/posts/old/stackoverflow-sql.png" alt="" loading="lazy" />
</details>

<details>
<summary>Unix</summary>
<br>
<img src="/images/posts/old/stackoverflow-unix.png" alt="" loading="lazy" />
</details>

#### 主要编程语言

由 decrs_toptags 计算出的热门标签：

```
'javascript', 'java','c#', 'php', 'android', 'python', 'jquery', 'html', 'c++',
 'ios', 'css', 'mysql', 'sql', 'asp.net', 'ruby-on-rails'
```

我们把相关系数画成散点图，语言之间似乎有聚类：Python、Java、C、JavaScript（通用语言）负相关更明显，在第三象限扎堆；Unix、Git、Dataproc（系统工具）相关性不显著，落在原点附近。

<img src="/images/posts/old/stackoverflow-plots.png" alt="" loading="lazy" />

### 结论

初步结果显示，在 Stack Overflow 上，语言越热门，情感得分很可能越低。所选 10 种语言的情感和热度十年间变化都很大，说明社区一直在变。

一个可能的解释：冷门语言的用户背景和兴趣更接近，更愿意耐心回答、维护社区气氛；语言成熟以后资料到处都是，老手难免觉得很多新问题太基础。
