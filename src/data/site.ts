import { prefix } from '../i18n.ts';
export const links = [
  ['LinkedIn', 'https://www.linkedin.com/in/liu431/'],
  ['YouTube', 'https://www.youtube.com/@ai_with_li'],
  ['GitHub', 'https://github.com/liu431'],
  ['Medium', 'https://medium.com/@liliu.data'],
  ['Email', 'mailto:liliu.data@gmail.com'],
];

// 小应用列表。url 指向介绍文章或应用本身；
// 纯前端应用把静态文件放进 public/apps/<slug>/index.html，url 写 /apps/<slug>/
export const apps = [
  { url: (lang: string) => `${prefix(lang)}/blog/food-agent/`, en: ['Healthy, good-looking meals', 'AI checks the nutrition in my food photos and scores my cooking.'], zh: ['健康漂亮饭', 'AI 帮我看饭菜营养，给厨艺打分。'] },
];

export const projects = [
  { url: 'https://pshiny.github.io/', date: '2019–2020', cover: 'pshiny', category: 'career' as const, source: 'Demo', tags: ['Hackathon', 'Product'], en: ["Pshiny: a home for student projects", "My idea, built with a team of five I put together for HarrisHack. Our proposal won the best idea award."], zh: ['Pshiny：学生项目分享平台', '我发起想法、组了 5 人团队参加 HarrisHack，提案拿到 best idea award。'], links: [{ en: 'Demo', zh: '演示网页', url: 'https://pshiny.github.io/' }, { en: 'Proposal', zh: '提案', url: 'https://nbviewer.jupyter.org/github/liu431/liu431.github.io/blob/old-site/images/pshiny/Proposal.pdf' }, { en: 'Slides', zh: '路演 slides', url: 'https://nbviewer.jupyter.org/github/liu431/liu431.github.io/blob/old-site/images/pshiny/Slide2_revised.pdf' }] },
  { url: '/files/stackoverflow-paper.pdf', date: '2019', cover: 'stackoverflow', category: 'data' as const, source: 'PDF', tags: ['MapReduce', 'Spark', 'Sentiment'], en: ['Are Stack Overflow answers getting meaner?', 'Class project: sentiment in 100+ GB of Stack Overflow data with MapReduce and Spark.'], zh: ['Stack Overflow 的回答是否越来越不友好', '课程项目：用 MapReduce 和 Spark 分析上百 GB 的 Stack Overflow 数据。'], links: [{ en: 'Paper', zh: '论文', url: '/files/stackoverflow-paper.pdf' }, { en: 'Slides', zh: 'Slides', url: '/files/stackoverflow-slides.pdf' }, { en: 'Code', zh: '代码', url: 'https://github.com/liu431/Big-Data-Project' }] },
  { url: '/files/yelp-paper.pdf', date: '2019', cover: 'yelp', category: 'data' as const, source: 'PDF', tags: ['Machine learning', 'scikit-learn'], en: ['Predicting customer satisfaction from Yelp', 'Class project: eight models that estimate satisfaction even for customers who leave no review.'], zh: ['用 Yelp 数据预测顾客满意度', '课程项目：对比 8 个机器学习模型，没写评价的顾客也能估计满意度。'], links: [{ en: 'Paper', zh: '论文', url: '/files/yelp-paper.pdf' }, { en: 'Code', zh: '代码', url: 'https://nbviewer.jupyter.org/github/liu431/ResearchProjects/blob/master/Modeling%20Customer%20Satisfaction%20from%20Yelp%20Data/Yelp_satisfaction_project.ipynb' }] },
  { url: '/files/phd-placement-paper.pdf', date: '2019', cover: 'phd-network', category: 'data' as const, source: 'PDF', tags: ['Network analysis', 'Economics'], en: ['Where economics PhDs end up', 'Class project: the hiring network behind the 2010–2017 economics job market.'], zh: ['经济学博士都去了哪里', '课程项目：用网络分析看 2010–2017 年经济学就业市场。'], links: [{ en: 'Paper', zh: '论文', url: '/files/phd-placement-paper.pdf' }, { en: 'Code', zh: '代码', url: 'https://nbviewer.jupyter.org/github/liu431/ResearchProjects/blob/master/Econ%20PhD%20Placement%20Research/Network_Placement.ipynb' }] },
  { url: 'https://www.linkedin.com/company/upskill-ai-app/', date: '2023–2024', cover: 'upskill', category: 'ai' as const, source: 'LinkedIn', tags: ['React', 'Next.js', 'OpenAI', 'AWS'], en: ['Upskill AI', 'Personalized AI learning platform for IT professionals.'], zh: ['Upskill AI', '面向 IT 从业者的个性化 AI 学习平台。'] },
  { url: 'https://github.com/liu431/Thesis-Amazon-Review', date: '2020', cover: 'thesis', category: 'data' as const, source: 'GitHub', tags: ['NLP', 'Topic modeling'], en: ['Nudging consumers into writing better reviews', "Master's thesis at UChicago."], zh: ['引导消费者写出更好的评价', '芝加哥大学硕士论文。'] },
  { url: 'https://liu431.shinyapps.io/GrubhubDrivers/', date: '2020', cover: 'grubhub', category: 'data' as const, source: 'Shiny', tags: ['R Shiny', 'Diff-in-diff'], en: ["Grubhub driver incentives", 'Evaluating the effects of a driver incentive program.'], zh: ['Grubhub 司机激励评估', '评估司机激励项目的实际效果。'] },
  { url: 'https://drive.google.com/file/d/10pD_4g7ce4RkDOp76tApLiY4pYdq8FZw/view', date: '2020', cover: 'group-rec', category: 'ai' as const, source: 'PDF', tags: ['Machine learning', 'Recommendation'], en: ['Group recommendation model', 'Preference-based recommendations for groups, on Yelp data.'], zh: ['群体推荐模型', '基于 Yelp 数据、按偏好为多人推荐。'] },
  { url: 'https://drive.google.com/file/d/1By30YMpbeg9H_pbcL5VbpASMTQQ2U8Ss/view', date: '2020', cover: 'reviews', category: 'data' as const, source: 'PDF', tags: ['Experiments', 'Statistics'], en: ['Consumer reviews and purchase intention', 'Online experiments on how reviews influence buying.'], zh: ['评价如何影响购买意愿', '用在线实验研究消费者评价的影响。'] },
  { url: 'https://drive.google.com/file/d/12qZupr-lGNWpGmfl8QTV19VyGfQgocK1/view', date: '2021', cover: 'aws-console', category: 'tech' as const, source: 'PDF', tags: ['HCI', 'User research'], en: ['Project-oriented AWS console', 'Redesigning the AWS console around projects.'], zh: ['以项目为中心的 AWS 控制台', '围绕“项目”重新设计 AWS 控制台界面。'] },
  { url: 'https://drive.google.com/file/d/1h4MBpGIwNw9DQ4gNoM26VsQ4PZWOzTKN/view', date: '2023', cover: 'interview', category: 'career' as const, source: 'PDF', tags: ['User research', 'Gen AI'], en: ['Tech interview prep in the Gen AI era', 'User research on interview prep and skill building.'], zh: ['生成式 AI 时代的面试准备', '关于技术面试准备与技能提升的用户研究。'] },
];

// 经历时间线（新的在前）。place 对应 about 页地图上的点；kind：这一段主要在做数据、代码还是打基础
// badge 是自绘的字母标记 [文字, 底色]；不确定城市的经历不填 place
export const resume = {
  journey: [
    { when: '2025 –', org: 'EvolutionIQ', badge: ['EQ', '#1f3a5f'], place: 'nyc', kind: ['code'], hl: { en: "Vertical AI in production, at an AI startup", zh: "垂直领域 AI 应用落地" }, en: ['Senior Software Engineer, AI', "Founding engineer on a new team. We turn hundreds of pages of medical records into summaries and agent workflows that claims teams can use."], zh: ['高级软件工程师（AI）', "创始工程师。用大模型和智能体处理医疗记录，服务保险理赔。"] },
    { when: '2026', org: 'Georgia Tech', zhOrg: '佐治亚理工学院', badge: ['GT', '#8a6d1f'], kind: ['code'], hl: { en: "MS in Computer Science and AI", zh: "计算机与 AI 硕士" }, en: ['Graduate degree', "Completed while working full time."], zh: ['硕士', "在职完成。"] },
    { when: '2023 – 2025', org: "Lowe's", badge: ['L', '#01549d'], place: 'clt', kind: ['data'], hl: { en: "Data modernization at a Fortune 50 company", zh: "财富 50 强企业的数据现代化" }, en: ['Data Engineer', "AI insight engine, faster data pipelines, sales forecasting."], zh: ['数据工程师', "AI 自动洞察引擎、数据管道优化、销售预测。"] },
    { when: '2022 – 2023', org: 'Vroom', badge: ['V', '#c4452f'], place: 'amh', kind: ['data'], hl: { en: "Data platform and ML for e-commerce", zh: "电商数据平台与机器学习" }, en: ['Data Analytics Engineer', "Built the data lake on AWS and shipped ML models to production."], zh: ['数据分析工程师', "AWS 数据湖搭建，机器学习模型上线。"] },
    { when: '2020 – 2022', org: 'REMI', badge: ['R', '#2f6b3c'], place: 'amh', kind: ['data', 'code'], hl: { en: "Data and AI for better public policy", zh: "用数据和 AI 改善公共政策" }, en: ['Software Engineer', "Economic models and analytics apps that help clients weigh policy decisions."], zh: ['软件工程师', "改进经济模型、开发分析应用，帮客户评估政策决定。"] },
    { when: '2020', org: 'University of Chicago', zhOrg: '芝加哥大学', badge: ['UC', '#800000'], place: 'chi', kind: ['data'], hl: { en: "Computational economics and data science", zh: "计算经济学与数据科学" }, en: ['MA in Computational Economics', "Data, statistics and computation applied to economics."], zh: ['计算经济学硕士', "用数据、统计和计算研究经济问题。"] },
    { when: '2018', org: 'Indiana University', zhOrg: '印第安纳大学', badge: ['IU', '#990000'], place: 'blo', kind: ['math'], hl: { en: "Math and economics foundations", zh: "数学与经济学基础" }, en: ['BS in Applied Mathematics, BA in Economics', "Applied mathematics and economics."], zh: ['应用数学理学学士、经济学文学学士', "应用数学与经济学打底。"] },
  ],
  certs: ['Claude Certified Architect', 'Google Cloud Professional Cloud Architect', 'Google Cloud Professional Data Engineer', 'Google Cloud Professional ML Engineer', 'AWS Solutions Architect Associate'],
};
