---
title: "用大白话讲清 API 基础"
description: "把 API 想象成餐厅里的服务员：请求、响应和常见的认证方式。"
date: 2024-12-15
keywords: ["API", "authentication", "认证", "web", "入门", "beginner"]
category: tech
sourceUrl: https://medium.com/@liliu.data/explain-api-basics-in-plain-english-cac5ec05aafe
sourceName: Medium
cover: /images/posts/api-basics-1.png
translated: true
---

![](/images/posts/api-basics-1.png)

*参考：[Postman: What is an API?](https://www.postman.com/what-is-an-api/)*

配套讲解视频：[YouTube](https://www.youtube.com/watch?v=AuyQx6i1eU8)

下面是幻灯片要点。

**什么是 API？**

API 即应用程序编程接口（Application Programming Interface）。

它是随着 Web 应用普及而流行起来的：系统之间靠它通信，开发者把它当积木，搭软件省力得多。

可以把它想成餐厅里的服务员。

### API 是怎么工作的？

**API 客户端（顾客）**

角色：代表用户发起请求。

动作：向服务员点单，对话由此开始。

**一个 API 请求包含什么**

- Endpoint（端点）：菜单上的某一项，也就是顾客要什么（例如 /drinks）。
- Method（方法）：这一单要做什么操作（例如 GET、POST、DELETE）。
- Parameters（参数）：口味和要求（例如去冰）。
- Headers（请求头）：附带信息（例如证明自己已满 21 岁）。

**API 服务器（后厨）**

角色：负责出餐的后厨。

任务：验明身份、检查输入、处理请求。

**一个 API 响应包含什么**

- Status Code（状态码）：服务员告诉你结果（例如 200 OK、404 Not Found）。
- Headers（响应头）：附加信息（例如出餐时间）。
- Body（响应体）：端上来的菜（请求的数据），或者一句抱歉（错误信息）。

### 什么是 API 认证？

就是确认你是你，从而保护敏感数据，只让有权限的人调用 API。

#### 常见方式

**Basic Authentication**：用户名加密码，简单，但不安全。

**Bearer Token**：像预订时给的取号码，凭号临时通行。

**OAuth**：像派对上分区通行的手环，由 Google、Facebook、Microsoft 等第三方授权。

**API Key**：像一张通用门票，不绑定个人，次数不限。它是长期有效的静态凭证，一定要保管好。

副标题引用来源：[Explain API Basics in Plain English](https://dev.to/polymathsomnath/explain-api-in-plain-english-54h)
