---
title: "The Agent That Stopped After One Router"
slug: "the-agent-that-stopped-after-one-router"
publishedAt: "2026-12-09"
excerpt: "John Capobianco got a successful response back from the NetBox API. We clicked into NetBox, and there it was. R1. The device type, the role, the site, the platform, the serial number. All the stuff you'd expect to see when documenting a router."
coverImage: "/blog-images/the-agent-that-stopped-after-one-router.jpg"
episodeSlug: "ai-agents-in-network-engineering-building-testing-and-trust"
author: "Andy Lapteff"
---
John Capobianco got a successful response back from the NetBox API. We clicked into NetBox, and there it was. R1. The device type, the role, the site, the platform, the serial number. All the stuff you'd expect to see when documenting a router.

But where was R2?

The agent had stopped. It had encountered a problem verifying one of the fields it had written to NetBox, and rather than continue creating records, it reported what it had completed and what still needed doing.

We were doing a live demo at AutoCon. John had built an AI agent in front of me, and it had only completed part of the job.

I think that was one of the more interesting things we saw all day.

John joined me on The Art of Network Engineering to walk through iTential's Flow AI platform and show me how he's building agents.

If you've followed my conversations with John over the years, you know there's a fair amount of me interrupting him to ask what something means. This conversation was no exception.

One of the things I was struggling with was the distinction between a skill and a tool.

John pulled up a change management skill that describes how to work with Jira. It contained operational procedures, instructions on when to use the skill, and a verification checklist at the bottom.

Then he showed me the MCP tools that he could give an agent.

"The skills are like the little manual you get with your IKEA furniture, and the tools are like the little Allen key that you get."

That clicked for me.

Knowing how to connect to something and knowing what to do once you're connected are two very different things. And there's an enormous amount of procedural knowledge in network engineering that we tend to take for granted.

Think about the DNS record you have to create once every couple of months. I was confused nearly every time I had to do it. It wasn't something I worked with every day, and I'd have to reacquaint myself with the process.

What if we could capture that process in a human-readable, version-controlled document and make it available to an agent alongside the tools it needs to do the work?

That's what a skill looks like.

But the example John built during our conversation was something much closer to my heart as a former production network engineer. Documentation.

He had a couple of routers running in Cisco Modeling Labs. He wanted to get the device information and IP addresses into NetBox. Rather than manually building the agent through the GUI, John opened Codex in VS Code and used the iTential builder skill.

He described what he wanted. He specified the tools, the model, the project, the permissions, and a human approval checkpoint before the agent wrote anything to NetBox.

He also got a question back. Which NetBox site should the devices belong to?

John decided to create a new AutoCon site.

I liked seeing that interaction. The original request hadn't specified it, so John got to make that call himself before he built the agent.

Once the agent was running, we could see the commands it was issuing, the tool calls, and the input and output from those calls. We could see who initiated the session and what triggered it.

Eventually, John received an approval request containing 18 proposed NetBox inventory writes.

Nothing had changed yet.

He reviewed the proposed changes, entered his approval, and submitted it. The agent then went back and ran additional commands to validate some information before beginning the writes.

Watching this, my brain went straight to change management.

John described something that will probably sound familiar to anyone who's worked a maintenance window. You've got a change scheduled for Friday night, and you're trying to figure out when to update the documentation.

You could do it Friday afternoon, but what happens if you roll back? Now your documentation reflects a network that doesn't exist.

You could do it after the change, but it's three in the morning and you've been working all night. Are you really going to spend another couple of hours updating diagrams and inventory?

Maybe you'll do it tomorrow.

John called this the drift between the source of truth and the source of reality.

What interested me about the agent was that it could tie documentation directly to the change completing, instead of to someone remembering to open IPAM the next morning and update every address.

And we could start much smaller than that.

John recalled asking a room of 400 engineers at AutoCon who knew whether every interface on their network was healthy. According to John, not one hand went up.

Gathering interface counters and testing for errors, drops, and congestion doesn't require making configuration changes. It's useful operational work that we could begin exploring with read-only access.

The platform lets administrators restrict which tools an engineer can even see when building an agent. If I'm in a read-only builders group, the write tools aren't available to me. That's a different kind of protection from putting instructions in a prompt telling an agent not to change anything.

I had been hearing the word governance quite a bit. Seeing those controls made the word considerably less abstract for me.

There's still a question that I kept coming back to throughout our conversation, though.

How do I know it did the right thing?

John showed me infraagentskills.ai, an open source collection of infrastructure skills that, at the time of our conversation, contained 335 skills covering 82 vendors. You don't need to be an iTential customer to use them.

We looked at a skill containing procedures for provisioning an F5 virtual IP. I wanted to know who had written it. Was it the vendor? Had somebody tested it? How much confidence should I have in those procedures?

Those are questions we're going to have to ask.

John said something particularly interesting when we got onto the subject of writing code. He told me he doesn't spend his time reading and writing code anymore.

"I read and write tests."

And that brings me back to R1.

The demo wasn't a complete success. The agent created some records, encountered a verification problem, and stopped with work outstanding. We had an audit trail and could inspect the records it had created. We'd still need to investigate the failure and establish whether it was safe to continue.

John was also clear that he'd skipped some of his normal development steps for the sake of the demo. In production, he'd recommend working through requirements, feasibility testing, and design before building the agent.

I can see myself getting excited about how little effort it takes to create one of these things. But the easier it becomes to build an agent, the more attention I think I'll be paying to the tests that tell me whether it's ready to run.

I want to know that my agent knows how to do the work.

I also want to know that it knows when to stop.

Listen to the full conversation with John Capobianco on [The Art of Network Engineering](https://artofnetworkengineering.com/episodes/ai-agents-in-network-engineering-building-testing-and-trust).
