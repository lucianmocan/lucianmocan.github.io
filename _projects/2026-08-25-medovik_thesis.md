---
layout: project
title: "(Master's Thesis) Medovik: Simplifying Porting to Trusted Execution Environments"
description: "Master's thesis internship at the Prescience Lab, Northwestern University"
date: "25 August 2026"
---

For my master's thesis at the University of Strasbourg, I spent seven months at Northwestern University's [Prescience Lab](http://www.presciencelab.org/) with Professor [Peter Dinda](http://www.pdinda.org/). I built **Medovik**, a model and prototype for running existing applications inside Trusted Execution Environments (TEEs) without a manual port.

The work was part of [Privacy Backplane](https://privacy-backplane.org/), a project about control over IoT data capture and use. TEEs isolate code from the operating system, but their Secure World operating systems lack the Linux runtimes, libraries, and drivers that many applications need. One target was [ERASE](https://privacy-backplane.org/papers/qiao25sep.pdf), the lab's video-redaction application for people who haven't opted into image capture.

Medovik runs the unmodified application through emulation inside the TEE, then uses profiling to identify expensive functions. Developers can replace those functions through a "punch-through" mechanism while leaving the rest of the application unchanged. I built the prototype on a ROCKPro64 board, with the Bochs x86_64 emulator compiled to WebAssembly inside OP-TEE.

<figure>
    <img src="/assets/projects/medovik_thesis/medovik_model.png" alt="Diagram comparing a traditional TEE port, which splits the application, OS, and drivers across Normal and Secure Worlds, with the Medovik model, which preserves the original stack inside TEE-hosted compatibility layers and adds profiling-guided punch-through for hot code paths."/>
    <figcaption>Medovik runs the original stack inside the TEE and replaces hot functions through punch-through.</figcaption>
</figure>

Across CoreMark, the NAS benchmark suite, SPEC CPU2017, and ERASE, every workload ran without porting, at a geometric-mean slowdown of about **125x** relative to native. Punch-through reduced the slowdown by roughly an order of magnitude for two SPEC workloads and ERASE.

I also explored using LLMs to predict hot functions from source code without running the program. This became my first lead-author paper, submitted with Professor Dinda and Michael Polinski to [PLOS 2026](https://www.plos-workshop.org/2026/), co-located with [SOSP](https://sigops.org/s/conferences/sosp/2026/).

#### Related Documents

- [Thesis](../../assets/projects/medovik_thesis/thesis.pdf)
- [Defense Presentation](../../assets/projects/medovik_thesis/defense_presentation.pdf)
- [Poster (GCASR 2026)](https://gcasr.org/2026/pdfs/posters/Mocan_Lucian_MedovikEnablingx86Linux%20-%20Lucian%20Mocan.pdf)
