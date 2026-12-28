---
title: "My personal AI agent for better nutrition"
description: "I take a photo, a small local model does the nutrition. How the system works, what went wrong, and how it learned to help me decide what to eat next."
keywords: ["food", "饮食", "nutrition", "营养", "cooking", "厨艺", "health", "健康", "agent", "智能体", "local LLM", "本地大模型", "Ollama"]
date: 2026-12-25
category: health
cover: /images/posts/dish-1.jpg
---

People who work out share a certain confidence: I trained today, so whatever I eat today is fine.

I had it too. Then I tried to check whether I was getting enough protein, and found I could tell you exactly how many sets I did yesterday, but had to think hard about what I ate for lunch.

I have used food logging apps. I lasted about as long as most gym memberships. Search for every dish, type in the grams, and by the time I was done the food was cold.

Luckily I have an old habit: no photo, no eating. I started in grad school in 2018, and there are now more than two thousand meals sitting in my phone. Since the photos were already there, I put AI to work.

<div class="keywords"><span class="tag">Open-source Qwen</span><span class="tag">Runs locally</span><span class="tag">Zero API cost</span><span class="tag">Automatic photo sync</span><span class="tag">Synced with training</span></div>

## Play with it first

This is a demo modeled on the app I use. Click anything, you cannot break it. The data is real and I cooked the food. The photos, I admit, were hand-picked.

<div class="ap" data-food="app"></div>

## How the system works

Everything runs on an M4 MacBook Air. No server, no cloud. A photo goes through six steps:

1. **Find**: once photos sync from my phone to the Mac, a background job checks every 3 minutes and queues anything new. There is no upload button.
2. **Queue**: one photo at a time. I wanted to run five at once, then accepted that there is only one model doing the work, and lining photos up side by side does not make it faster.
3. **Recognize**: decide whether this is a meal I am about to eat, then name the dishes, estimate grams and nutrition, and hand it all in using a fixed format.
4. **Check**: code checks the format and the logic, and sends bad answers back for a rewrite.
5. **Add up**: meal and daily totals are computed in code. Asking a small model to do sums is like asking me to julienne potatoes with my eyes closed.
6. **Advise**: compare the last 7 days with my goals and list what to change first.

The backend is Python and FastAPI, data lives in SQLite, and the model runs in Ollama. Progress is saved at every step, so a restart picks up where it left off.

## Why a small 9B model

I use the open-source Qwen 3.5 9B. My requirements were modest: it can read images; it does as it is told, so when I ask for JSON I do not get an essay; and it fits on a laptop with 24 GB of memory. It takes about 8 GB, which leaves enough for a browser.

A large cloud model would probably be more accurate. But a few thousand photos of my meals, taken together, are more or less my life over the past several years, and I would rather not mail that to someone.

Running locally also makes reruns painless. Each photo takes 20 to 30 seconds, and the backlog took more than 40 hours in total. If I paid per photo, I would check my wallet before every prompt change.

And it does follow instructions. Out of more than 8,000 calls, only about 20 were rejected. The right format does not mean the right answer, though, which is where the fun starts.

## What went wrong

### It thought the supermarket was my dinner table

I also take photos at the supermarket. So according to its records, I once ate an entire display case of raw lamb.

Now it has to answer one question before anything else: has this food been served to me? Shelves, display cases, menus, buffet counters and raw ingredients do not count. I asked only that question of two thousand-odd old photos, with no need to redo the rest, and it turned up more than 180 "meals" I had never eaten.

### The code checking it made a fool of itself too

Sometimes the model contradicts itself: the description says "display case," the verdict says "served meal." So I added a check that sends contradictions back.

Then it dutifully wrote "there are no shelves or display cases nearby," and that was sent back as well. My code recognized the words "display case" but not the "no" in front of them. I ended up teaching the code reading comprehension.

### It told me to add butter

I am trying to get lean. It looked at my cooking and suggested butter. From a flavor standpoint, it was not wrong. From my standpoint, it was a double agent.

The prompt now says health comes first, and code checks again. If a tip involves adding butter or extra oil, the model has to come up with another one. If it still insists, the app swaps in a healthy tip I wrote in advance.

## Letting the feedback run itself

I did not want to sit there grading its homework every day, so feedback works in three layers:

- **The machine checks first**: a bad answer goes back with the reason, and the model gets up to two more tries. Most problems end here, and I never hear about them.
- **I correct it**: if it gets a dish wrong, I fix it, or leave a note and have it look again. My corrections always win, and no rerun overwrites them.
- **Batch upgrades**: prompts have version numbers. When the rules change, old results count as out of date and can be redone in one batch, not one photo at a time.

## My biggest lesson: a chart does not make decisions

I was very pleased with the first version. Calories, protein, omega-3, all with trend charts and goal lines. It looked very professional.

And then? I would see 82 g of fat against a goal of 60, think "huh, that's over," close the page, and have the same dinner anyway.

That is when I realized that extracting the data and drawing it nicely was only half the job. What I wanted to know was what to change at the next meal. So that is where the rest of the work went:

- **Only the few things to change first**: such as "fried food 3 times in 7 days," followed by "keep it to once next week, and swap fried chicken for roast."
- **Traceable to the meal**: one tap shows which dish on which day pushed the number up. There is no arguing with it.
- **Goals that follow my training**: the app syncs my workouts from Xunji, a Chinese training app. As I train more, the protein target rises toward 2.0 g per kg of body weight. It only goes up, because I know how good I am at finding excuses.
- **A next step for cooking, too**: after scoring a dish, it tells me what to practice. Lately it wants me to make scallops, because I need to work on my sear.

What to change first comes from written rules, not from the model improvising, so I can always ask it "says who?"

I build AI products at work as well, and the reminder applies there too: it has only helped once the user knows what to do next.

As for me, I still eat fried chicken. I just stop first and check whether I have used up this week's quota.

<script src="/js/food-lab.js" defer></script>
