---
layout: folio
title: "Blog"
title_zh: "博客"
permalink: /blog_pages/
posts:
  - date: "Oct 5, 2023"
    date_zh: "2023 年 10 月 5 日"
    title: "Learning with noisy labels (LNL) — a research overview"
    title_zh: "噪声标签学习（LNL）研究综述"
    url: https://zhuanlan.zhihu.com/p/659648094
  - date: "Jun 23, 2022"
    date_zh: "2022 年 6 月 23 日"
    title: "A guide to the fundamentals of recommender systems"
    title_zh: "推荐系统基础知识专栏"
    url: https://zhuanlan.zhihu.com/p/447777342
  - date: "Oct 8, 2021"
    date_zh: "2021 年 10 月 8 日"
    title: "Building a user interface with PyQt5"
    title_zh: "PyQt5 图形界面开发实战"
    url: https://zhuanlan.zhihu.com/p/401198454
  - date: "Sep 1, 2021"
    date_zh: "2021 年 9 月 1 日"
    title: "Classic models for click-through rate (CTR) prediction"
    title_zh: "点击率（CTR）预测经典模型总结"
    url: https://zhuanlan.zhihu.com/p/389060517
---

<div>
  <h2 id="selected-posts-on-zhihu">{% include pixel-icon.html name="quill" %}<span id="section">{% include duo.html en="Selected posts on Zhihu" zh="知乎文章精选" %}</span></h2>
  <p>{% include duo.html en="I write in Chinese about machine learning and software projects. Comments and corrections are welcome." zh="我在知乎记录机器学习和软件开发中的一些心得，欢迎交流指正。" %}</p>
  <ul class="post-list">
    {% for post in page.posts %}
      <li>
        <time datetime="{{ post.date | date: '%F' }}">{% include duo.html en=post.date zh=post.date_zh %}</time>
        <a href="{{ post.url }}">{% include duo.html en=post.title zh=post.title_zh %}{% include glyph.html name="arrow" %}</a>
      </li>
    {% endfor %}
  </ul>
  <p><a href="{{ site.author.zhihu }}">{% include duo.html en="More writing on Zhihu" zh="在知乎阅读更多文章" %}</a></p>
</div>
