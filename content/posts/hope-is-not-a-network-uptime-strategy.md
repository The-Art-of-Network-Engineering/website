---
title: "Hope Is Not a Network Uptime Strategy"
slug: "hope-is-not-a-network-uptime-strategy"
publishedAt: "2026-12-16"
excerpt: "I spent years pushing configuration changes into production networks and hoping nothing would break."
coverImage: "/blog-images/hope-is-not-a-network-uptime-strategy.jpg"
episodeSlug: "hope-is-not-a-network-uptime-strategy"
author: "Andy Lapteff"
---
I spent years pushing configuration changes into production networks and hoping nothing would break.

I'd prepare my commands in Notepad++, schedule a maintenance window, execute the change, and monitor the network. Sometimes everything went according to plan. Other times, I discovered something about the network I hadn't anticipated. Unfortunately, I usually made those discoveries in production.

When Dr. [Ahmed Abutaleb](https://artofnetworkengineering.com/guests/ahmed-abutaleb) told me his team at Nokia IT had made roughly 100 network changes in a single week without breaking anything, I wanted to understand how. His team operates global data center infrastructure supporting critical manufacturing, financial, and research applications. These are production environments where network disruptions have real business consequences.

How did they make network operations so predictable?

## The Hidden Danger of Configuration Drift

When Ahmed joined Nokia IT, he discovered something familiar to many experienced network engineers: the networks weren't operating the way engineers had designed them. Years of maintenance windows, troubleshooting, emergency changes, and inconsistent documentation had introduced configuration drift.

I experienced this firsthand while managing redundant WAN routers. I'd occasionally discover that the prefix lists on our primary and backup routers didn't match. Everything appeared healthy until traffic failed over, exposing a problem that might have existed undetected for months.

Our redundancy wasn't providing the protection we thought it was.

Ahmed recognized that his team needed a better way to understand what the network was supposed to look like, what it looked like, and how to identify discrepancies between the two.

## Treating Network Infrastructure Like Software

Ahmed began exploring how his team could apply successful software development practices to network operations. They adopted Git for version control, establishing a record of their intended network configuration and allowing engineers to track what changed, when it changed, and who changed it. They also introduced on-change telemetry to receive feedback when network configurations or operational conditions changed.

Together, these capabilities gave the team a more reliable understanding of its infrastructure and the ability to identify unintended deviations from its design.

The network itself was no longer the source of truth. The intended configuration was.

## Breaking the Digital Twin Instead of Production

One of the most compelling stories Ahmed shared involved the migration of a major data center. His team needed to relocate part of a network fabric without disrupting the other fabrics connected to it.

Before making the production change, they recreated the environment in a digital twin and simulated the migration. During testing, they discovered unexpected BGP instability that could have disrupted traffic elsewhere in the network. They found the problem before touching production.

After testing again with a subsequent controller release, Ahmed's team successfully moved one of its largest data centers without disrupting the other connected fabrics. I thought back to the many overnight maintenance windows I'd spent troubleshooting unexpected behavior during network migrations.

Our digital twin was production.

A digital twin doesn't eliminate every possible risk, but it provides engineers with something I would have loved to have during those maintenance windows: evidence that a proposed change behaves as expected before it reaches the live network.

## Making Network Operations Boring

Ahmed's team also adopted intent as code, abstracting much of the complexity associated with configuring individual network devices. Rather than requiring engineers to manually configure BGP, EVPN, VRFs, and protocol timers for every routine change, the team developed validated design patterns that translate the desired outcome into the underlying configuration. Engineers can focus on defining what the network needs to accomplish instead of repeatedly implementing the same low-level details.

As someone who built a career configuring network devices through the CLI, I initially found this idea unsettling. Configuring those devices was a significant part of my professional identity. But the more I understood the operational benefits, the more compelling it became.

Why should we burden engineers with repetitive decisions the network architects have already made, tested, and validated?

## Where AI Fits Into Network Automation

Perhaps the most important detail in Ahmed's story is that much of this operating model existed before his team introduced AI. They had already established version control, validated designs, digital twins, and structured change management processes.

Today, an AI coding agent can help engineers describe a desired change in natural language, generate the appropriate intent, create a Git branch, run tests in a digital twin, and summarize the results for a human reviewer. Human approval remains part of the production change process.

Ahmed's team deliberately engineered that environment to support reliable operations before the AI ever touched it. That distinction matters. Giving an AI agent access to a network suffering from years of configuration drift and undocumented changes is a very different proposition.

## What Could Network Engineers Do With More Time?

For years, I told people I didn't have time to learn Python, Git, or network automation. I was too busy keeping the lights on.

The promise of automation was always that it would free engineers to do higher-value work. At the time, that sounded like a marketing message to me. Talking with Ahmed helped me understand what that could look like.

Engineers could spend more time improving network designs, investigating complex problems, developing new skills, mentoring colleagues, and preparing their infrastructure for future demands. They might even spend fewer nights troubleshooting preventable outages.

I don't expect every organization to adopt Ahmed's approach overnight. But I do think every network team should examine how it manages configuration drift, validates changes, and reduces opportunities for human error.

Hope is not a network uptime strategy. We can engineer something better.

---

My full conversation with Dr. Ahmed Abutaleb goes deeper into how his team is making global production networks more reliable, one validated change at a time.

Listen to the full conversation with Ahmed Abutaleb on [The Art of Network Engineering](https://artofnetworkengineering.com/episodes/hope-is-not-a-network-uptime-strategy) or [watch it on YouTube](https://youtu.be/kTQEH_AWieA).

*Disclosure: Ahmed and I are colleagues at Nokia. This episode was not sponsored.*
