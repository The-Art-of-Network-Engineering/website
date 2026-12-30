---
title: "When AI Writes Your Code, You Still Own the Consequences"
slug: "when-ai-writes-your-code-you-still-own-the-consequences"
publishedAt: "2026-12-30"
excerpt: "AI has opened a door that used to be closed to a lot of network engineers."
coverImage: "/blog-images/when-ai-writes-your-code-you-still-own-the-consequences.jpg"
episodeSlug: "when-ai-writes-your-code-you-still-own-the-consequences"
author: "Andy Lapteff"
---
AI has opened a door that used to be closed to a lot of network engineers.

For years, we were told that the future of networking was automation, that automation meant learning Python, and that if we wanted to remain relevant in our careers, we needed to develop skills that looked increasingly like those of a software developer.

Then generative AI came along.

Suddenly, a network engineer who had never written a line of Python could describe a problem in plain English and have a coding assistant generate a script. That script could become an application, the application could become a workflow, and the workflow could automate work that previously required hours of manual effort.

For people who understood the problems but lacked the programming skills to solve them, this was an extraordinary unlock.

But it also exposed a fundamental distinction: the ability to create software isn't the same as the ability to engineer, troubleshoot, and maintain reliable software.

What happens when that automation stops working? What happens when it returns the wrong result without generating an error? And what happens when the code you're deploying affects a network that thousands of people depend on?

At AutoCon 6, we sat down with software engineer and network automation educator Erika Dietrick, better known as Erika the Dev, to explore these questions on The Art of Network Engineering.

Erika isn't arguing that network engineers should stop using AI. She isn't suggesting that we all need to become professional software developers, either. She's offering something much more practical: a path toward developing enough coding literacy to take advantage of AI without surrendering the ability to understand the systems we build.

## The opportunity is real. So is the expertise gap.

One of the most exciting things about AI coding tools is that they allow people to act on ideas that were previously beyond their technical capabilities.

A network engineer might understand how to collect inventory, identify configuration drift, validate operational state, or generate a compliance report, but lack the programming experience to implement those workflows. Historically, that meant finding a developer, learning to code, buying a tool, or continuing to do the work manually.

AI gives that engineer another option.

The first working script can feel like a revelation. A process that took an afternoon now takes minutes. An idea that sat on a whiteboard for six months becomes something tangible.

We should celebrate that.

The challenge comes when the engineer mistakes the ability to generate the solution for the ability to understand it.

A script can produce the correct output with one set of inputs and fail with another. A workflow can succeed with an available API and behave incorrectly when the API times out. An application can work for its creator while failing to handle the concurrency, authorization, or data integrity requirements that emerge when other people depend on it.

None of those problems are unique to AI-generated software. They are longstanding software engineering problems. What's changed is how easily people without software engineering experience can now create systems that encounter them.

AI has lowered the barrier to producing code. It hasn't eliminated the complexity of operating software.

## Why generating code isn't software engineering

Erika has firsthand experience with the gap between building something that works and developing software that other people depend on.

She earned a master's degree in software engineering. During her studies, she built mobile and web applications, worked with databases, and used multiple programming languages. By the time she entered her first professional developer role, she had already demonstrated that she could write software.

And then she discovered how much more she had to learn.

The features she was assigned were part of real systems with existing code, dependencies, requirements, and business constraints. Knowing how to build applications in an academic environment hadn't prepared her to independently handle every problem she encountered in professional development.

That's not a failure of her education. It's an illustration of how much software engineering involves beyond code generation.

Consider a simple application that collects network inventory. At first, the requirement might sound straightforward: connect to devices, get their details, and write the information somewhere.

What should happen if one device can't be reached? Should the job fail, continue, or retry? If a device returns an unexpected response, should that record be omitted, flagged, or preserved for investigation? How will a reader distinguish a complete inventory from an incomplete one?

A script can technically execute successfully while failing to answer the business or operational question it was created to solve.

Those decisions have to come from somewhere. An AI coding assistant may suggest an implementation, but someone must understand the requirements well enough to evaluate whether that implementation is appropriate.

This is the distinction between writing code and engineering a system.

## The stakes change when the network depends on the software

Erika makes an important distinction early in the conversation: automating something for yourself isn't the same as automating something in a professional environment.

If you use AI to create a family to-do list and the application stops working, the consequences are relatively manageable. You can experiment, rewrite it, or abandon it.

Production network automation operates under different constraints.

Imagine an automation intended to update a configuration across hundreds of network devices. Some devices are reachable, some aren't, and some are running different software versions. A successful change may depend on the state of adjacent devices or on another part of the workflow completing first.

Who decides what conditions should prevent the change from proceeding? How do you identify a partial failure? When should the automation stop rather than continue? How will the team verify the network is actually in the intended state afterward?

These are illustrative engineering questions, not a claim that every automation requires identical safeguards. A read-only inventory collector carries different risks from a tool that changes routing policy across a production infrastructure.

But as the scope and consequences of the automation increase, the importance of understanding its behavior increases, too.

The person responsible for the network needs confidence that the software is doing the right thing, not merely that it is executing without an error.

## When automation creates more work than it removes

During the episode, Andy shared a practical example from The Art of Network Engineering's own business.

After spending months creating automations with Claude Code, he had systems that were supposed to collect metrics and keep information consistent across different parts of the business.

Initially, the experience was exciting. Tasks that had previously required manual effort were happening automatically.

Then the numbers began to disagree. The same information appeared differently across different systems, and Andy couldn't determine why.

Asking AI for another fix was easy. Understanding whether that fix addressed the underlying problem was much harder. Eventually, he found himself building dashboards and alerts to monitor the automations that were supposed to reduce his workload.

What began as a time-saving initiative became another technical system that needed maintenance.

The lesson isn't that Andy should never have experimented with AI. Erika explicitly recognizes the appeal and value of using AI to build personal or business projects that might otherwise be inaccessible.

The lesson is that until we develop the ability to understand and troubleshoot the systems we create, we can be trading one kind of work for another.

Erika's warning to the networking community is simple:

> "Do not assume expertise where it does not exist."

That applies to knowing how to deploy a tool just as much as it applies to believing we understand how the tool works.

## Do network engineers need to become software developers?

One of the most interesting moments in the conversation comes from Erika herself, a professional software developer:

> "The network engineering part of network automation is more important than the coding part."

Her point is that network engineers know the problems worth solving. They understand how networks behave, how failures propagate, which operational constraints matter, and what reliable infrastructure is supposed to look like.

Without that domain expertise, a team can write impressive software that solves the wrong problem.

Software engineers bring a complementary set of skills. They understand how to structure code, manage complexity, test behavior, and build systems that other people can maintain.

The difficulty is the industry's tendency to expect network engineers to be experts in both disciplines. Becoming proficient in networking takes years. So does becoming proficient in software development.

Erika and Andy discuss the alternative of pairing network engineers with software developers, allowing each discipline to contribute its strengths. A collaborative team can combine network knowledge with software engineering expertise rather than demanding that every engineer be equally proficient at both.

That doesn't relieve individual network engineers of the need to learn coding fundamentals. It changes the target.

We don't need every network engineer to become a full-stack developer. We need engineers who understand enough about software to communicate requirements, solve appropriate problems programmatically, inspect the results of AI-generated code, and recognize when they need additional expertise.

That's a much more achievable goal.

## Coding literacy, not coding mastery

So how much coding is enough?

This is the question Erika has dedicated much of her educational work to answering.

For many network engineers, learning to code feels like an enormous undertaking. Python courses lead into programming theory, object-oriented design, unfamiliar frameworks, and a long list of technologies that can seem disconnected from the practical networking problems they're trying to solve.

Erika advocates a more focused approach: learn the concepts needed to think programmatically, then practice them with network automation tasks.

In her separate AutoCon 6 lightning talk, she compares learning to code to learning to read. You wouldn't teach someone to read by handing them an advanced novel and explaining literary metaphors. You would start with the alphabet, build confidence, and gradually introduce more complexity.

Programming is a skill to practice, not an endless list of facts to memorize before you're allowed to build something useful.

During our podcast conversation, Erika identifies a manageable starting point for network engineers:

| Fundamental | Why it matters for network automation |
| --- | --- |
| Data types and variables | Represent things like device names, interfaces, addresses, and operational state. |
| Functions and conditional logic | Break tasks into reusable operations and decide what to do based on observed conditions. |
| Basic data structures | Organize devices and results using lists, sets, and dictionaries. |
| Troubleshooting and debugging | Determine why software behaves differently from what you expected. |
| Libraries | Reuse existing functionality instead of building every capability yourself. |
| API calls | Communicate with systems and exchange structured information. |
| Git | Track, review, and understand changes to code over time. |

This isn't intended to be an exhaustive software engineering curriculum. It's a starting point for developing the ability to solve problems with code.

Erika's example in the episode is an automation that connects to a group of switches, retrieves show-command output, and writes it to a file. A network engineer can already build useful read-only automation with these foundational concepts.

The goal isn't to memorize exactly how to write every statement in Python. AI can help with syntax. What matters is recognizing when you need a function, knowing how to organize a collection of devices, or understanding what the software should do when an operation fails.

Once those concepts make sense, the specific syntax of a language or the mechanics of a new tool become less intimidating.

## AI can become a shortcut around learning

There's another challenge here that isn't primarily technical.

Learning difficult things takes time and effort. Generating something with AI can produce a satisfying result almost immediately.

Erika refers to this phenomenon during the episode as the *TikTokification of coding*. When presented with the choice of struggling through an unfamiliar programming concept or asking AI to produce a working script, it's understandable that a busy network engineer might choose the second option.

And sometimes that's entirely reasonable. The engineer may need a result quickly, and the generated solution may be sufficient for the task.

The danger is repeatedly choosing the immediate result without developing the understanding that will make the next task easier.

Every time AI produces an answer, we have an opportunity to learn something. We can ask why a particular data structure was used, what a function is responsible for, or why an error occurred. We can modify the code ourselves, predict its behavior, and see whether our prediction was correct.

Alternatively, we can simply copy the output, move on, and ask the same kind of question the next time something breaks.

Both approaches may produce working software. Only one deliberately develops the engineer's competence.

## When should AI teach you, and when should it write your code?

Erika offers a useful framework in her separate AutoCon 6 lightning talk that complements what she discusses on the podcast.

It distinguishes three stages of learning and AI use.

**1. I write the code.** Build foundational literacy by writing and understanding working automation. Practice solving a networking problem with basic programming concepts, rather than immediately delegating the entire implementation.

**2. AI teaches me.** Once those foundations are in place, use AI to expand your understanding. Ask for explanations, examples, guided exercises, and feedback. A structured learning path can help prevent gaps that arise from studying disconnected topics.

**3. AI writes the code.** As competence and experience grow, delegate appropriate implementation tasks to AI. The key is retaining the ability to understand and review the result, and recognizing when it requires more expertise than you have.

The podcast adds an important nuance: learning does not necessarily have to be perfectly linear. Erika acknowledges that some engineers may be more motivated by building something with AI and learning the underlying concepts as they encounter problems.

The practical takeaway is not that experimentation should stop until an engineer passes an arbitrary knowledge test. It's that using AI to build something doesn't remove the need to learn, particularly when the software becomes important to the business or affects production infrastructure.

## Verification is not the same as understanding

Another question Erika raises in the podcast is how professional developers are responding to the sheer amount of code that AI can produce.

At some organizations, developers are debating the balance between traditional code review and automated verification. Tests can help establish whether software meets particular expectations, but they don't automatically prove that every relevant expectation was captured.

In her AutoCon talk, Erika illustrates the problem with an analogy: allowing AI to write the code, generate its own tests, and then declare success can resemble letting a student grade their own homework.

The point isn't that AI-generated tests are inherently useless. They can be valuable when the engineer understands the expected behavior, evaluates what is being tested, and identifies important gaps.

Think about a network compliance report. A test might verify that the report contains a row for every device returned by an API. But what if the API returned an incomplete list of devices? If the intended requirement is coverage of the entire managed inventory, testing the report against the incomplete response doesn't establish that the intended outcome was achieved.

An engineer must know what success actually means.

This is why independent expectations, representative failure cases, and operational verification matter. Passing tests is useful evidence. It isn't a substitute for engineering judgment.

## Start with a task you already understand

For network engineers looking for somewhere to begin, one of the advantages of learning to code in the context of networking is that you don't have to learn two unfamiliar subjects simultaneously.

Take a problem from your current work. Collect interface counters. Gather device inventory. Compare configuration snapshots in a lab. Start with read-only operations where you can verify the results manually.

Then ask yourself:

- What inputs does the script need?
- What output should it produce?
- What happens when a device is unavailable or returns unexpected data?
- Can I explain the function of each major part of the code?
- Can I change a requirement and adapt the implementation?
- Can I reproduce and investigate a failure?

Use AI to explain the concepts you don't understand. Ask it to help you develop a small exercise to practice that concept. Compare the automated output to the results you'd obtain manually.

Once you understand the code, use Git to capture your changes. As your projects grow, bring in additional expertise and safeguards where the consequences justify them.

The objective isn't a perfect script on day one. It's becoming someone who progressively understands more of what the software is doing and can make better decisions about how to use it.

## The future of network engineering is not about choosing between humans and AI

The arrival of AI has sparked a debate about what skills engineers will need in the future.

Should we learn Python? Should we learn agents? Should we spend our time understanding the latest framework? Or should we conclude that the technical knowledge underneath these abstractions is no longer relevant?

Erika's answer is grounded in fundamentals.

Once engineers understand how to solve problems programmatically, the next tool becomes easier to learn. A new AI coding assistant, programming library, or agent framework is less daunting when its underlying concepts build upon knowledge and experience that already exist.

Tools change. The need to solve problems, reason about systems, understand failures, and evaluate outcomes remains.

And in networking, the systems we build serve people and organizations that depend on them.

AI can help us build those systems faster. It can help us learn capabilities we once considered inaccessible. It can help engineers spend less time on repetitive work and more time on meaningful problems.

But it cannot absolve the people responsible for those systems of their professional responsibility.

Near the end of the episode, Erika puts it beautifully:

> "You use AI as a light to learn. It's lighting the path. It's not making us suddenly experts."

That's the opportunity in front of the networking community. Not to avoid learning, but to make learning accessible. Not to become experts in every discipline, but to build enough competence to work intelligently with the tools and people around us.

Because when AI writes your code, you still own the consequences.

## Learn to code with Erika the Dev

If you're a network engineer wondering where to begin, Erika has created a free course specifically designed to teach coding fundamentals in the age of AI.

- Learn through her [free Learn to Code Using AI course for network engineers](https://www.youtube.com/playlist?list=PLvfm4aNXLC8wiJs-YGVQXUwukv06z5NJS).
- Subscribe to [Erika the Dev on YouTube](https://www.youtube.com/@erika_thedev).
- Connect with [Erika Dietrick on LinkedIn](https://www.linkedin.com/in/erikadietrick/).

**Your turn:** If AI wrote all of your network automation tomorrow, how much of it would you feel confident troubleshooting yourself?

Listen to the full conversation with Erika Dietrick on [The Art of Network Engineering](https://artofnetworkengineering.com/episodes/when-ai-writes-your-code-you-still-own-the-consequences) or [watch it on YouTube](https://youtu.be/gKKmR3zTRVM).
