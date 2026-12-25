---
title: "Learning Note from Google Cloud Next ’24 Opening Keynote"
description: "Developer notes on Gemini, Vertex AI Agent Builder and vector indexing in BigQuery."
date: 2024-04-10
keywords: ["LLM", "大模型", "Gemini", "agent", "智能体", "RAG", "Google Cloud"]
category: ai
sourceUrl: https://medium.com/@liliu.data/learning-note-from-google-cloud-next-24-opening-keynote-65513c25c863
sourceName: Medium
cover: /images/posts/google-cloud-next-24-1.jpg
---

Sharing my notes as a developer after watching Google Cloud’s latest feature releases and demo at the opening keynote: [https://www.youtube.com/watch?v=V6DJYGn2SFk&t=1299s&ab\_channel=GoogleCloud](https://www.youtube.com/watch?v=V6DJYGn2SFk&t=1299s&ab_channel=GoogleCloud)

**TL;DR: Let’s build more agents on Google Cloud with Gen AI**

![](/images/posts/google-cloud-next-24-1.jpg)

*Photo by [Igor Omilaev](https://unsplash.com/@omilaev?utm_source=medium&utm_medium=referral) on [Unsplash](https://unsplash.com?utm_source=medium&utm_medium=referral)*

**The new umbrella name for AI tools: Gemini**

-   Forget about their old AI brands: Bard, PaLM, Duet AI…
-   1.5 Pro: longer context window (from 128,000 tokens up to 1 million tokens)

**Examples of AI use cases**

To customers: better experience → buy more with ease

-   Highlighted retailer: Carrefour, Etsy, Walmart, Home Depot, Wayfair…
-   Ex: identify products by prompt, find recommended products to buy together, streamline the purchasing process

To employees: increase productivity → spend **less** time on low ROI effort

-   **Gemini Code Assist** for developer productivity (quality, velocity, onboarding speed, security, test coverage); challenger to Github Copilot Enterprise; unsure if it will be open to individual
-   **Google Vids** for creating customized videos; could be useful for short videos to demo ideas, product pitch, training content, etc.
-   **Gmail with more AI features**: voice prompts, polishing, can be used as context for agents
-   **Imagen 2** for creating short, four-second videos from text prompts; could be useful to create gif-like videos for presentations
-   Agent examples: help with healthcare and 401k plans, find and book a dental appointment

**Vertex AI**

-   Agent Builder allows people to very easily and quickly build conversational agents
-   in short: simple conversational app powered with RAG and integrations to automate tasks
-   can rely both on RAG APIs and vector search to reduce hallucinations
-   no-code: this might come as a tech debt and hard to maintain quickly
-   “grounding” — relying on Google Search to ensure more accuracy (which could or could not be the ground truth)

**Vector indexing in BigQuery**

-   No need for a separate vector database for simple needs
-   Comment: Llamaindex currently doesn’t have support for it
-   Blog: [https://cloud.google.com/blog/products/data-analytics/introducing-new-vector-search-capabilities-in-bigquery](https://cloud.google.com/blog/products/data-analytics/introducing-new-vector-search-capabilities-in-bigquery)
