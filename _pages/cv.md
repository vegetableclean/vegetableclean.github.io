---
layout: page
title: CV
permalink: /cv/
nav: true
nav_order: 5
description: Academic background, research experience, and professional service.
_styles: |
  .web-cv { line-height: 1.7; }
  .web-cv .cv-intro { padding: 0 0 2rem; }
  .web-cv .cv-eyebrow { color: var(--global-theme-color); font-size: .78rem; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; }
  .web-cv .cv-name { font-size: clamp(2rem, 5vw, 3rem); font-weight: 400; letter-spacing: -.035em; margin: .4rem 0; }
  .web-cv .cv-role { font-size: 1.13rem; margin-bottom: 1rem; }
  .web-cv .cv-contact { display: flex; flex-wrap: wrap; gap: .4rem 1.4rem; font-size: .9rem; }
  .web-cv .cv-contact a { overflow-wrap: anywhere; }
  .web-cv .cv-nav { display: flex; flex-wrap: wrap; gap: .5rem 1.25rem; padding: 1rem 0; border-top: 1px solid var(--global-divider-color); border-bottom: 1px solid var(--global-divider-color); font-size: .86rem; }
  .web-cv a { color: var(--global-theme-color); }
  .web-cv .cv-nav a { color: inherit; }
  .web-cv .cv-nav a:hover { color: var(--global-theme-color); }
  .web-cv .cv-section { padding: 2.25rem 0; border-bottom: 1px solid var(--global-divider-color); scroll-margin-top: 6rem; }
  .web-cv .cv-section:last-child { border-bottom: 0; }
  .web-cv .cv-section h2 { font-size: 1.4rem; font-weight: 500; margin: 0 0 1.5rem; }
  .web-cv h3 { font-size: 1.05rem; font-weight: 600; line-height: 1.5; margin: 0 0 .3rem; }
  .web-cv p:last-child { margin-bottom: 0; }
  .web-cv .cv-entry { display: grid; grid-template-columns: 135px minmax(0, 1fr); gap: 1.25rem; margin-bottom: 1.7rem; }
  .web-cv .cv-entry:last-child { margin-bottom: 0; }
  .web-cv .cv-date { color: var(--global-text-color-light); font-size: .86rem; padding-top: .15rem; }
  .web-cv .cv-meta { color: var(--global-text-color-light); font-size: .9rem; }
  .web-cv .cv-entry p { margin-bottom: .3rem; }
  .web-cv .cv-entry ul { padding-left: 1.15rem; margin: .9rem 0 0; }
  .web-cv li { margin-bottom: .55rem; }
  .web-cv .cv-extra { margin-top: 1.5rem; padding-left: 1rem; border-left: 2px solid var(--global-theme-color); }
  .web-cv .cv-skills, .web-cv .cv-service { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
  .web-cv .cv-tags { display: flex; flex-wrap: wrap; gap: .45rem; list-style: none; padding: 0; margin: .75rem 0 0; }
  .web-cv .cv-tags li { padding: .2rem .65rem; border: 1px solid var(--global-divider-color); border-radius: 5px; font-size: .85rem; margin: 0; }
  .web-cv .cv-service ul { padding-left: 1.15rem; }
  .web-cv .cv-service h3:not(:first-child) { margin-top: 1.5rem; }
  @media (max-width: 575px) {
    .web-cv .cv-entry { grid-template-columns: 1fr; gap: .35rem; }
    .web-cv .cv-skills, .web-cv .cv-service { grid-template-columns: 1fr; gap: 1.5rem; }
    .web-cv .cv-section { padding: 1.75rem 0; }
    .web-cv .cv-contact { flex-direction: column; }
  }
  @media print {
    .web-cv .cv-nav { display: none; }
    .web-cv .cv-section { padding: 1rem 0; }
    .web-cv .cv-entry { break-inside: avoid; }
  }
---

<div class="web-cv">
  <div class="cv-intro">
    <p class="cv-eyebrow">Curriculum vitae</p>
    <h2 class="cv-name">Chieh (Emery) Tsai</h2>
    <p class="cv-role">Ph.D. Researcher &middot; Safety-Critical Autonomous Systems &amp; Control</p>
    <div class="cv-contact">
      <a href="mailto:vegetableclean@arizona.edu">vegetableclean@arizona.edu</a>
      <a href="tel:+15203436804">+1 (520) 343-6804</a>
      <span>University of Arizona</span>
    </div>
  </div>

  <nav class="cv-nav" aria-label="CV sections">
    <a href="#profile">Profile</a>
    <a href="#education">Education</a>
    <a href="#experience">Experience</a>
    <a href="#expertise">Expertise</a>
    <a href="#honors">Honors &amp; teaching</a>
    <a href="#service">Academic service</a>
  </nav>

  <section class="cv-section" id="profile" aria-labelledby="profile-heading">
    <h2 id="profile-heading">Research profile</h2>
    <p>Ph.D. researcher in Electrical and Computer Engineering specializing in <strong>closed-loop control, resilient cyber-physical systems, state estimation, and safety-critical autonomy</strong>. Experience in learning-based control, runtime assurance, sensor fusion, embedded mechatronic systems, and real-world UAV and autonomous-vehicle validation.</p>
  </section>

  <section class="cv-section" id="education" aria-labelledby="education-heading">
    <h2 id="education-heading">Education</h2>
    <div class="cv-entry">
      <div class="cv-date">2024&ndash;Present</div>
      <div><h3>University of Arizona</h3><p>Ph.D., Electrical &amp; Computer Engineering</p><p class="cv-meta">GPA: 4.00 / 4.00</p></div>
    </div>
    <div class="cv-entry">
      <div class="cv-date">2020&ndash;2023</div>
      <div><h3>National Taiwan University of Science and Technology</h3><p>M.S., Electronic &amp; Computer Engineering</p><p class="cv-meta">GPA: 3.8 / 4.0</p></div>
    </div>
    <div class="cv-entry">
      <div class="cv-date">2016&ndash;2020</div>
      <div><h3>National Chi Nan University</h3><p>B.S., Electrical &amp; Computer Engineering</p><p class="cv-meta">GPA: 3.75 / 4.0</p></div>
    </div>
  </section>

  <section class="cv-section" id="experience" aria-labelledby="experience-heading">
    <h2 id="experience-heading">Research &amp; engineering experience</h2>
    <div class="cv-entry">
      <div class="cv-date">Aug. 2024&ndash;Present</div>
      <div>
        <h3>Graduate Research Assistant</h3>
        <p>University of Arizona &middot; Autonomic Computing Lab</p>
        <ul>
          <li>Develop resilient state-estimation and closed-loop autonomy frameworks for safety-critical systems under sensor faults, cyber-physical disturbances, spoofing, and unreliable measurements.</li>
          <li>Investigate runtime assurance, fault-tolerant control, sensor fusion, and learning-based control for autonomous vehicles and UAVs; validate methods in simulation and physical experiments.</li>
          <li>Developed online reinforcement-learning methods for safe gain scheduling in nonlinear quadrotor control and safety-constrained learning and planning for multi-UAV systems.</li>
          <li>Industry UAV collaboration: integrate onboard perception, embedded computing (Raspberry Pi 5 + Hailo AI), sensing, guidance, trajectory planning, and ArduPilot flight control for real-time autonomous interception.</li>
        </ul>
      </div>
    </div>
    <div class="cv-extra">
      <h3>Additional engineering experience</h3>
      <p>NIWC Pacific 5G Forensics training environment; Quanser QCar/QDrone; Crazyflie; UAV hardware integration, Betaflight/ArduPilot configuration, and flight testing.</p>
    </div>
  </section>

  <section class="cv-section" id="expertise" aria-labelledby="expertise-heading">
    <h2 id="expertise-heading">Technical expertise</h2>
    <div class="cv-skills">
      <div><h3>Control &amp; cyber-physical systems</h3><p>Closed-loop control, nonlinear control, resilient control, state estimation, sensor fusion, runtime assurance, reinforcement learning, and trajectory planning.</p></div>
      <div><h3>Languages &amp; tools</h3><ul class="cv-tags"><li>Python</li><li>MATLAB / Simulink</li><li>ROS 2</li><li>PyTorch</li><li>TensorFlow</li><li>C / C++</li><li>Verilog</li><li>ArduPilot</li></ul></div>
    </div>
  </section>

  <section class="cv-section" id="honors" aria-labelledby="honors-heading">
    <h2 id="honors-heading">Honors &amp; teaching</h2>
    <div class="cv-service">
      <div><h3>Honors &amp; awards</h3><ul><li>IEEE Best Thesis Award</li><li>Meritorious Award, NCSIST Pickathon Robotic Arm Competition</li><li>Best Presentation Award, ICSSE</li><li>Outstanding Undergraduate Capstone Project</li></ul></div>
      <div><h3>Teaching</h3><p>ECE 274A Digital Logic Laboratory<br>University of Arizona &middot; 2024&ndash;2025</p></div>
    </div>
  </section>

  <section class="cv-section" id="service" aria-labelledby="service-heading">
    <h2 id="service-heading">Academic Service</h2>
    <h3>Journal Reviewer</h3>
    <ul><li>IEEE Transactions on Automation Science and Engineering (T-ASE), 2026 &mdash; 2 manuscripts</li></ul>
    <h3>Conference Reviewer</h3>
    <ul><li>American Control Conference (ACC), 2026 &mdash; 1 manuscript</li></ul>
  </section>
</div>
