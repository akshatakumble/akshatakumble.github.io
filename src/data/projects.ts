export interface Project {
  title: string
  description: string
  tech: string[]
  github: string
  note?: string
}

export const projects: Project[] = [
  {
    title: 'EfficientEdit',
    description:
      'Training-free video inpainting using Stable Diffusion with attention feature injection. Published research.',
    tech: ['PyTorch', 'Stable Diffusion', 'DDIM', 'OpenCV'],
    github: 'https://github.com/akshatakumble/EfficientEdit',
  },
  {
    title: 'Optimizing MoE Inference',
    description:
      'Benchmarking expert-aware batching & placement strategies across 8 MoE models (6.9B–671B params) on AMD MI300X + NVIDIA. SIEDS 2026.',
    tech: ['vLLM', 'ROCm', 'CUDA', 'Docker', 'Python'],
    github: 'https://github.com/akshatakumble/optimizing-moe-inference',
  },
  {
    title: 'AriesView',
    description:
      'Real estate AI platform with OCR lease extraction, RAG Q&A, legal clause detection, and a Neo4j knowledge graph.',
    tech: ['Next.js 15', 'FastAPI', 'Azure OpenAI', 'Neo4j', 'Weaviate', 'PostgreSQL'],
    github: 'https://github.com/akshatakumble/AriesView',
    note: 'proprietary',
  },
  {
    title: 'Iikshana — Courtroom Accessibility',
    description:
      'On-prem ADA-aligned system for real-time courtroom STT, translation, and TTS with a full MLOps pipeline.',
    tech: ['FastAPI', 'Airflow', 'MLflow', 'DVC', 'Docker', 'Whisper'],
    github: 'https://github.com/akshatakumble/iikshana-courtroom-accessibility',
  },
  {
    title: 'FinFluent',
    description:
      'Multi-agent AI financial advisor covering budget analysis, anomaly detection, stock sentiment, and portfolio insights.',
    tech: ['LangChain', 'Streamlit', 'Ollama', 'scikit-learn', 'Python'],
    github: 'https://github.com/akshatakumble/FinFluent',
  },
  {
    title: 'Prior-Aware Synthetic Data Generation',
    description:
      'Conditional VAE + GAN framework using domain priors to improve synthetic data quality in low-data regimes.',
    tech: ['PyTorch', 'VAE', 'GAN', 'NumPy'],
    github: 'https://github.com/akshatakumble/prior-aware-synthetic-data-generation',
  },
]

export interface Publication {
  title: string
  venue: string
  year: number
  url: string
  tech: string[]
}

export const publications: Publication[] = [
  {
    title: 'An Assistive Device for Alzheimer\'s Patients',
    venue: 'IEEE',
    year: 2023,
    url: 'https://ieeexplore.ieee.org/document/10080787',
    tech: ['TensorFlow', 'OpenCV', 'Signal Processing', 'Sensor Fusion'],
  },
  {
    title: 'Emotion-Based Music Recommendation',
    venue: 'Springer LNNS · ICACCP 2023',
    year: 2023,
    url: 'https://link.springer.com/chapter/10.1007/978-981-99-4284-8_12',
    tech: ['CNN', 'LSTM', 'MFCC', 'Keras'],
  },
]

export interface SkillGroup {
  label: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    skills: ['Python', 'C++', 'Java', 'TypeScript', 'SQL', 'MATLAB'],
  },
  {
    label: 'ML / AI',
    skills: ['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'OpenCV', 'CUDA'],
  },
  {
    label: 'Agentic Frameworks',
    skills: ['LangChain', 'LlamaIndex', 'Hugging Face', 'Groq'],
  },
  {
    label: 'Backend / Frontend',
    skills: ['FastAPI', 'Flask', 'Streamlit', 'React', 'Next.js', 'Node.js'],
  },
  {
    label: 'MLOps & Cloud',
    skills: ['Docker', 'Kubernetes', 'Airflow', 'MLflow', 'DVC', 'GCP', 'Azure'],
  },
  {
    label: 'Databases & Tools',
    skills: ['PostgreSQL', 'Redis', 'Neo4j', 'Weaviate', 'Tableau', 'Power BI'],
  },
]
