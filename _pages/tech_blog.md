---
layout: default
permalink: /tech-blog/
title: Tech Blog
nav: true
nav_order: 2
description: Engineering notes, research deep-dives, and build logs by InnovAI members.
---

<div class="innovai-tech-page">
  <header class="innovai-tech-header">
    <span class="innovai-hero-badge">InnovAI Engineering</span>
    <h1 class="innovai-tech-heading">Tech Blog</h1>
    <p class="innovai-tech-subheading">{{ page.description }}</p>
  </header>

  <!-- Interactive Topic Filter Bar -->
  {% assign filter_topics = "All,LLM,Vision,Robotics,RL,Engineering" | split: "," %}
  <div class="innovai-filter-bar" role="tablist" aria-label="Filter Tech Blog by Topic">
    {% for topic in filter_topics %}
      <button
        type="button"
        class="innovai-filter-pill {% if forloop.first %}is-active{% endif %}"
        data-filter="{{ topic | downcase }}"
      >
        {{ topic }}
      </button>
    {% endfor %}
  </div>

  {% assign articles = site.techblog | sort: "date" | reverse %}
  {% if articles.size > 0 %}
    <div class="innovai-tech-grid" id="tech-blog-grid">
      {% for post in articles %}
        {% assign post_tags_lower = post.tags | join: "," | downcase %}
        {% assign words = post.content | number_of_words %}
        {% assign mins = words | divided_by: 200 | plus: 1 %}
        <a
          href="{{ post.url | relative_url }}"
          class="innovai-tech-card {% if forloop.first and post.featured %}is-featured{% endif %}"
          data-tags="{{ post_tags_lower }}"
        >
          <div>
            <div class="innovai-tech-card-meta">
              <div class="innovai-tech-card-tags">
                {% for tag in post.tags limit: 2 %}
                  <span class="innovai-tech-tag">{{ tag }}</span>
                {% endfor %}
              </div>
              <span class="innovai-tech-card-date">{{ post.date | date: '%Y.%m.%d' }} · {{ mins }} min</span>
            </div>

            <h2 class="innovai-tech-card-title">{{ post.title }}</h2>
            <p class="innovai-tech-card-desc">
              {{ post.description | default: post.excerpt | strip_html | truncate: 150 }}
            </p>
          </div>

          <div class="innovai-tech-card-footer">
            <span class="innovai-tech-card-author">
              {% if post.author %}
                {{ post.author }}{% if post.author_role %} · {{ post.author_role }}{% endif %}
              {% else %}
                InnovAI Member
              {% endif %}
            </span>
            <span class="innovai-tech-card-read">Read article →</span>
          </div>
        </a>
      {% endfor %}
    </div>

    <div id="tech-blog-empty-filter" class="innovai-tech-empty is-hidden">
      <p>No articles have been published under this topic yet.</p>
    </div>
  {% else %}
    <div class="innovai-tech-empty">
      <p>No technical articles have been published yet. Member engineering posts will appear here soon.</p>
    </div>
  {% endif %}
</div>

<script>
  document.addEventListener("DOMContentLoaded", function () {
    var pills = document.querySelectorAll(".innovai-filter-pill");
    var cards = document.querySelectorAll(".innovai-tech-card");
    var emptyState = document.getElementById("tech-blog-empty-filter");

    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        var filter = pill.getAttribute("data-filter");
        pills.forEach(function (p) { p.classList.remove("is-active"); });
        pill.classList.add("is-active");

        var visibleCount = 0;
        cards.forEach(function (card) {
          var tags = (card.getAttribute("data-tags") || "").split(",");
          var match = filter === "all" || tags.indexOf(filter) !== -1;
          if (match) {
            card.classList.remove("is-hidden");
            visibleCount++;
          } else {
            card.classList.add("is-hidden");
          }
        });

        if (emptyState) {
          if (visibleCount === 0) {
            emptyState.classList.remove("is-hidden");
          } else {
            emptyState.classList.add("is-hidden");
          }
        }
      });
    });
  });
</script>
