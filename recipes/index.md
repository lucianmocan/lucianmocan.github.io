---
layout: default
title: Recipes
---

<div class="recipe-filters" role="group" aria-label="Filter recipes by category" hidden></div>
<ul class="card-list" id="recipe-list">
{% assign recipes = site.recipes | sort: 'title' %}
{% for recipe in recipes %}
  <li data-categories="{{ recipe.categories | jsonify | escape }}"><a class="card-link" href="{{ recipe.url | relative_url }}"><span class="card-title">{{ recipe.title | escape }}</span></a></li>
{% endfor %}
</ul>
<script src="{{ '/assets/js/recipe-filters.js' | relative_url }}" defer></script>
