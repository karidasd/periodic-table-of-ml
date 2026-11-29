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
    tagline: "The lingua franca of Machine Learning and Data Science.",
    description: "The universal programming language powering 95%+ of modern AI research, deep learning frameworks, and production MLOps pipelines.",
    whenToUse: [
      "Core language for prototyping, training, and orchestrating ML pipelines.",
      "Accessing the world's largest open-source data science ecosystem."
    ],
    whenNotToUse: [
      "Ultra-low latency microsecond embedded device kernels (use C++/Rust instead).",
      "Massive raw CPU parallel loops without NumPy/C vectorization."
    ],
    codeSnippet: `import sys\nprint(f"Python {sys.version.split()[0]} online.")`,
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
    tagline: "Game theoretic approach to explain the output of any machine learning model.",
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
    tagline: "The de-facto standard for data manipulation and analysis.",
    description: "Provides fast, flexible, and expressive data structures designed to make working with relational or labeled data easy and intuitive.",
    whenToUse: [
      "Interactive data exploration, cleaning, and feature engineering under 1-5 GB.",
      "Rapid prototyping with ubiquitous ecosystem library compatibility."
    ],
    whenNotToUse: [
      "Out-of-core datasets larger than RAM (use Polars or DuckDB).",
      "Multi-threaded parallel analytics on modern multi-core machines."
    ],
    codeSnippet: `import pandas as pd\ndf = pd.read_csv("telemetry.csv")\nchurn_rate = df.groupby("contract")["churn"].mean()\nprint(churn_rate)`,
    synergies: ["NumPy", "Scikit-Learn", "Matplotlib"],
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
    tagline: "Simple and efficient tools for predictive data analysis.",
    description: "The gold standard Python library for classical machine learning, feature transformers, pipelines, and model evaluation metrics.",
    whenToUse: [
      "Tabular classification, regression, clustering, and dimensionality reduction.",
      "Building reproducible, leak-free preprocessing pipelines via ColumnTransformer."
    ],
    whenNotToUse: [
      "Massive unstructured image, video, or audio tasks (use PyTorch).",
      "Native distributed GPU cluster training across hundreds of nodes."
    ],
    codeSnippet: `from sklearn.pipeline import Pipeline\nfrom sklearn.ensemble import RandomForestClassifier\n\npipe = Pipeline([('clf', RandomForestClassifier())])\npipe.fit(X_train, y_train)`,
    synergies: ["Pandas", "NumPy", "SHAP"],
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
    tagline: "The fundamental package for scientific computing with Python.",
    description: "Provides powerful N-dimensional array objects, broadcasting functions, and linear algebra tools at C-native speeds.",
    whenToUse: [
      "High-performance vectorized mathematical operations and matrix manipulations.",
      "Low-level mathematical foundations underlying all tensor frameworks."
    ],
    whenNotToUse: [
      "Automatic differentiation and GPU accelerated deep learning (use PyTorch/JAX)."
    ],
    codeSnippet: `import numpy as np\narr = np.array([1, 2, 3, 4])\nnormalized = (arr - np.mean(arr)) / np.std(arr)`,
    synergies: ["SciPy", "Pandas", "Scikit-Learn"],
    docsUrl: "https://numpy.org"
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
    tagline: "Local Interpretable Model-agnostic Explanations.",
    description: "Explains the predictions of any machine learning classifier by learning an interpretable model locally around the prediction.",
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
    symbol: "Dk",
    name: "DuckDB",
    category: "data-foundation",
    group: 1,
    period: 3,
    year: 2019,
    creator: "Hannes Mühleisen / Mark Raasveldt",
    latency: "Sub-second vectorized columnar SQL",
    tagline: "An in-process SQL OLAP database management system.",
    description: "The 'SQLite for Analytics'. Executes sub-second SQL queries directly on CSV, Parquet, and Pandas DataFrames with zero external database setup.",
    whenToUse: [
      "Fast analytical SQL queries and cohort rollups directly on local files.",
      "Feature engineering on datasets up to 100GB without cluster overhead."
    ],
    whenNotToUse: [
      "High-concurrency transactional OLTP systems (use PostgreSQL/MySQL)."
    ],
    codeSnippet: `import duckdb\nquery = "SELECT contract, AVG(churn) FROM 'data/*.parquet' GROUP BY 1"\nres = duckdb.query(query).df()`,
    synergies: ["PyArrow", "Polars", "Pandas"],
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
    tagline: "Scalable, Portable and Distributed Gradient Boosting Library.",
    description: "Optimized distributed gradient boosting library designed to be highly efficient, flexible, and portable.",
    whenToUse: [
      "Dominating competitive tabular benchmarks and production Kaggle use-cases.",
      "Handling missing values and scale-pos-weight imbalanced datasets."
    ],
    whenNotToUse: [
      "Ultra-wide categorical columns with hundreds of unique high-cardinality levels (CatBoost or LightGBM may be faster)."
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
    tagline: "Fundamental algorithms for scientific computing in Python.",
    description: "Provides algorithms for statistical distribution testing, Kolmogorov-Smirnov tests, optimization, signal processing, and ODE solvers.",
    whenToUse: [
      "Running two-sample statistical tests (e.g. KS-test, Chi-square) for data drift.",
      "Scientific mathematical optimization and signal transformations."
    ],
    whenNotToUse: [
      "Simple dataframe group-by aggregations (use DuckDB/Polars)."
    ],
    codeSnippet: `from scipy import stats\nstat, p_val = stats.ks_2samp(baseline_feat, current_feat)\nprint(f"Drift alert: {p_val < 0.05}")`,
    synergies: ["NumPy", "Evidently AI"],
    docsUrl: "https://scipy.org"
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
    latency: "Batch evaluation suite",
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
    synergies: ["Scikit-Learn", "FastAPI", "MLflow"],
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
    tagline: "Lightning-fast DataFrame library written in Rust.",
    description: "Blazingly fast DataFrames built from the ground up on Apache Arrow, utilizing all CPU cores with a smart query optimizer.",
    whenToUse: [
      "Data processing pipelines where Pandas becomes too slow or runs out of memory.",
      "Complex analytical queries with lazy evaluation."
    ],
    whenNotToUse: [
      "Legacy codebases deeply coupled with custom NumPy index mutability."
    ],
    codeSnippet: `import polars as pl\ndf = pl.read_csv("telemetry.csv")\nres = df.group_by("contract").agg(pl.col("churn").mean())`,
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
    latency: "Ultra-fast histogram-based boosting",
    tagline: "A fast, distributed, high performance gradient boosting framework.",
    description: "Uses tree-based learning algorithms with histogram-based binning and leaf-wise tree growth, achieving blazing training speed.",
    whenToUse: [
      "Massive tabular datasets with millions of rows.",
      "Native handling of categorical features without manual one-hot encoding."
    ],
    whenNotToUse: [
      "Small datasets under 10,000 rows (can easily overfit if max_depth is unrestricted)."
    ],
    codeSnippet: `import lightgbm as lgb\nclf = lgb.LGBMClassifier(num_leaves=31, learning_rate=0.05, n_estimators=100)\nclf.fit(X_train, y_train)`,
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
    tagline: "An open source hyperparameter optimization framework to automate search.",
    description: "Features define-by-run API, cutting-edge Tree-structured Parzen Estimator (TPE) Bayesian search, and intelligent early stopping pruning.",
    whenToUse: [
      "Automating hyperparameter tuning for XGBoost, LightGBM, and Deep Learning.",
      "Minimizing compute cost via pruning underperforming trials."
    ],
    whenNotToUse: [
      "Simple grid search on 2 trivial parameters (overhead not needed)."
    ],
    codeSnippet: `import optuna\ndef objective(trial):\n    lr = trial.suggest_float('lr', 1e-4, 1e-1, log=True)\n    return score\nstudy = optuna.create_study()\nstudy.optimize(objective, n_trials=50)`,
    synergies: ["XGBoost", "LightGBM", "PyTorch"],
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
    creator: "Meta AI / Soumith Chintala",
    latency: "GPU / TPU Tensor computation",
    tagline: "Tensors and Dynamic neural networks in Python with strong GPU acceleration.",
    description: "The dominant deep learning framework worldwide for academic AI research, LLM pre-training, computer vision, and foundation models.",
    whenToUse: [
      "Training and fine-tuning neural networks, Transformers, Diffusion, and LLMs.",
      "Dynamic computational graphs and complex non-standard architectures."
    ],
    whenNotToUse: [
      "Standard tabular enterprise problems where Gradient Boosted Trees outperform neural nets."
    ],
    codeSnippet: `import torch\nimport torch.nn as nn\nmodel = nn.Sequential(nn.Linear(64, 128), nn.ReLU(), nn.Linear(128, 2))`,
    synergies: ["TorchVision", "HuggingFace", "vLLM", "ONNX"],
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
    tagline: "Composable transformations of Python+NumPy programs: differentiate, vectorize, JIT.",
    description: "Combines Autograd and XLA compilation for high-performance machine learning research and hardware-accelerated array computing.",
    whenToUse: [
      "Extreme-scale scientific simulations, reinforcement learning, and LLM training (TPU pods).",
      "Functional programming with JIT (`jax.jit`), vectorization (`jax.vmap`), and gradients (`jax.grad`)."
    ],
    whenNotToUse: [
      "Turnkey standard transfer learning with minimal boilerplate."
    ],
    codeSnippet: `import jax\nimport jax.numpy as jnp\n@jax.jit\ndef loss(w, x, y): return jnp.sum((x @ w - y)**2)\ngrad_fn = jax.grad(loss)`,
    synergies: ["Flax", "OpenXLA", "NumPy"],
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
    latency: "Industrial edge-to-cloud graph",
    tagline: "An end-to-end open source platform for machine learning.",
    description: "Comprehensive enterprise machine learning framework with comprehensive deployment capabilities (TFLite, TF.js, TF Serving).",
    whenToUse: [
      "Embedded microcontrollers (TFLite) and in-browser inference (TensorFlow.js).",
      "Existing enterprise production pipelines standardized on the TF ecosystem."
    ],
    whenNotToUse: [
      "Cutting-edge modern AI generative research (the academic community has largely shifted to PyTorch)."
    ],
    codeSnippet: `import tensorflow as tf\nmodel = tf.keras.models.Sequential([\n    tf.keras.layers.Dense(64, activation='relu'),\n    tf.keras.layers.Dense(1, activation='sigmoid')\n])`,
    synergies: ["Keras", "TFLite"],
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
    latency: "High-level API abstraction",
    tagline: "Simple. Flexible. Powerful. Multi-backend Deep Learning.",
    description: "Keras 3 provides a unified, user-friendly API that can run seamlessly on top of JAX, PyTorch, or TensorFlow.",
    whenToUse: [
      "Writing deep learning code once and running it on JAX, PyTorch, or TF backends.",
      "Fast, readable prototyping of deep neural networks."
    ],
    whenNotToUse: [
      "Low-level CUDA kernel manipulation."
    ],
    codeSnippet: `import keras\nmodel = keras.Sequential([keras.layers.Dense(32, activation="relu"), keras.layers.Dense(1)])`,
    synergies: ["PyTorch", "JAX", "TensorFlow"],
    docsUrl: "https://keras.io"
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
    latency: "Sub-10ms local ANN search",
    tagline: "The AI-native open-source embedding database.",
    description: "Lightweight, developer-friendly vector database designed to build AI applications with embeddings, LangChain, and RAG.",
    whenToUse: [
      "Local prototyping and embedded RAG pipelines without running a dedicated cluster.",
      "Storing and querying semantic document vectors."
    ],
    whenNotToUse: [
      "Billion-scale enterprise distributed vector storage (use Qdrant or Milvus)."
    ],
    codeSnippet: `import chromadb\nclient = chromadb.Client()\ncollection = client.create_collection("docs")\ncollection.add(documents=["Doc A", "Doc B"], ids=["id1", "id2"])`,
    synergies: ["LangChain", "LlamaIndex", "FastAPI"],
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
    latency: "Serverless <50ms vector query",
    tagline: "The vector database to build knowledgeable AI applications.",
    description: "Managed serverless vector database providing low latency, high scale vector indexing and retrieval for generative AI and RAG.",
    whenToUse: [
      "Fully managed vector search infrastructure without maintaining self-hosted servers.",
      "High-concurrency production RAG systems."
    ],
    whenNotToUse: [
      "Air-gapped on-premise deployments requiring 100% self-hosted open-source software."
    ],
    codeSnippet: `from pinecone import Pinecone\npc = Pinecone(api_key="KEY")\nindex = pc.Index("customer-vectors")\nresults = index.query(vector=[0.1, 0.2], top_k=3)`,
    synergies: ["LangChain", "OpenAI", "FastAPI"],
    docsUrl: "https://www.pinecone.io"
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
    latency: "Metric assessment suite",
    tagline: "Empowering developers of AI systems to assess their fairness.",
    description: "Python package that empowers developers to assess and mitigate demographic disparities, ensuring algorithmic fairness across sensitive attributes.",
    whenToUse: [
      "Auditing credit, insurance, or hiring ML models for demographic disparity and equalized odds.",
      "Mitigating algorithmic bias during training."
    ],
    whenNotToUse: [
      "Pure unsupervised clustering where ground truth sensitive labels do not exist."
    ],
    codeSnippet: `from fairlearn.metrics import MetricFrame, selection_rate\nframe = MetricFrame(metrics=selection_rate, y_true=y, y_pred=preds, sensitive_features=gender)`,
    synergies: ["Scikit-Learn", "SHAP"],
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
    tagline: "A cross-language development platform for in-memory columnar data.",
    description: "Specifies a standardized language-independent columnar memory format for flat and hierarchical data, organized for efficient analytic operations.",
    whenToUse: [
      "Zero-copy interoperability between Python, C++, DuckDB, and Parquet.",
      "Streaming large datasets through memory without serialization penalty."
    ],
    whenNotToUse: [
      "Interactive data manipulation syntax (use Polars or DuckDB on top of Arrow)."
    ],
    codeSnippet: `import pyarrow.parquet as pq\ntable = pq.read_table("telemetry.parquet")\nprint(f"Columns: {table.column_names}")`,
    synergies: ["DuckDB", "Polars", "Pandas"],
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
    latency: "Fast GPU prediction",
    tagline: "High-performance gradient boosting on decision trees with categorical features.",
    description: "State-of-the-art gradient boosting that handles categorical variables automatically with target encoding, avoiding target leakage.",
    whenToUse: [
      "Tabular datasets with diverse, high-cardinality categorical variables.",
      "Applications requiring superior out-of-the-box accuracy with minimal hyperparameter tuning."
    ],
    whenNotToUse: [
      "Extremely dense image/audio unstructured data."
    ],
    codeSnippet: `from catboost import CatBoostClassifier\nclf = CatBoostClassifier(iterations=150, cat_features=['contract', 'payment'])\nclf.fit(X_train, y_train)`,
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
    latency: "Cross-platform hardware compiled",
    tagline: "Open Neural Network Exchange for machine learning interoperability.",
    description: "Open format built to represent machine learning models, allowing models trained in PyTorch or Scikit-Learn to deploy on high-performance runtimes.",
    whenToUse: [
      "Exporting PyTorch/Scikit-Learn models to run in C++, Go, C#, or mobile devices.",
      "Hardware acceleration using ONNX Runtime (CPU/GPU/NPU)."
    ],
    whenNotToUse: [
      "Active research experimentation and model architecture prototyping."
    ],
    codeSnippet: `import onnxruntime as ort\nsession = ort.InferenceSession("model.onnx")\noutputs = session.run(None, {"input": x_numpy})`,
    synergies: ["PyTorch", "Scikit-Learn", "FastAPI"],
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
    latency: "Sub-millisecond NVIDIA GPU kernel",
    tagline: "High-performance deep learning inference optimizer and runtime.",
    description: "NVIDIA software development kit for high-performance deep learning inference, optimizing neural networks with FP16 and INT8 quantization.",
    whenToUse: [
      "Maximizing inference throughput and minimizing latency on NVIDIA GPUs.",
      "Ultra-low latency computer vision and LLM deployment."
    ],
    whenNotToUse: [
      "Running models on non-NVIDIA hardware (AMD, Apple Silicon, ARM)."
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
    latency: "Rust-native high-throughput ANN",
    tagline: "Vector Database for next-generation AI applications.",
    description: "Vector similarity search engine and vector database written in Rust, offering payload-based filtering and distributed scalability.",
    whenToUse: [
      "Production RAG requiring complex payload filtering along with vector search.",
      "High-throughput self-hosted or cloud vector storage."
    ],
    whenNotToUse: [
      "Simple embedded scripts where in-memory ChromaDB is sufficient."
    ],
    codeSnippet: `from qdrant_client import QdrantClient\nclient = QdrantClient("localhost", port=6333)\nclient.search(collection_name="docs", query_vector=[0.2, 0.1], limit=5)`,
    synergies: ["FastAPI", "LangChain", "Docker"],
    docsUrl: "https://qdrant.tech"
  },
  {
    atomicNumber: 50,
    symbol: "Fa",
    name: "FAISS",
    category: "vector-db",
    group: 14,
    period: 5,
    year: 2017,
    creator: "Meta AI",
    latency: "Blazing GPU/CPU index search",
    tagline: "A library for efficient similarity search and clustering of dense vectors.",
    description: "Contains algorithms that search in sets of vectors of any size, up to ones that may not fit in RAM, with dedicated GPU support.",
    whenToUse: [
      "Extreme scale similarity search across hundreds of millions of vectors.",
      "Custom vector indexing algorithms (IVF, HNSW, PQ)."
    ],
    whenNotToUse: [
      "Out-of-the-box managed document storage with rich JSON metadata filtering."
    ],
    codeSnippet: `import faiss\nindex = faiss.IndexFlatL2(d=128)\nindex.add(embeddings)\nD, I = index.search(query, k=5)`,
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
    latency: "Data pipeline contract assertion",
    tagline: "Shared standard for data quality and pipeline validation.",
    description: "Helps data teams eliminate pipeline debt through data testing, documentation, and profiling before data reaches models.",
    whenToUse: [
      "Enforcing strict data contract assertions (e.g. non-null, bounded ranges) before ML ingestion.",
      "Preventing garbage-in, garbage-out data corruption."
    ],
    whenNotToUse: [
      "Post-model probability calibration (use CalibratedClassifierCV)."
    ],
    codeSnippet: `validator.expect_column_values_to_not_be_null(column="customer_id")\nvalidator.expect_column_values_to_be_between("monthly_charges", 10, 500)`,
    synergies: ["DuckDB", "Pandas", "Airflow"],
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
    latency: "Real-time multimodal / 1M-2M context",
    tagline: "Google's most capable multimodal foundation AI model family.",
    description: "Built from the ground up to be multimodal across text, code, audio, image, and video, offering massive 1M-2M context windows and native tool use.",
    whenToUse: [
      "Complex reasoning, agentic tool invocation, coding, and multi-hour video/audio analysis.",
      "High-throughput enterprise workflows requiring massive token context."
    ],
    whenNotToUse: [
      "Offline, disconnected edge microcontrollers (use quantized Ollama models)."
    ],
    codeSnippet: `from google import genai\nclient = genai.Client()\nresponse = client.models.generate_content(model="gemini-2.5-flash", contents="Explain churn XAI")\nprint(response.text)`,
    synergies: ["Python", "LangChain", "FastAPI"],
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
    latency: "200K token window / High precision",
    tagline: "Next-generation AI assistant built with Constitutional AI safety.",
    description: "Leading foundation models known for superior coding capability, long-form synthesis, and nuanced adherence to complex instructions.",
    whenToUse: [
      "Complex codebase refactoring, analytical writing, and nuanced system prompts."
    ],
    whenNotToUse: [
      "Local self-hosted server without cloud internet access."
    ],
    codeSnippet: `import anthropic\nclient = anthropic.Anthropic()\nmsg = client.messages.create(model="claude-3-5-sonnet-20241022", max_tokens=1000, messages=[{"role":"user","content":"Hi"}])`,
    synergies: ["Python", "FastAPI"],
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
    latency: "Omni real-time speech/vision",
    tagline: "Omni multimodal model integrating voice, vision, and text.",
    description: "Pioneering frontier LLM family providing advanced reasoning, JSON structured outputs, vision analysis, and real-time audio interaction.",
    whenToUse: [
      "General conversational agents, function calling, and structured JSON parsing."
    ],
    whenNotToUse: [
      "Strict data sovereignty rules forbidding US cloud API transmissions."
    ],
    codeSnippet: `from openai import OpenAI\nclient = OpenAI()\nres = client.chat.completions.create(model="gpt-4o", messages=[{"role":"user","content":"Hello"}])`,
    synergies: ["LangChain", "LlamaIndex"],
    docsUrl: "https://openai.com"
  },
  {
    atomicNumber: 60,
    symbol: "Lm",
    name: "Llama 3",
    category: "llm-genai",
    group: 6,
    period: 6,
    year: 2024,
    creator: "Meta AI",
    latency: "Open weights local inference",
    tagline: "The state of the art open weights large language model family.",
    description: "The gold standard open weights model family (8B, 70B, 405B parameters), enabling self-hosted private LLMs for enterprise deployment.",
    whenToUse: [
      "Private on-premise deployments, fine-tuning on proprietary company data.",
      "Zero-cost token self-hosting on dedicated GPU servers."
    ],
    whenNotToUse: [
      "Projects without dedicated GPU compute infrastructure (A100/H100/L40)."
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
    latency: "Mixture-of-Experts high efficiency",
    tagline: "Frontier AI in your hands: open, portable, and efficient.",
    description: "Pioneers of sparse Mixture-of-Experts (MoE) architectures, delivering exceptional reasoning density per active parameter.",
    whenToUse: [
      "High performance inference with minimal memory footprint (Mixtral 8x7B/8x22B).",
      "European data sovereignty compliance."
    ],
    whenNotToUse: [
      "Legacy compute architectures lacking modern bfloat16 support."
    ],
    codeSnippet: `from mistralai.client import MistralClient\nclient = MistralClient()\nchat = client.chat(model="mistral-large-latest", messages=[{"role":"user","content":"Query"}])`,
    synergies: ["Ollama", "vLLM"],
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
    latency: "Open ecosystem hub",
    tagline: "The AI community building the future of open source AI.",
    description: "The GitHub of machine learning. Central repository for hundreds of thousands of open-source models, datasets, tokenizers, and libraries.",
    whenToUse: [
      "Downloading pre-trained checkpoints, tokenizers, and datasets.",
      "Sharing reproducible model weights across the global scientific community."
    ],
    whenNotToUse: [
      "Replacing custom internal cloud deployment orchestrators."
    ],
    codeSnippet: `from transformers import AutoModelForCausalLM, AutoTokenizer\ntokenizer = AutoTokenizer.from_pretrained("bert-base-uncased")`,
    synergies: ["PyTorch", "FastAPI", "vLLM"],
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
    latency: "Chained prompt workflow",
    tagline: "Framework for developing applications powered by language models.",
    description: "Provides abstractions to chain LLMs with external APIs, document loaders, vector stores, and autonomous memory systems.",
    whenToUse: [
      "Composing complex RAG systems and multi-step tool-using agents.",
      "Standardizing prompt templates and output parsers."
    ],
    whenNotToUse: [
      "Simple, single-turn LLM completions where the raw SDK is more direct."
    ],
    codeSnippet: `from langchain_core.prompts import PromptTemplate\nprompt = PromptTemplate.from_template("Explain {topic} in one line.")`,
    synergies: ["ChromaDB", "Pinecone", "FastAPI"],
    docsUrl: "https://www.langchain.com"
  },
  {
    atomicNumber: 64,
    symbol: "Li",
    name: "LlamaIndex",
    category: "llm-genai",
    group: 10,
    period: 6,
    year: 2022,
    creator: "Jerry Liu",
    latency: "Data retrieval framework",
    tagline: "The data framework for your LLM application.",
    description: "Specialized orchestration framework designed specifically for connecting custom enterprise data to large language models (Advanced RAG).",
    whenToUse: [
      "Complex document chunking, indexing, and multi-document query synthesis.",
      "Enterprise knowledge graphs and retrieval engines."
    ],
    whenNotToUse: [
      "Autonomous game-playing agent simulation."
    ],
    codeSnippet: `from llama_index.core import VectorStoreIndex, SimpleDirectoryReader\ndocs = SimpleDirectoryReader("data").load_data()\nindex = VectorStoreIndex.from_documents(docs)`,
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
    latency: "PagedAttention high-throughput",
    tagline: "High-throughput and memory-efficient inference and serving engine for LLMs.",
    description: "Revolutionized LLM serving with PagedAttention, managing KV cache memory like virtual memory in operating systems, boosting throughput by 2-4x.",
    whenToUse: [
      "Serving high-concurrency production LLMs (Llama, Mistral, Qwen) on GPU clusters.",
      "Minimizing GPU VRAM fragmentation during long context generation."
    ],
    whenNotToUse: [
      "Single-user local Mac laptop without CUDA."
    ],
    codeSnippet: `from vllm import LLM, SamplingParams\nllm = LLM(model="meta-llama/Meta-Llama-3-8B")\noutputs = llm.generate(["Hello"], SamplingParams(temperature=0.7))`,
    synergies: ["Docker", "Kubernetes", "PyTorch"],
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
    latency: "Local quantified GGUF run",
    tagline: "Get up and running with large language models locally.",
    description: "Packaged local LLM runtime that runs quantized models (Llama 3, Mistral, Gemma) on laptops and workstations with a single CLI command.",
    whenToUse: [
      "Local offline LLM development and testing without incurring API costs.",
      "Private privacy-sensitive workflows."
    ],
    whenNotToUse: [
      "Enterprise cloud deployments serving 10,000 requests/second (use vLLM)."
    ],
    codeSnippet: `# Terminal command:\n# ollama run llama3\nimport requests\nres = requests.post("http://localhost:11434/api/generate", json={"model":"llama3","prompt":"Hi"})`,
    synergies: ["Docker", "Python", "LangChain"],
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
    tagline: "Modern, fast (high-performance), web framework for building APIs with Python.",
    description: "The industry standard for serving machine learning models as production REST APIs, featuring Pydantic validation and automatic OpenAPI docs.",
    whenToUse: [
      "Exposing trained Scikit-Learn, PyTorch, or LLM pipelines as high-performance microservices.",
      "Validating input schemas automatically with Pydantic v2."
    ],
    whenNotToUse: [
      "Complex server-rendered full-stack web UIs (use Django or Next.js)."
    ],
    codeSnippet: `from fastapi import FastAPI\napp = FastAPI()\n@app.post("/predict")\ndef predict(data: dict): return {"churn": 0.12}`,
    synergies: ["Pydantic", "Docker", "Uvicorn"],
    docsUrl: "https://fastapi.tiangolo.com"
  },
  {
    atomicNumber: 90,
    symbol: "Dk",
    name: "Docker",
    category: "mlops-infra",
    group: 4,
    period: 7,
    year: 2013,
    creator: "Solomon Hykes",
    latency: "Isolated Linux container",
    tagline: "Accelerate how you build, share, and run modern applications.",
    description: "Packages code, CUDA drivers, Python runtimes, and dependencies into portable, isolated containers, eliminating 'it worked on my machine'.",
    whenToUse: [
      "Packaging ML models and APIs for reproducible deployment across cloud environments.",
      "Running multi-service dev stacks with Docker Compose."
    ],
    whenNotToUse: [
      "Lightweight interactive exploration that doesn't leave a local laptop."
    ],
    codeSnippet: `FROM python:3.11-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\nCMD ["uvicorn", "src.app:app", "--host", "0.0.0.0"]`,
    synergies: ["Kubernetes", "FastAPI"],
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
    latency: "Auto-scaling distributed orchestrator",
    tagline: "Automated container deployment, scaling, and management.",
    description: "The container orchestration standard powering enterprise cloud ML: auto-scaling GPU inference pods, zero-downtime rolling updates, and self-healing.",
    whenToUse: [
      "Orchestrating hundreds of microservice replicas with auto-scaling.",
      "Enterprise production workloads across AWS, GCP, or Azure."
    ],
    whenNotToUse: [
      "Small personal hobby apps running on a single small VPS."
    ],
    codeSnippet: `apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: churn-model-api\nspec:\n  replicas: 3`,
    synergies: ["Docker", "Kubeflow", "Triton"],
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
    latency: "Artifact metadata registry",
    tagline: "An open source platform for the machine learning lifecycle.",
    description: "Standard for experiment tracking, model registry, artifact versioning, and deployment packaging across teams.",
    whenToUse: [
      "Logging hyperparameters, metrics, and ROC curves across model runs.",
      "Managing model lifecycle stages (Staging -> Production -> Retired)."
    ],
    whenNotToUse: [
      "Real-time data stream processing."
    ],
    codeSnippet: `import mlflow\nwith mlflow.start_run():\n    mlflow.log_param("lr", 0.05)\n    mlflow.log_metric("roc_auc", 0.89)\n    mlflow.sklearn.log_model(model, "churn_model")`,
    synergies: ["Scikit-Learn", "FastAPI", "Docker"],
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
    latency: "Kubernetes-native pipeline DAG",
    tagline: "The Machine Learning Toolkit for Kubernetes.",
    description: "Dedicated platform for making deployments of machine learning workflows on Kubernetes simple, portable, and scalable.",
    whenToUse: [
      "Building reproducible multi-step pipeline DAGs on top of Kubernetes clusters."
    ],
    whenNotToUse: [
      "Small teams without dedicated DevOps/K8s infrastructure engineers."
    ],
    codeSnippet: `@dsl.pipeline(name="churn-training-pipeline")\ndef pipeline():\n    train_step = train_op()`,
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
    latency: "Live streaming metric dashboard",
    tagline: "The AI developer platform to build models faster.",
    description: "Industry-favorite platform for deep learning experiment tracking, hyperparameter sweeps, model evaluation, and dataset versioning.",
    whenToUse: [
      "Live monitoring of loss curves during PyTorch and LLM training runs.",
      "Collaborative research teams comparing visual artifact dashboards."
    ],
    whenNotToUse: [
      "Strict zero-network air-gapped systems without an on-prem license."
    ],
    codeSnippet: `import wandb\nwandb.init(project="churn-ltv")\nwandb.log({"accuracy": 0.92, "loss": 0.21})`,
    synergies: ["PyTorch", "HuggingFace"],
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
    latency: "Git-based pointer versioning",
    tagline: "Data Version Control for Machine Learning Projects.",
    description: "Git for Data. Versions huge datasets and model binary weights alongside code commits using S3, GCS, or Azure blob pointers.",
    whenToUse: [
      "Versioning gigabyte/terabyte datasets and ML weights without bloating Git repositories.",
      "Reproducing exact dataset snapshots used to train historic models."
    ],
    whenNotToUse: [
      "Small CSV files under 10MB that Git can easily manage."
    ],
    codeSnippet: `# Terminal command:\n# dvc add data/raw/telemetry.csv\n# git add data/raw/telemetry.csv.dvc .gitignore`,
    synergies: ["Git", "MLflow"],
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
    latency: "Distributed task/actor execution",
    tagline: "An open-source unified compute framework that makes it easy to scale AI workloads.",
    description: "Powers distributed machine learning compute: Ray Train (distributed PyTorch), Ray Tune (distributed HPO), and Ray Serve (scalable model serving).",
    whenToUse: [
      "Scaling Python workloads across clusters of multi-GPU machines seamlessly.",
      "High-throughput multi-model inference routing."
    ],
    whenNotToUse: [
      "Simple single-machine Python scripts where multiprocessing suffices."
    ],
    codeSnippet: `import ray\nray.init()\n@ray.remote\ndef parallel_train(split): return train(split)`,
    synergies: ["PyTorch", "vLLM", "FastAPI"],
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
    latency: "Reactive Python web dashboard",
    tagline: "A faster way to build and share data apps.",
    description: "Turns data scripts into shareable web applications in minutes, completely written in Python without requiring HTML, CSS, or JavaScript.",
    whenToUse: [
      "Building internal demo dashboards, ML proofs-of-concept, and executive prototypes.",
      "Interactive data exploration for non-technical stakeholders."
    ],
    whenNotToUse: [
      "High-concurrency customer-facing production SaaS frontends."
    ],
    codeSnippet: `import streamlit as st\nst.title("Customer Churn Scoring")\nprob = st.slider("Select threshold", 0.0, 1.0, 0.35)\nst.write(f"Active threshold: {prob}")`,
    synergies: ["Pandas", "Scikit-Learn"],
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
    tagline: "NVIDIA Triton Inference Server for multi-framework high-scale serving.",
    description: "Open-source inference serving software that streamlines AI inferencing across multiple frameworks (TensorRT, PyTorch, ONNX) with dynamic batching.",
    whenToUse: [
      "Enterprise production inference serving thousands of concurrent requests across GPU clusters.",
      "Ensemble pipelines chaining preprocessing with multiple neural models."
    ],
    whenNotToUse: [
      "Lightweight CPU-only hobby microservices (FastAPI is much simpler)."
    ],
    codeSnippet: `# Configured via config.pbtxt\n# Handles dynamic batching and GPU memory pinning natively.`,
    synergies: ["TensorRT", "ONNX", "Kubernetes"],
    docsUrl: "https://developer.nvidia.com/triton-inference-server"
  }
];
