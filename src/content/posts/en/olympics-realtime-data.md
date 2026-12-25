---
title: "Data System Case Study — Designing a Real-Time Data System for Olympic Games with Google Cloud"
description: "A mock system design for collecting, processing and serving Olympic Games data on Google Cloud."
date: 2024-07-27
keywords: ["system design", "系统设计", "real-time data", "实时数据", "Google Cloud", "Olympics", "奥运"]
category: data
sourceUrl: https://medium.com/@liliu.data/data-system-case-study-designing-a-real-time-data-system-for-olympic-games-with-google-cloud-d6a7131ebe71
sourceName: Medium
cover: /images/posts/olympics-realtime-data-1.jpg
---

### Data System Case Study — Designing a Real-Time Data System for Olympic Games with Google Cloud

![](/images/posts/olympics-realtime-data-1.jpg)

*Photo by [Arisa Chattasa](https://unsplash.com/@golfarisa?utm_source=medium&utm_medium=referral) on [Unsplash](https://unsplash.com?utm_source=medium&utm_medium=referral)*

### Introduction

The Olympics 2024 has started and will be producing a vast amount of data. Have you wondered how to design a system that collects, processes, and stores this data in a scalable manner? Suppose you are a data architect for the Olympics organization , your goal is to build a robust system that efficiently handles real-time event results from sensors on the field, ensures high availability, displays results quickly, and makes the data accessible via APIs. This blog is a mock system design focusing on actual business requirements and best practices for creating such a system with Google Cloud solutions.

### Types of Data to Collect

Here are some essential data to collect:

**1\. Event Results Data**: Real-time data from various sports events, including timings, scores, and rankings. This data is crucial for updating leaderboards and providing instant results to audiences worldwide.

**2\. Detailed Weather Data**: Weather conditions such as temperature, humidity, wind speed, and precipitation, which can significantly impact outdoor events and athlete performances.

**3\. Ticket Sales Data**: Information about ticket sales, attendance, and demographic details of the spectators. This data helps in managing event logistics and understanding audience preferences.

**4\. TV Broadcast Data**: Data on live broadcasts, viewership ratings, and audience engagement metrics from television networks covering the events.

**5\. Athlete Performance Data**: Historical performance records of athletes, including their past event results, training data, and injury history. This data can be used for predictive analytics and performance improvement.

**6\. Social Media and Sentiment Analysis**: Data from social media platforms to gauge public sentiment and engagement around different events and athletes.

**7\. Venue Management Data**: Information on venue logistics, such as resource allocation, security, and operations, to ensure smooth event management.

**8\. Video Data**: High-definition video recordings of events for analysis, highlights, and broadcast purposes.

### Data Ingestion

**Technology Choice**: Google Cloud Pub/Sub and Cloud Functions

**Justification**: Google Cloud Pub/Sub is ideal for real-time data ingestion due to its ability to handle millions of messages per second. This scalability is essential for the Olympics, where numerous events generate vast amounts of data simultaneously. Cloud Functions seamlessly integrate with Pub/Sub, enabling real-time processing and initial transformation of the incoming data.

**Examples**:

-   **Race Timing Systems**: Sensors at the finish line of track races send precise timing data to Pub/Sub.
-   **Gymnastics Scoring**: Scoring systems in gymnastics events send judges’ scores to Pub/Sub for processing.
-   **Field Event Tracking**: Devices measuring distances in javelin or discus throw publish results in real-time.

**Best Practices**:

-   **Message Ordering**: Enable message ordering in Pub/Sub to ensure that event results are processed in the correct sequence.
-   **Security**: Implement strict access controls and ensure that all data in transit is encrypted.

### Data Storage

**Technology Choice**: BigQuery, Firestore, and Cloud Storage

**Justification**:

-   **BigQuery**: Chosen for its ability to handle large-scale data analytics. It allows for complex queries and aggregations, which are essential for generating detailed statistics and insights from the collected data.
-   **Firestore**: Provides real-time data synchronization, ensuring that live updates are immediately available to applications and users.
-   **Cloud Storage**: Used for storing video data and other large media files that are valuable for further analysis.

**Examples**:

-   **Event Results**: Store structured event results data in BigQuery for analytical queries and reporting.
-   **Real-Time Updates**: Store real-time event results in Firestore to provide instant updates to mobile and web applications.
-   **Video Data**: Store videos from events in Cloud Storage, enabling further analysis such as performance review, highlight generation, and training purposes.

**Best Practices**:

-   **Partitioning and Clustering**: Use partitioning and clustering in BigQuery to improve query performance and reduce costs.
-   **Indexes**: Create composite indexes in Firestore for more efficient querying of event results.
-   **Storage Classes**: Use different storage classes in Cloud Storage to balance cost and access frequency for video data.
-   **Data Retention Policies**: Implement data retention policies to manage storage costs and comply with regulations.

### Data Processing

**Technology Choice**: Dataflow

**Justification**: Dataflow supports both stream and batch processing, making it versatile for handling the real-time and historical data processing needs of the Olympics. Its ability to automatically scale with data volume ensures efficient processing during high-demand periods.

**Examples**:

-   **Real-Time Aggregations**: Dataflow processes real-time data to calculate live leaderboards, such as the current medal tally.
-   **Performance Analysis**: Batch processing historical data to identify trends and generate reports, such as the average time improvement in 100m sprints over the last decade.

**Best Practices**:

-   **Windowing Strategies**: Configure windowing strategies to process data in fixed or sliding windows, which helps in managing late-arriving data and ensuring timely processing.
-   **Resource Management**: Optimize resource allocation and autoscaling settings to balance cost and performance based on data volume.
-   **Monitoring and Alerting**: Set up comprehensive monitoring and alerting to detect and resolve issues promptly.

### Data Serving

**Technology Choice**: Cloud Endpoints and Cloud Run

**Justification**: Cloud Endpoints provide a managed API gateway that is secure and scalable, making it suitable for exposing APIs to the public. Cloud Run offers serverless deployment of containerized applications, automatically scaling based on traffic and reducing the operational overhead.

**Examples**:

-   **API Endpoints**: Create multiple API endpoints such as /api/rankings, /api/country/{country\_id}, /api/athlete/{athlete\_id} to provide access to different types of data.
-   **Data Retrieval**: API services retrieve data from BigQuery and Firestore to serve client requests efficiently.

**Best Practices**:

-   **Concurrency Settings**: Adjust concurrency settings in Cloud Run to optimize resource utilization and response times.
-   **API Caching**: Implement caching strategies in Cloud Endpoints to reduce latency and improve performance for frequently accessed data.
-   **Security Measures**: Ensure that all APIs are secured with proper authentication and authorization mechanisms.

### Data Display

**Technology Choice**: Looker Studio

**Justification**: Looker Studio (formerly Data Studio) offers powerful data visualization capabilities, allowing for the creation of interactive and real-time dashboards. Its integration with BigQuery enables the quick generation of detailed analytics and statistics from the collected data.

**Examples**:

-   **Live Dashboards**: Create dashboards displaying live event results, athlete rankings, and country medal tallies. These dashboards can be used by officials, broadcasters, and the public to monitor event progress in real-time.
-   **Historical Analysis**: Dashboards that allow users to explore historical performance data, such as the progression of world records in different sports.

**Best Practices**:

-   **Data Refresh**: Configure data refresh settings to ensure that dashboards are updated in near real-time with the latest data.
-   **Visualization Optimization**: Optimize visualizations for performance, especially when handling large datasets, to ensure a smooth user experience.
-   **User Permissions**: Manage user permissions carefully to control access to sensitive data.

### Generative AI

**Technology Choice**: Vertex AI

**Justification**: Vertex AI, Google Cloud’s managed machine learning platform, can be integrated into the system to enhance various aspects of data analysis and user interaction.

**Examples**:

-   **Automated Insights**: Use generative AI to analyze large datasets and automatically generate insights, summaries, and reports. For instance, AI can analyze performance trends of athletes and provide recommendations for training improvements.
-   **Natural Language Interfaces**: Develop chatbots and voice assistants that leverage generative AI to provide real-time updates and insights to users. For example, a user could ask, “Who won the gold medal in the 100m race?” and receive an instant, accurate response.
-   **Content Creation**: Generate engaging content such as highlight reels and commentary based on the analysis of video data. AI can identify key moments in the footage and compile them into shareable highlights.

**Best Practices**:

-   **Model Training**: Continuously train AI models on the latest data to improve accuracy and relevance. This involves setting up pipelines to feed new data into the training process and validating model performance.
-   **Resource Allocation**: Optimize the use of AI resources by balancing the computational requirements of training and inference with cost considerations. Vertex AI provides tools to manage and monitor resource usage effectively.
-   **Ethical Considerations**: Ensure that AI models are developed and deployed ethically, with considerations for bias, fairness, and transparency.

### Potential Challenges and Mitigations

1.  **Scalability**: Managing the scalability of the system to handle peak loads during high-profile events is critical. Using Google Cloud’s autoscaling features across all services helps mitigate this challenge.
2.  **Data Consistency**: Ensuring data consistency, especially with eventual consistency models in Firestore, can be challenging. Implementing robust data validation and reconciliation processes helps maintain data integrity.
3.  **Cost Management**: The cost of using cloud services can escalate quickly, particularly with BigQuery. Implementing cost monitoring and optimizing resource usage through partitioning, clustering, and efficient query design are essential strategies to control costs.
4.  **Security**: Protecting sensitive data and ensuring compliance with data protection regulations is paramount. Utilizing Google Cloud’s security features, such as IAM roles, VPC Service Controls, and encryption, helps secure the data and services.
5.  **AI Model Accuracy**: Ensuring the accuracy and relevance of AI-generated insights and recommendations requires continuous monitoring and training of models. Setting up robust feedback loops and validation mechanisms is crucial.

### Summary

By leveraging Google Cloud (or other similar cloud vendor)’s robust infrastructure and carefully designing each component of the system, we can create a scalable, efficient, and reliable data system for the Olympics. This system will not only handle the massive influx of real-time data but also provide valuable insights and seamless access to the results for users worldwide. Incorporating generative AI further enhances the system’s capabilities, offering advanced analytics and engaging user experiences.

Hope you will find this blog useful if you are interested in data and system design!
