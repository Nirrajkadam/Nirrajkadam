![Niraj Kadam · Data Engineering. JSON files and Kafka events feed PySpark jobs that write to Delta Lake.](assets/data-pipeline.svg)

**Open to Associate Data Engineer roles** · [LinkedIn](https://www.linkedin.com/in/niraj-kadam18) · [Email](mailto:nirraj.official@gmail.com) · [All repositories](https://github.com/Nirrajkadam?tab=repositories)

I build batch and streaming pipelines for reporting. I’m interested in what happens when events arrive twice, a join key is missing or one merchant accounts for most of the orders.

## Featured project · [Ecommerce Data Lakehouse](https://github.com/Nirrajkadam/ecommerce-data-lakehouse)

The pipeline ingests JSON files in batches or reads events from Kafka. It keeps the raw events in Delta Lake, filters invalid orders and selects the latest record per order ID. The batch job produces daily merchant revenue, customer summaries and product performance tables.

> **Can a missing merchant ID move revenue to the wrong day?**  
> A regression test uses two orders with no merchant ID. Grouping by merchant ID and date separately keeps ₹100 on January 15 and ₹200 on January 16.

[Order cleaning](https://github.com/Nirrajkadam/ecommerce-data-lakehouse/blob/main/src/layers/silver_layer.py#L59) · [Daily aggregation](https://github.com/Nirrajkadam/ecommerce-data-lakehouse/blob/main/src/layers/gold_layer.py#L48) · [Regression test](https://github.com/Nirrajkadam/ecommerce-data-lakehouse/blob/main/tests/test_layers.py#L87) · [CI runs](https://github.com/Nirrajkadam/ecommerce-data-lakehouse/actions/workflows/ci.yml)

## Selected projects

| Project | What the code does | Code |
| --- | --- | --- |
| [01 · Data Intelligence Lakehouse](https://github.com/Nirrajkadam/Multi-Agent-AI-Data-Lakehouse-Platform-Betting-Site-Data-Intelligence) | Validates payment records, removes duplicate reference numbers and writes channel and platform summaries to `Apache Iceberg` with PySpark. | [Spark ETL](https://github.com/Nirrajkadam/Multi-Agent-AI-Data-Lakehouse-Platform-Betting-Site-Data-Intelligence/blob/main/data_pipelines/spark/spark_etl.py#L115) |
| [02 · FIU-Sentinel](https://github.com/Nirrajkadam/FIU-Sentinel) | Stores transactions in SQLite and combines graph paths, note matches and account timelines in an investigation report. | [Evidence retrieval](https://github.com/Nirrajkadam/FIU-Sentinel/blob/main/retrieval/hybrid_retriever.py#L16) |
| [03 · 11 Days of PostgreSQL](https://github.com/Nirrajkadam/11_Days_11_SQL_Problems) | Uses window functions, views and indexes to explore monthly revenue, customer rankings and query plans. | [SQL case study](https://github.com/Nirrajkadam/11_Days_11_SQL_Problems/blob/main/Day11_SQL_Portfolio_Project/queries.sql#L92) |
| [04 · HR Data Analysis](https://github.com/Nirrajkadam/Data-Visualization---Analysis-and-Reporting) | Reads an Excel workbook with pandas, calculates hiring trends and salary summaries, and exports dashboard data to JSON. | [Processing script](https://github.com/Nirrajkadam/Data-Visualization---Analysis-and-Reporting/blob/main/Hr-data-analysis/process_data.py#L12) |

## Engineering decisions

- **Spark data skew.** The ecommerce pipeline [splits orders for a busy merchant across partitions](https://github.com/Nirrajkadam/ecommerce-data-lakehouse/blob/main/src/optimizations/skew_handler.py#L301) by hashing each order ID, then combines the partial totals. [Tests](https://github.com/Nirrajkadam/ecommerce-data-lakehouse/blob/main/tests/test_skew_handler.py) compare the result with a regular aggregation.
- **PostgreSQL updates.** The [earlier payment pipeline](https://github.com/Nirrajkadam/Multi-Agent-AI-Data-Lakehouse-Platform-for-Betting-App-Analysis/blob/main/backend/app/services/etl/spark_etl.py#L262) uses `ON CONFLICT (row_hash) DO UPDATE` to update a matching payment record when a batch runs again.
- **Storing review data.** [RitaDrishti-AI](https://github.com/Nirrajkadam/RitaDrishti-AI) masks sensitive patterns before scoring a review. The [database layer](https://github.com/Nirrajkadam/RitaDrishti-AI/blob/main/backend/app/db/repositories.py) saves the review and its analysis in a single transaction.

<details>
<summary>More work and learning resources</summary>

- [Spark, Kafka and Hadoop notes](https://github.com/Nirrajkadam/BIGDATA-command) · [SQL exercises](https://github.com/Nirrajkadam/SQL/tree/main/queries)
- [Email Tracer](https://github.com/Nirrajkadam/email-tracer) · Email relationship graphs
- [CDAC Big Data Analytics](https://github.com/Nirrajkadam/Cdac-BDA) · Course materials
- [Practical Machine Learning](https://github.com/Nirrajkadam/Practical-Machine-Learning-Masterclass) · Machine learning notes
- [Generative AI and RAG](https://github.com/Nirrajkadam/Generative-AI-LLM-RAG-AgenticAI-Masterclass) · Retrieval and language model notes
- [3D portfolio source](https://github.com/Nirrajkadam/Nirrajkadam) · Three.js and Vite
- [X](https://x.com/NirajKadam11)

</details>
