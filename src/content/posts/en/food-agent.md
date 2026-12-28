---
title: "My personal AI agent for better nutrition"
description: "I take a photo and a small local model works out the nutrition. How I built it, how I evaluate it, and how it helps me get a little better every day."
keywords: ["food", "饮食", "nutrition", "营养", "cooking", "厨艺", "health", "健康", "agent", "智能体", "local LLM", "本地大模型", "Ollama"]
date: 2026-12-25
category: health
cover: /images/posts/dish-1.jpg
---

Since 2018, whenever a meal looked good, I have taken a photo before eating it. I had a lovely plan: one day, when life slowed down, I would make a cup of tea, go through them one by one, and properly analyze everything I had eaten.

Eight years later there are more than two thousand meals in my phone. Life has not slowed down. But AI showed up first, and it is open source and free.

Anyone who trains knows that results are 30% gym and 70% kitchen. Get enough protein, keep an eye on calories. Knowing it is easy; logging every single meal is not. I have used food logging apps, and by the time I had searched for each dish and typed in the grams, the food was cold.

So I built an AI agent. I keep taking the photos, and it does the analysis.

<div class="keywords"><span class="tag">Open-source Qwen</span><span class="tag">Runs locally</span><span class="tag">Zero API cost</span><span class="tag">Automatic photo sync</span><span class="tag">Synced with training</span></div>

## What the app looks like

This demo is clickable: nutrition and scores for each dish, trends over the past month, and what to cook next.

<div class="ap" data-food="app"></div>

## How the system works

A photo goes through five steps, all on my MacBook Air:

1. **Find**: photos sync from my phone, and a background job checks every 3 minutes and queues anything new.
2. **Recognize**: decide whether it is a meal I am about to eat, then name the dishes and estimate portions and nutrition.
3. **Check**: code checks the format and logic, and sends bad answers back with the reason.
4. **Add up**: meal and daily totals are computed in code. Small models should not do sums.
5. **Advise**: compare the last 7 days with my goals, then tell me what to change first and what to cook next.

The backend is Python and FastAPI, data lives in SQLite, and the model runs in Ollama.

## Why an open-source 9B model

**Cost comes first.** Qwen 3.5 9B is open source and free, and runs on a laptop with 24 GB of memory. A few thousand photos took more than 40 hours, and changing a rule means running them again. If I paid per photo, I would probably stop improving it.

**Then there is where things are heading.** I think everyone will have their own agent. Models can be swapped at any time. What is really yours is the harness around them: the prompts, the checks, the tools, and the way feedback flows. You can shape all of that to your needs, and an idea can be built, deployed and in use the same day.

## The hardest part is evaluation

Getting AI to produce a number is easy. Knowing whether it is right is hard. That is evaluation, and it was the most important step in this project. I started small:

1. **Run a small batch**: about two months of recent photos.
2. **Review by hand**: I went through them one by one, marked the mistakes and noted what was wrong.
3. **Learn from the mistakes**: AI looks for patterns in that feedback and revises the prompt and the checks, then I run it again.
4. **Widen the scope**: once the results held up, I added more photos and kept reviewing and revising.

The prompt is now on its seventh version. Some of the mistakes I caught in review were pretty funny:

- **Billing me for the whole table**: I photographed a big dinner with friends, and it assumed I ate all of it. Now it estimates how many people are sharing and counts only my portion. If the guess is off, I can correct it.
- **If I shot it, I must have eaten it**: cakes in a dessert shop window, raw meat in a supermarket case. I only took a photo because they looked good, and they were logged as meals. Now the model first has to answer "has this been served to me?", which turned up more than 180 "meals" I never ate.
- **Telling me to add butter**: I was watching my fat intake, and it suggested finishing a dish with butter. Tips like that now get sent back.
- **The checks get it wrong too**: the model wrote "no display case nearby," my code saw only "display case," and rejected it anyway.

Anything I correct by hand always wins, and no rerun overwrites it.

## More than a dashboard

The first version had trend charts and goal lines, and it looked decent. But after looking at it, I still did not know what to change at the next meal.

That is my biggest takeaway about building AI products. A workflow and a dashboard are only the start. What matters is helping people see where they stand and get better bit by bit: monitor and improve. So I added:

- **What to change first**: if I had fried food 3 times in 7 days, keep it to once next week. One tap shows which meals.
- **What to cook next**: it recommends dishes for whatever nutrition I am short on, along with YouTube videos showing how to make them.
- **Goals that follow my training**: it syncs my workouts from Xunji, a Chinese training app, and raises my protein target as my training volume goes up.

Now, after I cook, I check whether the new dish scored higher and whether this week moved me closer to my goals. My cooking averages 6.4 out of 10, a long way from a chef's, but at least I no longer have to guess whether I am improving.

Along the way I found that evaluating AI and evaluating myself work the same way: set a goal, look at the result, change a little.

<script src="/js/food-lab.js" defer></script>
