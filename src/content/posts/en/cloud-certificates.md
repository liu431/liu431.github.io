---
title: "Why and how did I obtain the cloud certificates?"
description: "How Azure, AWS and Google Cloud certificates opened doors, and how to prepare for them."
date: 2025-01-11
keywords: ["cloud", "云计算", "certificate", "认证", "career", "职业", "AWS", "Azure", "GCP"]
category: career
sourceUrl: https://medium.com/@liliu.data/why-and-how-did-i-obtain-the-cloud-certificates-6caec821f021
sourceName: Medium
cover: /images/posts/cloud-certificates-1.jpg
---

![](/images/posts/cloud-certificates-1.jpg)

*Photo by [Hazel Z](https://unsplash.com/@hazelz?utm_source=medium&utm_medium=referral) on [Unsplash](https://unsplash.com?utm_source=medium&utm_medium=referral)*

### **My journey with Cloud Certificate**

In Spring 2021, I first learned about cloud computing and obtained the **Microsoft Azure Fundamentals** certification. With the knowledge I gained, I took the initiative to deploy new apps at work on Azure and migrated an on-premises database to Azure SQL. This earned me the trust to lead similar projects, as I became the most knowledgeable person on Azure in that small company.

In Fall 2022, my new job required working with AWS, so I obtained the **AWS Solution Architect Associate** certification. My managers were proud of this achievement and encouraged me to lead knowledge-sharing sessions to help other members of the data team become more proficient with AWS.

In Fall 2024, my team began migrating on-premises workloads from Hadoop to Google Cloud. To support this transition, I earned the **Google Cloud Data Engineer**, **ML Engineer**, and **Cloud Architect** certifications within three months. This enabled me to quickly ramp up my GCP skills, build trust with my team, and contribute significantly to the project’s development.

From my experience, preparing for certifications is an excellent way to level up your skills and gain practical knowledge that extends beyond your current work. Additionally, in my prior interview experiences, I’ve observed that small and mid-sized companies, particularly consulting firms, value certifications when work or project experience is limited. Even in the workplace, employees with certifications tend to receive more recognition and opportunities, especially when cloud skills are critical.

### **How to prepare**

**Internal**

Best way is to learn from the internal documents and wikis pages on various cloud use cases and topics.

Attend sponsored trainings and learning sessions if provided.

Learn from teams that have started working on cloud to learn the design.

Identify areas for optimization within your team or other teams to help improve cloud efficiency. This is often the ultimate goal of learning about the cloud.

**External**

Explore use cases and customer success stories published on cloud vendor websites.

Read the official documents for some key services to have a broad familiarity.

Use resources like **Skills Boost**, books, and **Pluralsight** for beginners. While these can sometimes be slow-paced, they are helpful for foundational knowledge.

After getting the basic knowledge, start working on some small projects using cloud to solve some real problems. Along the way, you will think about the tradeoffs and design, and also gets first-hand experience with the services.

In the final preparation for the certifications, it is helpful to find some practice exams and practice them to fill any knowledge gap.

### **Tips for Google Cloud certificate**

Here are some more details for DE/MLE/Architect certificate and how to prepare efficiently.

**Data Engineer**

focus a lot on Dataflow, which is a service that unified stream and batch data processing at scale

-   not a widely used tool at many companies
-   understand its use cases and some key features
-   [https://cloud.google.com/dataflow/docs/overview](https://cloud.google.com/dataflow/docs/overview)

data storage tradeoffs

-   heavy focus on BigQuery and Cloud Storage
-   cost effective options, eg. different tiers of Storage

data governance

-   learn when to use Data Loss Prevention for sensitive data
-   manage access across teams and domains

database comparisons

-   relational: Cloud SQL, Spanner, BigQuery
-   NoSQL: Firestore, Bigtable, and Datastore

**ML Engineer**

focus A LOT on Vertex AI and Bigquery ML

-   Vertex AI features: feature store, AutoML, inference
-   Bigquery ML: understand when to use it and benefits

familiar with different APIs for image and texts

understanding key MLOps concepts

-   monitoring: skew and drift detection
-   model retraining
-   batch vs real-time

basic knowledge of ML is good to have

-   prediction vs clustering
-   training data quality
-   evaluation metrics

need some familiarity of use cases of Tensorflow and TensorBoard

**Cloud Architect**

~10/50 are 2 case studies from the 4 cases linked on the official exam page

-   mindset of a architect (client’s business values) instead of engineer (technical implementation)
-   link: [https://cloud.google.com/learn/certification/guides/professional-cloud-architect](https://cloud.google.com/learn/certification/guides/professional-cloud-architect)
-   read and fully understand the cases before the exam

networking knowledge is important

-   key concepts that are needed: VPC, tunnel, Private Service Connect, Network Peering, CDN, Load balancer, Gateway, Firewall, Dedicated Interconnect

many questions on designing analytics system (BigQuery, Dataflow, Storage, Looker, etc)

some questions on dealing with on-perm migration and hybrid cloud

-   migrate large volume of data
-   networking setup to ensure private data flow in hybrid cloud

ML/AI not covered much in this exam
