---
layout: page
title: QCar TouchDrive
description: Featured in Quanser's Community Showcase. Mobile web teleoperation and live telemetry for physical QCar and QLabs.
img: assets/img/project-quanser-qcar-cover.svg
importance: 1
category: work
related_publications: false
---

<aside class="p-3 mb-4 rounded" aria-label="Quanser Community Showcase" style="border: 1px solid var(--global-divider-color); border-left: 3px solid var(--global-theme-color);">
  <p class="mb-2"><strong>Featured in Quanser's Community Showcase</strong></p>
  <p>Quanser selected QCar TouchDrive for its GitHub Community Showcase, highlighting practical projects built on Quanser platforms. The spotlight credits Chieh Tsai and links directly to the original project resources.</p>
  <p class="mb-0"><a href="https://github.com/quanser/Quanser_Academic_Resources/tree/dev-windows/8_user_content/1_education/University%20of%20Arizona_Autonomic%20Computing%20Lab_ChiehTsai_QCar_TouchDrive">View Quanser showcase</a> &middot; <a href="https://github.com/vegetableclean/qcar-touchdrive">Source code on GitHub</a></p>
</aside>

QCar TouchDrive is a side project built to support QCar experiments through a simple mobile teleoperation interface. It connects a phone to a QCar host through a lightweight WebSocket interface, making remote driving more practical for demos, testing, and experimental workflows.

The system supports both the physical QCar and the QLabs virtual environment, with live telemetry, adjustable control parameters, and safety functions such as arm/disarm and emergency stop. It also supports secure cross-network access through Tailscale.

<div class="row">
  <div class="col-sm-4 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/project-qcar-touchdrive.jpg" title="QCar TouchDrive mobile interface" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm-4 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/project-qcar-qlab.jpg" title="QCar TouchDrive with QLabs" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm-4 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/project-qcar-tailscale.jpg" title="QCar TouchDrive with Tailscale" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  QCar TouchDrive mobile interface, QLabs setup, and secure networking through Tailscale.
</div>

Highlights:

- Phone-based dual-joystick control for steering and throttle
- Works with both physical QCar and QLabs
- Live telemetry, control tuning, and CSV logging
- Secure remote access through Tailscale
