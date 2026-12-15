---
title: "Our Digital Twin Was Production"
slug: "our-digital-twin-was-production"
publishedAt: "2026-12-30"
excerpt: "We had two routers providing redundancy for a service in one of the data centers I used to work in. We had an A side and a B side, different carriers, and route maps calling prefix lists to filter routes. Pretty standard stuff for a WAN engineer."
episodeSlug: "beyond-the-cli-running-networks-with-intent-as-code"
author: "Andy Lapteff"
---
We had two routers providing redundancy for a service in one of the data centers I used to work in. We had an A side and a B side, different carriers, and route maps calling prefix lists to filter routes. Pretty standard stuff for a WAN engineer.

Invariably, we would find that the prefix lists on the two routers were different. Somebody had added a customer's prefix to the A-side router and never added it to the B-side router.

Everything worked. Nobody called. We had redundancy, or at least we thought we did.

Then we'd take the A-side router down for maintenance and the customer would go hard down. The maintenance itself wasn't necessarily the problem. We had a problem sitting in our network for who knows how long, and the maintenance exposed it.

How many of those are sitting in your network right now?

I got to spend some time in Santa Clara with Dr. Ahmed Abutaleb for episode of The Art of Network Engineering podcast. Ahmed has spent about 30 years working across Lucent, Alcatel-Lucent and Nokia, starting in RF engineering and eventually moving into enterprise IT networks.

The networks he works on support manufacturing, factories, research and development, financial applications and customer-facing services across the globe.

And something he told me before we recorded this episode stuck with me. His team had made around 100 changes to their network in a week without breaking anything.

I spent roughly a decade working in production data centers. I wanted to understand how that was possible.

Before Ahmed joined IT, he worked on validated designs for telco cloud deployments. He would build things in a lab, test them and produce designs that customers could implement. He thought it should be relatively easy to build a stable, well-documented network.

Then he got into IT.

One of his first experiences was an audit of the existing data center networks. Different vendors, inconsistencies in configurations, deviations from the original designs, and configurations that nobody could explain.

The networks were stable. Until somebody touched them.

Think about what happens during an eight-hour overnight maintenance window. You encounter something unexpected, troubleshoot it, make an adjustment and get the service working. How many of us then go back and revise the original design documentation before going home?

Ahmed brought up an interesting distinction in our conversation. There's nothing inherently wrong with a network deviating from its original design. Networks need to evolve. New services come along, new features become available and business requirements change.

The problem is when the network changes and our understanding of it doesn't.

Ahmed had previously attended a conference where somebody presented the idea of applying software development practices to network operations. He loved the idea but was disappointed that there weren't any examples of customers running their networks this way.

When he got the opportunity to address the problems he was seeing in IT, he started looking for tools. He wanted a versioning system, so he Googled versioning systems and found Git.

I asked him if he was a developer. He had some experience with C from years ago, but he wasn't coming into this with a background in modern software development. He was a network guy looking for a solution to a network problem.

When things broke in my production environment, one of our first questions was whether the outage was change-related. We'd go into Remedy, find the change record, figure out which devices somebody touched and look through their change script. We'd pull configuration backups and run a diff.

All while customers were down.

Git gives Ahmed's team a structured history of changes to the intended network configuration. They can see what changed, when it changed and who changed it. Engineers can work on a branch, test their proposed changes, have them reviewed and merge them into main.

But that only solves part of the problem. What happens when the configuration on a device changes outside that process?

Ahmed made a point that I think is worth spending some time on.

"The network should not be the source of truth."

I had always gone to the device to find out how the network was configured. That tells me what's there, but it doesn't necessarily tell me what should be there.

Those are two very different things.

Ahmed's team uses on-change telemetry to get feedback from the network. If somebody changes a BGP parameter, the system can be notified of that configuration change even if BGP remains up and traffic continues flowing.

The system has something to compare that change against because the intended configuration lives outside the device. You don't have to wait for an outage to discover that you've drifted from your design.

I wish I'd had something like that for those prefix lists.

The part of our conversation that blew my mind was a story Ahmed told me about a data center migration. His team had to vacate a room containing part of a fabric that other parts of the network depended on.

They needed to relocate a parent fabric without disrupting its children.

Because their network definitions lived in Git and were deployed through a Kubernetes-based controller, they could take those definitions and feed them to another instance of the controller in a simulated environment. Same network software, same deployment mechanism, but without the production hardware.

They could bring up test tools alongside the digital twin, establish BGP sessions, pass traffic through the fabric and observe what happened during the migration.

During testing with an early controller release, BGP flapped throughout the system.

In the twin.

They later repeated the testing with the generally available release and the problem didn't occur. They went on to move one of their largest data centers, supporting factories and financial applications, without disrupting the other fabrics.

I thought back to the migrations I'd worked on. There always seemed to be some static route or configuration left over from an old break-fix that we didn't know about until we black-holed somebody's traffic.

Ahmed's team got to discover an unexpected routing event without involving their customers.

There is another aspect to what his team built that I find compelling. They've broken their data center designs into smaller, independently validated templates. An engineer who needs to provision a subnet can define its VLAN, address range and security domain without having to configure the underlying EVPN components.

As somebody who spent years studying networking protocols and getting comfortable in the CLI, that makes me a little twitchy. Configuring those things was my job. It was what I was good at.

But knowing how to configure BGP and knowing whether a proposed change will disrupt a production network are different skills. Having spent years developing the former didn't necessarily give me the latter.

I knew my commands. I peer-reviewed my changes. I sat through change advisory boards. I did pre-checks and post-checks and waited for customers to validate their applications.

What I couldn't do was run tomorrow night's maintenance window today and see what happened.

Our digital twin was production.

Listen to the full conversation with Ahmed Abutaleb on [The Art of Network Engineering](https://artofnetworkengineering.com/episodes/beyond-the-cli-running-networks-with-intent-as-code) or [watch it on YouTube](https://youtu.be/kTQEH_AWieA).
