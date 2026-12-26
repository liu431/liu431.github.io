---
title: "Amazon Rufus：快速迭代中的 AI 购物助手"
description: "做以客户为中心的生成式 AI 产品，能从亚马逊学到什么。"
date: 2024-07-19
keywords: ["LLM", "大模型", "chatbot", "聊天机器人", "Amazon", "亚马逊", "AI product", "AI 产品", "ecommerce", "电商"]
category: ai
sourceUrl: https://aiemp.substack.com/p/amazonrufus
sourceName: Substack
cover: /images/posts/amazon-rufus-1.jpg
translated: true
---

### 引言

Rufus 是亚马逊做的 AI 购物助手，想改变大家在海量商品里找东西的方式：给个性化推荐、做横向对比、回答实时的商品问题。这篇文章拿业内头部产品当样本，看以客户为中心的生成式 AI 产品该怎么做：Rufus 哪里做得漂亮，哪里还有差距。

### 是什么、为什么

Rufus 是内置在亚马逊购物 App 里的生成式 AI 聊天机器人，背后是亚马逊的商品目录、用户评价和网络数据。它的目标是让购物像身边跟着一位懂行的导购：帮你做功课、比较、推荐、答疑，挑到最合适的那件。

### 技术上怎么做的？

亚马逊没有公开 Rufus 的论文或技术文档。从官方新闻稿、团队招聘信息和产品表现推断，大致用到了：

- **模型训练**：用商品目录、用户评价、社区问答和网页信息训练，让回答准确、全面。靠机器学习和自然语言处理理解复杂提问、记住上下文。
- **强化学习**：从用户的互动和反馈中持续学习，提高准确度和相关性；再用生成式 AI 结合偏好和历史行为，生成个性化推荐和对比，帮用户做决定。

### 哪里还能改进

Rufus 已经相当好用，但提升空间仍然很大。

**主动追问**：从“问什么答什么”变成会反问，体验会好很多。现在就算问题很含糊，Rufus 也只给泛泛的推荐。实体店的店员会先问清品类、预算、风格，再带你去找。比如用户只输入“裤子”，助手应该接着问场合、尺码、颜色、价位。而 Rufus 直接甩一个“男士休闲裤”链接，剩下的自己筛。

![](/images/posts/amazon-rufus-1.jpg)

_实测：Rufus 不做澄清，只给通用推荐。_

**更深的个性化**：结合购物历史、偏好和行为数据，回答会准得多，比如记住之前的对话、给专属优惠、按历史订单推荐，也可以让用户自己填偏好。比如用户搜“衣服”且以前买过，性别、尺码和风格完全可以从历史里推出来。

![](/images/posts/amazon-rufus-2.jpg)

_实测：Rufus 不知道当前用户的性别。对隐私是好事，对个性化是障碍。_

**建立信任**：结果要持续准确、相关。除了打磨模型，还要讲清楚推荐的依据，让用户能看到理由、能给反馈。实测中不少推荐链接毫无用处，本就不该指向商品搜索页。下面这个例子里，Rufus 以为能在亚马逊商城买到 Amazon CodeGuru，而它其实是 AWS 的开发者工具服务。

![](/images/posts/amazon-rufus-3.jpg)

_左：问“有哪些适合企业的 AI 产品”，Rufus 列了一串 AWS 服务；右：它直接把名称转成搜索链接，没分清这是 AWS 服务，不是商城里的商品。_

**扩展能力**：除了问答，Rufus 能做的还很多。

- 上桌面网页端，做到跨平台一致，覆盖更多用户。目前只有手机 App 能用，换到电脑上就接不上了。
- 支持加购、复购、站内跳转。尽量不打断购物流程，一次对话能办好几件事。

![](/images/posts/amazon-rufus-4.jpg)

_实测：明确要求加购物车，Rufus 也做不到。_

- 帮用户做决定。价格、折扣、评价、品牌都会影响购买，现在的对比太笼统，帮不上多少忙，界面上也没法勾选几件商品让 AI 对比。

### 总结

Rufus 是 AI 购物助手向前迈出的一大步。它还在持续迭代，最终要做到的是超出用户预期，让购物又顺又省心。它影响的可能不只是亚马逊，而是整个电商和零售业怎样用 AI 改善客户体验。

### 参考资料

- [Amazon announces Rufus, a new generative AI-powered conversational shopping experience](https://www.aboutamazon.com/news/retail/amazon-rufus)
- [How Amazon is using AI to make your shopping better](https://www.businessinsider.com/how-amazon-is-using-ai-from-rufus-to-movie-recommendations-2024-7)
- [Amazon's Unhelpful AI Shopping Assistant](https://www.marketplacepulse.com/articles/amazons-unhelpful-ai-shopping-assistant)
- [Amazon Rufus: A New Amazing AI Chatbot for Personal Shopping](https://hyscaler.com/insights/amazon-rufus-new-ai-chatbot-shopping/)
