---
title: "Efficient Hyperparameter Optimization for Image Classification Leveraging Stochastic Best-Improvement Strategy and Progressive Halving"
permalink: /publication/cnn-hpo
venue: Procedia Computer Science 292, 4321–4330 (KES 2026)
date: 2026-10-01
authors: [Kamel Brouthen, Ibrahim Aboud, Abdelaziz Akeb, Mouaadh Baghdadi, Imededdine Mokrane, Abderraouf Seghairi, Fatima Benbouzid-Si Tayeb, Malika Bessedik]
paperurl: https://www.researchgate.net/publication/417355971_Efficient_Hyperparameter_Optimization_for_Image_Classification_Leveraging_Stochastic_Best-Improvement_Strategy_and_Progressive_Halving
code: https://github.com/BrouthenKamel/Local-Search-HPO-in-CNNs
doi: 10.1016/j.procs.2026.10.002
citation: "Brouthen, K., Aboud, I., Akeb, A., Baghdadi, M., Mokrane, I., Seghairi, A., Benbouzid-Si Tayeb, F., & Bessedik, M. (2026). Efficient Hyperparameter Optimization for Image Classification Leveraging Stochastic Best-Improvement Strategy and Progressive Halving. Procedia Computer Science, 292, 4321–4330. https://doi.org/10.1016/j.procs.2026.10.002"
---
Hyperparameter Optimization (HPO) is essential for enhancing Convolutional Neural Network (CNN) performance, yet often computationally demanding. This paper explores a lightweight HPO approach that combines Stochastic Best Improvement (SBI), a local search strategy that samples from a neighborhood of parameters, with Progressive Halving, a resource-aware evaluation method commonly used in Hyperband. To balance performance and efficiency, we integrate transfer learning by structuring the CNN as sequential blocks; retaining pretrained weights in early blocks and applying HPO selectively to later ones. Using MobileNetV3 Small as a seed model, our proof-of-concept demonstrates accuracy improvements within limited search iterations. Notably, an emergent trend of reduced model size was observed when bounding neighborhood configurations by parameter count, leading to more efficient models with improved accuracy. These findings suggest a practical pathway toward efficient, flexible CNN optimization under constrained resources.
