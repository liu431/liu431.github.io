import { prefix } from '../i18n.ts';
// Google Analytics 4 的衡量 ID（G- 开头），留空就不加载统计
export const gaId: string = 'G-33ZM35Y0TC';

export const links = [
  ['LinkedIn', 'https://www.linkedin.com/in/liu431/'],
  ['YouTube', 'https://www.youtube.com/@ai_with_li'],
  ['GitHub', 'https://github.com/liu431'],
  ['Medium', 'https://medium.com/@liliu.data'],
  ['Email', 'mailto:liliu.data@gmail.com'],
];

// 应用列表。url 指向介绍文章或应用本身；
// 纯前端应用把静态文件放进 public/apps/<slug>/index.html，url 写 /apps/<slug>/
export const apps = [
  { url: (lang: string) => `${prefix(lang)}/blog/food-agent/`, en: ['Personal AI Nutrition Agent', 'Tracks my meals from photos and helps me manage and improve my nutrition.'], zh: ['个人 AI 营养管家', '拍照记录三餐，帮我管理和改善营养。'] },
];

export const projects = [
  { url: 'https://www.linkedin.com/company/upskill-ai-app/', date: '2023–2024', cover: 'upskill', category: 'ai' as const, source: 'LinkedIn', tags: ['React', 'Next.js', 'OpenAI', 'AWS'], en: ['Upskill AI', 'Personalized AI learning platform for IT professionals.'], zh: ['Upskill AI', '面向 IT 从业者的个性化 AI 学习平台。'] },
  { url: 'https://github.com/liu431/Thesis-Amazon-Review', date: '2020', cover: 'thesis', category: 'data' as const, source: 'GitHub', tags: ['NLP', 'Topic modeling'], en: ['Nudging consumers into writing better reviews', "Master's thesis at UChicago."], zh: ['引导消费者写出更好的评价', '芝加哥大学硕士论文。'] },
  { url: 'https://liu431.shinyapps.io/GrubhubDrivers/', date: '2020', cover: 'grubhub', category: 'data' as const, source: 'Shiny', tags: ['R Shiny', 'Diff-in-diff'], en: ["Grubhub driver incentives", 'Evaluating the effects of a driver incentive program.'], zh: ['Grubhub 司机激励评估', '评估司机激励项目的实际效果。'] },
  { url: 'https://drive.google.com/file/d/10pD_4g7ce4RkDOp76tApLiY4pYdq8FZw/view', date: '2020', cover: 'group-rec', category: 'ai' as const, source: 'PDF', tags: ['Machine learning', 'Recommendation'], en: ['Group recommendation model', 'Preference-based recommendations for groups, on Yelp data.'], zh: ['群体推荐模型', '基于 Yelp 数据、按偏好为多人推荐。'] },
  { url: 'https://drive.google.com/file/d/1By30YMpbeg9H_pbcL5VbpASMTQQ2U8Ss/view', date: '2020', cover: 'reviews', category: 'data' as const, source: 'PDF', tags: ['Experiments', 'Statistics'], en: ['Consumer reviews and purchase intention', 'Online experiments on how reviews influence buying.'], zh: ['评价如何影响购买意愿', '用在线实验研究消费者评价的影响。'] },
  { url: 'https://drive.google.com/file/d/12qZupr-lGNWpGmfl8QTV19VyGfQgocK1/view', date: '2021', cover: 'aws-console', category: 'tech' as const, source: 'PDF', tags: ['HCI', 'User research'], en: ['Project-oriented AWS console', 'Redesigning the AWS console around projects.'], zh: ['以项目为中心的 AWS 控制台', '围绕“项目”重新设计 AWS 控制台界面。'] },
  { url: 'https://drive.google.com/file/d/1h4MBpGIwNw9DQ4gNoM26VsQ4PZWOzTKN/view', date: '2023', cover: 'interview', category: 'career' as const, source: 'PDF', tags: ['User research', 'Gen AI'], en: ['Tech interview prep in the Gen AI era', 'User research on interview prep and skill building.'], zh: ['生成式 AI 时代的面试准备', '关于技术面试准备与技能提升的用户研究。'] },
];

// 公开演讲与教学（来自旧 Google Sites）；photo 放在 public/images/talks/
export const talks = [
  { when: "2024", date: { en: "Apr 29 – May 1, 2024", zh: "2024 年 4 月 29 日 – 5 月 1 日" }, photos: ["omscs-1", "omscs-2", "omscs-3"], en: ["Georgia Tech OMSCS Conference, Atlanta", "Talk on prototyping, building and growing a Gen AI side project."], zh: ["佐治亚理工 OMSCS 大会（亚特兰大）", "分享一个生成式 AI 副业项目从原型到增长的经验。"] },
  { when: "2024", date: { en: "Feb 1, 2024", zh: "2024 年 2 月 1 日" }, photos: ["uchicago-macss-panel"], en: ["UChicago MACSS Career Symposium, Chicago", "Panelist on tech skills, job search and career development."], zh: ["芝加哥大学 MACSS 职业研讨会（芝加哥）", "圆桌嘉宾：技术能力、求职和职业发展。"] },
  { when: "2021", date: { en: "Oct 21, 2021", zh: "2021 年 10 月 21 日" }, photos: ["remi-conference"], en: ["REMI Model Users' Conference, Tampa", "Presented new software and model development to regional policy makers and analysts."], zh: ["REMI 经济模型用户大会（坦帕）", "向地方政策制定者和分析师介绍软件与模型的新进展。"] },
  { when: "2020", date: { en: "Spring 2020", zh: "2020 年春季" }, photos: ["uchicago-teaching"], en: ["Teaching assistant, University of Chicago", "Helped 40 students learn machine learning methods in Computational Modeling, with lab sessions in R and Python."], zh: ["芝加哥大学课程助教", "在 Computational Modeling 课上帮 40 名学生学机器学习方法，带 R 和 Python 实验课。"] },
];

// 经历时间线（新的在前）。place 对应 about 页地图上的点；kind：这一段主要在做数据、代码还是打基础
// badge 是自绘的字母标记 [文字, 底色]；不确定城市的经历不填 place
export const resume = {
  journey: [
    { when: '2025 –', org: 'EvolutionIQ', badge: ['EQ', '#1f3a5f'], place: 'nyc', kind: ['code'], hl: { en: "Enterprise vertical AI, in production at a startup", zh: "垂直行业 AI 企业级落地" }, en: ['Senior Software Engineer, AI', "Founding engineer on a new team. We turn hundreds of pages of medical records into summaries and agentic workflows for claims teams."], zh: ['高级软件工程师（AI）', "创始工程师。以大模型与智能体实现医疗记录的智能处理，赋能保险理赔业务。"] },
    { when: '2026', org: 'Georgia Tech', zhOrg: '佐治亚理工学院', badge: ['GT', '#8a6d1f'], kind: ['code'], hl: { en: "MS in Computer Science and AI", zh: "计算机与 AI 硕士" }, en: ['Graduate degree', "Completed over three years of weekends while working full time."], zh: ['硕士', "在职攻读，花了三年的周末时间读完。"] },
    { when: '2023 – 2025', org: "Lowe's", badge: ['L', '#01549d'], place: 'clt', kind: ['data'], hl: { en: "Data modernization at a Fortune 50 company", zh: "财富 50 强企业的数据现代化" }, en: ['Data Engineer', "AI-driven insight engine, data pipeline optimization, sales forecasting."], zh: ['数据工程师', "AI 智能洞察引擎、数据管道性能优化、销售预测。"] },
    { when: '2022 – 2023', org: 'Vroom', badge: ['V', '#c4452f'], place: 'amh', kind: ['data'], hl: { en: "Data platform and ML for e-commerce", zh: "电商数据平台与机器学习" }, en: ['Data Analytics Engineer', "Built a data lake on AWS and deployed ML models to production."], zh: ['数据分析工程师', "搭建 AWS 数据湖，推动机器学习模型生产部署。"] },
    { when: '2020 – 2022', org: 'REMI', badge: ['R', '#2f6b3c'], place: 'amh', kind: ['data', 'code'], hl: { en: "Data and AI for better public policy", zh: "用数据和 AI 改善公共政策" }, en: ['Software Engineer', "Economic models and analytics apps that help clients weigh policy decisions."], zh: ['软件工程师', "改进经济模型、开发分析应用，帮客户评估政策决定。"] },
    { when: '2020', org: 'University of Chicago', zhOrg: '芝加哥大学', badge: ['UC', '#800000'], place: 'chi', kind: ['data'], hl: { en: "Computational economics and data science", zh: "计算经济学与数据科学" }, en: ['MA in Computational Economics', "Data, statistics and computation applied to economics."], zh: ['计算经济学硕士', "用数据、统计和计算研究经济问题。"] },
    { when: '2018', org: 'Indiana University', zhOrg: '印第安纳大学', badge: ['IU', '#990000'], place: 'blo', kind: ['math'], hl: { en: "Math and economics foundations", zh: "数学与经济学基础" }, en: ['BS in Applied Mathematics, BA in Economics', ''], zh: ['应用数学理学学士、经济学文学学士', ''] },
  ],
  certs: ['Claude Certified Architect', 'Google Cloud Professional Cloud Architect', 'Google Cloud Professional Data Engineer', 'Google Cloud Professional ML Engineer', 'AWS Solutions Architect Associate'],
};
