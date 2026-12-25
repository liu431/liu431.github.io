---
title: "Principles and Case Studies of Designing Data Systems on Google Cloud"
description: "Scalability, reliability, security, cost, pipelines and real-time processing, with retail case studies."
date: 2024-07-14
keywords: ["system design", "系统设计", "data engineering", "数据工程", "Google Cloud", "architecture", "架构"]
category: data
sourceUrl: https://medium.com/@liliu.data/principles-and-case-studies-of-designing-data-systems-on-google-cloud-670354cffa80
sourceName: Medium
cover: /images/posts/data-systems-google-cloud-1.jpg
---

![](/images/posts/data-systems-google-cloud-1.jpg)

*Photo by [Mitchell Luo](https://unsplash.com/@mitchel3uo?utm_source=medium&utm_medium=referral) on [Unsplash](https://unsplash.com?utm_source=medium&utm_medium=referral)*

### Design Principles

### 1\. Scalability

Scalability is a critical aspect of designing data systems that can handle growing amounts of data and increasing workloads without compromising performance. Google Cloud offers several services and strategies to achieve both horizontal and vertical scalability.

**Horizontal Scaling**: Distributing workloads across multiple instances to handle large-scale processing.

-   **Google Kubernetes Engine (GKE)**: Use GKE to manage containerized applications that can automatically scale horizontally based on CPU or memory usage. Implement deployment strategies such as blue-green deployments and canary releases to ensure seamless scaling.
-   **Cloud Load Balancing**: Distribute incoming network traffic across multiple Compute Engine instances, ensuring high availability and reliability. Utilize both global and regional load balancers depending on your application’s needs.
-   **Pub/Sub**: Implement Pub/Sub for real-time messaging and decoupling components of your system, enabling horizontal scalability of data ingestion and processing services.

**Vertical Scaling**: Increasing the resources (CPU, memory, etc.) of a single instance to handle higher loads.

-   **Compute Engine Custom Machine Types**: Configure custom machine types to precisely match the resource requirements of your workloads. Dynamically adjust machine types and sizes based on performance metrics.
-   **Memory-Optimized Instances**: Use memory-optimized instances for workloads requiring high memory capacity, such as in-memory databases and data analytics applications.

**Serverless Options**: Automatically scale resources based on demand without managing the underlying infrastructure.

-   **Cloud Functions**: Utilize Cloud Functions for event-driven, stateless applications that automatically scale based on the number of incoming events.
-   **Cloud Run**: Deploy containerized applications on Cloud Run, which automatically scales based on request volume, making it ideal for microservices and API endpoints.

### 2\. Reliability and Availability

Reliability and availability ensure that your data systems are resilient and accessible even in the face of failures or increased demand.

**Redundancy**: Implement data redundancy across multiple regions to ensure high availability.

-   **Cloud Spanner**: SQL database for a globally distributed, strongly consistent database that offers automatic replication and multi-region support.
-   **Cloud Bigtable**: NoSQL database for low-latency, high-throughput workloads with built-in replication across multiple regions for fault tolerance.

**Disaster Recovery**: Ensure data protection and recovery in case of failures.

-   **Automated Backups**: Configure automated backups for databases like Cloud SQL, enabling point-in-time recovery to minimize data loss.
-   **Cloud Storage**: Implement versioning and lifecycle management in Cloud Storage to maintain multiple versions of objects and automate data archival.

**Monitoring and Alerting**: Continuously monitor system health and performance.

-   **Cloud Monitoring**: Use Cloud Monitoring to collect metrics, logs, and traces from your applications and infrastructure. Set up dashboards and alerts to proactively identify and address issues.
-   **Cloud Logging**: Aggregate and analyze logs from all your services using Cloud Logging, enabling rapid troubleshooting and incident response.

### 3\. Security

Security is paramount in protecting sensitive data and ensuring compliance with regulatory standards.

**Data Encryption**: Encrypt data at rest and in transit to protect against unauthorized access.

-   **Cloud KMS**: Manage cryptographic keys with Cloud Key Management Service (KMS) to encrypt sensitive data at rest.
-   **SSL/TLS Encryption**: Configure SSL/TLS for encrypting data in transit using Cloud Load Balancing and Compute Engine instances.

**Identity and Access Management**: Implement fine-grained access controls.

-   **Cloud IAM**: Define roles and permissions for resources using Cloud Identity and Access Management (IAM). Enforce the principle of least privilege to limit access to sensitive data and resources.
-   **OAuth 2.0**: Secure APIs and services using OAuth 2.0 for authorization and authentication.

**Security Audits**: Regularly perform security audits to identify vulnerabilities.

-   **Security Command Center**: Use Security Command Center to assess your security posture, identify threats, and ensure compliance with security best practices.

### 4\. Cost Efficiency

Optimizing costs is essential for maintaining sustainable and scalable data systems.

**Optimized Resource Allocation**: Use tools to forecast costs and optimize resource usage.

-   **Pricing Calculator**: Utilize Google Cloud’s pricing calculator to estimate costs and plan your infrastructure budget.
-   **Recommender**: Leverage Google Cloud’s recommender to receive insights and recommendations for optimizing resource usage and reducing costs.

**Spot and Preemptible Instances**: Reduce costs by using lower-cost compute options for non-critical workloads.

-   **Preemptible VMs**: Use preemptible VMs for fault-tolerant, short-lived workloads to save up to 80% on compute costs.
-   **Job Interruption Handling**: Implement job interruption handling and checkpointing to manage preemptions effectively in data processing jobs.

**Billing and Budget Management**: Monitor and control spending.

-   **Billing Alerts**: Set up billing alerts to notify you of unexpected increases in costs.
-   **BigQuery Billing Analysis**: Analyze billing data using BigQuery to identify cost-saving opportunities and optimize resource allocation.

### 5\. Data Pipelines and Management

Efficient data integration and management are critical for ensuring data consistency and accessibility.

**ETL Pipelines**: Design robust ETL workflows for data ingestion, transformation, and loading.

-   **Dataflow**: Use Dataflow for stream and batch processing, enabling real-time and scheduled data processing pipelines. Implement Apache Beam SDK for defining complex transformations and aggregations.

**Data Orchestration with Cloud Composer**: Cloud Composer is a fully managed workflow orchestration service built on Apache Airflow. It allows you to create, schedule, and monitor complex workflows that span across various services and environments. Here are some technical details and best practices for using Cloud Composer:

-   **Environment Configuration**: Configure Cloud Composer environments to match your specific needs. This includes selecting the appropriate machine types, configuring environment variables, and managing Python dependencies through requirements.txt.
-   **DAG Design**: Design Directed Acyclic Graphs (DAGs) to define your workflows. Use Airflow’s rich set of operators to interact with Google Cloud services (e.g., BigQueryOperator, DataflowTemplateOperator, GCSBucketOperator).
-   **Task Dependencies**: Manage task dependencies using Airflow’s scheduling and dependency management features. Use sensors to wait for specific conditions or events before proceeding with downstream tasks.
-   **Error Handling and Retries**: Implement robust error handling and retries within your DAGs to ensure that transient issues do not cause workflow failures. Use Airflow’s built-in retry mechanisms and custom error handling logic.
-   **Monitoring and Alerting**: Set up monitoring and alerting for your Cloud Composer workflows. Use Airflow’s logging and monitoring features to track task execution, performance, and failures. Integrate with Cloud Monitoring for advanced alerting and visualization.

**Data Lakes and Warehouses**: Implement scalable data storage solutions.

-   **Cloud Storage**: Use Cloud Storage for a cost-effective data lake solution, storing raw and unstructured data.
-   **BigQuery**: Utilize BigQuery for a fully managed data warehouse, enabling SQL-based analytics on large datasets. Implement federated queries to analyze data across Cloud Storage, Bigtable, and other sources without data movement.

**Metadata Management**: Ensure data governance and quality.

-   **Data Catalog**: Employ Data Catalog to discover, manage, and govern metadata across your data assets, enhancing data quality and consistency.

### 6\. Real-Time Processing

Real-time processing capabilities are essential for applications that require immediate insights and actions.

**Stream Processing**: Implement real-time data processing workflows.

-   **Pub/Sub**: Use Pub/Sub for reliable, real-time messaging and event ingestion, decoupling data producers and consumers.
-   **Dataflow**: Combine Pub/Sub with Dataflow for real-time data processing, applying windowing and aggregation functions to derive insights from streaming data.

**Analytics and Insights**: Derive actionable insights from your data.

-   **BigQuery ML**: Build and deploy machine learning models directly within BigQuery, enabling advanced analytics and predictive modeling.
-   **Data Studio**: Create interactive dashboards and visualizations with Data Studio to present insights in an easily understandable format.

### Examples of Company Use Cases

#### Wayfair: Enhanced Data Analytics and Customer Experience

**Wayfair**, a leading online home goods retailer, leverages Google Cloud to enhance its data analytics capabilities and improve customer experience.

-   **Data Integration**: Wayfair integrates data from various sources, including web analytics, customer interactions, and supply chain systems, into a centralized data lake on Google Cloud Storage.
-   **Data Processing**: Use Dataflow to process and transform data in real-time, ensuring timely and accurate data for analytics and reporting.
-   **BigQuery for Analytics**: Wayfair utilizes BigQuery for large-scale data analysis, enabling quick insights into customer behavior, sales trends, and inventory management. The ability to run complex queries on petabytes of data allows Wayfair to make data-driven decisions rapidly.
-   **Machine Learning with BigQuery ML**: Wayfair builds and deploys machine learning models directly within BigQuery to enhance product recommendations and personalize customer experiences. This integration allows data scientists to iterate quickly and deploy models without moving data between systems.

Technical Benefits:

-   Scalable and efficient data processing and storage.
-   Real-time insights into customer behavior and operational performance.
-   Enhanced customer experience through personalized recommendations.

#### Walmart: Supply Chain Optimization and Real-Time Analytics

**Walmart**, one of the world’s largest retailers, utilizes Google Cloud to optimize its supply chain and enhance real-time analytics capabilities.

-   **Data Ingestion and Integration**: Walmart ingests data from various sources, including point-of-sale systems, supplier databases, and logistics platforms, into Cloud Storage for centralized management.
-   **Stream Processing with Dataflow**: Walmart employs Dataflow for real-time processing of streaming data, such as sales transactions and inventory updates. This real-time capability enables Walmart to monitor and react to changes instantly, optimizing supply chain operations.
-   **BigQuery for Data Warehousing**: Walmart uses BigQuery as its data warehouse, enabling fast and efficient querying of large datasets. BigQuery’s ability to handle high volumes of data and perform complex analytical queries helps Walmart analyze sales patterns, predict demand, and optimize inventory levels.
-   **Workflow Orchestration with Cloud Composer**: Walmart orchestrates its ETL workflows using Cloud Composer, ensuring seamless data integration, transformation, and loading into BigQuery. This orchestration capability allows Walmart to manage complex data workflows efficiently and maintain data consistency across its systems.

Technical Benefits:

-   Improved supply chain efficiency through real-time data processing and analytics.
-   Scalable data warehousing for large-scale data analysis.
-   Streamlined data workflows with automated orchestration and monitoring.

#### Real-Time Analytics at The Home Depot

The Home Depot leverages BigQuery for real-time analytics to enhance customer experience and optimize operations.

-   **Data Ingestion**: Data is ingested from various sources such as transactional systems, customer interactions, and IoT devices into BigQuery.
-   **Real-Time Processing**: Use Dataflow to process streaming data and load it into BigQuery for real-time analytics.
-   **Analytics and Insights**: Execute complex queries on terabytes of data to gain insights into customer behavior, sales trends, and inventory management.

Technical Benefits:

-   Scalable and efficient data analysis.
-   Real-time insights and decision-making capabilities.
-   Simplified data integration and management.

### References

[**Google Cloud customer stories and case studies**](https://cloud.google.com/customers?hl=en&sr=In4IAxI1EhdBSSBhbmQgTWFjaGluZSBMZWFybmluZxoaUFJPRFVDVF9DQVRFR09SWV9BSV9BTkRfTUwSMRIORGF0YSBBbmFseXRpY3MaH1BST0RVQ1RfQ0FURUdPUllfREFUQV9BTkFMWVRJQ1MaEFByb2R1Y3QgQ2F0ZWdvcnkiNwgEEisSDVUuUy4gJiBDYW5hZGEaGlJFR0lPTl9HUk9VUF9VU19BTkRfQ0FOQURBGgZSZWdpb24iJQgBEiEaH0NPUlBVU19UWVBFX0NVU1RPTUVSX0NBU0VfU1RVRFkoDDoIGgQKAmVuKAE)

[Google Cloud Architecture Framework: System design](https://cloud.google.com/architecture/framework/system-design)

[Preparing for Google Cloud Certification: Cloud Data Engineer Professional Certificate](https://www.coursera.org/professional-certificates/gcp-data-engineering)
