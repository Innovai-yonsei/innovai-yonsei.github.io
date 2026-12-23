---
layout: page
permalink: /seminar/empty/
title: Seminar Topic
nav: false
---

<div class="innovai-empty-topic py-4">
  <h2 id="empty-topic-heading" class="mb-3">Topic</h2>
  <p class="text-muted mb-4" style="font-size: 1.02rem; line-height: 1.7;">
    No seminar papers have been archived under this topic yet. Upcoming paper reviews and technical presentations will be published here.
  </p>
  <a href="{{ '/seminar/' | relative_url }}" class="innovai-section-link">← Back to Seminars</a>
</div>

<script>
  (function () {
    var params = new URLSearchParams(window.location.search);
    var topic = params.get("topic");
    if (topic) {
      var heading = document.getElementById("empty-topic-heading");
      if (heading) heading.textContent = "# " + topic;
    }
  })();
</script>
