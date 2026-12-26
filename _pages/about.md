---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

I am currently a PhD student in the Department of Computing at The Hong Kong Polytechnic University (PolyU), supervised by [Prof. Lei Zhang](https://www4.comp.polyu.edu.hk/~cslzhang/). Previously, I received my B.Eng. from Harbin Institute of Technology and my M.Sc. from Peking University.

### Research Interests
- **Low-level computer vision**. A major challenge in super-resolution is the uncontrollable artifacts stemming from its intrinsically ill-posed nature. I am particularly interested in how to exploit ***multi-frame information*** to generate higher-quality and controllable outputs from degraded inputs.  
- **Computational Imaging**.I view imaging as a transformation from natural, continuous signals to discrete digital measurements. My focus is on ***how we sample the continuous world*** so that the resulting discrete data still permits faithful reconstruction of the underlying scene. Rethinking the sensing stage in this way can fundamentally reshape downstream processing pipelines such as super-resolution.


# 🔥 News
- *2026-12* — We release **[VOVR](https://arxiv.org/abs/2612.37737)**, a vision-only video restoration model trained from scratch without text or pretrained T2I/T2V backbones. [Code](https://github.com/PolyU-VCLab/VOVR) / [Project Page](https://yjsunnn.github.io/VOVR-project/)
- *2025-10* — Our paper **DLoRAL** has been accepted by **NeurIPS 2025**! 🎉
- *2025-09* — I will join **VCLab** at PolyU and work alongside many outstanding PhD students 🎉.

# 📝 Publications 

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Resource</div><img src='images/Awesome.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Awesome Diffusion Models for Video Super-Resolution](https://github.com/yjsunnn/Awesome-video-super-resolution-diffusion)

**Yujing Sun**

[🔗 **Github**](https://github.com/yjsunnn/Awesome-video-super-resolution-diffusion) [💡 **Zhihu**](https://zhuanlan.zhihu.com/p/1959430260706744130)

- A curated list of resources for Video Super-Resolution (VSR) using Diffusion Models, including methods, and datasets.
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">arXiv 2026</div><img src='VOVR-project/media/poster.jpg' alt="VOVR video restoration comparisons" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[VOVR: Effective Vision-Only Video Restoration](https://arxiv.org/abs/2612.37737)

**Yujing Sun**<sup>*</sup>, Rongyuan Wu<sup>*</sup>, Lingchen Sun, Shuaizheng Liu, Zhengqiang Zhang, Lei Zhang  
<sup>*</sup> Equal contribution

[🔗 **Github**](https://github.com/PolyU-VCLab/VOVR) [🌐 **Project Page**](https://yjsunnn.github.io/VOVR-project/) [🤗 **Weights**](https://huggingface.co/VCLab-PolyU/VOVR) [💡 **Zhihu**](https://zhuanlan.zhihu.com/p/2119105361252709642)

- Train a vision-only video restoration model from scratch, without text conditioning or pretrained T2I/T2V diffusion backbones.
- Use a bidirectional video autoencoder and visual priors from the input video for one-step restoration.
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">NIPS2025</div><img src='images/DLoRAL_pipeline.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[One-Step Diffusion for Detail-Rich and Temporally Consistent Video Super-Resolution](https://arxiv.org/abs/2506.15591)

**Yujing Sun**<sup>*</sup>, Lingchen Sun<sup>*</sup>, Shuaizheng Liu, Rongyuan Wu, Zhengqiang Zhang, Lei Zhang  
<sup>*</sup> Equal contribution

[🔗 **Github**](https://github.com/yjsunnn/DLoRAL) [💡 **Zhihu**](https://zhuanlan.zhihu.com/p/1959430260706744130)
- Propose a Dual LoRA Learning (DLoRAL) paradigm for Real-VSR.
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICCV 2023</div><img src='images/realbsr_eg.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Towards Real-World Burst Image Super-Resolution: Benchmark and Method](https://openaccess.thecvf.com/content/ICCV2023/papers/Wei_Towards_Real-World_Burst_Image_Super-Resolution_Benchmark_and_Method_ICCV_2023_paper.pdf)

Pengxu Wei, **Yujing Sun**, Xingbei Guo, Chang Liu, Guanbin Li, Jie Chen, Xiangyang Ji, Liang Lin

[🔗 **Github**](https://github.com/yjsunnn/FBANet) [💡 **Zhihu**](https://zhuanlan.zhihu.com/p/663561967)
- Establish a Real-world Burst SuperResolution benchmark, *i.e*., RealBSR
- Propose a Federated Burst Affinity network to address real-world burst image super-resolution.
</div>
</div>

# 🏆 Honors and Awards
- National scholarship at Harbin Institute of Technology. 

# 📖 Educations
- *2021.09 - 2024.06*, Peking University, School of Electronic and Computer Engineering 
- *2017.09 - 2021.06*, Harbin Institute of Technology, School of Computer Science and Technology. 

# 🏃‍♀️ Internships
- *2025.01 - 2025.09*, OPPO, China.
