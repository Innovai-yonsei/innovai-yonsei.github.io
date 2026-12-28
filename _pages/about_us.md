---
layout: default
permalink: /about-us/
title: About Us
nav: true
nav_order: 5
description: Who we are, what we do, and how to join InnovAI.
---

<div class="innovai-tech-page innovai-aboutus">
  <header class="innovai-tech-header">
    <span class="innovai-hero-badge">About InnovAI</span>
    <h1 class="innovai-tech-heading">About Us</h1>
    <p class="innovai-tech-subheading">{{ page.description }}</p>
  </header>

  <!-- Section index -->
  <nav class="innovai-aboutus-toc" aria-label="About Us sections">
    <a href="#goal">Our Goal</a>
    <a href="#what-we-do">What We Do</a>
    <a href="#how-to-join">How to Join</a>
    <a href="#contact">Contact</a>
  </nav>

  <!-- Goal -->
  <section id="goal" class="innovai-aboutus-section">
    <div class="innovai-aboutus-label">Our Goal</div>
    <h2>Think Deeper, Connect Smarter.</h2>
    <div class="innovai-aboutus-lead">
      <p>
        InnovAI is an AI club at the Yonsei University College of Engineering.
        We set our own agenda: we read frontier AI research together, turn ideas into working systems as teams,
        and take our work all the way to real paper submissions.
      </p>
      <p>
        Our goal is to grow into researchers and engineers who don't just follow AI, but contribute to it —
        across LLM, Vision, Robotics, and beyond.
      </p>
    </div>
  </section>

  <!-- 01. What we do -->
  <section id="what-we-do" class="innovai-aboutus-section">
    <div class="innovai-aboutus-label"><span>01</span> What We Do</div>
    <h2>Our Activities</h2>
    <div class="innovai-aboutus-grid is-three">
      <article class="innovai-aboutus-card">
        <span class="innovai-aboutus-kicker">Every Week</span>
        <h3>Weekly Seminar</h3>
        <p>Members take turns presenting and discussing key AI papers every week.</p>
        <a href="{{ '/seminar/' | relative_url }}" class="innovai-aboutus-more">Browse seminars →</a>
      </article>
      <article class="innovai-aboutus-card">
        <span class="innovai-aboutus-kicker">Team-Based</span>
        <h3>Team Projects</h3>
        <p>Small teams design and build their own AI projects from idea to working prototype.</p>
      </article>
      <article class="innovai-aboutus-card">
        <span class="innovai-aboutus-kicker">Research</span>
        <h3>Paper Submission</h3>
        <p>Project outcomes are developed into research papers and submitted to real venues.</p>
      </article>
    </div>
  </section>

  <!-- 02. How to join -->
  <section id="how-to-join" class="innovai-aboutus-section">
    <div class="innovai-aboutus-label"><span>02</span> How to Join</div>
    <h2>Join InnovAI</h2>
    <div class="innovai-aboutus-grid">
      <article class="innovai-aboutus-card is-highlight">
        <span class="innovai-aboutus-status"><i></i> Now Open</span>
        <h3>2026 Fall Semester — Rolling Recruitment</h3>
        <p>
          We are currently accepting new members on a rolling basis for the 2026 Fall (2nd) semester.
          Interested students can reach out to the President at any time.
        </p>
        <a href="mailto:kjs007549@yonsei.ac.kr" class="innovai-aboutus-cta">Contact the President →</a>
      </article>
      <article class="innovai-aboutus-card">
        <span class="innovai-aboutus-kicker">Upcoming</span>
        <h3>Official Recruitment</h3>
        <p>
          An official recruitment announcement will be posted in <strong>late February – early March</strong>.
          Please keep an eye on the Notice board.
        </p>
        <a href="{{ '/notice/' | relative_url }}" class="innovai-aboutus-more">Go to Notice →</a>
      </article>
    </div>
  </section>

  <!-- 03. Contact -->
  <section id="contact" class="innovai-aboutus-section">
    <div class="innovai-aboutus-label"><span>03</span> Contact</div>
    <h2>How to Contact</h2>
    <div class="innovai-aboutus-grid">
      <article class="innovai-aboutus-card innovai-aboutus-contact">
        <span class="innovai-aboutus-kicker">President</span>
        <h3>Jinseong KIM</h3>
        <p>Engineering Hall C · C718</p>
        <a class="innovai-aboutus-mail" href="mailto:kjs007549@yonsei.ac.kr">kjs007549@yonsei.ac.kr</a>
      </article>
      <article class="innovai-aboutus-card innovai-aboutus-contact">
        <span class="innovai-aboutus-kicker">Advising Professor</span>
        <h3>Jongyoo KIM</h3>
        <p>Engineering Hall C · C625</p>
        <a class="innovai-aboutus-mail" href="mailto:jy.kim@yonsei.ac.kr">jy.kim@yonsei.ac.kr</a>
      </article>
    </div>
  </section>
</div>
