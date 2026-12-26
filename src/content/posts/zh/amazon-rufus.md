---
title: "Amazon Rufus：正在快速进化的 AI 购物助手"
description: "在打造“以客户为中心”的生成式 AI 产品上，我们能从亚马逊学到什么？"
date: 2024-07-19
keywords: ["LLM", "大模型", "chatbot", "聊天机器人", "Amazon", "亚马逊", "AI product", "AI 产品", "ecommerce", "电商"]
category: ai
sourceUrl: https://aiemp.substack.com/p/amazonrufus
sourceName: Substack
cover: /images/posts/amazon-rufus-1.jpg
translated: true
---

### 引言

在快速变化的网购领域，亚马逊的聊天机器人 Rufus 希望用 AI 助手重塑购物体验。它旨在改变客户浏览亚马逊海量商品目录的方式，提供个性化推荐、详细对比和实时商品信息。这篇深度分析的目的，是从业内最好的产品里学习如何打造以客户为中心的生成式 AI 产品，既指出 Rufus 令人印象深刻的创新，也指出它在打造无缝购物体验路上的改进空间。

### 是什么、为什么

Amazon Rufus 是集成在亚马逊购物 App 里的生成式 AI 聊天机器人。它利用亚马逊庞大的商品目录、用户评价和网络数据来回答问题，目标是让购物更直观——像身边有一位懂行的导购：帮你做功课、比较和推荐、回答具体的商品问题，从而找到最符合需求的商品。

### 生成式 AI：怎么做到的？

关于 Rufus 的开发方式，目前没有公开的论文或文档。根据官方新闻稿、团队招聘信息和界面表现，它可能在以下方面用到了 AI 技术：

- **模型训练**：用亚马逊的商品目录、用户评价、社区问答和网页信息训练，以给出准确全面的回答。借助机器学习和自然语言处理，Rufus 能理解复杂提问、保持对话上下文、给出相关的答案。
- **强化学习**：Rufus 持续从用户互动和反馈中学习，不断提升准确度和相关性；并用生成式 AI 产出个性化的推荐和对比，帮客户根据偏好和过往行为做决定。

### 可以改进的地方

Rufus 已经很强大，但仍有很大的提升空间：

**主动互动**：从被动回应转向主动提问，能明显提升满意度。目前即使提问很模糊，Rufus 也只给泛泛的推荐。在实体店里，店员会听你说完、追问几句（品类、预算、风格……）再带你去找。比如客户只输入“裤子”，助手可以继续问“什么场合穿”“尺码和颜色”“价格区间”等。现在的 Rufus 会直接甩给你一个“男士休闲裤”链接，你还得自己手动筛选。

![](/images/posts/amazon-rufus-1.jpg)

_测试显示 Rufus 不会追问澄清，只给一般性推荐。_

**更深的个性化**：如果能结合购物历史、偏好和行为数据，回答会精准得多，比如记住之前的对话、给出个性化优惠、基于历史订单推荐。也可以让客户手动填写偏好来获得定制建议。例如客户输入“衣服”且以前买过衣服，就可以从历史里推断性别、尺码和喜欢的风格。

![](/images/posts/amazon-rufus-2.jpg)

_测试显示 Rufus 并不掌握单个用户的性别信息——对隐私是好事，但让个性化更难。_

**建立信任与透明**：Rufus 需要持续给出准确相关的结果。这不仅要打磨模型，还要说明推荐是怎么来的；让客户可以对推荐给反馈、看到理由，都有助于建立信任。测试中很多推荐链接并没有用，本就不该指向商品搜索页。比如下面这个例子，Rufus 以为可以在亚马逊上买到“Amazon CodeGuru”（一项 AWS 开发者工具服务）。

![](/images/posts/amazon-rufus-3.jpg)

_左：Rufus 回答“有哪些适合企业使用的 AI 产品”时列出一串 AWS 服务；右：它把实体名称直接转成搜索链接，没意识到这是 AWS 服务而不是 Amazon.com 上的商品。_

**扩展能力**：Rufus 在问答之外还有很多可能。

- 扩展到桌面网页端并保证跨平台一致。目前只有手机 App 可用，换到电脑上就很难接着逛。
- 支持加购物车、复购历史订单、在 App 内跳转，节省时间。同时要尽量不打断购物流程，并能在一次对话里处理多个任务。

![](/images/posts/amazon-rufus-4.jpg)

_测试显示，即使你明确要求，Rufus 也无法直接帮你加购物车。_

- 帮客户更轻松地做决定。影响购买的因素很多：价格、折扣、评价、品牌等。现在的商品对比还太笼统，对决策帮助有限；界面上也不能方便地勾选多个商品让 AI 对比。

### 总结

总体来说，Amazon Rufus 是 AI 购物助手的一大进步。随着它不断学习和演进，最终目标是超越客户预期，带来愉悦顺畅的购物体验。这一创新有潜力改变的不只是亚马逊，而是整个电商和零售业。

### 参考资料

- [Amazon announces Rufus, a new generative AI-powered conversational shopping experience](https://www.aboutamazon.com/news/retail/amazon-rufus)
- [How Amazon is using AI to make your shopping better](https://www.businessinsider.com/how-amazon-is-using-ai-from-rufus-to-movie-recommendations-2024-7)
- [Amazon's Unhelpful AI Shopping Assistant](https://www.marketplacepulse.com/articles/amazons-unhelpful-ai-shopping-assistant)
- [Amazon Rufus: A New Amazing AI Chatbot for Personal Shopping](https://hyscaler.com/insights/amazon-rufus-new-ai-chatbot-shopping/)
