---
layout: page
title: ATLAS
description: From affine formation planning to real Crazyflie flights.
permalink: /research/atlas/
nav: false
---

<div class="atlas-demo">
  <div class="atlas-intro">
    <p class="atlas-status">Submitted to IEEE Transactions on Automation Science and Engineering (TASE)</p>
    <p>ATLAS learns to move and reshape a UAV formation using a reduced set of 13 affine actions. The planned trajectories are evaluated in simulation and executed by a team of five Crazyflies through leader–follower coordination.</p>
    <div class="atlas-links">
      <a href="{{ '/assets/pdf/atlas-tase.pdf' | relative_url }}">Read the paper (PDF)</a>
      <a href="#demonstrations">Watch the demonstrations</a>
      <a href="{{ '/publications/' | relative_url }}">All publications</a>
    </div>
  </div>

  <ol class="atlas-stages" aria-label="Sim-to-real workflow">
    <li><strong>Learn</strong><span>Plan formation motion with an affine-action policy.</span></li>
    <li><strong>Simulate</strong><span>Replay the trajectories with Crazyflie dynamics in MuJoCo.</span></li>
    <li><strong>Fly</strong><span>Execute the position references on physical Crazyflies.</span></li>
  </ol>

  <section id="demonstrations" aria-labelledby="demo-heading">
    <h2 id="demo-heading">Sim-to-real demonstrations</h2>
    <p class="atlas-caption">Compare simulation replays with recorded flights in three matching scenarios. Each video has independent playback; the clips are not time-synchronized. Selected runs are shown here; the paper reports the full evaluation.</p>

    <section class="atlas-scenario" aria-labelledby="sparse-heading">
      <h3 id="sparse-heading"><span>01</span> Sparse obstacles</h3>
      <p>A five-drone formation navigates around separated obstacles toward the target region.</p>
      <div class="atlas-video-pair">
        <figure>
          <figcaption><strong>Simulation</strong><span>MuJoCo dynamics replay</span></figcaption>
          <video controls playsinline preload="none" poster="{{ '/assets/video/atlas/sparse-sim.jpg' | relative_url }}" aria-label="Sparse obstacles: five simulated Crazyflies navigating around obstacles">
            <source src="{{ '/assets/video/atlas/sparse-sim.mp4' | relative_url }}" type="video/mp4">
            <a href="{{ '/assets/video/atlas/sparse-sim.mp4' | relative_url }}">Open simulation video</a>
          </video>
          <a class="atlas-video-link" href="{{ '/assets/video/atlas/sparse-sim.mp4' | relative_url }}">Open simulation video ↗</a>
        </figure>
        <figure>
          <figcaption><strong>Real flight</strong><span>Five Crazyflies in the lab</span></figcaption>
          <video controls playsinline preload="none" poster="{{ '/assets/video/atlas/sparse-real.jpg' | relative_url }}" aria-label="Sparse obstacles: recorded physical five-Crazyflie flight">
            <source src="{{ '/assets/video/atlas/sparse-real.mp4' | relative_url }}" type="video/mp4">
            <a href="{{ '/assets/video/atlas/sparse-real.mp4' | relative_url }}">Open real-flight video</a>
          </video>
          <a class="atlas-video-link" href="{{ '/assets/video/atlas/sparse-real.mp4' | relative_url }}">Open real-flight video ↗</a>
        </figure>
      </div>
    </section>

    <section class="atlas-scenario" aria-labelledby="narrow-heading">
      <h3 id="narrow-heading"><span>02</span> Narrow passage</h3>
      <p>The formation traverses a passage bounded by square and hexagonal obstacles.</p>
      <div class="atlas-video-pair">
        <figure>
          <figcaption><strong>Simulation</strong><span>MuJoCo dynamics replay</span></figcaption>
          <video controls playsinline preload="none" poster="{{ '/assets/video/atlas/narrow-sim.jpg' | relative_url }}" aria-label="Narrow passage: simulated formation passing between obstacles">
            <source src="{{ '/assets/video/atlas/narrow-sim.mp4' | relative_url }}" type="video/mp4">
            <a href="{{ '/assets/video/atlas/narrow-sim.mp4' | relative_url }}">Open simulation video</a>
          </video>
          <a class="atlas-video-link" href="{{ '/assets/video/atlas/narrow-sim.mp4' | relative_url }}">Open simulation video ↗</a>
        </figure>
        <figure>
          <figcaption><strong>Real flight</strong><span>Five Crazyflies in the lab</span></figcaption>
          <video controls playsinline preload="none" poster="{{ '/assets/video/atlas/narrow-real.jpg' | relative_url }}" aria-label="Narrow passage: recorded physical formation passing between obstacles">
            <source src="{{ '/assets/video/atlas/narrow-real.mp4' | relative_url }}" type="video/mp4">
            <a href="{{ '/assets/video/atlas/narrow-real.mp4' | relative_url }}">Open real-flight video</a>
          </video>
          <a class="atlas-video-link" href="{{ '/assets/video/atlas/narrow-real.mp4' | relative_url }}">Open real-flight video ↗</a>
        </figure>
      </div>
    </section>

    <section class="atlas-scenario" aria-labelledby="shifted-heading">
      <h3 id="shifted-heading"><span>03</span> Shifted start and target</h3>
      <p>The trained policy is reused with shifted start and target positions and an additional obstacle.</p>
      <div class="atlas-video-pair">
        <figure>
          <figcaption><strong>Simulation</strong><span>MuJoCo dynamics replay</span></figcaption>
          <video controls playsinline preload="none" poster="{{ '/assets/video/atlas/shifted-sim.jpg' | relative_url }}" aria-label="Shifted start and target: simulated formation navigating the changed layout">
            <source src="{{ '/assets/video/atlas/shifted-sim.mp4' | relative_url }}" type="video/mp4">
            <a href="{{ '/assets/video/atlas/shifted-sim.mp4' | relative_url }}">Open simulation video</a>
          </video>
          <a class="atlas-video-link" href="{{ '/assets/video/atlas/shifted-sim.mp4' | relative_url }}">Open simulation video ↗</a>
        </figure>
        <figure>
          <figcaption><strong>Real flight</strong><span>Five Crazyflies in the lab</span></figcaption>
          <video controls playsinline preload="none" poster="{{ '/assets/video/atlas/shifted-real.jpg' | relative_url }}" aria-label="Shifted start and target: recorded physical flight with slower trajectory playback and follower separation assistance">
            <source src="{{ '/assets/video/atlas/shifted-real.mp4' | relative_url }}" type="video/mp4">
            <a href="{{ '/assets/video/atlas/shifted-real.mp4' | relative_url }}">Open real-flight video</a>
          </video>
          <a class="atlas-video-link" href="{{ '/assets/video/atlas/shifted-real.mp4' | relative_url }}">Open real-flight video ↗</a>
          <p class="atlas-caption">This run uses slower trajectory playback and follower separation assistance.</p>
        </figure>
      </div>
    </section>
  </section>
</div>
