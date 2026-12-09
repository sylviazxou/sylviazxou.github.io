---
title: Hinge Research
subtitle: From Product Observation to Software Engineering
description: An independent engineering study inspired by Hinge, with five working prototypes and an ongoing technical investigation.
date: 2026-12-09
category: Engineering Research
status: In Progress
project_statuses:
  - label: Engineering Prototypes
    value: Completed
  - label: Independent Technical Investigation
    value: In Progress
repository: https://github.com/sylviazxou/HingeResearch
cover_art: matching
featured: true
weight: 10
structured_exhibition: true
aliases:
  - /collections/modern-dating/
---

## Research Motivation

This independent software engineering project takes observable behavior in Hinge as a starting point for questions about retrieval, matching, ranking, event processing, and media delivery. The prototypes explore possible designs. They do not describe Hinge’s internal architecture or use Hinge user data.

## Research Methodology

The initial prototypes were built with AI-assisted implementation and evaluated against baselines using synthetic workloads, automated tests, and documented experiments. The independent technical investigation is in progress. This page will be updated with code reading, experiment reproduction, and interpretations as that work is completed.

## Engineering Studies

### 01 — Geospatial Candidate Retrieval Engine {#study-01}

In the recorded benchmark with one million synthetic users, the clustered 25 km query had a median of **25.123 ms with a full scan and 1.725 ms with the grid index** (14.6×). [Module documentation and results][geospatial]

{{< exhibition-study "01" >}}
**Product Observation**  
Notes on location and distance preferences to be added.

**Research Question**  
How can a system retrieve nearby eligible candidates efficiently?

**Initial Hypothesis**  
To be documented before independent replication.

**Technical Foundations**  
Reading notes on distance calculations and spatial indexes to be added.

**System Design & Implementation**  
Architecture diagram and code walkthrough to be added.

**Experiments & Results**  
Independent results and a comparison chart to be added.

**Engineering Trade-offs**  
Reserved for observations on query latency, index cost, and dataset shape.

**Personal Reflection**  
To be added after the study.
{{< /exhibition-study >}}

### 02 — Concurrent Matching Engine {#study-02}

The two corrected implementations completed **96,000 benchmark calls without a detected invariant violation** in the documented workloads. Separate deterministic race tests exercised the unsafe baseline. [Module documentation and results][matching]

{{< exhibition-study "02" >}}
**Product Observation**  
Notes on how mutual likes become matches to be added.

**Research Question**  
How can concurrent requests create exactly one record for a reciprocal match?

**Initial Hypothesis**  
To be documented before independent replication.

**Technical Foundations**  
Reading notes on race conditions, transaction isolation, and idempotency to be added.

**System Design & Implementation**  
Request timeline and code walkthrough to be added.

**Experiments & Results**  
Independent race and replay experiments to be added.

**Engineering Trade-offs**  
Reserved for a comparison of the mutex and database approaches.

**Personal Reflection**  
To be added after the study.
{{< /exhibition-study >}}

### 03 — Feed Generation System {#study-03}

At 100,000 synthetic candidates, median Top-20 selection time was **93.09 ms with a full sort and 31.03 ms with a bounded heap** for the unique-query workload. [Module documentation and results][feed]

{{< exhibition-study "03" >}}
**Product Observation**  
Notes on the order and continuity of recommendations to be added.

**Research Question**  
How can a system surface top-ranked candidates and keep pagination consistent?

**Initial Hypothesis**  
To be documented before independent replication.

**Technical Foundations**  
Reading notes on Top-K selection, caches, and snapshots to be added.

**System Design & Implementation**  
Ranking and pagination diagram to be added.

**Experiments & Results**  
Independent timing and pagination checks to be added.

**Engineering Trade-offs**  
Reserved for observations on CPU cost, memory, and snapshot freshness.

**Personal Reflection**  
To be added after the study.
{{< /exhibition-study >}}

### 04 — Reliable Event Processing System {#study-04}

The reliable prototype recovered correctly in **18 of 18 process-exit trials** across six crash windows. The separate benchmark recorded no missing or duplicate local notification effects across 7,200 matches in the reliable implementation. [Module documentation and results][events]

{{< exhibition-study "04" >}}
**Product Observation**  
Notes on the relationship between a match and its notification to be added.

**Research Question**  
How can local notification effects recover after a failure without being duplicated?

**Initial Hypothesis**  
To be documented before independent replication.

**Technical Foundations**  
Reading notes on outbox and inbox patterns, retries, and acknowledgements to be added.

**System Design & Implementation**  
Delivery sequence and failure-window diagrams to be added.

**Experiments & Results**  
Independent failure-injection results to be added.

**Engineering Trade-offs**  
Reserved for observations on retries, durability, and the scope of the delivery guarantees.

**Personal Reflection**  
To be added after the study.
{{< /exhibition-study >}}

### 05 — Adaptive Multimedia Delivery System {#study-05}

In the changing-link simulation without prefetch, adaptive delivery used **27.3% fewer payload bytes** and had **26.4% lower modeled median end-to-end latency** than fixed high quality. These results are modeled network outcomes. [Module documentation and results][multimedia]

{{< exhibition-study "05" >}}
**Product Observation**  
Notes on image delivery under changing connection conditions to be added.

**Research Question**  
How can an image client choose quality as network conditions fluctuate?

**Initial Hypothesis**  
To be documented before independent replication.

**Technical Foundations**  
Reading notes on compression, HTTP delivery, and caching to be added.

**System Design & Implementation**  
Image pipeline and client decision diagrams to be added.

**Experiments & Results**  
Independent reproduction, comparison plots, and measured-network follow-up to be added.

**Engineering Trade-offs**  
Reserved for observations on image quality, latency, and bandwidth.

**Personal Reflection**  
To be added after the study.
{{< /exhibition-study >}}

## Experimental Findings

**P0 Release v0.5.0** completed five runnable engineering prototypes. The repository reports **133 passing automated tests** in the final regression. The results above come from the recorded prototype experiments. Earlier performance measurements were retained from their original runs. The prototypes were evaluated individually, with the event-processing module extending the matching module. [Repository overview and regression summary][overview]

## Technical Reflections

Reserved for notes on what holds up during independent reproduction, what depends on the experimental setup, and which design decisions warrant a second look.

## Future Research

The next step is to read and reproduce the five studies independently. Follow-up questions and experiments will be added here as that work progresses.

[overview]: https://github.com/sylviazxou/HingeResearch/blob/8696b3d2ecc6a2e32c9de617fb913c5c6ff552cb/README.md
[geospatial]: https://github.com/sylviazxou/HingeResearch/blob/8696b3d2ecc6a2e32c9de617fb913c5c6ff552cb/modules/geospatial/README.md
[matching]: https://github.com/sylviazxou/HingeResearch/blob/8696b3d2ecc6a2e32c9de617fb913c5c6ff552cb/modules/concurrent_matching/README.md
[feed]: https://github.com/sylviazxou/HingeResearch/blob/8696b3d2ecc6a2e32c9de617fb913c5c6ff552cb/modules/feed_generation/README.md
[events]: https://github.com/sylviazxou/HingeResearch/blob/8696b3d2ecc6a2e32c9de617fb913c5c6ff552cb/modules/reliable_events/README.md
[multimedia]: https://github.com/sylviazxou/HingeResearch/blob/8696b3d2ecc6a2e32c9de617fb913c5c6ff552cb/modules/multimedia/README.md
