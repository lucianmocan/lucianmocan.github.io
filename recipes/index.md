---
layout: default
title: Recipes
---

<ul class="card-list">
{% assign recipes = site.recipes | sort: 'title' %}
{% for recipe in recipes %}
  <li><a class="card-link" href="{{ recipe.url | relative_url }}"><span class="card-title">{{ recipe.title | escape }}</span></a></li>
{% endfor %}
</ul>
