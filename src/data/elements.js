export const ELEMENTS = [
  // ==========================================
  // PERIOD 1
  // ==========================================
  {
    atomicNumber: 1,
    symbol: "Py",
    name: "Python",
    category: "data-foundation",
    group: 1,
    period: 1,
    year: 1991,
    creator: "Guido van Rossum",
    latency: "Interpreted (~1-10ms)",
    difficulty: "Beginner",
    pipPackage: "# python>=3.10",
    tagline: "The universal lingua franca of Machine Learning and Data Science.",
    description: "The primary programming language powering 95%+ of modern AI research, deep learning frameworks, data engineering, and production MLOps pipelines.",
    whenToUse: [
      "Core language for prototyping, training, and orchestrating ML pipelines.",
      "Accessing the world's largest open-source data science ecosystem."
    ],
    whenNotToUse: [
      "Ultra-low latency microsecond embedded device kernels (use C++/Rust instead).",
      "Massive raw CPU parallel loops without NumPy/C vectorization."
    ],
    codeSnippet: `import sys\nprint(f"Python {sys.version.split()[0]} ready for ML.")`,
    synergies: ["Pandas", "Scikit-Learn", "PyTorch", "FastAPI"],
    docsUrl: "https://www.python.org"
  },
  {
    atomicNumber: 2,
    symbol: "Sh",
    name: "SHAP",
    category: "xai-governance",
    group: 18,
    period: 1,
    year: 2017,
    creator: "Scott Lundberg",
    latency: "O(TLD^2) via TreeSHAP",
    difficulty: "Intermediate",
    pipPackage: "shap>=0.44.0",
    tagline: "Game-theoretic approach to explain the output of any machine learning model.",
    description: "Connects optimal credit allocation with local explanations using classic Shapley values from cooperative game theory.",
    whenToUse: [
      "Explaining black-box model predictions to regulators and business stakeholders.",
      "Diagnosing model biases, feature leakage, and local decision drivers."
    ],
    whenNotToUse: [
      "KernelSHAP on millions of rows in real-time (computationally prohibitive; use TreeSHAP for trees)."
    ],
    codeSnippet: `import shap\nexplainer = shap.TreeExplainer(model)\nshap_values = explainer.shap_values(X_test)\nshap.summary_plot(shap_values, X_test)`,
    synergies: ["XGBoost", "LightGBM", "Scikit-Learn"],
    docsUrl: "https://shap.readthedocs.io"
  },

  // ==========================================
  // PERIOD 2
  // ==========================================
  {
    atomicNumber: 3,
    symbol: "Pd",
    name: "Pandas",
    category: "data-foundation",
    group: 1,
    period: 2,
    year: 2008,
    creator: "Wes McKinney",
    latency: "In-Memory DataFrame",
    difficulty: "Beginner",
    pipPackage: "pandas>=2.1.0",
    tagline: "The de-facto standard for tabular data manipulation and analysis.",
    description: "Provides fast, flexible, and expressive DataFrame structures designed to make working with relational or labeled data intuitive.",
    whenToUse: [
      "Interactive data exploration, cleaning, and feature engineering under 1–5 GB.",
      "Rapid prototyping with ubiquitous ecosystem library compatibility."
    ],
    whenNotToUse: [
      "Out-of-core datasets larger than RAM (use Polars or DuckDB).",
      "Multi-threaded parallel analytics on modern multi-core machines."
    ],
    codeSnippet: `import pandas as pd\ndf = pd.read_csv("telemetry.csv")\nchurn_rate = df.groupby("contract")["churn"].mean()\nprint(churn_rate)`,
    synergies: ["NumPy", "Scikit-Learn", "DuckDB"],
    docsUrl: "https://pandas.pydata.org"
  },
  {
    atomicNumber: 4,
    symbol: "Sk",
    name: "Scikit-Learn",
    category: "core-ml",
    group: 2,
    period: 2,
    year: 2007,
    creator: "David Cournapeau / Inria",
    latency: "CPU Vectorized (ms)",
    difficulty: "Beginner",
    pipPackage: "scikit-learn>=1.4.0",
    tagline: "Simple, unified, and efficient tools for predictive data analysis.",
    description: "The gold standard Python library for classical machine learning, custom feature transformers, leak-free pipelines, calibration, and model evaluation.",
    whenToUse: [
      "Tabular classification, regression, clustering, and dimensionality reduction.",
      "Building reproducible, leak-free preprocessing pipelines via ColumnTransformer."
    ],
    whenNotToUse: [
      "Massive unstructured image, video, or audio tasks (use PyTorch).",
      "Native distributed GPU cluster training across hundreds of nodes."
    ],
    codeSnippet: `from sklearn.pipeline import Pipeline\nfrom sklearn.ensemble import RandomForestClassifier\n\npipe = Pipeline([('clf', RandomForestClassifier(random_state=42))])\npipe.fit(X_train, y_train)`,
    synergies: ["Pandas", "NumPy", "SHAP", "LightGBM"],
    docsUrl: "https://scikit-learn.org"
  },
  {
    atomicNumber: 5,
    symbol: "Np",
    name: "NumPy",
    category: "feature-eng",
    group: 13,
    period: 2,
    year: 2006,
    creator: "Travis Oliphant",
    latency: "C/SIMD vector speed",
    difficulty: "Beginner",
    pipPackage: "numpy>=1.26.0",
    tagline: "The fundamental package for scientific array computing with Python.",
    description: "Provides powerful N-dimensional array objects, broadcasting functions, and linear algebra tools at C-native speeds.",
    whenToUse: [
      "High-performance vectorized mathematical operations and matrix manipulations.",
      "Low-level mathematical foundations underlying all tensor frameworks."
    ],
    whenNotToUse: [
      "Automatic differentiation and GPU accelerated deep learning (use PyTorch or JAX)."
    ],
    codeSnippet: `import numpy as np\narr = np.array([1.0, 2.0, 3.0, 4.0])\nnormalized = (arr - np.mean(arr)) / np.std(arr)`,
    synergies: ["SciPy", "Pandas", "Scikit-Learn"],
    docsUrl: "https://numpy.org"
  },
  {
    atomicNumber: 6,
    symbol: "Dt",
    name: "dbt",
    category: "data-foundation",
    group: 14,
    period: 2,
    year: 2016,
    creator: "dbt Labs",
    latency: "Warehouse SQL ELT",
    difficulty: "Intermediate",
    pipPackage: "dbt-core>=1.7.0",
    tagline: "Transform data in your warehouse with software engineering best practices.",
    description: "Enables analytics engineers to write modular SQL transformations with version control, automated data tests, and lineage graphs.",
    whenToUse: [
      "Building clean, tested, documented feature tables inside data warehouses.",
      "Enforcing data lineage and schema tests before ML model ingestion."
    ],
    whenNotToUse: [
      "Real-time sub-second streaming inference transformations."
    ],
    codeSnippet: `-- models/marts/customer_features.sql\nSELECT customer_id, AVG(monthly_charges) AS avg_spend\nFROM {{ ref('stg_subscriptions') }}\nGROUP BY 1`,
    synergies: ["DuckDB", "Airflow", "Great Expectations"],
    docsUrl: "https://www.getdbt.com"
  },
  {
    atomicNumber: 7,
    symbol: "Af",
    name: "Airflow",
    category: "mlops-infra",
    group: 15,
    period: 2,
    year: 2014,
    creator: "Maxime Beauchemin / Apache",
    latency: "Scheduled Batch DAGs",
    difficulty: "Intermediate",
    pipPackage: "apache-airflow>=2.8.0",
    tagline: "Programmatically author, schedule, and monitor complex data & ML workflows.",
    description: "Industry-standard workflow orchestrator representing ETL and batch model retraining pipelines as Python Directed Acyclic Graphs (DAGs).",
    whenToUse: [
      "Scheduling nightly feature engineering, batch scoring, and automated model retraining.",
      "Managing retries, SLA alerts, and backfills across complex dependencies."
    ],
    whenNotToUse: [
      "Low-latency event-driven real-time streaming (use Kafka)."
    ],
    codeSnippet: `from airflow.decorators import dag, task\n@dag(schedule="@daily")\ndef churn_retrain_pipeline():\n    @task\n    def train(): return "model_v2"`,
    synergies: ["dbt", "Spark", "MLflow", "Docker"],
    docsUrl: "https://airflow.apache.org"
  },
  {
    atomicNumber: 8,
    symbol: "Ka",
    name: "Kafka",
    category: "data-foundation",
    group: 16,
    period: 2,
    year: 2011,
    creator: "LinkedIn / Apache",
    latency: "Millisecond event streaming",
    difficulty: "Advanced",
    pipPackage: "confluent-kafka>=2.3.0",
    tagline: "Distributed event streaming platform for real-time telemetry and features.",
    description: "High-throughput, fault-tolerant publish-subscribe messaging system powering real-time fraud detection, clickstreams, and online feature stores.",
    whenToUse: [
      "Ingesting millions of real-time user events per second for live ML scoring.",
      "Decoupling microservices and feeding online feature stores."
    ],
    whenNotToUse: [
      "Simple nightly CSV batch jobs (massive operational overkill)."
    ],
    codeSnippet: `from confluent_kafka import Producer\np = Producer({'bootstrap.servers': 'localhost:9092'})\np.produce('user-events', value='{"user": "CUST-42", "event": "login"}')`,
    synergies: ["Spark", "FastAPI", "Kubernetes"],
    docsUrl: "https://kafka.apache.org"
  },
  {
    atomicNumber: 9,
    symbol: "Gr",
    name: "Guardrails AI",
    category: "xai-governance",
    group: 17,
    period: 2,
    year: 2023,
    creator: "Shreya Rajpal",
    latency: "LLM I/O validation",
    difficulty: "Intermediate",
    pipPackage: "guardrails-ai>=0.4.0",
    tagline: "Adding structure, type, and safety guarantees to LLM outputs.",
    description: "Validates inputs and outputs of Large Language Models against PII leakage, prompt injection, toxicity, and strict JSON schemas.",
    whenToUse: [
      "Enforcing enterprise safety policies and structured JSON on production LLM APIs.",
      "Preventing hallucinations and PII leaks in customer-facing chatbots."
    ],
    whenNotToUse: [
      "Classical tabular binary classification models."
    ],
    codeSnippet: `from guardrails import Guard\nguard = Guard().use(DetectPII, on_fail="fix")\nvalidated = guard.validate("Contact user@example.com")`,
    synergies: ["Gemini", "Claude", "FastAPI"],
    docsUrl: "https://www.guardrailsai.com"
  },
  {
    atomicNumber: 10,
    symbol: "Lm",
    name: "LIME",
    category: "xai-governance",
    group: 18,
    period: 2,
    year: 2016,
    creator: "Marco Tulio Ribeiro",
    latency: "Perturbation sampling",
    difficulty: "Intermediate",
    pipPackage: "lime>=0.2.0",
    tagline: "Local Interpretable Model-agnostic Explanations.",
    description: "Explains predictions of any classifier by fitting a sparse, locally faithful linear surrogate model around an individual observation.",
    whenToUse: [
      "Explaining black-box predictions on text, tabular, and image classifiers.",
      "Auditing individual customer decisions without white-box model access."
    ],
    whenNotToUse: [
      "Global feature importance (TreeSHAP is mathematically more consistent)."
    ],
    codeSnippet: `from lime import lime_tabular\nexplainer = lime_tabular.LimeTabularExplainer(X_train.values)\nexp = explainer.explain_instance(X_test.iloc[0], model.predict_proba)`,
    synergies: ["Scikit-Learn", "XGBoost"],
    docsUrl: "https://github.com/marcotcr/lime"
  },

  // ==========================================
  // PERIOD 3
  // ==========================================
  {
    atomicNumber: 11,
    symbol: "Db",
    name: "DuckDB",
    category: "data-foundation",
    group: 1,
    period: 3,
    year: 2019,
    creator: "Hannes Mühleisen / Mark Raasveldt",
    latency: "Sub-second vectorized SQL",
    difficulty: "Beginner",
    pipPackage: "duckdb>=0.10.0",
    tagline: "The 'SQLite for Analytics' — in-process vectorized SQL OLAP engine.",
    description: "Executes blazingly fast analytical SQL directly on CSV, Parquet, S3, and Pandas DataFrames with zero external database server overhead.",
    whenToUse: [
      "Fast analytical SQL queries and cohort rollups directly on local files.",
      "Feature engineering on datasets up to 100GB without cluster overhead."
    ],
    whenNotToUse: [
      "High-concurrency transactional OLTP web backends (use PostgreSQL)."
    ],
    codeSnippet: `import duckdb\nquery = "SELECT contract, AVG(churn) FROM 'data/*.parquet' GROUP BY 1"\nres = duckdb.query(query).df()`,
    synergies: ["PyArrow", "Polars", "Pandas", "dbt"],
    docsUrl: "https://duckdb.org"
  },
  {
    atomicNumber: 12,
    symbol: "Xg",
    name: "XGBoost",
    category: "core-ml",
    group: 2,
    period: 3,
    year: 2014,
    creator: "Tianqi Chen",
    latency: "Multi-threaded CPU/GPU",
    difficulty: "Intermediate",
    pipPackage: "xgboost>=2.0.0",
    tagline: "Scalable, Portable and Distributed Gradient Boosting Library.",
    description: "Optimized gradient boosting library with L1/L2 regularization, sparsity-aware split finding, and built-in handling for imbalanced data.",
    whenToUse: [
      "Dominating competitive tabular benchmarks and production enterprise ML.",
      "Handling missing values and scale-pos-weight imbalanced datasets."
    ],
    whenNotToUse: [
      "Unstructured raw images, audio, or natural language generation."
    ],
    codeSnippet: `import xgboost as xgb\nclf = xgb.XGBClassifier(n_estimators=100, max_depth=4, learning_rate=0.05)\nclf.fit(X_train, y_train)`,
    synergies: ["Scikit-Learn", "SHAP", "Optuna"],
    docsUrl: "https://xgboost.readthedocs.io"
  },
  {
    atomicNumber: 13,
    symbol: "Sc",
    name: "SciPy",
    category: "feature-eng",
    group: 13,
    period: 3,
    year: 2001,
    creator: "Travis Oliphant / Pearu Peterson",
    latency: "C/Fortran native speed",
    difficulty: "Beginner",
    pipPackage: "scipy>=1.12.0",
    tagline: "Fundamental algorithms for scientific computing and statistical tests.",
    description: "Provides algorithms for statistical distribution testing (Kolmogorov-Smirnov, Chi-Square), optimization, sparse matrices, and signal processing.",
    whenToUse: [
      "Running two-sample statistical tests (KS-test, Wasserstein) for data drift.",
      "Mathematical optimization and scientific curve fitting."
    ],
    whenNotToUse: [
      "Simple dataframe group-by aggregations (use DuckDB or Polars)."
    ],
    codeSnippet: `from scipy import stats\nstat, p_val = stats.ks_2samp(baseline_feat, current_feat)\nprint(f"Drift alert: {p_val < 0.05}")`,
    synergies: ["NumPy", "Evidently AI", "Statsmodels"],
    docsUrl: "https://scipy.org"
  },
  {
    atomicNumber: 14,
    symbol: "Sm",
    name: "Statsmodels",
    category: "core-ml",
    group: 14,
    period: 3,
    year: 2009,
    creator: "Skipper Seabold / Josef Perktold",
    latency: "Statistical inference",
    difficulty: "Intermediate",
    pipPackage: "statsmodels>=0.14.0",
    tagline: "Econometrics, statistical inference, p-values, and time-series ARIMA.",
    description: "Complements Scikit-Learn by providing rigorous statistical summaries, confidence intervals, hypothesis tests, OLS, GLM, and SARIMAX models.",
    whenToUse: [
      "Causal inference, A/B test analysis, and econometric regressions needing p-values.",
      "Classical time-series decomposition and forecasting."
    ],
    whenNotToUse: [
      "High-dimensional non-linear predictive black-box modeling."
    ],
    codeSnippet: `import statsmodels.api as sm\nmodel = sm.OLS(y, sm.add_constant(X)).fit()\nprint(model.summary())`,
    synergies: ["SciPy", "Pandas", "NumPy"],
    docsUrl: "https://www.statsmodels.org"
  },
  {
    atomicNumber: 15,
    symbol: "Im",
    name: "Imbalanced-learn",
    category: "feature-eng",
    group: 15,
    period: 3,
    year: 2014,
    creator: "Guillaume Lemaitre",
    latency: "Scikit-Learn compatible",
    difficulty: "Intermediate",
    pipPackage: "imbalanced-learn>=0.12.0",
    tagline: "Resampling techniques (SMOTE, Tomek links) for imbalanced datasets.",
    description: "Scikit-Learn contrib package offering over-sampling, under-sampling, and balanced ensemble methods for fraud and churn classification.",
    whenToUse: [
      "Experimenting with SMOTE or BalancedRandomForest inside cross-validation pipelines.",
      "Addressing extreme 99:1 class imbalance alongside threshold tuning."
    ],
    whenNotToUse: [
      "Applying SMOTE before train/test split (causes severe data leakage!)."
    ],
    codeSnippet: `from imblearn.pipeline import Pipeline\nfrom imblearn.over_sampling import SMOTE\npipe = Pipeline([('smote', SMOTE()), ('clf', model)])`,
    synergies: ["Scikit-Learn", "XGBoost", "LightGBM"],
    docsUrl: "https://imbalanced-learn.org"
  },
  {
    atomicNumber: 16,
    symbol: "Sp",
    name: "Apache Spark",
    category: "data-foundation",
    group: 16,
    period: 3,
    year: 2014,
    creator: "Matei Zaharia / UC Berkeley",
    latency: "Petabyte distributed cluster",
    difficulty: "Advanced",
    pipPackage: "pyspark>=3.5.0",
    tagline: "Unified analytics engine for large-scale distributed data processing.",
    description: "Processes terabytes to petabytes of data across distributed clusters using PySpark DataFrames, Spark SQL, and Structured Streaming.",
    whenToUse: [
      "Terabyte-scale enterprise ETL pipelines that cannot fit on a single machine.",
      "Lakehouse architectures (Databricks / Delta Lake / Iceberg)."
    ],
    whenNotToUse: [
      "Datasets under 50GB where DuckDB or Polars run 10x faster on one node."
    ],
    codeSnippet: `from pyspark.sql import SparkSession\nspark = SparkSession.builder.appName("ETL").getOrCreate()\ndf = spark.read.parquet("s3://bucket/events/")`,
    synergies: ["Kafka", "Airflow", "MLflow", "PyArrow"],
    docsUrl: "https://spark.apache.org"
  },
  {
    atomicNumber: 17,
    symbol: "Pg",
    name: "pgvector",
    category: "vector-db",
    group: 17,
    period: 3,
    year: 2021,
    creator: "Andrew Kane",
    latency: "HNSW / IVFFlat in Postgres",
    difficulty: "Beginner",
    pipPackage: "pgvector>=0.2.5",
    tagline: "Open-source vector similarity search directly inside PostgreSQL.",
    description: "Adds vector column types and HNSW indexing directly into PostgreSQL, eliminating the need to maintain a separate vector database.",
    whenToUse: [
      "Teams already running PostgreSQL who want ACID-compliant RAG vector search.",
      "Joining relational business metadata with semantic embeddings in one SQL query."
    ],
    whenNotToUse: [
      "Multi-billion vector dedicated high-QPS specialized search engines (use Qdrant/Milvus)."
    ],
    codeSnippet: `SELECT id, content FROM docs\nORDER BY embedding <-> '[0.12, -0.45, 0.88]'\nLIMIT 5;`,
    synergies: ["FastAPI", "LangChain", "Docker"],
    docsUrl: "https://github.com/pgvector/pgvector"
  },
  {
    atomicNumber: 18,
    symbol: "Ev",
    name: "Evidently AI",
    category: "xai-governance",
    group: 18,
    period: 3,
    year: 2020,
    creator: "Elena Samuylova / Emeli Dral",
    latency: "Batch observability suite",
    difficulty: "Intermediate",
    pipPackage: "evidently>=0.4.15",
    tagline: "Open-source ML observability, data drift, and quality monitoring.",
    description: "Analyzes machine learning models and data pipelines from validation to production, generating automated drift and performance reports.",
    whenToUse: [
      "Monitoring covariate shift and concept drift across continuous production windows.",
      "Generating visual diagnostic reports for compliance and stakeholders."
    ],
    whenNotToUse: [
      "Real-time sub-millisecond API proxy filtering."
    ],
    codeSnippet: `from evidently.report import Report\nfrom evidently.metric_preset import DataDriftPreset\nreport = Report(metrics=[DataDriftPreset()])\nreport.run(reference_data=ref, current_data=curr)`,
    synergies: ["Scikit-Learn", "FastAPI", "MLflow", "SciPy"],
    docsUrl: "https://www.evidentlyai.com"
  },

  // ==========================================
  // PERIOD 4
  // ==========================================
  {
    atomicNumber: 19,
    symbol: "Pl",
    name: "Polars",
    category: "data-foundation",
    group: 1,
    period: 4,
    year: 2020,
    creator: "Ritchie Vink",
    latency: "Multi-threaded Rust Arrow engine",
    difficulty: "Intermediate",
    pipPackage: "polars>=0.20.0",
    tagline: "Lightning-fast DataFrame library written in Rust.",
    description: "Blazingly fast DataFrames built from the ground up on Apache Arrow, utilizing all CPU cores with a lazy query optimizer.",
    whenToUse: [
      "Data processing pipelines where Pandas becomes too slow or runs out of memory.",
      "Complex analytical expressions with parallel lazy evaluation."
    ],
    whenNotToUse: [
      "Legacy codebases deeply coupled with custom Pandas index mutability."
    ],
    codeSnippet: `import polars as pl\ndf = pl.scan_csv("telemetry.csv")\nres = df.group_by("contract").agg(pl.col("churn").mean()).collect()`,
    synergies: ["PyArrow", "DuckDB"],
    docsUrl: "https://pola.rs"
  },
  {
    atomicNumber: 20,
    symbol: "Lg",
    name: "LightGBM",
    category: "core-ml",
    group: 2,
    period: 4,
    year: 2016,
    creator: "Microsoft",
    latency: "Histogram-based fast boosting",
    difficulty: "Intermediate",
    pipPackage: "lightgbm>=4.3.0",
    tagline: "A fast, distributed, high-performance gradient boosting framework.",
    description: "Uses histogram-based binning and leaf-wise tree growth, achieving blazing training speed and low memory usage on large tabular data.",
    whenToUse: [
      "Massive tabular datasets with millions of rows and hundreds of features.",
      "Native handling of categorical features without manual one-hot encoding."
    ],
    whenNotToUse: [
      "Tiny datasets under 1,000 rows without careful regularization (prone to overfit)."
    ],
    codeSnippet: `import lightgbm as lgb\nclf = lgb.LGBMClassifier(num_leaves=31, learning_rate=0.05, n_estimators=150)\nclf.fit(X_train, y_train)`,
    synergies: ["Scikit-Learn", "SHAP", "Optuna"],
    docsUrl: "https://lightgbm.readthedocs.io"
  },
  {
    atomicNumber: 21,
    symbol: "Op",
    name: "Optuna",
    category: "feature-eng",
    group: 3,
    period: 4,
    year: 2018,
    creator: "Preferred Networks",
    latency: "Bayesian TPE / Hyperband",
    difficulty: "Intermediate",
    pipPackage: "optuna>=3.6.0",
    tagline: "Next-generation hyperparameter optimization framework.",
    description: "Features define-by-run API, Tree-structured Parzen Estimator (TPE) Bayesian search, and intelligent pruning of underperforming trials.",
    whenToUse: [
      "Automating hyperparameter tuning for XGBoost, LightGBM, and Deep Learning.",
      "Minimizing compute cost via early trial pruning."
    ],
    whenNotToUse: [
      "Simple grid search on 2 trivial parameters."
    ],
    codeSnippet: `import optuna\ndef objective(trial):\n    lr = trial.suggest_float('lr', 1e-4, 1e-1, log=True)\n    return evaluate(lr)\nstudy = optuna.create_study(direction="maximize")\nstudy.optimize(objective, n_trials=50)`,
    synergies: ["XGBoost", "LightGBM", "PyTorch", "MLflow"],
    docsUrl: "https://optuna.org"
  },
  {
    atomicNumber: 22,
    symbol: "Pt",
    name: "PyTorch",
    category: "deep-learning",
    group: 4,
    period: 4,
    year: 2016,
    creator: "Meta AI",
    latency: "GPU / TPU Tensor compute",
    difficulty: "Intermediate",
    pipPackage: "torch>=2.2.0",
    tagline: "Tensors and dynamic neural networks with strong GPU acceleration.",
    description: "The dominant deep learning framework worldwide for AI research, LLM pre-training, computer vision, and `torch.compile` graph optimization.",
    whenToUse: [
      "Training and fine-tuning neural networks, Transformers, Diffusion, and LLMs.",
      "Dynamic computational graphs and custom research architectures."
    ],
    whenNotToUse: [
      "Standard tabular business data where GBDTs (LightGBM/XGBoost) outperform deep nets."
    ],
    codeSnippet: `import torch\nimport torch.nn as nn\nmodel = nn.Sequential(nn.Linear(64, 128), nn.ReLU(), nn.Linear(128, 2))`,
    synergies: ["Lightning", "HuggingFace", "vLLM", "ONNX"],
    docsUrl: "https://pytorch.org"
  },
  {
    atomicNumber: 23,
    symbol: "Jx",
    name: "JAX",
    category: "deep-learning",
    group: 5,
    period: 4,
    year: 2018,
    creator: "Google Research",
    latency: "XLA compiled GPU/TPU",
    difficulty: "Advanced",
    pipPackage: "jax>=0.4.25",
    tagline: "Composable transformations of NumPy programs: grad, jit, vmap, pmap.",
    description: "Combines Autograd and XLA compilation for extreme-performance machine learning research and multi-pod TPU/GPU array computing.",
    whenToUse: [
      "Extreme-scale scientific simulations, RL, and TPU pod LLM pre-training.",
      "Pure functional programming with JIT compilation and auto-vectorization."
    ],
    whenNotToUse: [
      "Turnkey transfer learning with minimal functional boilerplate."
    ],
    codeSnippet: `import jax\nimport jax.numpy as jnp\n@jax.jit\ndef loss(w, x, y): return jnp.sum((x @ w - y)**2)\ngrad_fn = jax.grad(loss)`,
    synergies: ["Keras", "NumPy"],
    docsUrl: "https://jax.readthedocs.io"
  },
  {
    atomicNumber: 24,
    symbol: "Tf",
    name: "TensorFlow",
    category: "deep-learning",
    group: 6,
    period: 4,
    year: 2015,
    creator: "Google Brain",
    latency: "Edge-to-cloud graph",
    difficulty: "Intermediate",
    pipPackage: "tensorflow>=2.16.0",
    tagline: "An end-to-end open-source platform for production machine learning.",
    description: "Comprehensive enterprise deep learning framework with mature mobile/edge (LiteRT / TFLite) and browser (TF.js) deployment tooling.",
    whenToUse: [
      "Embedded microcontrollers (TFLite) and in-browser client inference (TF.js).",
      "Enterprise pipelines already standardized on TFX and TF Serving."
    ],
    whenNotToUse: [
      "Bleeding-edge generative AI research where PyTorch has wider repo coverage."
    ],
    codeSnippet: `import tensorflow as tf\nmodel = tf.keras.Sequential([\n    tf.keras.layers.Dense(64, activation='relu'),\n    tf.keras.layers.Dense(1, activation='sigmoid')\n])`,
    synergies: ["Keras", "ONNX"],
    docsUrl: "https://www.tensorflow.org"
  },
  {
    atomicNumber: 25,
    symbol: "Ks",
    name: "Keras",
    category: "deep-learning",
    group: 7,
    period: 4,
    year: 2015,
    creator: "François Chollet",
    latency: "Multi-backend high-level API",
    difficulty: "Beginner",
    pipPackage: "keras>=3.0.0",
    tagline: "Multi-backend Deep Learning for JAX, PyTorch, and TensorFlow.",
    description: "Keras 3 provides a unified, human-centered deep learning API that runs seamlessly across JAX, PyTorch, or TensorFlow without code changes.",
    whenToUse: [
      "Writing deep learning models once and switching backends seamlessly.",
      "Clean, readable prototyping and teaching neural network fundamentals."
    ],
    whenNotToUse: [
      "Writing low-level custom Triton or CUDA GPU kernels."
    ],
    codeSnippet: `import os; os.environ["KERAS_BACKEND"] = "jax"\nimport keras\nmodel = keras.Sequential([keras.layers.Dense(32, activation="relu"), keras.layers.Dense(1)])`,
    synergies: ["PyTorch", "JAX", "TensorFlow"],
    docsUrl: "https://keras.io"
  },
  {
    atomicNumber: 26,
    symbol: "Lt",
    name: "Lightning",
    category: "deep-learning",
    group: 8,
    period: 4,
    year: 2019,
    creator: "William Falcon",
    latency: "Multi-GPU DDP / FSDP",
    difficulty: "Intermediate",
    pipPackage: "lightning>=2.2.0",
    tagline: "Scale PyTorch models across multi-GPU clusters with zero boilerplate.",
    description: "Organizes PyTorch research code cleanly into LightningModules, automating mixed precision, checkpointing, and distributed training.",
    whenToUse: [
      "Eliminating messy PyTorch training loops and scaling to multi-node GPUs.",
      "Enforcing clean engineering structure across deep learning teams."
    ],
    whenNotToUse: [
      "Simple 20-line toy scripts where plain PyTorch is more transparent."
    ],
    codeSnippet: `import lightning as L\ntrainer = L.Trainer(max_epochs=10, accelerator="gpu", devices=4)\ntrainer.fit(model, train_loader)`,
    synergies: ["PyTorch", "Weights & Biases", "Ray"],
    docsUrl: "https://lightning.ai"
  },
  {
    atomicNumber: 27,
    symbol: "Cv",
    name: "OpenCV",
    category: "deep-learning",
    group: 9,
    period: 4,
    year: 2000,
    creator: "Intel / Gary Bradski",
    latency: "Real-time C++ SIMD",
    difficulty: "Beginner",
    pipPackage: "opencv-python>=4.9.0",
    tagline: "Open Source Computer Vision and real-time image processing library.",
    description: "The foundational C++/Python library for video capture, image preprocessing, geometric transforms, and edge computer vision.",
    whenToUse: [
      "Real-time webcam/RTSP video decoding, resizing, and frame preprocessing.",
      "Classical computer vision (contours, homography, optical flow)."
    ],
    whenNotToUse: [
      "Training modern Vision Transformers or diffusion models (use PyTorch)."
    ],
    codeSnippet: `import cv2\nimg = cv2.imread("frame.jpg")\nrgb = cv2.cvtColor(cv2.resize(img, (224, 224)), cv2.COLOR_BGR2RGB)`,
    synergies: ["PyTorch", "NumPy", "ONNX"],
    docsUrl: "https://opencv.org"
  },
  {
    atomicNumber: 30,
    symbol: "Ch",
    name: "ChromaDB",
    category: "vector-db",
    group: 12,
    period: 4,
    year: 2022,
    creator: "Chroma",
    latency: "Sub-10ms embedded ANN",
    difficulty: "Beginner",
    pipPackage: "chromadb>=0.4.24",
    tagline: "The AI-native open-source embedded vector database.",
    description: "Lightweight, developer-friendly embedding database designed for rapid local RAG prototyping with zero external server setup.",
    whenToUse: [
      "Local prototyping, notebooks, and embedded RAG without managing clusters.",
      "Storing and querying semantic document vectors rapidly."
    ],
    whenNotToUse: [
      "Billion-scale multi-tenant distributed enterprise clusters (use Qdrant or Milvus)."
    ],
    codeSnippet: `import chromadb\nclient = chromadb.Client()\ncol = client.create_collection("docs")\ncol.add(documents=["Churn guide", "LTV math"], ids=["id1", "id2"])`,
    synergies: ["LangChain", "LlamaIndex", "Ollama"],
    docsUrl: "https://www.trychroma.com"
  },
  {
    atomicNumber: 31,
    symbol: "Pn",
    name: "Pinecone",
    category: "vector-db",
    group: 13,
    period: 4,
    year: 2021,
    creator: "Edo Liberty",
    latency: "Serverless <50ms query",
    difficulty: "Beginner",
    pipPackage: "pinecone-client>=3.2.0",
    tagline: "Fully managed serverless vector database for production AI.",
    description: "Managed cloud vector database delivering low-latency, auto-scaling semantic retrieval with hybrid dense + sparse search.",
    whenToUse: [
      "Production RAG where teams prefer zero-ops managed cloud infrastructure.",
      "High-concurrency semantic search with namespace isolation."
    ],
    whenNotToUse: [
      "Air-gapped on-premise environments requiring 100% open-source self-hosting."
    ],
    codeSnippet: `from pinecone import Pinecone\npc = Pinecone(api_key="KEY")\nindex = pc.Index("knowledge")\nres = index.query(vector=[0.1, 0.2], top_k=3)`,
    synergies: ["LangChain", "GPT-4o", "FastAPI"],
    docsUrl: "https://www.pinecone.io"
  },
  {
    atomicNumber: 32,
    symbol: "Wv",
    name: "Weaviate",
    category: "vector-db",
    group: 14,
    period: 4,
    year: 2019,
    creator: "Bob van Luijt",
    latency: "Go-native hybrid BM25+ANN",
    difficulty: "Intermediate",
    pipPackage: "weaviate-client>=4.5.0",
    tagline: "Open-source AI-native vector database with built-in hybrid search.",
    description: "Combines keyword search (BM25) and vector search seamlessly with GraphQL/gRPC APIs and native multimodal vectorization modules.",
    whenToUse: [
      "Hybrid search combining exact keyword matching with semantic similarity.",
      "Multi-tenant enterprise RAG with schema governance."
    ],
    whenNotToUse: [
      "Tiny local scripts where in-memory FAISS or Chroma is simpler."
    ],
    codeSnippet: `import weaviate\nclient = weaviate.connect_to_local()\nres = client.collections.get("Docs").query.hybrid(query="churn", limit=5)`,
    synergies: ["Docker", "Kubernetes", "LlamaIndex"],
    docsUrl: "https://weaviate.io"
  },
  {
    atomicNumber: 36,
    symbol: "Fl",
    name: "Fairlearn",
    category: "xai-governance",
    group: 18,
    period: 4,
    year: 2019,
    creator: "Miro Dudik / Microsoft",
    latency: "Fairness audit suite",
    difficulty: "Intermediate",
    pipPackage: "fairlearn>=0.10.0",
    tagline: "Assess and mitigate algorithmic bias and demographic disparities.",
    description: "Empowers ML engineers to audit models across sensitive groups (age, gender, region) and apply fairness-aware post-processing constraints.",
    whenToUse: [
      "Auditing credit, insurance, hiring, or healthcare models for demographic parity.",
      "Meeting regulatory compliance standards (e.g. EU AI Act)."
    ],
    whenNotToUse: [
      "Unsupervised tasks where sensitive demographic attributes are unavailable."
    ],
    codeSnippet: `from fairlearn.metrics import MetricFrame, selection_rate\nframe = MetricFrame(metrics=selection_rate, y_true=y, y_pred=preds, sensitive_features=group)`,
    synergies: ["Scikit-Learn", "SHAP", "Evidently AI"],
    docsUrl: "https://fairlearn.org"
  },

  // ==========================================
  // PERIOD 5
  // ==========================================
  {
    atomicNumber: 37,
    symbol: "Pa",
    name: "PyArrow",
    category: "data-foundation",
    group: 1,
    period: 5,
    year: 2016,
    creator: "Apache Software Foundation",
    latency: "Zero-copy shared memory IPC",
    difficulty: "Intermediate",
    pipPackage: "pyarrow>=15.0.0",
    tagline: "Cross-language columnar memory format for zero-copy analytics.",
    description: "The invisible backbone of modern data science: enables zero-copy data exchange between DuckDB, Polars, Pandas, Spark, and Parquet.",
    whenToUse: [
      "Zero-copy interoperability between Python, C++, Rust, and Parquet files.",
      "High-speed columnar storage and memory-mapped datasets."
    ],
    whenNotToUse: [
      "Direct high-level data wrangling syntax (use Polars or DuckDB on top of Arrow)."
    ],
    codeSnippet: `import pyarrow.parquet as pq\ntable = pq.read_table("telemetry.parquet")\nprint(f"Rows: {table.num_rows}, Schema: {table.column_names}")`,
    synergies: ["DuckDB", "Polars", "Pandas", "Apache Spark"],
    docsUrl: "https://arrow.apache.org"
  },
  {
    atomicNumber: 38,
    symbol: "Cb",
    name: "CatBoost",
    category: "core-ml",
    group: 2,
    period: 5,
    year: 2017,
    creator: "Yandex",
    latency: "Oblivious trees GPU/CPU",
    difficulty: "Intermediate",
    pipPackage: "catboost>=1.2.3",
    tagline: "Gradient boosting with native ordered target encoding for categoricals.",
    description: "Uses symmetric (oblivious) decision trees that act as strong regularizers and handle high-cardinality categorical columns without target leakage.",
    whenToUse: [
      "Tabular datasets with rich, high-cardinality categorical features.",
      "Strong out-of-the-box accuracy with minimal hyperparameter tuning."
    ],
    whenNotToUse: [
      "Dense unstructured image, audio, or generative language workloads."
    ],
    codeSnippet: `from catboost import CatBoostClassifier\nclf = CatBoostClassifier(iterations=200, cat_features=['contract', 'payment'], verbose=0)\nclf.fit(X_train, y_train)`,
    synergies: ["Scikit-Learn", "SHAP"],
    docsUrl: "https://catboost.ai"
  },
  {
    atomicNumber: 40,
    symbol: "On",
    name: "ONNX",
    category: "deep-learning",
    group: 4,
    period: 5,
    year: 2017,
    creator: "Linux Foundation / Microsoft / Meta",
    latency: "Cross-platform compiled runtime",
    difficulty: "Intermediate",
    pipPackage: "onnxruntime>=1.17.0",
    tagline: "Open Neural Network Exchange for hardware-agnostic ML deployment.",
    description: "Standardized graph format allowing models trained in PyTorch or Scikit-Learn to run at peak C++ speed across CPUs, GPUs, edge, and browsers.",
    whenToUse: [
      "Deploying Python-trained models into C++, Go, Rust, C#, or edge devices.",
      "Achieving 2x–5x CPU inference speedup via ONNX Runtime."
    ],
    whenNotToUse: [
      "Active research experimentation with rapidly changing dynamic architectures."
    ],
    codeSnippet: `import onnxruntime as ort\nsess = ort.InferenceSession("churn_model.onnx")\noutputs = sess.run(None, {"input": x_float32})`,
    synergies: ["PyTorch", "Scikit-Learn", "FastAPI", "TensorRT"],
    docsUrl: "https://onnx.ai"
  },
  {
    atomicNumber: 41,
    symbol: "Tr",
    name: "TensorRT",
    category: "deep-learning",
    group: 5,
    period: 5,
    year: 2016,
    creator: "NVIDIA",
    latency: "Sub-ms FP16/INT8 GPU",
    difficulty: "Advanced",
    pipPackage: "tensorrt>=10.0.0",
    tagline: "High-performance deep learning inference optimizer for NVIDIA GPUs.",
    description: "Compiles neural networks into fused CUDA kernels with FP16, FP8, and INT8 quantization to maximize GPU throughput.",
    whenToUse: [
      "Squeezing maximum inference QPS and minimum latency out of NVIDIA GPUs.",
      "Real-time autonomous driving, video analytics, and TensorRT-LLM serving."
    ],
    whenNotToUse: [
      "Running models on non-NVIDIA hardware (AMD, Apple Silicon, CPU-only)."
    ],
    codeSnippet: `import tensorrt as trt\nlogger = trt.Logger(trt.Logger.WARNING)\nbuilder = trt.Builder(logger)`,
    synergies: ["ONNX", "PyTorch", "Triton Server"],
    docsUrl: "https://developer.nvidia.com/tensorrt"
  },
  {
    atomicNumber: 48,
    symbol: "Qd",
    name: "Qdrant",
    category: "vector-db",
    group: 12,
    period: 5,
    year: 2021,
    creator: "Qdrant",
    latency: "Rust-native high-QPS ANN",
    difficulty: "Intermediate",
    pipPackage: "qdrant-client>=1.8.0",
    tagline: "High-performance Rust vector search engine with payload filtering.",
    description: "Memory-efficient vector database built in Rust offering scalar/binary quantization, filtered HNSW search, and seamless horizontal scaling.",
    whenToUse: [
      "Production RAG requiring strict metadata payload filtering with vector search.",
      "High-throughput self-hosted or managed vector clusters."
    ],
    whenNotToUse: [
      "Trivial single-file notebook prototypes where in-memory Chroma is faster to start."
    ],
    codeSnippet: `from qdrant_client import QdrantClient\nclient = QdrantClient("localhost", port=6333)\nhits = client.search(collection_name="docs", query_vector=[0.2, 0.1], limit=5)`,
    synergies: ["FastAPI", "LangChain", "Docker", "LlamaIndex"],
    docsUrl: "https://qdrant.tech"
  },
  {
    atomicNumber: 49,
    symbol: "Mv",
    name: "Milvus",
    category: "vector-db",
    group: 13,
    period: 5,
    year: 2019,
    creator: "Zilliz / LF AI",
    latency: "Billion-scale cloud-native ANN",
    difficulty: "Advanced",
    pipPackage: "pymilvus>=2.4.0",
    tagline: "Cloud-native vector database built for billion-scale AI applications.",
    description: "Decoupled storage-and-compute distributed vector database supporting GPU indexing (CAGRA), multi-vector hybrid search, and Kubernetes scaling.",
    whenToUse: [
      "Massive enterprise deployments scaling to hundreds of millions or billions of vectors."
    ],
    whenNotToUse: [
      "Small local projects with fewer than 100k documents."
    ],
    codeSnippet: `from pymilvus import MilvusClient\nclient = MilvusClient("milvus_demo.db")\nres = client.search(collection_name="docs", data=[[0.1, 0.2]], limit=5)`,
    synergies: ["Kubernetes", "Docker", "PyTorch"],
    docsUrl: "https://milvus.io"
  },
  {
    atomicNumber: 50,
    symbol: "Fs",
    name: "FAISS",
    category: "vector-db",
    group: 14,
    period: 5,
    year: 2017,
    creator: "Meta AI",
    latency: "C++/GPU raw index speed",
    difficulty: "Intermediate",
    pipPackage: "faiss-cpu>=1.8.0",
    tagline: "Library for ultra-fast similarity search and clustering of dense vectors.",
    description: "Low-level C++/Python indexing toolkit (IVF, HNSW, PQ) powering similarity search across billions of vectors with optional multi-GPU acceleration.",
    whenToUse: [
      "Custom offline embedding search, deduplication, and high-speed research baselines.",
      "Embedding vector search directly inside a Python microservice without network hops."
    ],
    whenNotToUse: [
      "Applications needing CRUD updates, role-based access, and rich JSON filtering."
    ],
    codeSnippet: `import faiss\nindex = faiss.IndexFlatL2(128)\nindex.add(embeddings)\nD, I = index.search(query_vec, k=5)`,
    synergies: ["PyTorch", "NumPy"],
    docsUrl: "https://github.com/facebookresearch/faiss"
  },
  {
    atomicNumber: 54,
    symbol: "Gx",
    name: "Great Expectations",
    category: "xai-governance",
    group: 18,
    period: 5,
    year: 2017,
    creator: "Superconductive",
    latency: "Data contract validation",
    difficulty: "Intermediate",
    pipPackage: "great-expectations>=0.18.0",
    tagline: "Automated unit testing and data contracts for ML data pipelines.",
    description: "Prevents silent pipeline corruption by asserting schema, null bounds, distributions, and uniqueness before data enters feature stores.",
    whenToUse: [
      "Enforcing strict data contract assertions before ML training or batch scoring.",
      "Eliminating garbage-in, garbage-out silent data failures."
    ],
    whenNotToUse: [
      "Post-model probability calibration (use CalibratedClassifierCV)."
    ],
    codeSnippet: `validator.expect_column_values_to_not_be_null(column="customer_id")\nvalidator.expect_column_values_to_be_between("monthly_charges", 10, 500)`,
    synergies: ["DuckDB", "Pandas", "Airflow", "dbt"],
    docsUrl: "https://greatexpectations.io"
  },

  // ==========================================
  // LANTHANIDES: LLMS & GENERATIVE AI (Row 6)
  // ==========================================
  {
    atomicNumber: 57,
    symbol: "Gm",
    name: "Gemini",
    category: "llm-genai",
    group: 3,
    period: 6,
    year: 2023,
    creator: "Google DeepMind",
    latency: "Native multimodal / 1M–2M ctx",
    difficulty: "Beginner",
    pipPackage: "google-genai>=0.3.0",
    tagline: "Google DeepMind's natively multimodal frontier AI model family.",
    description: "Built natively across text, code, images, audio, and video with massive 1M–2M token context windows, grounding, and agentic tool calling.",
    whenToUse: [
      "Complex reasoning, agentic workflows, codebase synthesis, and long video/PDF analysis.",
      "High-throughput enterprise apps leveraging massive context caching."
    ],
    whenNotToUse: [
      "Air-gapped offline environments without cloud API connectivity (use Ollama)."
    ],
    codeSnippet: `from google import genai\nclient = genai.Client()\nres = client.models.generate_content(model="gemini-2.5-flash", contents="Explain SHAP")\nprint(res.text)`,
    synergies: ["Python", "LangChain", "FastAPI", "Qdrant"],
    docsUrl: "https://ai.google.dev"
  },
  {
    atomicNumber: 58,
    symbol: "Cl",
    name: "Claude",
    category: "llm-genai",
    group: 4,
    period: 6,
    year: 2023,
    creator: "Anthropic",
    latency: "200K ctx / High precision",
    difficulty: "Beginner",
    pipPackage: "anthropic>=0.25.0",
    tagline: "Frontier AI assistant engineered with Constitutional AI safety.",
    description: "Renowned for nuanced instruction following, complex software engineering, long-form analytical synthesis, and strong safety alignment.",
    whenToUse: [
      "Complex code generation, architectural reviews, and nuanced prompt pipelines."
    ],
    whenNotToUse: [
      "Offline self-hosted deployments without external API access."
    ],
    codeSnippet: `import anthropic\nclient = anthropic.Anthropic()\nmsg = client.messages.create(model="claude-3-5-sonnet-latest", max_tokens=500, messages=[{"role":"user","content":"Review SQL"}])`,
    synergies: ["Python", "FastAPI", "Guardrails AI"],
    docsUrl: "https://www.anthropic.com"
  },
  {
    atomicNumber: 59,
    symbol: "Gp",
    name: "GPT-4o",
    category: "llm-genai",
    group: 5,
    period: 6,
    year: 2024,
    creator: "OpenAI",
    latency: "Omni real-time voice/vision",
    difficulty: "Beginner",
    pipPackage: "openai>=1.20.0",
    tagline: "Omni multimodal foundation model integrating speech, vision, and text.",
    description: "Widely adopted frontier model family offering structured JSON outputs, function calling, vision reasoning, and real-time voice APIs.",
    whenToUse: [
      "Conversational copilots, structured JSON extraction, and multimodal assistants."
    ],
    whenNotToUse: [
      "Strict on-premise data sovereignty policies prohibiting third-party APIs."
    ],
    codeSnippet: `from openai import OpenAI\nclient = OpenAI()\nres = client.chat.completions.create(model="gpt-4o", messages=[{"role":"user","content":"Summarize KPIs"}])`,
    synergies: ["LangChain", "LlamaIndex", "Pinecone"],
    docsUrl: "https://openai.com"
  },
  {
    atomicNumber: 60,
    symbol: "L3",
    name: "Llama 3",
    category: "llm-genai",
    group: 6,
    period: 6,
    year: 2024,
    creator: "Meta AI",
    latency: "Open-weights GPU/local",
    difficulty: "Intermediate",
    pipPackage: "transformers>=4.40.0",
    tagline: "State-of-the-art open-weights large language model family.",
    description: "Flagship open-weights models (8B, 70B, 405B) enabling full private fine-tuning, LoRA adaptation, and self-hosted enterprise inference.",
    whenToUse: [
      "Private on-premise deployments and domain fine-tuning on proprietary data.",
      "Predictable fixed-cost self-hosting on dedicated GPU servers."
    ],
    whenNotToUse: [
      "Teams without GPU compute infrastructure (for 70B+ parameter tiers)."
    ],
    codeSnippet: `from transformers import pipeline\npipe = pipeline("text-generation", model="meta-llama/Meta-Llama-3-8B-Instruct")`,
    synergies: ["vLLM", "Ollama", "HuggingFace"],
    docsUrl: "https://llama.meta.com"
  },
  {
    atomicNumber: 61,
    symbol: "Ms",
    name: "Mistral",
    category: "llm-genai",
    group: 7,
    period: 6,
    year: 2023,
    creator: "Mistral AI",
    latency: "Sparse MoE high efficiency",
    difficulty: "Intermediate",
    pipPackage: "mistralai>=0.4.0",
    tagline: "Open, portable, and compute-efficient frontier AI models.",
    description: "Pioneers of sparse Mixture-of-Experts (Mixtral) and compact reasoning models delivering high quality per active parameter.",
    whenToUse: [
      "Low-latency, memory-efficient open-weights deployment and European compliance."
    ],
    whenNotToUse: [
      "Legacy hardware lacking modern quantization or bfloat16 support."
    ],
    codeSnippet: `from mistralai import Mistral\nclient = Mistral()\nres = client.chat.complete(model="mistral-large-latest", messages=[{"role":"user","content":"Analyze"}])`,
    synergies: ["Ollama", "vLLM", "HuggingFace"],
    docsUrl: "https://mistral.ai"
  },
  {
    atomicNumber: 62,
    symbol: "Hf",
    name: "HuggingFace",
    category: "llm-genai",
    group: 8,
    period: 6,
    year: 2016,
    creator: "Clément Delangue / Julien Chaumond",
    latency: "Open AI Ecosystem Hub",
    difficulty: "Beginner",
    pipPackage: "transformers>=4.40.0",
    tagline: "The GitHub of Machine Learning — models, datasets, and tokenizers.",
    description: "Central hub hosting hundreds of thousands of open-source models, Datasets, PEFT/LoRA adapters, and the Transformers library.",
    whenToUse: [
      "Loading pre-trained weights, tokenizers, embeddings, and benchmark datasets.",
      "Fine-tuning open models with PEFT/LoRA and sharing reproducible artifacts."
    ],
    whenNotToUse: [
      "Replacing custom enterprise cloud Kubernetes orchestrators."
    ],
    codeSnippet: `from transformers import AutoModel, AutoTokenizer\ntok = AutoTokenizer.from_pretrained("BAAI/bge-small-en-v1.5")`,
    synergies: ["PyTorch", "Llama 3", "vLLM"],
    docsUrl: "https://huggingface.co"
  },
  {
    atomicNumber: 63,
    symbol: "Lc",
    name: "LangChain",
    category: "llm-genai",
    group: 9,
    period: 6,
    year: 2022,
    creator: "Harrison Chase",
    latency: "Composable LCEL graphs",
    difficulty: "Intermediate",
    pipPackage: "langchain>=0.2.0",
    tagline: "Framework for composing context-aware, reasoning LLM applications.",
    description: "Provides modular abstractions (LCEL, LangGraph) to chain LLMs with external tools, memory, vector stores, and stateful agent loops.",
    whenToUse: [
      "Building stateful multi-step agent graphs and tool-calling workflows.",
      "Swapping LLM providers cleanly behind unified interfaces."
    ],
    whenNotToUse: [
      "Simple single-prompt API calls where the native SDK is cleaner and lighter."
    ],
    codeSnippet: `from langchain_core.prompts import ChatPromptTemplate\nprompt = ChatPromptTemplate.from_template("Explain {concept} concisely.")`,
    synergies: ["ChromaDB", "Pinecone", "Gemini", "FastAPI"],
    docsUrl: "https://www.langchain.com"
  },
  {
    atomicNumber: 64,
    symbol: "Lx",
    name: "LlamaIndex",
    category: "llm-genai",
    group: 10,
    period: 6,
    year: 2022,
    creator: "Jerry Liu",
    latency: "Structured RAG indexing",
    difficulty: "Intermediate",
    pipPackage: "llama-index>=0.10.0",
    tagline: "The data framework connecting private enterprise data to LLMs.",
    description: "Purpose-built for Advanced RAG: hierarchical document parsing, hybrid retrieval, reranking, and query engines over PDFs, SQL, and APIs.",
    whenToUse: [
      "Complex document ingestion, semantic chunking, and multi-document RAG.",
      "Enterprise knowledge bases combining SQL + Vector retrieval."
    ],
    whenNotToUse: [
      "Classical tabular churn classification without unstructured text."
    ],
    codeSnippet: `from llama_index.core import VectorStoreIndex, SimpleDirectoryReader\ndocs = SimpleDirectoryReader("docs").load_data()\nindex = VectorStoreIndex.from_documents(docs)`,
    synergies: ["Qdrant", "ChromaDB", "Gemini"],
    docsUrl: "https://www.llamaindex.ai"
  },
  {
    atomicNumber: 65,
    symbol: "Vl",
    name: "vLLM",
    category: "llm-genai",
    group: 11,
    period: 6,
    year: 2023,
    creator: "UC Berkeley / Woosuk Kwon",
    latency: "PagedAttention 2-4x throughput",
    difficulty: "Advanced",
    pipPackage: "vllm>=0.4.0",
    tagline: "High-throughput, memory-efficient inference engine for production LLMs.",
    description: "Pioneered PagedAttention to eliminate KV-cache VRAM fragmentation, enabling continuous batching and OpenAI-compatible GPU serving.",
    whenToUse: [
      "Serving high-concurrency open-weights LLMs (Llama 3, Mistral) on GPU clusters.",
      "Maximizing tokens/sec per dollar of GPU compute."
    ],
    whenNotToUse: [
      "Single-user local CPU-only laptops (use Ollama)."
    ],
    codeSnippet: `from vllm import LLM, SamplingParams\nllm = LLM(model="meta-llama/Meta-Llama-3-8B-Instruct")\nouts = llm.generate(["Explain MLOps"], SamplingParams(temperature=0.3))`,
    synergies: ["Docker", "Kubernetes", "PyTorch", "Ray"],
    docsUrl: "https://docs.vllm.ai"
  },
  {
    atomicNumber: 66,
    symbol: "Ol",
    name: "Ollama",
    category: "llm-genai",
    group: 12,
    period: 6,
    year: 2023,
    creator: "Jeffrey Morgan",
    latency: "Local quantized GGUF",
    difficulty: "Beginner",
    pipPackage: "ollama>=0.2.0",
    tagline: "Run open-weights Large Language Models locally with one command.",
    description: "Packages llama.cpp with a Docker-like developer experience to run quantized Llama 3, Gemma, and Mistral models offline on laptops.",
    whenToUse: [
      "Zero-cost offline LLM prototyping, student labs, and private local assistants.",
      "Testing RAG pipelines without paying cloud token fees."
    ],
    whenNotToUse: [
      "Serving thousands of concurrent enterprise API users (use vLLM)."
    ],
    codeSnippet: `# Terminal: ollama run llama3\nimport ollama\nres = ollama.chat(model='llama3', messages=[{'role':'user','content':'Hi'}])`,
    synergies: ["Llama 3", "ChromaDB", "Streamlit"],
    docsUrl: "https://ollama.com"
  },

  // ==========================================
  // ACTINIDES: MLOPS & INFRASTRUCTURE (Row 7)
  // ==========================================
  {
    atomicNumber: 89,
    symbol: "Fa",
    name: "FastAPI",
    category: "mlops-infra",
    group: 3,
    period: 7,
    year: 2018,
    creator: "Sebastián Ramírez",
    latency: "Sub-10ms async ASGI",
    difficulty: "Beginner",
    pipPackage: "fastapi>=0.110.0",
    tagline: "High-performance Python web framework for ML model serving.",
    description: "The industry standard for wrapping ML models into production REST APIs with Pydantic v2 type validation and auto-generated Swagger docs.",
    whenToUse: [
      "Exposing Scikit-Learn, XGBoost, PyTorch, or RAG pipelines as REST microservices.",
      "Enforcing strict request/response data contracts automatically."
    ],
    whenNotToUse: [
      "Server-rendered content websites or monolithic CMS apps."
    ],
    codeSnippet: `from fastapi import FastAPI\napp = FastAPI()\n@app.post("/predict")\ndef predict(payload: dict): return {"churn_prob": 0.14}`,
    synergies: ["Docker", "Scikit-Learn", "Kubernetes"],
    docsUrl: "https://fastapi.tiangolo.com"
  },
  {
    atomicNumber: 90,
    symbol: "Dc",
    name: "Docker",
    category: "mlops-infra",
    group: 4,
    period: 7,
    year: 2013,
    creator: "Solomon Hykes",
    latency: "Isolated Linux container",
    difficulty: "Beginner",
    pipPackage: "# docker-engine",
    tagline: "Package ML code, CUDA, and dependencies into portable containers.",
    description: "Eliminates 'it worked on my machine' by bundling Python runtimes, OS libraries, and model artifacts into immutable, reproducible images.",
    whenToUse: [
      "Deploying reproducible ML microservices to any cloud or on-prem server.",
      "Standardizing team dev environments via DevContainers and Compose."
    ],
    whenNotToUse: [
      "Quick one-off exploratory data plots that never leave a laptop."
    ],
    codeSnippet: `FROM python:3.11-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\nCMD ["uvicorn", "src.app:app", "--host", "0.0.0.0"]`,
    synergies: ["Kubernetes", "FastAPI", "MLflow"],
    docsUrl: "https://www.docker.com"
  },
  {
    atomicNumber: 91,
    symbol: "K8",
    name: "Kubernetes",
    category: "mlops-infra",
    group: 5,
    period: 7,
    year: 2014,
    creator: "Google / CNCF",
    latency: "Auto-scaling cluster orchestrator",
    difficulty: "Advanced",
    pipPackage: "# kubectl / helm",
    tagline: "Automated container deployment, GPU scheduling, and auto-scaling.",
    description: "The enterprise orchestration backbone powering self-healing inference pods, rolling zero-downtime model updates, and multi-GPU training.",
    whenToUse: [
      "Scaling dozens of ML microservices with horizontal pod auto-scaling (HPA).",
      "Enterprise multi-cloud GPU orchestration across GCP, AWS, and Azure."
    ],
    whenNotToUse: [
      "Solo side projects or MVPs running cleanly on a single container host."
    ],
    codeSnippet: `apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: churn-api\nspec:\n  replicas: 3`,
    synergies: ["Docker", "Kubeflow", "vLLM", "Triton Server"],
    docsUrl: "https://kubernetes.io"
  },
  {
    atomicNumber: 92,
    symbol: "Mf",
    name: "MLflow",
    category: "mlops-infra",
    group: 6,
    period: 7,
    year: 2018,
    creator: "Databricks / Matei Zaharia",
    latency: "Experiment & Model Registry",
    difficulty: "Beginner",
    pipPackage: "mlflow>=2.12.0",
    tagline: "Open-source platform for the end-to-end machine learning lifecycle.",
    description: "Tracks parameters, metrics, and artifacts across training runs, and governs model versions through Staging, Production, and Archival.",
    whenToUse: [
      "Comparing hundreds of model experiments and maintaining an auditable Model Registry.",
      "Packaging standardized ML models with reproducible conda/pip environments."
    ],
    whenNotToUse: [
      "Real-time event streaming (use Kafka)."
    ],
    codeSnippet: `import mlflow\nwith mlflow.start_run():\n    mlflow.log_param("max_depth", 4)\n    mlflow.log_metric("pr_auc", 0.86)\n    mlflow.sklearn.log_model(model, "churn_clf")`,
    synergies: ["Scikit-Learn", "XGBoost", "FastAPI", "Docker"],
    docsUrl: "https://mlflow.org"
  },
  {
    atomicNumber: 93,
    symbol: "Kf",
    name: "Kubeflow",
    category: "mlops-infra",
    group: 7,
    period: 7,
    year: 2017,
    creator: "Google / CNCF",
    latency: "K8s-native ML pipeline DAG",
    difficulty: "Advanced",
    pipPackage: "kfp>=2.7.0",
    tagline: "The Machine Learning Toolkit built natively for Kubernetes.",
    description: "Provides containerized ML pipelines (KFP), KServe serverless inference, and Katib hyperparameter tuning directly inside Kubernetes.",
    whenToUse: [
      "Large MLOps platform teams standardizing all training & serving on Kubernetes."
    ],
    whenNotToUse: [
      "Small data science teams without dedicated Kubernetes platform engineers."
    ],
    codeSnippet: `from kfp import dsl\n@dsl.pipeline(name="churn-retrain")\ndef pipeline():\n    train_task = train_component()`,
    synergies: ["Kubernetes", "Docker", "MLflow"],
    docsUrl: "https://www.kubeflow.org"
  },
  {
    atomicNumber: 94,
    symbol: "Wb",
    name: "Weights & Biases",
    category: "mlops-infra",
    group: 8,
    period: 7,
    year: 2017,
    creator: "Lukas Biewald",
    latency: "Live telemetry & sweeps",
    difficulty: "Beginner",
    pipPackage: "wandb>=0.16.0",
    tagline: "Developer-first AI platform for deep learning tracking & LLM evals.",
    description: "Industry favorite for visualizing live loss curves, GPU utilization, hyperparameter sweeps, dataset lineage, and LLM trace evaluation (Weave).",
    whenToUse: [
      "Monitoring deep learning and LLM fine-tuning runs across collaborative teams.",
      "Logging rich media artifacts (confusion matrices, audio, images, traces)."
    ],
    whenNotToUse: [
      "Strict zero-network air-gapped environments without an on-prem server."
    ],
    codeSnippet: `import wandb\nwandb.init(project="churn-ltv")\nwandb.log({"pr_auc": 0.88, "brier_score": 0.09})`,
    synergies: ["PyTorch", "Lightning", "HuggingFace"],
    docsUrl: "https://wandb.ai"
  },
  {
    atomicNumber: 95,
    symbol: "Dv",
    name: "DVC",
    category: "mlops-infra",
    group: 9,
    period: 7,
    year: 2017,
    creator: "Iterative.ai",
    latency: "Git-native data versioning",
    difficulty: "Intermediate",
    pipPackage: "dvc>=3.48.0",
    tagline: "Git for Data — version large datasets and model weights cleanly.",
    description: "Stores lightweight `.dvc` pointer files in Git while pushing gigabyte datasets and model binaries to S3, GCS, or Azure Blob Storage.",
    whenToUse: [
      "Guaranteeing bit-for-bit reproducibility of datasets tied to specific Git commits.",
      "Defining reproducible lightweight ML DAG pipelines (`dvc.yaml`)."
    ],
    whenNotToUse: [
      "Small datasets under 10MB that fit comfortably in standard Git."
    ],
    codeSnippet: `# Terminal:\n# dvc add data/raw/subscriptions.csv\n# git add data/raw/subscriptions.csv.dvc .gitignore`,
    synergies: ["MLflow", "Scikit-Learn", "Docker"],
    docsUrl: "https://dvc.org"
  },
  {
    atomicNumber: 96,
    symbol: "Ry",
    name: "Ray",
    category: "mlops-infra",
    group: 10,
    period: 7,
    year: 2017,
    creator: "Anyscale / UC Berkeley",
    latency: "Distributed actor compute",
    difficulty: "Advanced",
    pipPackage: "ray[default]>=2.10.0",
    tagline: "Unified distributed compute framework for scaling Python & AI.",
    description: "Powers distributed ML at massive scale via Ray Data, Ray Train (multi-GPU PyTorch), Ray Tune, and Ray Serve for multi-model inference.",
    whenToUse: [
      "Scaling Python ML workloads seamlessly from a laptop to a 100-node GPU cluster.",
      "Composing complex multi-model inference graphs with fractional GPU sharing."
    ],
    whenNotToUse: [
      "Simple single-node scripts where standard multiprocessing is enough."
    ],
    codeSnippet: `import ray\nray.init()\n@ray.remote\ndef train_fold(fold_id): return run_cv(fold_id)`,
    synergies: ["PyTorch", "vLLM", "FastAPI", "Kubernetes"],
    docsUrl: "https://www.ray.io"
  },
  {
    atomicNumber: 97,
    symbol: "St",
    name: "Streamlit",
    category: "mlops-infra",
    group: 11,
    period: 7,
    year: 2018,
    creator: "Adrien Treuille",
    latency: "Reactive Python web UI",
    difficulty: "Beginner",
    pipPackage: "streamlit>=1.33.0",
    tagline: "Turn Python ML scripts into interactive web apps in minutes.",
    description: "Enables data scientists to build interactive dashboards, model demos, and executive prototypes in pure Python without HTML/JS.",
    whenToUse: [
      "Internal ML demos, interactive threshold sliders, and rapid stakeholder PoCs.",
      "Showcasing student portfolio projects live in the browser."
    ],
    whenNotToUse: [
      "High-concurrency consumer-facing SaaS frontends requiring custom UX."
    ],
    codeSnippet: `import streamlit as st\nst.title("Churn Profit Simulator")\nt = st.slider("Decision Threshold", 0.05, 0.95, 0.35)\nst.metric("Expected Net Profit", f"\${calc_profit(t):,.0f}")`,
    synergies: ["Pandas", "Scikit-Learn", "Ollama"],
    docsUrl: "https://streamlit.io"
  },
  {
    atomicNumber: 98,
    symbol: "Ts",
    name: "Triton Server",
    category: "mlops-infra",
    group: 12,
    period: 7,
    year: 2018,
    creator: "NVIDIA",
    latency: "Microsecond dynamic batching",
    difficulty: "Advanced",
    pipPackage: "# nvcr.io/nvidia/tritonserver",
    tagline: "Multi-framework enterprise inference server with dynamic batching.",
    description: "Serves TensorRT, PyTorch, ONNX, and LightGBM (FIL) models concurrently on GPUs/CPUs with automatic dynamic batching and model ensembles.",
    whenToUse: [
      "Ultra-high-QPS GPU inference serving thousands of concurrent requests.",
      "Maximizing GPU utilization via server-side dynamic request batching."
    ],
    whenNotToUse: [
      "Simple low-traffic CPU microservices (FastAPI is far easier to maintain)."
    ],
    codeSnippet: `# Model repository config.pbtxt\nname: "churn_ensemble"\nplatform: "onnxruntime_onnx"\ndynamic_batching { max_queue_delay_microseconds: 100 }`,
    synergies: ["TensorRT", "ONNX", "Kubernetes"],
    docsUrl: "https://developer.nvidia.com/triton-inference-server"
  }
];
