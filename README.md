<div align="center">

# The Periodic Table of Machine Learning & MLOps (v3.0)

![Periodic Table of ML Preview](assets/periodic_table_preview.svg)

[![Live Demo](https://img.shields.io/badge/Live%20App-GitHub%20Pages-00d084?style=for-the-badge&logo=github)](https://karidasd.github.io/periodic-table-of-ml/)
[![Validate & Deploy](https://github.com/karidasd/periodic-table-of-ml/actions/workflows/deploy.yml/badge.svg)](https://github.com/karidasd/periodic-table-of-ml/actions/workflows/deploy.yml)
[![Elements](https://img.shields.io/badge/Elements-59%20Curated%20Tools-38bdf8.svg)](#)
[![Bilingual](https://img.shields.io/badge/Language-EN%20%7C%20%CE%95%CE%9B-a855f7.svg)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**An interactive visual encyclopedia, career roadmap tracker, architecture synthesizer, and project scaffolder for modern AI, Data Science, and MLOps.**

</div>

---

## 🚀 Key Interactive Features (v3.0)

1. **🧭 Career Roadmaps & Personal Skill Tracker (`localStorage`):**
   Select a career track (*Applied Data Scientist*, *MLOps Engineer*, *AI & LLM Engineer*, *Data & Analytics Engineer*) to illuminate elements in **numbered learning order (`1 → 2 → 3`)**. Mark elements as **Mastered ✓** inside any modal to track your live career readiness percentage!
2. **⚡ ML Project Scaffolder (`requirements.txt` + `Dockerfile` + CLI):**
   From any Production Blueprint, Career Roadmap, or Custom Stack, click **Export Scaffold** to auto-generate:
   - `requirements.txt` with pinned versions
   - Smart `Dockerfile` (auto-detects GPU frameworks like PyTorch/vLLM/TensorRT for CUDA base images, and exposes port `8000` for FastAPI or `8501` for Streamlit)
   - Copy-paste `pip install` one-liner
3. **🧪 Production Architecture Molecules:**
   One-click blueprints lighting up proven stacks on the table:
   - `Py·Db·Sk·Lg·Sh·Fa·Dc` — **Production Tabular ML Stack**
   - `Py·Gm·Lx·Qd·Fa·Dc·K8` — **Enterprise Multimodal RAG**
   - `Py·Ol·L3·Ch·Lc·St` — **Air-Gapped Local AI Lab**
   - `Py·Pt·Hf·Wb·Ry·Vl·K8` — **Distributed Deep Learning & LLM Serving**
   - `Py·Pl·Xg·Ev·Gx·Fl·Mf` — **Auditable & Drift-Proof MLOps**
4. **🔗 Shareable Deep-Links (Ideal for University Slides & eClass):**
   Share direct links to any element, stack, roadmap, or comparison:
   - `?element=Db` (opens DuckDB modal)
   - `?stack=Py,Db,Sk,Lg,Sh,Fa,Dc` (loads custom stack)
   - `?roadmap=mlops-engineer` (highlights MLOps track)
   - `?compare=Db,Pl` (opens DuckDB vs Polars side-by-side)
5. **⚖️ Side-by-Side Comparison Lab & 🎓 Flashcard Quiz:**
   Compare any two tools across latency, trade-offs, and recipes, or test students with the interactive streak-tracking quiz (`🔥`).
6. **☀️ Projector-Friendly Light Mode, 📱 Cards View & 🌐 Bilingual (`EN | ΕΛ`):**
   Designed for both dark-mode coding screens, bright lecture-hall projectors, and mobile smartphones.
7. **🛡️ Automated CI Integrity Tests (`scripts/validate.mjs`):**
   Every push and Pull Request automatically validates unique symbols, zero grid collisions, valid references, and i18n parity before deploying to GitHub Pages.

---

## 🔬 Periodic Structure & Element Groups (59 Unique Elements)

| Group / Series | Chemical Analog | Elements |
|---|---|---|
| **Data Foundation & Storage** | Alkali Metals & Streams | Python (`Py`), Pandas (`Pd`), DuckDB (`Db`), Polars (`Pl`), PyArrow (`Pa`), dbt (`Dt`), Kafka (`Ka`), Apache Spark (`Sp`) |
| **Classical ML & Ensembles** | Alkaline Earth | Scikit-Learn (`Sk`), XGBoost (`Xg`), LightGBM (`Lg`), CatBoost (`Cb`), Statsmodels (`Sm`) |
| **Feature Engineering & Math** | Catalytic Elements | NumPy (`Np`), SciPy (`Sc`), Imbalanced-learn (`Im`), Optuna (`Op`) |
| **Deep Learning & Compilers** | Transition Metals | PyTorch (`Pt`), JAX (`Jx`), TensorFlow (`Tf`), Keras (`Ks`), Lightning (`Lt`), OpenCV (`Cv`), ONNX (`On`), TensorRT (`Tr`) |
| **Vector Databases & Search** | Magnetic Series | ChromaDB (`Ch`), Pinecone (`Pn`), Weaviate (`Wv`), Qdrant (`Qd`), Milvus (`Mv`), FAISS (`Fs`), pgvector (`Pg`) |
| **XAI, Governance & Safety** | Noble Gases (Group 18) | SHAP (`Sh`), LIME (`Lm`), Evidently AI (`Ev`), Fairlearn (`Fl`), Great Expectations (`Gx`), Guardrails AI (`Gr`) |
| **LLMs & Generative AI** | Lanthanide Series (57–66) | Gemini (`Gm`), Claude (`Cl`), GPT-4o (`Gp`), Llama 3 (`L3`), Mistral (`Ms`), HuggingFace (`Hf`), LangChain (`Lc`), LlamaIndex (`Lx`), vLLM (`Vl`), Ollama (`Ol`) |
| **MLOps & Infrastructure** | Actinide Series (89–98) | FastAPI (`Fa`), Docker (`Dc`), Kubernetes (`K8`), MLflow (`Mf`), Kubeflow (`Kf`), Weights & Biases (`Wb`), DVC (`Dv`), Ray (`Ry`), Streamlit (`St`), Triton Server (`Ts`), Airflow (`Af`) |

---

## ⚡ Running & Testing Locally

```bash
git clone https://github.com/karidasd/periodic-table-of-ml.git
cd periodic-table-of-ml

# Run integrity test suite
npm test

# Serve locally
python -m http.server 8080
# or: npx serve .
```

---

## 🤝 Companion Curriculum Repository

Explore the hands-on production case study implementing the `Py·Db·Sk·Lg·Sh·Fa·Dc` molecule end-to-end:  
👉 **[applied-ds-ml-curriculum](https://github.com/karidasd/applied-ds-ml-curriculum)** — Customer Churn & Lifetime Value Prediction with DuckDB, SHAP, Data Drift, Docker & FastAPI.

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for details.
