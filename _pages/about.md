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
    <figure class="about-quote">
      <blockquote>“Hardware is hard.”</blockquote>
      <figcaption>— <a href="https://engineering.stanford.edu/news/future-robotics">Jeannette Bohg</a>, Stanford University</figcaption>
      <p class="about-quote-response">Resilience is not just what I research.<br><strong>It is what I practice.</strong> <span role="img" aria-label="robot arm">🦾</span></p>
    </figure>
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
    <nav class="about-socials" aria-label="Profiles and contact">
      <a href="https://github.com/{{ site.data.socials.github_username }}" aria-label="GitHub"><i class="fa-brands fa-github" aria-hidden="true"></i><span>GitHub</span></a>
      <a href="https://www.linkedin.com/in/{{ site.data.socials.linkedin_username }}" aria-label="LinkedIn"><i class="fa-brands fa-linkedin" aria-hidden="true"></i><span>LinkedIn</span></a>
      <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}" aria-label="Google Scholar"><i class="ai ai-google-scholar" aria-hidden="true"></i><span>Scholar</span></a>
      {% if site.data.socials.orcid_id %}<a href="https://orcid.org/{{ site.data.socials.orcid_id }}" aria-label="ORCID"><i class="ai ai-orcid" aria-hidden="true"></i><span>ORCID</span></a>{% else %}<span class="about-social-pending" title="ORCID profile not provided yet"><i class="ai ai-orcid" aria-hidden="true"></i><span>ORCID</span></span>{% endif %}
      <a href="mailto:{{ site.data.socials.email }}" aria-label="Email"><i class="fa-solid fa-envelope" aria-hidden="true"></i><span>Email</span></a>
    </nav>
    <p class="about-contact">vegetableclean [at] arizona.edu</p>
    <div class="about-highlights">
      <div class="about-highlight">
        <span class="about-highlight-label">Recognition &amp; service</span>
        <p><strong>IEEE Best Thesis Award</strong> (M.S. thesis)<br>Reviewer service: IEEE Transactions on Automation Science and Engineering (T-ASE) and the 2026 American Control Conference (ACC).</p>
      </div>
      <div class="about-highlight">
        <span class="about-highlight-label">Industry collaborations</span>
        <div class="about-partners" aria-label="Industry collaborators">
          <a href="https://www.tfvector.com/company" aria-label="Vector"><img src="{{ '/assets/img/partner-vector.svg' | relative_url }}" alt="Vector" loading="lazy"></a>
          <a href="https://loch.io/" aria-label="LOCH"><img src="{{ '/assets/img/partner-loch.png' | relative_url }}" alt="LOCH" loading="lazy"></a>
          <a href="https://avirtek.com/" aria-label="AVIRTEK"><img src="{{ '/assets/img/partner-avirtek.png' | relative_url }}" alt="AVIRTEK" loading="lazy"></a>
        </div>
        <div class="about-support"><span>Research sponsor</span><a href="https://www.quanser.com/" aria-label="Quanser official website"><img src="{{ '/assets/img/partner-quanser-wordmark.svg' | relative_url }}" alt="Quanser" loading="lazy"></a></div>
        <p class="about-support-detail">QDrone &amp; QCar research support.</p>
      </div>
    </div>
  </div>

  <section class="about-education" aria-labelledby="about-education-heading">
    <h2 id="about-education-heading">Education &amp; advisors</h2>
    <div class="about-education-grid">
      <article class="about-education-card">
        <img src="{{ '/assets/img/school-uarizona.png' | relative_url }}" alt="University of Arizona seal" width="56" height="56" loading="lazy">
        <div>
          <h3>Ph.D. in Electrical &amp; Computer Engineering</h3>
          <p>University of Arizona &middot; 2024&ndash;present &middot; GPA 4.00/4.00</p>
          <ul>
            <li><a href="https://ecse.engineering.arizona.edu/faculty-staff/faculty/salim-hariri">Salim Hariri</a> · Professor Emeritus; <a href="https://nsfcac.org/leadership.html">ACL director and CAC co-director</a> · <a href="https://scholar.google.com/citations?user=4zbci_wAAAAJ" aria-label="Salim Hariri on Google Scholar">Scholar</a></li>
            <li><a href="https://ame.engineering.arizona.edu/faculty-staff/faculty/hossein-rastgoftar">Hossein Rastgoftar</a> · Assistant Professor; <a href="https://smartlab.arizona.edu/">SMART Lab</a>, swarm robotics and resilient autonomy · <a href="https://scholar.google.com/citations?user=Zl7HEKUAAAAJ" aria-label="Hossein Rastgoftar on Google Scholar">Scholar</a></li>
          </ul>
        </div>
      </article>
      <article class="about-education-card">
        <img src="{{ '/assets/img/school-taiwan-tech.png' | relative_url }}" alt="Taiwan Tech seal" width="56" height="56" loading="lazy">
        <div>
          <h3>M.S. in Electronic &amp; Computer Engineering</h3>
          <p>National Taiwan University of Science and Technology &middot; Graduated 2023 &middot; GPA 3.8/4.0</p>
          <ul><li><a href="https://www.et.ntust.edu.tw/et/faculty.php?user=chlin">Chang Hong Lin</a> · Professor and Vice Chair, Department of Electronic and Computer Engineering · <a href="https://scholar.google.com/citations?user=9-S7q8UAAAAJ" aria-label="Chang Hong Lin on Google Scholar">Scholar</a></li></ul>
        </div>
      </article>
    </div>
  </section>

  <section class="about-featured" aria-labelledby="about-featured-heading">
    <h2 id="about-featured-heading">Selected research</h2>
    <div class="about-featured-grid">
      <article class="about-featured-card">
        <video controls muted loop playsinline preload="none" poster="{{ '/assets/video/atlas/sparse-real.jpg' | relative_url }}" aria-label="ATLAS: five Crazyflies flying around obstacles">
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
        <video controls muted loop playsinline preload="none" poster="{{ '/assets/video/racf-qcar-poster.jpg' | relative_url }}" aria-label="RACF: autonomous QCar experiment on a physical test track">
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

  <section class="about-featured" aria-labelledby="about-ongoing-heading">
    <h2 id="about-ongoing-heading">Ongoing research &amp; capabilities</h2>
    <div class="about-featured-grid">
      <article class="about-featured-card">
        <video controls autoplay muted loop playsinline preload="metadata" poster="{{ '/assets/video/go1-qp-navigation.jpg' | relative_url }}" aria-label="Go1 quadruped navigating around an obstacle in a physical experiment">
          <source src="{{ '/assets/video/go1-qp-navigation.mp4' | relative_url }}" type="video/mp4">
          <a href="{{ '/assets/video/go1-qp-navigation.mp4' | relative_url }}">Watch the Go1 experiment</a>
        </video>
        <div class="about-featured-copy">
          <span class="about-featured-type">Legged robotics &middot; Ongoing research</span>
          <strong>Safe quadruped mobile manipulation</strong>
          <span>Developing unified QP-based control for coordinated locomotion and manipulation. Initial Go1 experiments demonstrate real-time navigation and obstacle avoidance.</span>
        </div>
      </article>
      <article class="about-featured-card">
        <video controls autoplay muted loop playsinline preload="metadata" poster="{{ '/assets/video/f450-flight-demo-cropped.jpg' | relative_url }}" aria-label="F450 drone performing a fully autonomous waypoint flight">
          <source src="{{ '/assets/video/f450-flight-demo-cropped.mp4' | relative_url }}" type="video/mp4">
          <a href="{{ '/assets/video/f450-flight-demo-cropped.mp4' | relative_url }}">Watch the automated F450 flight demonstration</a>
        </video>
        <div class="about-featured-copy">
          <span class="about-featured-type">UAV engineering &middot; Additional capabilities</span>
          <strong>UAV engineering &amp; automated flight</strong>
          <span>Building and repairing UAVs from the component level has deepened my respect for hardware design. I also fly outdoors and design Raspberry Pi-based payloads. The F450 video shows a fully autonomous, code-programmed waypoint flight.</span>
        </div>
      </article>
    </div>
  </section>

  <section class="about-open-source" aria-labelledby="about-open-source-heading">
    <div class="about-open-source-header">
      <div>
        <h2 id="about-open-source-heading">Open-source engineering</h2>
        <p class="about-open-source-intro">Featured in Quanser's Community Showcase</p>
      </div>
      <div class="about-open-source-brands">
        <a href="https://github.com/vegetableclean" aria-label="Open-source work on GitHub"><i class="fa-brands fa-github" aria-hidden="true"></i></a>
        <span aria-hidden="true">+</span>
        <a href="https://www.quanser.com/" aria-label="Quanser official website"><img src="{{ '/assets/img/partner-quanser-wordmark.svg' | relative_url }}" alt="Quanser" loading="lazy"></a>
      </div>
    </div>
    <div class="about-open-source-grid">
      <article class="about-open-source-card">
        <div class="about-open-source-content">
          <span class="about-open-source-label">Open source &middot; QCar</span>
          <h3>QCar TouchDrive</h3>
          <p>Phone-based teleoperation for physical QCar and QLabs, with live telemetry and CSV logging.</p>
          <div class="about-open-source-links">
            <a href="https://github.com/vegetableclean/qcar-touchdrive">View code <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
            <a href="https://github.com/quanser/Quanser_Academic_Resources/tree/dev-windows/8_user_content/1_education/University%20of%20Arizona_Autonomic%20Computing%20Lab_ChiehTsai_QCar_TouchDrive">Quanser showcase <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
          </div>
        </div>
      </article>
      <article class="about-open-source-card">
        <div class="about-open-source-content">
          <span class="about-open-source-label">Open source &middot; QCar 2</span>
          <h3>Obstacle Response &amp; Recovery</h3>
          <p>Obstacle response and configuration recovery using vision, depth sensing, and integrity checks.</p>
          <div class="about-open-source-links">
            <a href="https://github.com/vegetableclean/intelligent-obstacle-resilience-av">View code <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
            <a href="https://github.com/quanser/Quanser_Academic_Resources/tree/dev-windows/8_user_content/2_research/University%20of%20Arizona_Autonomic%20Computing%20Lab_ChiehTsai_QCar2_ObstacleResilience">Quanser showcase <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
          </div>
        </div>
      </article>
    </div>
  </section>
</div>
<script>
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const researchVideos = document.querySelectorAll('.about-featured video');
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.play().catch(() => {});
        } else {
          entry.target.pause();
        }
      });
    }, { threshold: 0.25 });
    researchVideos.forEach((video) => videoObserver.observe(video));
  }
</script>
