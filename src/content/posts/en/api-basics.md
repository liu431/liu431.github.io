---
title: "Explain API Basics in Plain English"
description: "APIs explained with a restaurant analogy: requests, responses and common authentication methods."
date: 2024-12-15
keywords: ["API", "authentication", "认证", "web", "入门", "beginner"]
category: tech
sourceUrl: https://medium.com/@liliu.data/explain-api-basics-in-plain-english-cac5ec05aafe
sourceName: Medium
cover: /images/posts/api-basics-1.png
---

![](/images/posts/api-basics-1.png)

*Ref: [https://www.postman.com/what-is-an-api/](https://www.postman.com/what-is-an-api/)*

Video walkthrough: [watch on YouTube](https://www.youtube.com/watch?v=AuyQx6i1eU8)

Bullet points from the slide:

**What is an API?**

API: Application Programming Interface.

Emerge as web-apps become dominant

Allow different systems to talk to each other and easier to develop software by providing building blocks.

Think of it as a waiter in a restaurant.

### How does API work?

**API Client (Customer)**

Role: Represents the user making requests.

Action: Initiates the conversation by placing an order with the waiter

**API Request Components**

Endpoint: Like a menu item — specifically what the customer wants (e.g., /drinks).

Method: The way the order is placed (e.g., GET, POST, DELETE). Parameters: Special requests or preferences (e.g., no ice).

Headers: Additional instructions (e.g., prove you are 21+ ).

**API Server (Kitchen)**

Role: The kitchen staff that prepares the order.

Tasks: Handles authentication, validates input, and processes the request.

**API Response Components**

Status Code: Like the waiter saying, “Your order is ready!” (e.g., 200 OK, 404 Not Found).

Headers: Extra information (e.g., serving time).

Body: The actual food (requested data) or an apology (error message).

### What is API Authentication?

Ensures you are who you say you are. It protects sensitive data and ensures only authorized users access the API.

#### Common methods

**Basic Authentication**

name and a password

simple but not secure

**Bearer Token**

reservation code to verify booking

single use for quick access **Oauth**

a special wristband for limited access to a party

delegated by third parties such as Google, Facebook, Microsoft

**API Key**

general admission ticket, not tied with individual, unlimited entries

static and long-lived; to be stored securely

Source quoted in the subtitle: [Explain API Basics in Plain English](https://dev.to/polymathsomnath/explain-api-in-plain-english-54h)
