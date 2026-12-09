---
layout: page
permalink: /teaching/
title: teaching
description: Digital logic laboratory instruction and project demonstrations.
nav: true
nav_order: 6
---

<div class="teaching-page">
  <p>I was a teaching assistant for <strong>ECE 274A: Digital Logic Laboratory</strong> in Fall 2024, Spring 2025, and Spring 2026. Students built and tested digital circuits on FPGA boards, moving from basic logic to clocked systems and finite state machines (FSMs).</p>

  <p><strong>Language:</strong> Verilog. <strong>Hardware:</strong> FPGA development boards. The labs covered combinational and sequential design, simulation and debugging, with Nand2Tetris-inspired exercises.</p>

  <section aria-labelledby="teaching-demos-title">
    <h2 id="teaching-demos-title">Lab demonstrations</h2>
    <div class="teaching-demos">
      <figure class="teaching-demo">
        <video autoplay muted loop playsinline controls preload="metadata" poster="{{ '/assets/img/teaching-ping-pong-poster.jpg' | relative_url }}" aria-label="Ping pong game running on an FPGA board">
          <source src="{{ '/assets/video/teaching-ping-pong.mp4' | relative_url }}" type="video/mp4">
          Your browser does not support this video.
        </video>
        <figcaption><strong>Ping pong game</strong><span>Buttons and LEDs demonstrate state changes on the FPGA board.</span></figcaption>
      </figure>
      <figure class="teaching-demo">
        <video autoplay muted loop playsinline controls preload="metadata" poster="{{ '/assets/img/teaching-vending-machine-poster.jpg' | relative_url }}" aria-label="Vending machine logic running on an FPGA board">
          <source src="{{ '/assets/video/teaching-vending-machine.mp4' | relative_url }}" type="video/mp4">
          Your browser does not support this video.
        </video>
        <figcaption><strong>Vending machine</strong><span>Inputs advance a small FSM toward a candy output.</span></figcaption>
      </figure>
    </div>
  </section>

  <section class="teaching-fsm" aria-labelledby="teaching-fsm-title">
    <h2 id="teaching-fsm-title">How the vending machine works</h2>
    <p>In the course FSM exercise, each nickel moves the machine to the next amount. At 25¢, it releases candy, then returns to the waiting state. With no coin, it stays in its current state.</p>
    <img src="{{ '/assets/img/teaching-vending-fsm.svg' | relative_url }}" alt="Simple state diagram: 0, 5, 10, 15, 20, and 25 cents; a nickel advances each state, and the 25-cent state releases candy." loading="lazy" width="960" height="210">
  </section>

  <p class="teaching-mentors">Faculty mentors: <a href="https://ece.engineering.arizona.edu/faculty-staff/faculty/ratchaneekorn-kay-thamvichai">Ratchaneekorn “Kay” Thamvichai</a> (Fall) and <a href="https://ece.engineering.arizona.edu/faculty-staff/faculty/jyotikrishna-dass">Jyotikrishna Dass</a> (Spring).</p>
</div>
