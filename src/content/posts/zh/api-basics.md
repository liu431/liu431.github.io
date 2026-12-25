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

以下是幻灯片要点。

**什么是 API？**

API：应用程序编程接口（Application Programming Interface）。

随着 Web 应用成为主流而兴起。它让不同系统可以彼此对话，并提供“积木块”让软件开发更容易。

可以把它想象成餐厅里的服务员。

### API 是怎么工作的？

**API 客户端（顾客）**

角色：代表发起请求的用户。

动作：向服务员点单，开启对话。

**API 请求的组成**

- Endpoint（端点）：就像菜单上的某一项——顾客具体想要什么（例如 /drinks）。
- Method（方法）：下单方式（例如 GET、POST、DELETE）。
- Parameters（参数）：特殊要求或偏好（例如去冰）。
- Headers（请求头）：附加说明（例如证明你已满 21 岁）。

**API 服务器（后厨）**

角色：备餐的后厨团队。

任务：处理身份认证、校验输入、处理请求。

**API 响应的组成**

- Status Code（状态码）：像服务员说“您的餐好了！”（例如 200 OK、404 Not Found）。
- Headers（响应头）：额外信息（例如出餐时间）。
- Body（响应体）：实际的食物（请求的数据）或一句道歉（错误信息）。

### 什么是 API 认证？

确认你就是你声称的那个人。它保护敏感数据，确保只有授权用户能访问 API。

#### 常见方式

**Basic Authentication**：用户名加密码，简单但不安全。

**Bearer Token**：像核对预订的预约码，可快速临时访问。

**OAuth**：像派对上限定区域通行的特制手环，通过 Google、Facebook、Microsoft 等第三方授权。

**API Key**：像通用入场券，不绑定个人、次数不限；是长期有效的静态凭证，需要妥善保管。

副标题引用来源：[Explain API Basics in Plain English](https://dev.to/polymathsomnath/explain-api-in-plain-english-54h)
