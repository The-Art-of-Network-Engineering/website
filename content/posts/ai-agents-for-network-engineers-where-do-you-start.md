---
title: "AI Agents for Network Engineers: Where Do You Start?"
slug: "ai-agents-for-network-engineers-where-do-you-start"
publishedAt: "2026-12-09"
excerpt: "I've spent a good portion of my career trying to keep up with the technical innovations that continue to appear in network engineering."
coverImage: "/blog-images/ai-agents-for-network-engineers-where-do-you-start.jpg"
episodeSlug: "ai-agents-for-network-engineers-where-do-you-start-john-capobianco-itential-sponsored"
author: "Andy Lapteff"
---
I've spent a good portion of my career trying to keep up with the technical innovations that continue to appear in network engineering.

When network automation started gaining momentum, I resisted. I knew routing and switching. I knew how to troubleshoot networks. I wasn't interested in becoming a software developer.

Fortunately, people like [John Capobianco](https://artofnetworkengineering.com/guests/john-capobianco) helped me understand what was possible.

Now, with the emergence of AI agents, Model Context Protocol (MCP), and agent skills, I'm asking familiar questions. How does all of this work? How does it fit into network operations? Where should I start?

John joined me on The Art of Network Engineering for an episode sponsored by Itential to help answer those questions.

Rather than spend an hour talking about the potential of AI, we built an agent live using Itential Flow AI.

## What is an AI agent?

One of my objectives during this conversation was to understand what makes an AI agent different from the network automation tools we've been using for years.

John demonstrated how an agent brings together several components:

- Instructions: Define what you want the agent to accomplish with a prompt.
- Large language models (LLMs): Provide the agent with reasoning capabilities.
- Tools: Enable the agent to retrieve information or take actions, for example through APIs, scripts, or MCP-connected services.
- Agent skills: Provide the procedural knowledge and context needed to perform specific tasks.
- Governance: Establish permissions and operational controls around what agents can do.

Individually, these concepts can sound overwhelming. Seeing how they work together in a real-world network automation use case made them easier to understand.

## Understanding tools and agent skills

John explained the difference between [MCP tools](https://www.itential.com/resource/guide/the-ultimate-mcp-guide-for-network-automation/?utm_source=aone&utm_medium=paid-program&utm_campaign=episode) and agent skills using an IKEA analogy.

Think about the instruction manual that comes with a piece of furniture and the little Allen key you use to assemble it.

The manual is the skill. The Allen key is the tool.

Tools give agents the ability to interact with external systems. MCP is one way to make tools available to an agent. Agent skills provide guidance on how to perform tasks using those capabilities.

For example, a tool might allow an agent to create a device record in NetBox. A skill could describe how to structure that record, what information to collect, and how to verify the results.

This distinction helped me understand how we can build the operational knowledge we've accumulated as network engineers into AI agents.

## Building an agent with Itential

During the episode, John walked through agent configuration in Itential FlowAI's GUI interface, then used Codex and [Itential Builder Skills](https://www.itential.com/itential-ai-skills/?utm_source=aone&utm_medium=paid-program&utm_campaign=episode) to build the agent through natural-language instructions.

The use case was something most network engineers can relate to: keeping network documentation up to date.

John wanted an agent to gather information from routers in Cisco Modeling Labs (CML) using pyATS and synchronize that information with NetBox.

Using natural language, he described the task, identified the tools the agent should use, and requested a human approval checkpoint before the agent wrote anything to NetBox.

[Itential's platform](https://www.itential.com/cloud-platform/?utm_source=aone&utm_medium=paid-program&utm_campaign=episode) provided the environment to create, run, and govern the agent.

We watched as the agent collected device information, compared it with NetBox, and presented 18 proposed inventory writes for human review.

John approved the proposed changes, and the agent proceeded with additional validation.

The demonstration wasn't perfect. The agent encountered a verification issue after creating the first router record and stopped before completing the remaining work.

That was an important part of the learning experience. Building agents is becoming more accessible, but testing, validation, and operational judgment still matter.

## Where does Itential fit into the agentic AI landscape?

You can experiment with AI agents using tools like Codex or Claude Code. But how do you take those individual experiments and make them available to an entire network operations team?

How do you manage permissions, control access to infrastructure, integrate approval processes, and maintain an audit trail? How do you make agents production-ready?

This is where Itential's platform shines.

John demonstrated and discussed several capabilities that help bridge the gap between experimenting with agents and putting them to work in an operational environment:

- Role-based access control and fine-grained tool permissions
- Human-in-the-loop approvals through Work Center
- Agent execution history and visibility into tool calls
- Integration with existing infrastructure and operational systems
- Infrastructure connectivity and reusable script and playbook execution through Itential Gateway
- Reusable agents you can schedule or trigger through APIs
- Orchestration of AI agents alongside deterministic automation workflows
- A path from validated agent behavior to deterministic workflows through Spec-Driven Development

Rather than requiring engineers to assemble all of these capabilities independently, Itential brings them together in a common platform.

## Do AI agents replace traditional network automation?

Agents look like automation on steroids, so I asked John, "why would I use an AI agent to accomplish something I could already do with Python?"

His answer highlighted the amount of development and maintenance work involved in building traditional automation.

A script that synchronizes network inventory with NetBox might require device connectivity, data parsing, API integrations, data transformations, credential management, error handling, and ongoing maintenance.

AI agents equipped with the appropriate tools and skills can help reduce some of that work.

But one of the more interesting aspects of Itential's approach is that engineers don't have to choose exclusively between agents and traditional workflows.

John described how an agent could be used to explore an operational process that requires reasoning. Once that process becomes sufficiently well understood and predictable, you could implement it as a deterministic workflow.

That means you can use AI where reasoning adds value and established automation techniques where predictable execution makes more sense.

## Where should network engineers start with AI agents?

If I were still working in production network operations, I'd start with the everyday tasks that consumed most of my time.

Network documentation is a great example, but there are plenty of other opportunities:

- Collecting interface statistics and identifying errors or drops
- Performing routine network health checks
- Discovering discrepancies between network state and inventory
- Gathering pre-change and post-change validation data
- Producing operational reports for shift handoffs

Starting with read-only infrastructure access provides an opportunity to learn how agents behave and evaluate their output before introducing more consequential operations.

Begin with a manageable problem that delivers real value.

## Open-source infrastructure agent skills

John introduced Itential's [open-source infrastructure agent skills](https://infraagentskills.ai/?utm_source=aone&utm_medium=paid-program&utm_campaign=episode) initiative, a community resource for sharing procedural knowledge across networking, security, and cloud technologies.

At the time of recording, the collection included 335 skills covering 82 vendors, with contributions from 32 people.

Engineers don't need to be Itential customers to explore or use these skills in compatible AI tools.

John demonstrated installing a load-balancing skill directly into Codex and using it to retrieve procedures for provisioning an F5 virtual IP.

As with any community-contributed resource, engineers should review and validate skills before using them in production. But making this knowledge accessible creates an interesting opportunity for the infrastructure community to learn and build together.

## The changing role of the network engineer

John compared AI agents to the abstraction introduced by wireless LAN controllers.

When he was responsible for thousands of wireless access points, he didn't configure every access point individually. He configured the controller that managed them.

He sees AI agents as another potential layer of abstraction, with network engineers increasingly responsible for building, testing, maintaining, and operating the agents that interact with infrastructure.

That doesn't make our networking knowledge irrelevant.

Understanding protocols, operational requirements, failure domains, and infrastructure behavior is essential when defining what agents should accomplish and evaluating whether they've done it correctly.

The tools may be changing, but our experience and judgment still matter.

## Build your first AI agent

I've always appreciated John's commitment to education. He doesn't just tell people what technology can do. He shows them how to use it.

Itential is offering a free, three-hour virtual workshop where participants can build and orchestrate AI agents, use MCP tools, and work with real lab infrastructure.

It's an opportunity to put what we've explored in this episode into practice.

Register for Itential's hands-on workshop: <https://bit.ly/virtual-workshop-aone>
Learn more about Itential: <https://itential.com/aone>

If you've been trying to understand where AI agents fit into your career as a network engineer, start by building something. You might be surprised by what's possible.

This article accompanies an episode of The Art of Network Engineering sponsored by Itential.

Listen to the full conversation with John Capobianco on [The Art of Network Engineering](https://artofnetworkengineering.com/episodes/ai-agents-for-network-engineers-where-do-you-start-john-capobianco-itential-sponsored).
