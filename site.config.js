window.siteConfig = {
  meta: {
    title: "Ding Ding",
    description: "Ding Ding is a PhD student at HKUST working on generative models and diffusion language models."
  },

  profile: {
    name: "Ding Ding",
    role: "PhD Student",
    affiliation: "The Hong Kong University of Science and Technology",
    department: "Department of Mathematics",
    location: "Hong Kong SAR",
    email: "ddingab@connect.ust.hk",
    github: "",
    scholar: "https://scholar.google.com/citations?hl=en&user=lpwzbQYAAAAJ&view_op=list_works",
    linkedin: "https://www.linkedin.com/in/ding-ding-244b32324/",
    cv: "",
    photo: "./assets/tree.jpg",
    summary: [
      "My research interests lie in generative models, especially diffusion language models."
    ]
  },

  education: [
    {
      school: "The Hong Kong University of Science and Technology",
      degree: "PhD in Mathematics",
      date: "2024 - Present"
    },
    {
      school: "University of Science and Technology of China",
      degree: "B.Sc., School of the Gifted Young",
      date: "2020 - 2024"
    }
  ],

  publications: [
    {
      badge: "ICLR",
      year: "2027",
      title: "Non-Markovian Uniform-State Diffusion Language Models",
      authors: "Kaibo Wang, Ding Ding, Zijin Feng, Han Shi, Haoli Bai, Jiacheng Sun, Yang Xiang",
      venue: "In the International Conference on Learning Representations, 2027.",
      note: "Accepted at ICLR 2027",
      abstract: "Uniform discrete diffusion language models (UDLMs) are typically built on a fixed Markov coupling between noise levels, which jointly determines their reverse dynamics, training objective, sampling behavior, and likelihood evaluation. We introduce NoMUD, a family of non-Markovian UDLMs that makes this coupling explicitly designable through two degrees of freedom while preserving the same marginals. Despite inducing different transition dynamics, all feasible couplings share the same optimal predictor, allowing the coupling to be adapted during inference. We exploit this freedom in three settings: optimizing the coupling tightens the negative evidence lower bound for likelihood evaluation; confidence-aware coupling enables adaptive retention, correction, and exploration during sampling; and a learnable coupling improves the flexibility of few-step distillation. Together, these results demonstrate that explicitly designing the coupling provides a simple and effective way to enhance the flexibility of UDLMs and unlock their broader potential.",
      links: [
        { label: "PDF", href: "https://openreview.net/pdf?id=USbMFtr7jD" }
      ]
    },
    {
      badge: "NeurIPS",
      year: "2026",
      title: "Can LLMs Reliably Grade Olympiad Proofs? A Controlled Study of Mathematical Verification with LLMs",
      authors: "Azim Ospanov, Zijin Feng, Ding Ding, Chengwu Liu, Haoli Bai, Jiacheng Sun, Lifeng Shang, Farzan Farnia",
      venue: "In the Conference on Neural Information Processing Systems, 2026.",
      note: "Accepted at NeurIPS 2026 (Poster)",
      abstract: "Large Language Models (LLMs) have made remarkable progress on solving competition-level mathematics, yet their ability to verify natural-language mathematical proofs remains relatively underexplored. This gap is especially pronounced for Olympiad-level proofs, which require meticulous assessment of each claim in a long reasoning chain. Current proof verification thus primarily relies on expert inspection, which is costly to scale. In this paper, we present a systematic study of LLM-based verification in this setting. Specifically, we introduce a human-curated dataset of USAMO 2025 candidate solutions with expert grading, and conduct a broad evaluation of existing LLM verifiers across frontier models. We also propose TROJAN, an iterative self-critique pipeline for generating high-fidelity adversarial proofs at scale. Our comprehensive evaluation covers 20 models spanning seven metrics, two prompt styles, three inference methods, and three prompt templates, showing that state-of-the-art models still leave considerable room for improvement. To narrow this gap, we propose MABGrader, a Multi-Armed Bandit framework that reframes grading as arm selection over the discrete score space. MABGrader outperforms the SOTA ProofGrader by 26.4% in Quadratic Weighted Kappa and reduces grading error by 14%. Code and dataset are available at https://github.com/aziksh-ospanov/TROJAN.",
      links: [
        { label: "PDF", href: "https://arxiv.org/pdf/2610.36767" },
        { label: "Code", href: "https://github.com/aziksh-ospanov/TROJAN" }
      ]
    },
    {
      badge: "EMNLP",
      year: "2026",
      title: "Less Uniform Discrete Diffusion is More Powerful and Scalable",
      authors: "Kaibo Wang*, Ding Ding*, Fangyu Ding, Zijin Feng, Han Shi, Haoli Bai, Jiacheng Sun, Yang Xiang",
      venue: "In the Conference on Empirical Methods in Natural Language Processing, 2026.",
      note: "Accepted at EMNLP 2026 Main Conference",
      abstract: "Although uniform diffusion language models (UDLMs) represent a promising diffusion paradigm, scaling them remains challenging. We identify the core obstacle as an over-uniform training objective and condition-target confusion during sampling. To address these, we propose Less Uniform Diffusion (LUDI), a novel UDLM framework. Specifically, we (i) introduce a less uniform loss that directs each reverse transition toward the clean token, and (ii) equip the model with per-token time embeddings that supply token-level corruption hints, enabling confidence-based few-step sampling. Experiments across scales show that LUDI yields cleaner supervision and improves few-step generation. We further continue-train a 7B autoregressive model into LUDI-7B, resulting in a UDLM capable of complex reasoning. It achieves a 3-token-per-step speedup over AR decoding and competitive performance compared with masked diffusion baselines, revealing that the full potential of UDLMs for complex generation remains to be unlocked.",
      links: [
        { label: "PDF", href: "https://arxiv.org/pdf/2609.35817" }
      ]
    },
    {
      badge: "ICML",
      year: "2026",
      title: "Stabilizing Reinforcement Learning for Diffusion Language Models",
      authors: "Jianyuan Zhong*, Kaibo Wang*, Ding Ding*, Zijin Feng, Haoli Bai, Yang Xiang, Jiacheng Sun, Qiang Xu",
      venue: "In the International Conference on Machine Learning, 2026.",
      note: "Accepted at ICML 2026",
      abstract: "Group Relative Policy Optimization (GRPO) is highly effective for post-training autoregressive (AR) language models, yet its direct application to diffusion large language models (dLLMs) often triggers reward collapse. We identify two sources of incompatibility. First, GRPO relies on importance ratios defined by sequence probabilities, which are intractable in dLLMs and must be estimated (e.g., via ELBO-based or mean-field likelihood proxies), yielding inherently noisy ratios. Second, standard GRPO's formulation is not designed for estimated ratios: its conditional clipping can be anomalously bypassed by model-agnostic estimation noise, producing gradient spikes, while its fixed group-size normalization amplifies gradient-magnitude fluctuations under high-variance ratio estimates. We show these effects form a self-reinforcing instability loop that drives policy drift and further increases ratio variance. To break this loop, we propose StableDRL, a reformulation of GRPO tailored for dLLMs that uses (i) unconditional clipping to suppress outlier-induced spikes and (ii) self-normalization to constrain updates within the convex hull of per-sample gradients. We further extend StableDRL to block-wise diffusion models via a staircase attention mechanism.",
      links: [
        { label: "PDF", href: "https://arxiv.org/pdf/2603.06743" },
        { label: "Code", href: "https://github.com/JianyuanZhong/StableDRL" }
      ]
    },
    {
      badge: "ICLR",
      year: "2026",
      title: "Beyond Masks: Efficient, Flexible Diffusion Language Models via Deletion-Insertion Processes",
      authors: "Fangyu Ding*, Ding Ding*, Sijin Chen*, Kaibo Wang, Peng Xu, Zijin Feng, Haoli Bai, Kai Han, Youliang Yan, Binhang Yuan, Jiacheng Sun",
      venue: "In the International Conference on Learning Representations, 2026.",
      note: "Accepted at ICLR 2026",
      abstract: "While Masked Diffusion Language Models (MDLMs) relying on token masking and unmasking have shown promise in language modeling, their computational efficiency and generation flexibility remain constrained by the masking paradigm. In this paper, we propose Deletion-Insertion Diffusion language models (DID) that rigorously formulate token deletion and insertion as discrete diffusion processes, replacing the masking and unmasking processes in current MDLMs. DID improves training and inference efficiency by eliminating two major sources of computational overhead in MDLMs: the computations on non-informative 1) <MASK> tokens inherent to the paradigm, and 2) <PAD> tokens introduced in variable-length settings. Furthermore, DID offers greater flexibility by: 1) natively supporting variable-length sequences without requiring fixed-length padding, and 2) an intrinsic self-correction mechanism during generation due to insertion that dynamically adjusts token positions. To train DID, we design a score-based approach that assigns scores to token insertion operations and derive appropriate training objectives. The objectives involve subsequence counting problems, which we efficiently solve via a parallelized dynamic programming algorithm. Our experiments across fixed and variable-length settings demonstrate the advantage of DID over baselines of MDLMs and existing insertion-based LMs, in terms of modeling performance, sampling quality, and training/inference speed, without any hyperparameter tuning.",
      links: [
        { label: "PDF", href: "https://arxiv.org/pdf/2603.23507" },
        { label: "Code", href: "https://github.com/FMD-NEXT/DID" }
      ]
    }
  ],

  notes: {
    publicationPrefix: "",
    publications: "(*) denotes equal contribution"
  },

  contact: {
    blurb: "ddingab@connect.ust.hk"
  }
};
