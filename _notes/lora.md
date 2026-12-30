---
title: Low-Rank Adaptation (LoRA)
topic: Large Language Models
date: 2026-12-30
description: Fine-tune a large model by training two small matrices per layer and leaving the original weights frozen.
---

## The idea

Full fine-tuning updates every weight in a model. LoRA ([Hu et al., 2021](https://arxiv.org/abs/2106.09685)) freezes the pretrained weights $$W \in \mathbb{R}^{d_{out} \times d_{in}}$$ and learns a low-rank update instead:

$$
W' = W + \frac{\alpha}{r} B A, \qquad B \in \mathbb{R}^{d_{out} \times r}, \; A \in \mathbb{R}^{r \times d_{in}}
$$

The rank $$r$$ is much smaller than either dimension. The constant $$\alpha$$ scales the update.

## What it saves

A full update trains $$d_{out} \cdot d_{in}$$ parameters. LoRA trains $$r \,(d_{out} + d_{in})$$.

For a 768 × 768 layer with $$r = 8$$, that is 12,288 parameters instead of 589,824, or about 2%.

## Initialization

$$A$$ starts random and $$B$$ starts at zero. The product $$BA$$ is therefore zero at step 0, so training begins from exactly the pretrained model.

## In PyTorch

```python
import torch
import torch.nn as nn

class LoRALinear(nn.Module):
    def __init__(self, base: nn.Linear, r: int = 8, alpha: float = 16):
        super().__init__()
        self.base = base
        for p in self.base.parameters():
            p.requires_grad = False

        self.A = nn.Parameter(torch.randn(r, base.in_features) * 0.01)
        self.B = nn.Parameter(torch.zeros(base.out_features, r))
        self.scale = alpha / r

    def forward(self, x):
        return self.base(x) + self.scale * (x @ self.A.T @ self.B.T)
```

## After training

The update can be added into $$W$$ once, so inference costs the same as the original model. Keeping it separate lets several adapters share one base model.
