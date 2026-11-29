# The Periodic Table of Machine Learning & MLOps

An interactive, visual encyclopedia mapping the modern artificial intelligence, data engineering, and MLOps landscape into Mendeleev's periodic system.

[![Deploy to GitHub Pages](https://github.com/karidasd/periodic-table-of-ml/actions/workflows/deploy.yml/badge.svg)](https://github.com/karidasd/periodic-table-of-ml/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-00d084.svg)](https://karidasd.github.io/periodic-table-of-ml/)

---

## 🔬 Periodic Structure & Element Groups

The table organizes 50+ foundational tools into 8 functional elemental categories:

| Group / Series | Chemical Analog | Technologies |
|---|---|---|
| **Data Foundation & Storage** | Alkali Metals (Group 1) | Python (`Py`), Pandas (`Pd`), DuckDB (`Dk`), Polars (`Pl`), PyArrow (`Pa`) |
| **Classical ML & Ensembles** | Alkaline Earth (Group 2) | Scikit-Learn (`Sk`), XGBoost (`Xg`), LightGBM (`Lg`), CatBoost (`Cb`) |
| **Feature Engineering & Math** | Catalytic Elements (Group 3-13) | NumPy (`Np`), SciPy (`Sc`), Optuna (`Op`) |
| **Deep Learning & Compilers** | Transition Metals (Groups 4-7) | PyTorch (`Pt`), JAX (`Jx`), TensorFlow (`Tf`), Keras (`Ks`), ONNX (`On`), TensorRT (`Tr`) |
| **Vector Databases & Search** | Magnetic Series (Groups 12-14) | ChromaDB (`Ch`), Pinecone (`Pn`), Qdrant (`Qd`), FAISS (`Fa`) |
| **XAI, Governance & Safety** | Noble Gases (Group 18) | SHAP (`Sh`), LIME (`Lm`), Evidently AI (`Ev`), Fairlearn (`Fl`), Great Expectations (`Gx`) |
| **LLMs & Generative AI** | Lanthanide Series | Gemini (`Gm`), Claude (`Cl`), GPT-4o (`Gp`), Llama 3 (`Lm`), Mistral (`Ms`), HuggingFace (`Hf`), LangChain (`Lc`), LlamaIndex (`Li`), vLLM (`Vl`), Ollama (`Ol`) |
| **MLOps & Infrastructure** | Actinide Series | FastAPI (`Fa`), Docker (`Dk`), Kubernetes (`K8`), MLflow (`Mf`), Kubeflow (`Kf`), W&B (`Wb`), DVC (`Dv`), Ray (`Ry`), Streamlit (`St`), Triton (`Ts`) |

---

## ✨ Key Features

1. **Interactive 18-Column Grid:** Built with standard CSS Grid reflecting true periodic table coordinates.
2. **Deep-Dive Drawer:** Clicking any element reveals:
   - Chemical Symbol, Atomic Number, Release Year, Author/Org.
   - Concise summary & "When to Use vs When NOT to Use" guidelines.
   - Copyable production code recipes.
   - Execution latency metrics (e.g. Zero-Copy Vectorized, Sub-10ms ASGI).
   - Ecosystem synergies & official documentation links.
3. **Real-time Filter & Search:** Filter by category chips or instant search by symbol, framework, or keywords.
4. **Interactive Flashcard Quiz:** Built-in study mode challenging students to identify tools from architectural descriptions.
5. **Zero-Build Architecture:** Runs natively in any browser with zero compilation dependencies, and deploys directly to GitHub Pages.

---

## 🚀 Running Locally

Because the project uses standard ECMAScript modules and Tailwind CDN, you can run it with any static server:

```bash
# Clone the repository
git clone https://github.com/karidasd/periodic-table-of-ml.git
cd periodic-table-of-ml

# Start a local preview server with Python:
python -m http.server 8080

# Or with Node.js:
npx serve .
```

Open `http://localhost:8080` in your web browser.

---

## 🌐 Deploying to GitHub Pages

The repository includes a ready-to-use GitHub Actions workflow (`.github/workflows/deploy.yml`):
1. In your GitHub repository settings, go to **Pages**.
2. Under **Build and deployment > Source**, select **GitHub Actions**.
3. Every push to the `main` branch automatically builds and publishes the live site at:  
   `https://<your-username>.github.io/periodic-table-of-ml/`

---

## 🤝 Companion Repository

Designed as an architectural companion to:  
👉 **[applied-ds-ml-curriculum](https://github.com/karidasd/applied-ds-ml-curriculum)** — Production-grade Customer Churn & Lifetime Value Machine Learning curriculum.

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more details.
