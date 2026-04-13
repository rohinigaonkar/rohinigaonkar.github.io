## What It Is

A [personal tech content portfolio](https://rohinigaonkar.github.io/) — a single-page timeline that aggregates everything I've created and contributed to across platforms. Think of it as a living résumé of my work as a Senior Developer Advocate at AWS, but one that actually shows the work instead of just listing bullet points.

The site pulls together:

- Blog posts from DEV.to and community.aws
- Conference talks from AWS re:Invent, AWS Summits, and community meetups
- YouTube videos from my channel covering containers, serverless, certifications, and career advice
- GitHub repositories across both my personal and work accounts
- Social posts and highlights from LinkedIn and Instagram

Everything is displayed on a clean timeline, sorted by date, with year separators so you can see the arc of topics I've covered — from early observability and serverless content, through containers and Kubernetes, to the recent wave of generative AI and vibe coding.

## How It Works

The stack is intentionally simple — plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step, no dependencies. Just open `index.html` and you're good.

The content lives in a single `content.js` file as a structured JavaScript array. Each entry follows a consistent schema: platform, type, title, description, URL, date, tags, and optional metadata (like GitHub stars/forks or video duration). This makes it easy to add new entries manually or programmatically.

There's a hybrid refresh approach. A `refresh.js` Node script fetches the latest from the DEV.to and GitHub APIs, merges them with manually curated entries (AWS talks, YouTube videos, Instagram posts), and writes everything back to `content.js`. Manual entries are preserved across refreshes — so I never lose the stuff that can't be auto-fetched.

On the frontend, `app.js` handles filtering by content type (blogs, videos, repos, talks, social) and a search bar that matches against titles, descriptions, tags, and platforms. The UI uses a timeline layout with platform-colored badges, tag chips, and GitHub repo stats — all responsive down to mobile.

## Why I Built It This Way

I wanted something I could maintain with zero friction. No CMS to log into, no database to manage, no deploy pipeline to babysit. Adding a new talk or blog post is just adding an object to an array. Running `node refresh.js` pulls in the latest from APIs. And because it's static HTML, it can be hosted anywhere — GitHub Pages, S3, Netlify, wherever.

The timeline format felt right because my content spans 2015 to 2025, and seeing it chronologically tells a story. You can watch the topics evolve: early infrastructure-as-code and serverless work, a deep dive into containers and Kubernetes, sustainability-focused architecture, and more recently generative AI with Bedrock, Amazon Q, and MCP integrations.

This was my first time using Kiro, and I have to say — it was a great experience for someone getting back into the groove. Kiro is an AI-powered IDE built by AWS, and it felt less like learning a new tool and more like pair-programming with a patient, knowledgeable colleague.

Here's what stood out:

**It understood the whole project, not just one file.** I could describe what I wanted at a high level — "build me a portfolio site that aggregates my content from multiple platforms" — and Kiro helped scaffold the structure, the data schema, the rendering logic, and the styling. It wasn't just autocompleting lines; it was thinking about the architecture with me.

**The iteration loop was fast.** I'd describe a feature ("add filtering by content type"), and Kiro would generate the code, I'd review it, tweak what I wanted, and move on. That back-and-forth felt natural. Coming back from leave, I didn't want to spend hours debugging boilerplate — I wanted to focus on the creative decisions, and Kiro handled the rest.

**It helped me write the refresh script.** The hybrid approach — auto-fetching from APIs while preserving manual entries — was something I described conversationally, and Kiro turned it into a working Node script. The API integration with DEV.to and GitHub, the deduplication logic, the file I/O — all of it came together quickly.

**It even helped me write this blog post.** Seriously. I asked Kiro to help me draft a blog post describing the project, and it read through every file in the repo to understand what I'd built before writing a word. That kind of context-awareness is what makes it feel like more than just a code generator.

For someone returning after a break, Kiro removed a lot of the friction that usually comes with getting back up to speed. I didn't have to remember every CSS flexbox quirk or look up the DEV.to API docs — I could stay in the flow and focus on what I wanted to build rather than how to build it. It made the comeback feel less like catching up and more like picking up right where I left off.

## What's Next

I'll keep adding content as I publish it. The refresh script makes the API-sourced stuff automatic, and the manual entries take about 30 seconds each. I might add dark mode at some point, and maybe an RSS feed. But honestly, the simplicity is the feature.
