---
layout: about
title: about
permalink: /
display_name: Chieh (Emery) Tsai
subtitle: Ph.D. Researcher | Safety-Critical Autonomous Systems & Control
profile:
  align: right
  image: chieh.jpg
  image_circular: false
  more_info: >
    <p>Electrical &amp; Computer Engineering</p>
    <p>University of Arizona &middot; Tucson, AZ</p>
selected_papers: false
social: false
announcements:
  enabled: false
latest_posts:
  enabled: false
---

<div class="about-research">
  <div class="about-intro">
    <p>I am a Ph.D. researcher in Electrical and Computer Engineering at the University of Arizona and a Graduate Research Assistant in the Autonomic Computing Lab, advised by Prof. Salim Hariri and Prof. Hossein Rastgoftar. I received my M.S. from National Taiwan University of Science and Technology.</p>
    <p>My research connects resilient sensing and control, safe reinforcement learning, and runtime assurance with experiments on autonomous vehicles and UAVs.</p>
    <nav class="about-links" aria-label="Quick links">
      <a href="mailto:vegetableclean@arizona.edu" aria-label="Email me" title="Email me"><img src="{{ '/assets/img/about-email.svg' | relative_url }}" alt="" width="24" height="24"></a>
      <a href="{{ '/publications/' | relative_url }}" aria-label="Publications" title="Publications"><img src="{{ '/assets/img/about-publications.svg' | relative_url }}" alt="" width="24" height="24"></a>
      <a href="{{ '/research/atlas/' | relative_url }}" aria-label="ATLAS flight demonstrations" title="ATLAS flight demonstrations"><img src="{{ '/assets/img/about-atlas.svg' | relative_url }}" alt="" width="24" height="24"></a>
    </nav>
    <p class="about-contact">vegetableclean [at] arizona.edu</p>
    <p class="about-credentials">IEEE Best Thesis Award &middot; Reviewer for IEEE T-ASE and ACC 2026 &middot; Industry collaborations with Vector, LOCH, and AVIRTEK</p>
  </div>

  <section class="about-featured" aria-labelledby="about-featured-heading">
    <h2 id="about-featured-heading">Selected research</h2>
    <div class="about-featured-grid">
      <article class="about-featured-card">
        <video controls playsinline preload="none" poster="{{ '/assets/video/atlas/sparse-real.jpg' | relative_url }}" aria-label="ATLAS: five Crazyflies flying around obstacles">
          <source src="{{ '/assets/video/atlas/sparse-real.mp4' | relative_url }}" type="video/mp4">
          <a href="{{ '/research/atlas/#demonstrations' | relative_url }}">Watch the ATLAS flight demonstration</a>
        </video>
        <a class="about-featured-copy" href="{{ '/research/atlas/' | relative_url }}">
          <span class="about-featured-type">Multi-robot autonomy · Submitted manuscript</span>
          <strong>ATLAS: planning and real UAV flights</strong>
          <span>Formation trajectories evaluated in simulation and flown by five physical Crazyflies. See the flight demonstrations.</span>
        </a>
      </article>
      <article class="about-featured-card">
        <video controls playsinline preload="none" poster="{{ '/assets/video/racf-qcar-poster.jpg' | relative_url }}" aria-label="RACF: autonomous QCar experiment on a physical test track">
          <source src="{{ '/assets/video/racf-qcar-experiment.mp4' | relative_url }}" type="video/mp4">
          <a href="{{ '/assets/video/racf-qcar-experiment.mp4' | relative_url }}">Watch the RACF experiment</a>
        </video>
        <a class="about-featured-copy" href="{{ '/publications/#tsai2026racf' | relative_url }}">
          <span class="about-featured-type">Resilient sensing · Preprint</span>
          <strong>RACF: resilient autonomous driving</strong>
          <span>Object-distance correction and closed-loop operation when sensing is unreliable. Watch the QCar experiment or read the publication record.</span>
        </a>
      </article>
    </div>
  </section>
</div>
