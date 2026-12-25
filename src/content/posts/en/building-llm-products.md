---
title: "Learnings On Building And Scaling LLM Products That Customers Love"
description: "Customers don't care which LLM you use. They love products that feel reliable, transparent, intuitive and keep improving."
date: 2025-12-20
keywords: ["LLM", "大模型", "AI product", "AI 产品", "feedback", "反馈", "system design", "系统设计", "caching", "缓存"]
category: ai
sourceUrl: https://medium.com/@liliu.data/learnings-on-building-and-scaling-llm-products-that-customers-love-6393c799f101
sourceName: Medium
cover: /images/posts/building-llm-products-1.jpg
---

![](/images/posts/building-llm-products-1.jpg)

*Photo by [Alexander Sinn](https://unsplash.com/@swimstaralex?utm_source=medium&utm_medium=referral) on [Unsplash](https://unsplash.com?utm_source=medium&utm_medium=referral)*

> Customers don’t care about LLM models you use, they fall in love with products that feel reliable, transparent, intuitive, and continuously improving to solve their problems.

Building and scaling LLM systems in production that actually deliver value to end customers goes far beyond research papers or simple Streamlit demos. Today, there are countless LLM-powered products in production, but how many do you personally find useful, or would willingly pay for?

The hard problem is no longer whether we can build LLM systems, but whether we can build them in a way that customers genuinely love. Only when that happens, and then paired with a viable business model, can an LLM product become truly sustainable and profitable.

### Growth mindset, build with customers, not for them

**Core idea:** sustainable LLM products grow _with_ customers by prioritizing collaboration, control, and trust over replacement narratives.

LLM products must continuously evolve as both the technology and customers’ expectations change rapidly. When starting out, the value proposition should be deliberately humble, more along the lines of “empower customers to be more productive,” similar to Microsoft’s mission, rather than “replace job X with AI,” which many early startups have claimed.

There are two key reasons for this. First, customers, especially those outside of tech, are understandably resistant to tools that frame themselves as replacements rather than collaborators. Second, most job roles consist of many components, and large portions of them still cannot be reliably handled by LLMs, now or in the foreseeable future.

With this mindset, the most effective strategy is to grow alongside customers by giving them a strong sense of control and iterating the product together.

### Feedback loops as a first class product feature

**Why this matters:** feedback is the fastest way to align LLM product features with real customer expectations.

Within the product itself, tight feedback loops are one of the most effective ways to improve the system while making customers feel heard. Engineers and researchers often evaluate models on a limited set of examples based on their own assumptions, but real customers interact with systems in far more diverse and unexpected ways.

Feedback mechanisms such as thumbs up or down (and with reasons) may feel like added friction, but the opportunity cost of not collecting real customer feedback is far higher. Even the most widely used LLM products — ChatGPT includes explicit feedback signals on every response.

![](/images/posts/building-llm-products-2.png)

*👍/👎 feedback for ChatGPT response*

![](/images/posts/building-llm-products-3.png)

*Feedback options when users click 👎*

Outside the product, traditional customer research still matters. Regular check ins, customer interviews, and even job shadowing can uncover insights that telemetry alone cannot.

A key principle in these interactions is follow through. Instead of rushing to demo the latest feature, always start by closing the loop on prior feedback, what changed, what is planned, and on what timeline. This signals respect for customers’ time and builds trust. In practice, this is often where AI startups can outperform by obsessively solving small but real customer problems while larger organizations focus on broad, scalable abstractions.

### Move fast and track everything

**Core tension:** LLM products must move quickly and not break things, without sacrificing safety, observability, or customer trust.

LLM technology evolves quickly, and LLM products must move just as fast to stay relevant. Speed, however, should not come at the cost of safety or debuggability. Two lightweight techniques help strike this balance, version tracking and feature flags.

#### Version tracking and evaluation

**Rule of thumb:** if a change can affect output quality and user experience, it should be versioned.

Version tracking means recording every piece of metadata that influences how an LLM output is produced. The most common examples are model versions and prompt versions. It can start simple by just storing versions in different sheets during prototyping to more robust solutions such as PromptLayer ([https://www.promptlayer.com/](https://www.promptlayer.com/)).

In practice, it is critical to track application logic around LLM calls, including preprocessing of raw inputs and postprocessing of model outputs, model configuration details such as provider, version, and generation parameters, and prompt definitions, which typically evolve through many iterations.

Prompts benefit from being decoupled from the main service codebase, either as a separate repository imported as an SDK, or via specialized tooling such as PromptLayer.

Version tracking becomes even more important when techniques such as model routing or multi model ensembles are used to optimize cost, latency, or quality. In these cases, it must be possible to identify exactly which model or combination of models produced a given output, especially when investigating failures or regressions.

#### Feature flags

**Practical benefit:** ship boldly, roll back safely, and avoid surprising customers.

Feature flags allow teams to enable or disable functionality without redeploying code. Tools such as LaunchDarkly make it straightforward to roll out changes gradually, limit exposure to specific customer cohorts, or quickly disable problematic features.

In LLM products, feature flags are especially valuable for changes that may significantly affect output quality or customer workflows. Instead of surprising all customers at once, it is helpful to carefully rollout new features with fine grained control over experimentation.

### Design for failure to improve observability

**Mental model:** design for how the system breaks, not how it works in the happy path.

Before shipping an LLM system to production, it is essential to think explicitly about how the system might fail and how those failures will be detected. Model hallucinations are only one class of issues. Others include malformed outputs, missing variables due to upstream API errors, and schema violations. Thinking through failure modes early enables stronger unit tests, clearer logging, and more targeted alerts in production.

Most production LLM systems require utility layers that structure, validate, and normalize model outputs. These layers rarely make a product more delightful when things go right, but they dramatically reduce the erosion of trust when things go wrong.

Rather than building these abstractions from scratch, it is often more effective to adopt frameworks designed for this purpose. For example, BAML ([https://github.com/BoundaryML/baml](https://github.com/BoundaryML/baml))is an open source DSL that turns LLM prompts into structured, type safe functions that compile into production code. This approach reduces custom glue code and makes failures easier to reason about.

One particularly important but often overlooked dimension is data freshness. Many LLM applications rely on pre generated responses to improve latency, but those responses can quickly become stale when underlying inputs change. Borrowing concepts from data engineering, such as freshness checks and pipeline monitoring, helps ensure customers are not shown misleading or outdated information.

Even with these safeguards, failures will still occur. Clear and honest communication matters. Most customers do not expect systems to be perfect, but they do expect transparency. Thoughtfully designed fallback messages and error states can significantly reduce trust loss when things go wrong.

### Design LLM pipelines that exceed customer expectations

**Key insight:** strong customer experience is usually a system design problem, not a model problem.

Delivering strong customer experiences often comes down to thoughtful system design rather than model choice alone. Key considerations include whether workloads should run in batch or event driven architectures, whether LLM workloads should live in separate services, how tasks are prioritized, and where asynchronous execution makes sense.

Also, traceability is a key feature that customers love. This is like the reference source when writing research paper. With clearly labeled references, reviewers know where the information is sourced. This is a great way to avoid halluciation and make LLM products more transparent. As a result, traceability should be designed into the LLM pipelines and the reference sources are saved along with the results.

Consider the example of Robinhood Cortex Digests, which generate plain language summaries explaining potential drivers of asset price movements. Public documentation indicates that these digests are generated from periodic data sources such as news, market data, and analyst reports, as well as from breaking news events (Source: [https://robinhood.com/us/en/support/articles/cortex-digests/](https://robinhood.com/us/en/support/articles/cortex-digests/))

![](/images/posts/building-llm-products-4.png)

*Screenschot Robinhood Cortex Digests for NVDA stock on 12/20/25*

A natural design is a hybrid pipeline. A batch process runs on a fixed schedule to aggregate inputs, compute indicators, and generate summaries. Results are stored in a table optimized for fast lookup so customers can instantly see the latest digest, while historical digests are retained for auditing and analysis.

To scale across many assets, the pipeline can be tiered. Highly traded stocks run more frequently and use higher capability models, while less active assets run on slower schedules with cheaper models.

Breaking news introduces an additional requirement, low latency updates outside the batch schedule. Event driven queues combined with serverless compute are well suited for this case, allowing the system to scale up temporarily and generate fresh insights only when needed.

### Optimize for the entire system, not just the LLM

**Guiding principle:** use right tools for the individual tasks, and LLMs are just part of available tools.

Modern LLMs are general and flexible, which makes them tempting to apply everywhere. However, they come with tradeoffs including higher cost, increased latency, stochastic outputs, and added complexity in formatting and validation.

Many tasks can be handled more efficiently with simpler tools. For example, document classification can often first try with deterministic rules or regular expressions based on domain knowledge, with an LLM used as a fallback. Hybrid approaches frequently outperform LLM only solutions in both reliability and cost.

Customer support chatbots illustrate this well. Presenting customers with a small set of frequently asked questions can resolve many issues instantly. The LLM is then reserved for novel or complex queries, improving resolution time and reducing system load.

### Use caching to deliver answers faster

**When to cache:** whenever the same computation, input, or output is reused across customers.

For use cases where the same or similar data is frequently reused, caching is a powerful lever for both performance and cost control. In LLM systems, several layers can benefit from caching.

Model artifacts can be cached so open source model weights are not repeatedly downloaded during autoscaling. Input data and prompts can be cached to avoid recomputation of upstream queries or API calls. Feature requests and execution state can be tracked to enable idempotent processing and safe retries. Model outputs can be cached when responses are stable across customers.

A good example is Reddit Answers ([https://redditinc.com/news/introducing-reddit-answers](https://redditinc.com/news/introducing-reddit-answers)), which provides AI generated responses to common questions. Generating answers on demand for every query would be slow and expensive, especially when aggregating content from many posts. Caching popular questions and their processed inputs allows the system to scale efficiently while delivering faster responses. As a result, on its UI, they show the list of most popular questions. This not only introduces new users to this feature by having something to start with, but also greatly reserves resources for the more complex requests.

![](/images/posts/building-llm-products-5.png)

*Screenshot of how Reddit Answers look like on 12/20/25*

### Closing thoughts

Building LLM products that customers love requires more than LLM and prompt engineering. Customers don’t care about LLM models you use, they fall in love with products that feel reliable, transparent, intuitive, and continuously improving to solve their problems.

Hope in the near future we will have more LLM products that we love using in our daily lives!
