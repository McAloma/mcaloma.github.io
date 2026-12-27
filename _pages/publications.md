---
layout: folio
title: Publications
title_zh: 论文
permalink: /publications/
---

<div class="catalog-tools">
  {% include topics.html %}
  <span class="catalog-count" role="status"><span class="paper-count">{{ site.data.research | size }}</span> {% include duo.html en="papers" zh="篇论文" %}</span>
</div>

{% include research.html group="selected" icon="star" en="Selected publications" zh="代表论文" %}
{% include research.html group="other" icon="book" en="Other publications" zh="其他论文" %}

{% include duo.html en="* Corresponding author" zh="* 通讯作者" %}
