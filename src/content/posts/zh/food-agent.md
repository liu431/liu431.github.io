---
title: "我的个人 AI 营养管家"
description: "拍照记录三餐，帮我管理和改善营养。"
keywords: ["food", "饮食", "nutrition", "营养", "cooking", "厨艺", "health", "健康", "agent", "智能体", "local LLM", "本地大模型", "Ollama"]
date: 2026-12-25
category: health
cover: /images/posts/dish-1.jpg
---

我喜欢自己做饭。为了管好、改善自己的营养，我做了个私人 AI 智能体：手机拍张照，它记营养、指出该改什么，再给菜打分。

<div class="keywords"><span class="tag">开源模型 Qwen</span><span class="tag">本地运行</span><span class="tag">零 API 费用</span><span class="tag">拍照全自动</span><span class="tag">结合健身数据</span></div>

## 我做的应用

<div class="screens">
<a href="/images/posts/food-agent-filter.jpg"><img src="/images/posts/food-agent-filter.jpg" alt="按标签筛选我做的菜" /></a>
<a href="/images/posts/food-agent-filter-salmon.jpg"><img src="/images/posts/food-agent-filter-salmon.jpg" alt="筛选三文鱼" /></a>
</div>

左：标签筛选，按厨艺分排序。右：点一下“三文鱼”。

## 菜品

<div class="gallery">
<figure><img src="/images/posts/dish-1.jpg" alt="三文鱼卤鸡肉糙米饭" loading="lazy" /><figcaption>三文鱼卤鸡肉糙米饭</figcaption></figure>
<figure><img src="/images/posts/dish-2.jpg" alt="三文鱼时蔬炒糙米" loading="lazy" /><figcaption>三文鱼时蔬炒糙米</figcaption></figure>
<figure><img src="/images/posts/dish-3.jpg" alt="鸡肉羽衣甘蓝糙米盘" loading="lazy" /><figcaption>鸡肉羽衣甘蓝糙米盘</figcaption></figure>
<figure><img src="/images/posts/dish-4.jpg" alt="羊排烩饭" loading="lazy" /><figcaption>羊排烩饭</figcaption></figure>
<figure><img src="/images/posts/dish-5.jpg" alt="虾仁肉丸汤面" loading="lazy" /><figcaption>虾仁肉丸汤面</figcaption></figure>
<figure><img src="/images/posts/dish-6.jpg" alt="燕麦水果坚果早餐" loading="lazy" /><figcaption>燕麦水果坚果早餐</figcaption></figure>
<figure><img src="/images/posts/dish-7.jpg" alt="三文鱼菠菜泡菜糙米盘" loading="lazy" /><figcaption>三文鱼菠菜泡菜糙米盘</figcaption></figure>
<figure><img src="/images/posts/dish-8.jpg" alt="香煎三文鱼配时蔬糙米" loading="lazy" /><figcaption>香煎三文鱼配时蔬糙米</figcaption></figure>
<figure><img src="/images/posts/dish-9.jpg" alt="炸虾肉丸炒面" loading="lazy" /><figcaption>炸虾肉丸炒面</figcaption></figure>
<figure><img src="/images/posts/dish-10.jpg" alt="牛肉彩椒炒面" loading="lazy" /><figcaption>牛肉彩椒炒面</figcaption></figure>
<figure><img src="/images/posts/dish-11.jpg" alt="番茄炒蛋红烧排骨饭" loading="lazy" /><figcaption>番茄炒蛋红烧排骨饭</figcaption></figure>
<figure><img src="/images/posts/dish-12.jpg" alt="菠菜水煮蛋全麦吐司" loading="lazy" /><figcaption>菠菜水煮蛋全麦吐司</figcaption></figure>
</div>

## 为什么做这个

我在健身，也在学做饭。想知道蛋白质够不够、油是不是多了、手艺有没有长进，靠手动记录坚持不了几天。照片我本来就会拍，所以让 AI 从照片开始干活。

## 整条链路

1. **拍照**：手机拍完经 iCloud 同步到 Mac。
2. **发现**：后台每 3 分钟增量扫描一次照片图库（只读，查的是副本）。
3. **排队**：新的食物照片进入任务队列，进度写进 SQLite，程序重启后接着跑。
4. **识别**：Ollama 里的开源视觉模型 Qwen 3.5（9B）认菜、估份量和营养、给在家做的菜打分。
5. **分析**：汇总成趋势和每周建议，和训记的训练记录对起来看。

全部在自己的电脑上完成：没有 API 账单，照片也不用交给第三方。

## 让小模型靠得住

9B 的本地模型会出错，所以我没有让它说了算：

- **结构化输出**：模型必须按固定的数据结构返回 JSON，代码再做校验。
- **算术交给代码**：每道菜的数值由模型估，一餐和一天的合计由代码求和。
- **建议走固定规则**：“这周先改什么”由可解释的规则生成，能追到具体哪几顿。
- **人可以改**：认错的菜、份量、用油都能手动修正，修正优先于模型结果。
- **提示词带版本号**：改了提示词，旧的缓存结果会自动失效。
- **防图中文字干扰**：照片里出现的文字一律不当作指令。

## 跟着训练走的目标

应用同步训记的训练记录。以刚开始记录的两周为基准，最近四周的训练组数涨得越多，蛋白质目标就越往每公斤体重 2.0 克靠，只升不降。它还会单独比较训练日和休息日吃得怎么样，以及练完 3 小时内有没有补够蛋白质。

## 厨艺怎么打分

在家做的一人餐按摆盘、颜色、食材搭配、营养比例、火候刀工五项打分。模型看不到味道，所以只评看得见的部分，并给一条下次能做到的改进。

![](/images/posts/food-agent-cooking.jpg)

![](/images/posts/food-agent-ingredients.jpg)

常吃和很少做的食材一眼能看出来，应用会据此推荐下一道可以学的菜。
