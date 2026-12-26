export const langs = ['en', 'zh'] as const;
export type Lang = (typeof langs)[number];
// 英文是默认语言，网址不带前缀；中文在 /zh/ 下
export const prefix = (lang: Lang) => (lang === 'en' ? '' : '/zh');
export const langPaths = () => langs.map((lang) => ({ params: { lang: lang === 'en' ? undefined : lang }, props: { lang } }));

export const ui = {
  en: {
    name: 'Li Liu', other: '中文',
    home: 'Home', content: 'Content', article: 'Article', video: 'Video', project: 'Project', apps: 'Apps', about: 'About',
    hello: "Hi, I'm Li.",
    tagline: "AI applications · AI productivity · Healthy living",
    intro: "Senior software engineer in New York, putting LLMs and agents into real products. Off the clock I cook, train, write and make videos.",
    read: 'See my work', aboutMe: 'About me',
    pillars: [
      ["AI in production", "LLMs, agents and RAG, turned into products people actually use."],
      ["AI productivity", "Getting more out of AI tools at work and when learning."],
      ["Healthy living", "Cooking, training and eye care, managed with data and AI."],
    ],
    edgesTitle: "Strengths",
    edges: [
      ["AI product builder", "Enterprise AI products from zero to one, plus my own AI learning app."],
      ["Data-driven", "Math and economics background; years in data engineering and machine learning."],
      ["Productive workflows", "I work with agents and AI coding tools daily and write up what works."],
      ["Audience", "7k+ LinkedIn followers, a YouTube channel, and host of an AI book club."],
    ],
    latest: 'Latest content', all: 'View all', allCats: 'All', allTopics: 'All topics', types: { post: 'Articles', video: 'Videos', project: 'Projects' }, byType: 'Filter by type', byTopic: 'Filter by topic',
    cats: { ai: 'AI', data: 'Data', tech: 'Engineering', career: 'Career', health: 'Health' },
    firstOn: 'First published on', readOn: 'Read on', translated: 'Translated from the Chinese original.',
    fallback: '', back: 'All content', connect: 'Connect',
    watchOn: 'Watch on', bilibili: 'Bilibili',
    appsIntro: "Built by me, for me.",
    openApp: 'Read more', journey: 'Experience', kinds: { data: 'Data', code: 'Code', math: 'Math' }, talks: 'Talks and teaching', certs: 'Certifications', code: 'Code', notFound: 'Page not found',
    search: 'Search', searchHint: 'Search: LLM, system design…', found: '{n} results', noResult: 'Nothing found. Try another word.', searchError: 'Search failed to load. Please refresh.',
  },
  zh: {
    name: '刘力 Li Liu', other: 'English',
    home: '首页', content: '内容', article: '文章', video: '视频', project: '项目', apps: '应用', about: '关于我',
    hello: '你好，我是 Li。',
    tagline: "AI 应用开发 · AI 提效 · 健康生活",
    intro: "纽约高级软件工程师，把大模型和智能体做进真实产品。工作之外，做饭、健身，也写文章、做视频。",
    read: '看内容', aboutMe: '关于我',
    pillars: [
      ["AI 应用落地", "大模型、智能体、RAG，做成真正有人用的产品。"],
      ["AI 提效", "用好 AI 工具，把时间花在更重要的事上。"],
      ["健康生活", "做饭、健身、护眼，用数据和 AI 管好身体。"],
    ],
    edgesTitle: "核心优势",
    edges: [
      ["AI 产品实战", "从 0 到 1 做企业级 AI 产品，也自己做过 AI 学习应用。"],
      ["数据驱动", "数学和经济背景，多年数据工程与机器学习经验。"],
      ["高效工作流", "天天用智能体和 AI 编程工具，好方法写出来分享。"],
      ["内容影响力", "LinkedIn 7000+ 关注者，YouTube 频道，AI 读书会组织者。"],
    ],
    latest: '最新内容', all: '查看全部', allCats: '全部', allTopics: '全部主题', types: { post: '文章', video: '视频', project: '项目' }, byType: '按类型筛选', byTopic: '按主题筛选',
    cats: { ai: 'AI', data: '数据', tech: '工程', career: '职业', health: '健康' },
    firstOn: '本文首发于', readOn: '前往阅读：', translated: '本文由英文原文翻译。',
    fallback: '这篇文章暂时还没有中文版。', back: '全部内容', connect: '联系我',
    watchOn: '观看：', bilibili: '哔哩哔哩',
    appsIntro: "自己做，自己用。",
    openApp: '了解更多', journey: '经历', kinds: { data: '数据', code: '代码', math: '数学' }, talks: '演讲与教学', certs: '专业认证', code: '代码', notFound: '页面不存在',
    search: '搜索', searchHint: '搜索：大模型、系统设计、护眼', found: '找到 {n} 条结果', noResult: '没有找到，换个词试试。', searchError: '搜索加载失败，请刷新页面。',
  },
} as const;
