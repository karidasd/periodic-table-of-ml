<div align="center">

# The Periodic Table of Machine Learning & MLOps

![Periodic Table of ML Preview](assets/periodic_table_preview.svg)

[![Live Demo](https://img.shields.io/badge/Live%20App-GitHub%20Pages-00d084?style=for-the-badge&logo=github)](https://karidasd.github.io/periodic-table-of-ml/)
[![Deploy Status](https://github.com/karidasd/periodic-table-of-ml/actions/workflows/deploy.yml/badge.svg)](https://github.com/karidasd/periodic-table-of-ml/actions/workflows/deploy.yml)
[![Elements](https://img.shields.io/badge/Elements-59%20Curated%20Tools-38bdf8.svg)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**An interactive, production-oriented visual encyclopedia of the modern AI, Data Engineering, and MLOps stack structured as Mendeleev's Periodic System.**

</div>

---

## 🚀 Interactive Features That Make It Stand Out

1. **🧪 Production Architecture Molecules (One-Click Blueprints):**
   Just as chemical elements form molecules, ML tools combine into battle-tested architectures. Click any blueprint to illuminate its exact elements on the Periodic Table and copy its `requirements.txt`:
   - `Py·Db·Sk·Lg·Sh·Fa·Dc` — **Production Tabular ML Stack** (Churn, Fraud, Forecasting)
   - `Py·Gm·Lx·Qd·Fa·Dc·K8` — **Enterprise Multimodal RAG**
   - `Py·Ol·L3·Ch·Lc·St` — **Air-Gapped Local AI Lab**
   - `Py·Pt·Hf·Wb·Ry·Vl·K8` — **Distributed Deep Learning & LLM Serving**
   - `Py·Pl·Xg·Ev·Gx·Fl·Mf` — **Auditable & Drift-Proof MLOps**
2. **🛠️ Custom Stack Builder:** Toggle Stack Builder mode, click any elements on the table to synthesize your own custom molecular formula, and export a ready-to-use `requirements.txt` in one click.
3. **⚖️ Side-by-Side Comparison Lab:** Compare any two frameworks directly (e.g., *DuckDB vs Polars*, *XGBoost vs LightGBM*, *Gemini vs Claude*, *Qdrant vs pgvector*) across latency profiles, trade-offs, and code snippets.
4. **💻 Deep-Dive Cheat Sheets & Clickable Synergies:** Every element includes optimal use cases, anti-patterns, difficulty level, copyable production code, and clickable synergy links to jump across complementary tools.
5. **🎓 Student Flashcard Quiz Mode:** Interactive study mode with live score and streak tracking (`🔥`).
6. **⌨️ Power-User Shortcuts:** Press `⌘K` / `Ctrl+K` or `/` for instant search across symbols, names, and categories; `Esc` to close modals.

---

## 🔬 Periodic Structure & Element Groups (59 Unique Elements)

| Group / Series | Chemical Analog | Elements |
|---|---|---|
| **Data Foundation & Storage** | Alkali Metals & Data Streams | Python (`Py`), Pandas (`Pd`), DuckDB (`Db`), Polars (`Pl`), PyArrow (`Pa`), dbt (`Dt`), Kafka (`Ka`), Apache Spark (`Sp`) |
| **Classical ML & Ensembles** | Alkaline Earth | Scikit-Learn (`Sk`), XGBoost (`Xg`), LightGBM (`Lg`), CatBoost (`Cb`), Statsmodels (`Sm`) |
| **Feature Engineering & Math** | Catalytic Elements | NumPy (`Np`), SciPy (`Sc`), Imbalanced-learn (`Im`), Optuna (`Op`) |
| **Deep Learning & Compilers** | Transition Metals | PyTorch (`Pt`), JAX (`Jx`), TensorFlow (`Tf`), Keras (`Ks`), Lightning (`Lt`), OpenCV (`Cv`), ONNX (`On`), TensorRT (`Tr`) |
| **Vector Databases & Search** | Magnetic Series | ChromaDB (`Ch`), Pinecone (`Pn`), Weaviate (`Wv`), Qdrant (`Qd`), Milvus (`Mv`), FAISS (`Fs`), pgvector (`Pg`) |
| **XAI, Governance & Safety** | Noble Gases (Group 18) | SHAP (`Sh`), LIME (`Lm`), Evidently AI (`Ev`), Fairlearn (`Fl`), Great Expectations (`Gx`), Guardrails AI (`Gr`) |
| **LLMs & Generative AI** | Lanthanide Series (57–66) | Gemini (`Gm`), Claude (`Cl`), GPT-4o (`Gp`), Llama 3 (`L3`), Mistral (`Ms`), HuggingFace (`Hf`), LangChain (`Lc`), LlamaIndex (`Lx`), vLLM (`Vl`), Ollama (`Ol`) |
| **MLOps & Infrastructure** | Actinide Series (89–98) | FastAPI (`Fa`), Docker (`Dc`), Kubernetes (`K8`), MLflow (`Mf`), Kubeflow (`Kf`), Weights & Biases (`Wb`), DVC (`Dv`), Ray (`Ry`), Streamlit (`St`), Triton Server (`Ts`), Airflow (`Af`) |

---

## ⚡ Running Locally

Zero build step required — uses native ES Modules and Tailwind CSS:

```bash
git clone https://github.com/karidasd/periodic-table-of-ml.git
cd periodic-table-of-ml

# Run via Python
python -m http.server 8080

# Or via Node.js
npx serve .
```
Visit `http://localhost:8080`.

---

## 🤝 Companion Curriculum Repository

Explore the hands-on production case study implementing the `Py·Db·Sk·Lg·Sh·Fa·Dc` molecule end-to-end:  
👉 **[applied-ds-ml-curriculum](https://github.com/karidasd/applied-ds-ml-curriculum)** — Customer Churn & Lifetime Value Prediction with DuckDB, SHAP, Data Drift, Docker & FastAPI.

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for details.
