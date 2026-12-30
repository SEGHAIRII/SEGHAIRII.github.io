---
title: "Quantization and Sparsity in State Space Models for Efficient Edge Deployment"
permalink: /publication/masters-thesis
thesis: true
venue: Master's thesis, École Nationale Supérieure d'Informatique (ESI), Algiers
date: 2026-06-23
supervisors: Younes Bouhadjar (Forschungszentrum Jülich) and Amine Kechid (ESI)
paperurl: https://www.researchgate.net/publication/409965202_Quantization_and_Sparsity_in_State_Space_Models_for_Efficient_Edge_Deployment
citation: "Seghairi, A. (2026). Quantization and Sparsity in State Space Models for Efficient Edge Deployment [Master's thesis, École Nationale Supérieure d'Informatique]."
---
Sequence modeling is central to many deep learning tasks, yet processing long sequences remains computationally expensive, with the powerful attention-based models incurring costs that grow quadratically with sequence length. State Space Models have emerged as an efficient alternative, offering more favorable scaling. Despite this advantage, deploying SSMs at the edge remains challenging due to strict energy, memory, and latency constraints. Neuromorphic hardware provides a promising platform for resource-constrained inference, but using it effectively requires models built around event-driven computation. This work introduces Delta-SSM, a novel state space model architecture that integrates spiking mechanisms into the Mamba-2 framework. By exploiting temporal redundancy in input signals, Delta-SSM significantly reduces computational cost and enables event-based computation, performing updates only when changes in activations are sufficiently large. This is enabled by a custom spiking neuron that allows exact fully parallel computation in spiking SSMs for the first time. We evaluate Delta-SSM on a range of audio and language tasks, showing that it achieves approximately 40% of the original computational cost with only minimal performance degradation.
