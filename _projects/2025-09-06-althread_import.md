---
layout: project
title: "(Internship) Improving the Modularity
and Robustness of the Althread Language"
description: "Internship within the Computer Science Department at the University of Strasbourg"
date: "6 September 2025"
---

During my first-year master's internship with Professor [Quentin Bramas](https://bramas.fr/), I added a module system to [Althread](https://althread.github.io), an educational language for modeling and verifying distributed systems.

After comparing module designs in Promela, TLA+, Python, JavaScript, and Go, I implemented namespace-based imports with local files, remote dependencies, circular-import detection, and visibility rules for private functions and programs.

<figure>
    <img src="/assets/projects/althread_import/language_comparison.001.png" alt="Table comparing Promela, TLA+, Python, Go and Althread import system designs."/>
    <figcaption>Key aspects of Promela, TLA+, Python, Go and Althread import system designs.</figcaption>
</figure>

I also completed support for cross-function and nested calls, implicit returns, and control-flow checks that require non-void functions to return on every path. In the [web IDE](https://althread.github.io/editor/), I added a virtual file system and package manager so imports and remote dependencies could run in WebAssembly.

#### Related Documents

- [Defense Presentation](../../assets/projects/althread_import/internship_defense.pdf)
- [Report](../../assets/projects/althread_import/internship_report.pdf)
