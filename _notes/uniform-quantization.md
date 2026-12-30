---
title: Uniform Quantization
topic: Efficient Deep Learning
date: 2026-12-30
description: How real-valued weights become small integers, and how much error that adds.
---

## From floats to integers

Uniform quantization maps a real value $$x$$ to an integer using a scale $$s$$ and a zero point $$z$$:

$$
q = \mathrm{clamp}\!\left(\mathrm{round}\!\left(\frac{x}{s}\right) + z,\; q_{min},\; q_{max}\right), \qquad \hat{x} = s\,(q - z)
$$

## Choosing the scale

**Symmetric** quantization sets $$z = 0$$. With $$b$$ bits:

$$
s = \frac{\max |x|}{2^{b-1} - 1}
$$

It suits weights, which tend to be centred on zero. **Asymmetric** quantization uses a nonzero $$z$$ and suits skewed values, such as activations after a ReLU.

## How large is the error?

Without clipping, rounding moves a value by at most $$s/2$$. If the error is roughly uniform over that interval, its variance is

$$
\mathbb{E}\left[(x - \hat{x})^2\right] \approx \frac{s^2}{12}
$$

Each extra bit halves $$s$$, which cuts the error variance by a factor of four, or about 6 dB.

## One scale is often not enough

A single outlier stretches $$s$$ for the whole tensor. Using one scale per output channel keeps the damage local:

```python
import numpy as np

def quantize(w, bits=8, per_channel=True):
    qmax = 2 ** (bits - 1) - 1
    axis = 1 if per_channel else None
    s = np.abs(w).max(axis=axis, keepdims=True) / qmax
    q = np.clip(np.round(w / s), -qmax, qmax).astype(np.int8)
    return q, s

w = np.random.randn(256, 256)
w[0] *= 50  # one channel with large weights

for per_channel in (False, True):
    q, s = quantize(w, per_channel=per_channel)
    error = np.mean((w[1:] - (q * s)[1:]) ** 2)
    print(per_channel, error)
```

## Training through rounding

The gradient of rounding is zero almost everywhere. Quantization-aware training uses the straight-through estimator: round in the forward pass, then treat rounding as the identity in the backward pass.
