---
layout: tech_post
title: "Building InnovAI's Engineering Blog: From Paper Reading to Production"
description: How InnovAI members can publish reproducible AI research notes, PyTorch snippets, and system build logs using Markdown.
date: 2026-12-23
author: InnovAI
author_role: College of Engineering, Yonsei University
tags: [Engineering, LLM]
featured: true
---

Welcome to the **InnovAI Tech Blog**—a dedicated space for our members to share deep technical dives, implementation notes, and lessons learned from building AI systems across **LLM**, **Vision**, **Robotics**, and **RL**.

## Why an Engineering Blog?

Weekly seminars are great for surveying papers, while hands-on projects often uncover subtle details that never make it into the main text of a paper—numerical stability quirks, dataloader bottlenecks, or reward shaping heuristics. This space captures those engineering insights in a clean, long-form format.

## How Members Publish an Article

Adding a new post requires only a single Markdown file inside `_techblog/`:

```yaml
---
layout: tech_post
title: "Your Article Title"
description: One-line summary of the problem and key takeaway.
date: 2026-12-23
author: Your Name
author_role: EEE / ME / IE
tags: [Robotics, RL]
featured: false
---
```

Both syntax-highlighted code blocks and LaTeX math are supported out of the box:

```python
import torch
import torch.nn.functional as F

def scaled_dot_product_attention(q: torch.Tensor, k: torch.Tensor, v: torch.Tensor) -> torch.Tensor:
    scale = q.size(-1) ** -0.5
    attn = F.softmax((q @ k.transpose(-2, -1)) * scale, dim=-1)
    return attn @ v
```

For example, the standard attention formulation $\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)V$ renders cleanly inline or in display blocks.

> **Tip for contributors:** Keep posts focused on a concrete technical question, include reproducible snippets or ablations where possible, and link related GitHub repositories.
