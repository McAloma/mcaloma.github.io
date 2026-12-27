---
layout: folio
title: "Curriculum Vitae"
title_zh: "个人简历"
permalink: /cv/
redirect_from:
  - /resume
---

{% assign pled = site.teaching | where: "url", "/teaching/pled-5001/" | first %}

<div class="en" lang="en" markdown="1">

<h2 id="education">{% include pixel-icon.html name="cap" %}Education</h2>

* **2024–present** · [PhD student in Data Science and Analytics]({{ '/experiences/phd-hkust-gz/' | relative_url }}), The Hong Kong University of Science and Technology (Guangzhou)
* **2020–2023** · M.S. in Statistics, Central South University
* **2015–2019** · B.S. in Applied Mathematics, Taiyuan University of Technology

<h2 id="work-experience">{% include pixel-icon.html name="map" %}Work experience</h2>

{% for term in pled.terms -%}
* **{{ term.period }}** · Teaching Assistant, [{{ pled.title }}]({{ pled.url | relative_url }}#{{ term.anchor }}), HKUST(GZ)
{% endfor -%}
* **Sep 2023–Aug 2024** · Research Assistant, The Hong Kong University of Science and Technology (Guangzhou)
* **Jul–Aug 2023** · Control Software Engineer, Sany Heavy Industry (Cranes)
* **Mar–Sep 2022** · Data Mining Intern, Fintech Department, Bank of Hunan

<h2 id="awards">{% include pixel-icon.html name="medal" %}Awards</h2>

* **Sep 2026** · [BioASQ 2026](https://bioasq.org/participate/fourteenth-challenge-winners) · **First place in snippet retrieval** (F-measure), Task 14b, Phase A, Batch 4 · Team USTGZ-MDI
* **Mar 2023** · Outstanding Graduate, Central South University (postgraduate)
* **Oct 2022** · Outstanding Student, School of Mathematics and Statistics, Central South University
* **Sep 2022** · National Scholarship for Postgraduates, Ministry of Education of the People's Republic of China
* **Dec 2021** · National third prize (40%), 2021 China Graduate Mathematical Modeling Contest
* **May 2016** · One-Star Volunteer, China Foundation for Rural Development
* **Sep 2015** · Outstanding Cadet in First-Year Military Training, Taiyuan University of Technology

<h2 id="knowledge-and-skills">{% include pixel-icon.html name="tools" %}Knowledge and skills</h2>

* **Foundations** · Advanced algebra, mathematical statistics, stochastic processes, machine learning and deep learning
* **Programming and tools** · Python (PyTorch, pandas, Matplotlib), basic SQL, beginner C++ and proficiency in LaTeX
* **Models** · Click-through rate prediction, multi-task learning, convolutional neural networks and tree-based models
* **English** · CET-6 passed, IELTS 6.5 overall (Reading 7.5, Speaking 6.5)

</div>

<div class="zh" lang="zh-CN" markdown="1">

<h2 id="section">{% include pixel-icon.html name="cap" %}教育背景</h2>

* **2024 年至今** · [香港科技大学（广州），数据科学与分析，在读博士]({{ '/experiences/phd-hkust-gz/' | relative_url }})
* **2020–2023 年** · 中南大学，统计学，理学硕士
* **2015–2019 年** · 太原理工大学，应用数学，理学学士

<h2 id="section-1">{% include pixel-icon.html name="map" %}工作经历</h2>

{% for term in pled.terms -%}
* **{{ term.period_zh }}** · 香港科技大学（广州），[{{ pled.title_zh }}]({{ pled.url | relative_url }}#{{ term.anchor }})课程助教
{% endfor -%}
* **2023 年 9 月至 2024 年 8 月** · 香港科技大学（广州），研究助理
* **2023 年 7 月至 8 月** · 三一重工（起重机），控制软件工程师
* **2022 年 3 月至 9 月** · 湖南银行金融科技部，数据挖掘实习生

<h2 id="section-2">{% include pixel-icon.html name="medal" %}获奖经历</h2>

* **2026 年 9 月** · [BioASQ 2026](https://bioasq.org/participate/fourteenth-challenge-winners) · **片段检索第一名**（F‑measure），Task 14b，Phase A，第 4 批次 · USTGZ-MDI 团队
* **2023 年 3 月** · 中南大学优秀毕业生（研究生）
* **2022 年 10 月** · 中南大学数学与统计学院优秀学生
* **2022 年 9 月** · 教育部研究生国家奖学金
* **2021 年 12 月** · 2021 年中国研究生数学建模竞赛全国三等奖（40%）
* **2016 年 5 月** · 中国乡村发展基金会一星级志愿者
* **2015 年 9 月** · 太原理工大学新生军训优秀标兵

<h2 id="section-3">{% include pixel-icon.html name="tools" %}知识与技能</h2>

* **理论基础** · 高等代数、数理统计、随机过程、机器学习与深度学习
* **编程与工具** · 使用 Python（PyTorch、pandas、Matplotlib），了解 SQL，初学 C++，熟练使用 LaTeX
* **模型** · 点击率预测、多任务学习、卷积神经网络与树模型
* **英语** · 通过大学英语六级，雅思总分 6.5（阅读 7.5，口语 6.5）

</div>
