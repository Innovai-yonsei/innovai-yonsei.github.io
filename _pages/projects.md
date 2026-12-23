---
layout: page
title: Photos
permalink: /photos/
description: Sharing photos from various events and seminars.
nav: true
nav_order: 3
display_categories: [Meeting, 26-2 Seminar, 25-1 Seminar]
horizontal: false
---

<!-- pages/projects.md -->
<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
  {% assign cat_slug = category | slugify %}
  <a id="{{ category }}" href=".#{{ category }}">
    <h2 class="category">{{ category }}</h2>
  </a>
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "description" | reverse %}
  <!-- Generate cards for each project (latest 3 shown, rest behind View more) -->
  {% if sorted_projects.size > 0 %}
    <div class="row row-cols-1 row-cols-md-3">
      {% for project in sorted_projects limit: 3 %}
        {% include projects.liquid %}
      {% endfor %}
    </div>

    {% if sorted_projects.size > 3 %}
      {% assign remaining_count = sorted_projects.size | minus: 3 %}
      <div class="collapse innovai-more-projects" id="more-{{ cat_slug }}">
        <div class="row row-cols-1 row-cols-md-3 mt-3">
          {% for project in sorted_projects offset: 3 %}
            {% include projects.liquid %}
          {% endfor %}
        </div>
      </div>
      <div class="text-center mt-3 mb-4">
        <button
          class="innovai-view-more-btn"
          type="button"
          data-toggle="collapse"
          data-target="#more-{{ cat_slug }}"
          aria-expanded="false"
          aria-controls="more-{{ cat_slug }}"
          data-more-label="View more ({{ remaining_count }}) ↓"
          data-less-label="Show less ↑"
        >
          View more ({{ remaining_count }}) ↓
        </button>
      </div>
    {% endif %}
  {% else %}
    <div class="row row-cols-1 row-cols-md-3">
      <div class="col-12">
        <p class="text-muted">Upcoming {{ category }} photos will be posted here.</p>
      </div>
    </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->
{% assign sorted_projects = site.projects | sort: "description" | reverse %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
{% endif %}
</div>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".innovai-view-more-btn").forEach(function (btn) {
      var targetSelector = btn.getAttribute("data-target");
      var target = targetSelector ? document.querySelector(targetSelector) : null;
      if (!target || typeof $ === "undefined") return;
      $(target).on("shown.bs.collapse", function () {
        btn.textContent = btn.getAttribute("data-less-label") || "Show less ↑";
      });
      $(target).on("hidden.bs.collapse", function () {
        btn.textContent = btn.getAttribute("data-more-label") || "View more ↓";
      });
    });
  });
</script>
