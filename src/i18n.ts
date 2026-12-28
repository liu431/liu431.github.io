export const langs = ['en', 'zh'] as const;
export type Lang = (typeof langs)[number];
// 英文是默认语言，网址不带前缀；中文在 /zh/ 下
export const prefix = (lang: Lang) => (lang === 'en' ? '' : '/zh');
export const langPaths = () => langs.map((lang) => ({ params: { lang: lang === 'en' ? undefined : lang }, props: { lang } }));

export const ui = {
  en: {
    name: 'Li Liu', other: '中文',
    home: 'Home', speaking: 'Speaking', speakingIntro: 'I enjoy sharing what I know and learning from others at conferences and events. Happy to be invited to speak on:', speakingTopics: ['Gen AI product development', 'Data engineering and ML', 'Job search, interviews and growth'], seePhotos: 'See the photos', photo: 'Photo', prevPhoto: 'Previous photo', nextPhoto: 'Next photo', content: 'Content', article: 'Article', video: 'Video', project: 'Project', apps: 'Apps', about: 'About',
    hello: "Hi, I'm Li.",
    tagline: "Enterprise AI · AI productivity · Healthy living",
    short: "Senior software engineer in New York, building AI agents that help large companies work faster and better. Outside work: cooking, sports and sharing what I learn.",
    intro: "Senior software engineer in New York. I delivered AI projects inside a Fortune 50 company, and now build LLM and agentic AI systems at an AI startup, helping large insurers handle claims faster and better. Outside work, I enjoy cooking, reading and working out. A few years ago I could barely run 1 km; I've now finished six half marathons, and I'm learning tennis and badminton. I also like sharing what I learn in tech.",
    read: 'See my work', aboutMe: 'About me',
    pillars: [
      ["Enterprise AI", "AI agents, evaluation and AI engineering, from prototype to production."],
      ["AI productivity", "Agentic workflows that compound productivity at work and in learning."],
      ["Healthy living", "Sports, working out and home cooking."],
    ],
    edgesTitle: "What I bring",
    edges: [
      ["Zero-to-one AI products", "Enterprise AI products from zero to one, plus my own AI learning platform."],
      ["Product and user insight", "Trained in computational social science at UChicago, with a thesis on how Amazon customers write reviews. I mine data to understand how users behave."],
      ["Data and ML foundation", "Math and economics background; years in data engineering and machine learning."],
      ["AI-native workflows", "I build with agents and AI coding tools daily and share best practices."],
      ["Audience", "7k+ LinkedIn followers, and a YouTube channel on AI."],
      ["Community building", "I organize alumni events for UChicago and Georgia Tech, and host an AI book club."],
    ],
    latest: 'Latest content', all: 'View all', allCats: 'All', allTopics: 'All topics', types: { post: 'Articles', video: 'Videos', project: 'Projects' }, byType: 'Filter by type', byTopic: 'Filter by topic',
    cats: { ai: 'AI', data: 'Data', tech: 'Engineering', career: 'Career', health: 'Health' },
    firstOn: 'First published on', readOn: 'Read on', translated: 'Translated from the Chinese original.',
    fallback: '', back: 'All content', connect: 'Connect',
    watchOn: 'Watch on', bilibili: 'Bilibili',
    appsIntro: "AI agents for a better life.",
    openApp: 'Read more', journey: 'Experience', kinds: { data: 'Data', code: 'Code', math: 'Math' }, talks: 'Talks and teaching', certs: 'Certifications', code: 'Code', notFound: 'Page not found',
    search: 'Search', searchHint: 'Search: AI, LLM, system design', found: '{n} results', noResult: 'Nothing found. Try another word.', searchError: 'Search failed to load. Please refresh.',
  },
  zh: {
    name: '刘力 Li Liu', other: 'English',
    home: '首页', speaking: '演讲', speakingIntro: '喜欢在会议和活动上分享经验，也向同行学习。欢迎邀请我聊这些话题：', speakingTopics: ['生成式 AI 产品研发', '数据工程与机器学习', '求职面试与个人成长'], seePhotos: '看现场照片', photo: '照片', prevPhoto: '上一张', nextPhoto: '下一张', content: '内容', article: '文章', video: '视频', project: '项目', apps: '应用', about: '关于我',
    hello: '你好，我是 Li。',
    tagline: "企业级 AI 落地 · AI 生产力 · 健康生活",
    // 首页只放一句，完整介绍在“关于我”
    short: "高级软件工程师，用 AI 智能体帮大型企业提升效率和质量。工作之外，下厨、运动、分享技术。",
    intro: "来自上海乡下，现居纽约乡下。高级软件工程师，在财富 50 强企业负责过 AI 落地项目，目前在一家 AI 创业公司，用大模型和智能体（AI Agent）帮大型保险公司提升理赔的效率和质量。工作之外爱好烹饪、阅读和健身。几年前最多跑 1 公里，如今已经跑完 6 个半马，最近又在学网球和羽毛球。也乐于分享技术学习心得。",
    read: '看内容', aboutMe: '关于我',
    pillars: [
      ["企业级 AI 落地", "AI 智能体、效果评估（Evaluation）与 AI 工程，从原型做到生产上线。"],
      ["AI 生产力", "用智能体工作流放大工作与学习效率。"],
      ["健康生活", "运动、健身，在家做健康又好吃的饭。"],
    ],
    edgesTitle: "我的特点",
    edges: [
      ["AI 产品 0 到 1", "从 0 到 1 打造企业级 AI 产品，也独立做过 AI 学习平台。"],
      ["产品与用户洞察", "在芝加哥大学读计算社会科学，论文研究亚马逊用户怎么写评价，擅长用数据挖掘看懂用户行为。"],
      ["数据与机器学习底座", "数学与经济学背景，多年数据工程与机器学习实践。"],
      ["AI 原生工作流", "日常用智能体与 AI 编程工具开发，沉淀并分享最佳实践。"],
      ["内容影响力", "LinkedIn 7000+ 关注者，在 YouTube 分享 AI 技术。"],
      ["社群组织", "热心张罗活动：组织芝加哥大学和佐治亚理工的校友聚会，也办 AI 读书会。"],
    ],
    latest: '最新内容', all: '查看全部', allCats: '全部', allTopics: '全部主题', types: { post: '文章', video: '视频', project: '项目' }, byType: '按类型筛选', byTopic: '按主题筛选',
    cats: { ai: 'AI', data: '数据', tech: '工程', career: '职业', health: '健康' },
    firstOn: '本文首发于', readOn: '前往阅读：', translated: '本文由英文原文翻译。',
    fallback: '这篇文章暂时还没有中文版。', back: '全部内容', connect: '联系我',
    watchOn: '观看：', bilibili: '哔哩哔哩',
    appsIntro: "AI 智能体，让生活更美好。",
    openApp: '了解更多', journey: '经历', kinds: { data: '数据', code: '代码', math: '数学' }, talks: '演讲与教学', certs: '专业认证', code: '代码', notFound: '页面不存在',
    search: '搜索', searchHint: '搜索：AI、大模型、系统设计', found: '找到 {n} 条结果', noResult: '没有找到，换个词试试。', searchError: '搜索加载失败，请刷新页面。',
  },
} as const;
