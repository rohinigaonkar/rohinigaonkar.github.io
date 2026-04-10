/**
 * Content data for Rohini Gaonkar's portfolio.
 * 
 * HYBRID APPROACH:
 * - Some entries are auto-fetched via APIs (dev.to, GitHub)
 * - Others are manually added (AWS events, YouTube, Instagram)
 * 
 * To refresh: run `node refresh.js` to pull latest from APIs,
 * or manually add entries below.
 * 
 * Schema per entry:
 *   platform: "devto" | "github" | "youtube" | "aws" | "instagram" | "community-aws"
 *   type: "blog" | "repo" | "video" | "talk" | "social"
 *   title: string
 *   description: string (optional)
 *   url: string
 *   date: "YYYY-MM-DD"
 *   tags: string[] (optional)
 *   meta: {} (optional, platform-specific: stars, forks, language, duration, etc.)
 */

const CONTENT = [
  // === Conference & Event Talks (presenting at AWS events, summits, re:Invent, etc.) ===
  {
    platform: "youtube",
    type: "video",
    title: "Getting started with Amazon Q Developer in Visual Studio Code",
    description: "Walkthrough of using Amazon Q Developer for AI-assisted coding in VS Code.",
    url: "https://www.youtube.com/watch?v=i0zQpJPfSdU",
    date: "2024-05-22",
    tags: ["Amazon Q", "VS Code", "AI", "Developer Tools"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "How to Create Engaging Architecture Diagrams Using AWS",
    description: "Using AWS Application Composer, Cloudcraft, and Lucidchart to create and manage architectural diagrams.",
    url: "https://www.youtube.com/watch?v=eEbstFkbl9w",
    date: "2023-06-22",
    tags: ["Application Composer", "Architecture", "Cloudcraft", "Lucidchart"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "AWS re:Invent 2022 — Build a Managed Analytics Platform for Your Ecommerce Business (BOA309)",
    description: "Recording of the re:Invent 2022 breakout session on building a managed analytics platform using AWS services.",
    url: "https://www.youtube.com/watch?v=DvCjIVcs9KA",
    date: "2022-12-01",
    tags: ["re:Invent", "Analytics", "Ecommerce", "AWS"]
  },
  {
    platform: "aws",
    type: "talk",
    title: "AWS Karpenter — AWS Build on Live | She Builds Tech Skills",
    description: "Live session on AWS Karpenter for Kubernetes node provisioning, part of the She Builds Tech Skills series on Twitch.",
    url: "https://www.rohinigaonkar.com/aws-videos/karpenter-twitch",
    date: "2022-12-01",
    tags: ["Karpenter", "Kubernetes", "EKS", "She Builds"]
  },
  {
    platform: "aws",
    type: "talk",
    title: "Architecting for Sustainability",
    description: "Presented at AWS Summit India 2022 — designing sustainable cloud architectures and reducing environmental impact.",
    url: "https://in-resources.awscloud.com/aws-summit-india-2022-build-on-aws/d1dev101-architecting-for-sustainability-2",
    date: "2022-05-25",
    tags: ["Sustainability", "Architecture", "Well-Architected", "AWS Summit"]
  },
  {
    platform: "aws",
    type: "talk",
    title: "Cloud Security Fundamentals: What Every Builder Needs to Know",
    description: "Presented at AWS Builders Online Series — foundational cloud security concepts and best practices for builders.",
    url: "https://resources.awscloud.com/aws-builders-online-series/cloudsecurityfundamentals-rohini",
    date: "2022-02-28",
    tags: ["Security", "Cloud Security", "Best Practices", "Builders Online"]
  },
  {
    platform: "aws",
    type: "talk",
    title: "AWS Fault Injection Simulator: Fully Managed Chaos Engineering Service",
    description: "Presented at AWS Events — deep dive into AWS FIS for running controlled chaos engineering experiments.",
    url: "https://www.rohinigaonkar.com/aws-videos/aws-fault-injection-simulator",
    date: "2021-10-05",
    tags: ["FIS", "Chaos Engineering", "Resilience"]
  },
  {
    platform: "aws",
    type: "talk",
    title: "Image and Video Analysis with Amazon Rekognition and Analytics on AWS",
    description: "Presented at AWS re:Invent 2020 — using Amazon Rekognition for image and video analysis combined with AWS analytics.",
    url: "https://www.rohinigaonkar.com/aws-videos/aws-rekognition-image-video-analysis",
    date: "2020-11-30",
    tags: ["Rekognition", "Machine Learning", "Analytics", "Computer Vision"]
  },
  {
    platform: "aws",
    type: "talk",
    title: "Increase Availability with AWS Observability Solutions",
    description: "Presented at AWS Events — leveraging CloudWatch, X-Ray, and ServiceLens to improve application availability.",
    url: "https://www.rohinigaonkar.com/aws-videos/aws-observability-solutions",
    date: "2019-05-29",
    tags: ["Observability", "CloudWatch", "X-Ray", "ServiceLens"]
  },

  // === DEV.to Blog Posts ===
  {
    platform: "devto",
    type: "blog",
    title: "Infrastructure as Code with AWS CDK",
    description: "Walkthrough of using AWS CDK with TypeScript to define cloud infrastructure, including CDK8s for Kubernetes resources.",
    url: "https://dev.to/rohini_gaonkar",
    date: "2020-06-29",
    tags: ["AWS", "CDK", "TypeScript", "Infrastructure as Code"]
  },
  {
    platform: "devto",
    type: "blog",
    title: "Getting Started with AWS Copilot",
    description: "How to use AWS Copilot CLI to build, release, and operate containerized applications on Amazon ECS and Fargate.",
    url: "https://dev.to/rohini_gaonkar",
    date: "2021-06-22",
    tags: ["AWS", "Copilot", "ECS", "Fargate", "Containers"]
  },
  {
    platform: "devto",
    type: "blog",
    title: "Getting Started with AWS Fault Injection Simulator",
    description: "Introduction to chaos engineering on AWS using FIS to test resilience of your workloads.",
    url: "https://dev.to/rohini_gaonkar",
    date: "2021-10-14",
    tags: ["AWS", "FIS", "Chaos Engineering", "Resilience"]
  },
  {
    platform: "devto",
    type: "blog",
    title: "Increase Availability with AWS Observability Solutions",
    description: "Using AWS ServiceLens, X-Ray, and CloudWatch to gain deep observability into serverless applications.",
    url: "https://dev.to/rohini_gaonkar",
    date: "2021-05-20",
    tags: ["AWS", "Observability", "X-Ray", "CloudWatch", "Serverless"]
  },

  // === community.aws Posts ===
  {
    platform: "community-aws",
    type: "blog",
    title: "Building ReactJS Generative AI Apps with Amazon Bedrock and AWS JavaScript SDK",
    description: "Tutorial on building generative AI applications using React, Amazon Bedrock, and the AWS JavaScript SDK.",
    url: "https://community.aws/content/2cPcmjVFETxNNLUm1LNkqSOHasu/building-reactjs-generative-ai-apps-with-amazon-bedrock-and-aws-javascript-sdk",
    date: "2024-03-14",
    tags: ["Bedrock", "React", "Generative AI", "JavaScript"]
  },
  {
    platform: "community-aws",
    type: "blog",
    title: "Life at AWS — 8th Anniversary",
    description: "A peek into the dream-come-true life at AWS — learnings, experiences, and thoughts after 8 years.",
    url: "https://www.rohinigaonkar.com/blogs/life-at-aws-8th-anniversary",
    date: "2022-01-07",
    tags: ["AWS", "Career", "Developer Advocacy"]
  },

  // === GitHub Repositories ===
  {
    platform: "github",
    type: "repo",
    title: "aws-copilot-demo",
    description: "Demo project and supporting files for the 'Getting started with AWS Copilot' talk. Includes ECS Fargate deployment examples and CI/CD pipelines.",
    url: "https://github.com/gaonkarr/aws-copilot-demo",
    date: "2021-06-22",
    tags: ["AWS", "Copilot", "ECS", "Fargate", "Pipeline"],
    meta: { stars: 8, forks: 4, language: "JavaScript" }
  },
  {
    platform: "github",
    type: "repo",
    title: "aws-fis-demo",
    description: "FIS experiment templates and supporting files for the 'Getting started with AWS Fault Injection Simulator' talk.",
    url: "https://github.com/gaonkarr/aws-fis-demo",
    date: "2021-10-14",
    tags: ["AWS", "FIS", "Chaos Engineering", "Fault Injection"],
    meta: { stars: 7, forks: 6, language: null }
  },
  {
    platform: "github",
    type: "repo",
    title: "VisualSearch_MXNet_CFN",
    description: "CloudFormation templates for deploying a visual search application powered by MXNet on AWS.",
    url: "https://github.com/gaonkarr/VisualSearch_MXNet_CFN",
    date: "2018-08-04",
    tags: ["CloudFormation", "MXNet", "Machine Learning"],
    meta: { stars: 7, forks: 2, language: "JavaScript" }
  },
  {
    platform: "github",
    type: "repo",
    title: "aws-cdk-demo",
    description: "Demo project for TypeScript development with AWS CDK, showcasing infrastructure as code patterns.",
    url: "https://github.com/gaonkarr/aws-cdk-demo",
    date: "2020-06-29",
    tags: ["AWS", "CDK", "TypeScript"],
    meta: { stars: 0, forks: 0, language: "TypeScript" }
  },
  {
    platform: "github",
    type: "repo",
    title: "aws-cdk8s-demo",
    description: "CDK8s Hello Sample app — defining Kubernetes resources using familiar programming languages.",
    url: "https://github.com/gaonkarr/aws-cdk8s-demo",
    date: "2020-06-29",
    tags: ["CDK", "CDK8s", "Kubernetes", "TypeScript"],
    meta: { stars: 0, forks: 0, language: "TypeScript" }
  },
  {
    platform: "github",
    type: "repo",
    title: "aws-servicelens-demo",
    description: "AWS ServiceLens demo using X-Ray and CloudWatch for a sample serverless application. Companion to the 'Increase availability with AWS Observability solutions' talk.",
    url: "https://github.com/gaonkarr/aws-servicelens-demo",
    date: "2021-05-20",
    tags: ["AWS", "ServiceLens", "X-Ray", "CloudWatch", "Serverless"],
    meta: { stars: 1, forks: 2, language: "Python" }
  },
  {
    platform: "github",
    type: "repo",
    title: "ECS-Cost-Strategies",
    description: "Reference architecture showing the evolution of a Node.js app from monolith to containerized microservices on Amazon ECS.",
    url: "https://github.com/gaonkarr/ECS-Cost-Strategies",
    date: "2021-04-30",
    tags: ["AWS", "ECS", "Microservices", "Cost Optimization"],
    meta: { stars: 1, forks: 1, language: "Shell" }
  },
  {
    platform: "github",
    type: "repo",
    title: "building-reactjs-gen-ai-apps-with-amazon-bedrock-javascript-sdk",
    description: "Repository for the community.aws tutorial on building ReactJS generative AI apps with Amazon Bedrock.",
    url: "https://github.com/gaonkarr/building-reactjs-gen-ai-apps-with-amazon-bedrock-javascript-sdk",
    date: "2024-03-14",
    tags: ["Bedrock", "React", "Generative AI", "JavaScript"],
    meta: { stars: 0, forks: 0, language: "JavaScript" }
  },

  // === YouTube Channel Content (youtube.com/c/rohinigaonkar) ===
  // Community meetup & conference talks (you presenting)
  {
    platform: "youtube",
    type: "talk",
    title: "AWS Cloud Security Fundamentals: What Every Builder Needs to Know",
    description: "Community talk on cloud security fundamentals — IAM, networking basics, and techniques to secure data on AWS.",
    url: "https://www.rohinigaonkar.com/community-videos/v/aws-cloud-security-fundamentals_-what-every-builder-needs-to-know",
    date: "2022-07-12",
    tags: ["Security", "IAM", "Networking", "Cloud Security"]
  },
  {
    platform: "youtube",
    type: "talk",
    title: "Application Integration Patterns for Microservices",
    description: "Presented at AWS Women in Tech Day (Community Edition) — event-driven architectures, messaging, and orchestration patterns for microservices.",
    url: "https://www.rohinigaonkar.com/community-videos/v/application-integration",
    date: "2021-09-26",
    tags: ["Microservices", "Integration", "Event-Driven", "Women in Tech"]
  },
  {
    platform: "youtube",
    type: "talk",
    title: "AWS User Group Mumbai — SheTalks",
    description: "Community session at AWS User Group Mumbai as part of the SheTalks series.",
    url: "https://www.rohinigaonkar.com/community-videos/v/tchxfnd2dedt6xpyw9grprtp6bz5ej",
    date: "2022-04-08",
    tags: ["Community", "SheTalks", "AWS User Group", "Mumbai"]
  },
  {
    platform: "youtube",
    type: "talk",
    title: "Design Principles to Strengthen Security of Your AWS Cloud Workload",
    description: "Community meetup talk on practical design principles and patterns to build secure workloads on AWS.",
    url: "https://www.rohinigaonkar.com/community-videos/v/zflatr6emx9mkh3ldpjc5xzz7m2dfr",
    date: "2021-07-09",
    tags: ["Security", "Design Principles", "Well-Architected"]
  },
  {
    platform: "youtube",
    type: "talk",
    title: "Think Like a Leader: Level Up Your Personal Brand",
    description: "Panel discussion at Women in Tech 2021 on building a personal brand in tech, with Anna Green, Karmin Jah Jah, and Ekta Parashar.",
    url: "https://www.rohinigaonkar.com/community-videos/v/women-in-tech-2021-think-like-leader",
    date: "2021-09-25",
    tags: ["Personal Brand", "Leadership", "Career", "Women in Tech"]
  },
  // Tutorial / educational videos
  {
    platform: "youtube",
    type: "video",
    title: "Getting Started With AWS",
    description: "Beginner-friendly walkthrough of AWS fundamentals — part of the re:Skill community platform for cloud learning.",
    url: "https://www.rohinigaonkar.com/community-videos/v/82rgblyjdynn7sw3t7lyh5s79tnebc",
    date: "2021-03-01",
    tags: ["AWS", "Getting Started", "Beginners", "re:Skill"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "Getting Started with Serverless Architectures",
    description: "Introduction to serverless on AWS — Lambda, API Gateway, DynamoDB, and building your first serverless application.",
    url: "https://www.rohinigaonkar.com/community-videos/v/getting-started-with-serverless-architectures",
    date: "2020-08-07",
    tags: ["Serverless", "Lambda", "API Gateway", "DynamoDB"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "Infrastructure as Code with AWS CDK",
    description: "Video tutorial on using AWS CDK to define cloud infrastructure with TypeScript, including live demos.",
    url: "https://www.rohinigaonkar.com/community-videos/v/2dmjcms9x82m5cz7yd93b7556zyprc",
    date: "2020-06-29",
    tags: ["CDK", "Infrastructure as Code", "TypeScript"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "No-Code Mobile & Web App Development With Amazon Honeycode",
    description: "Walkthrough of building mobile and web applications without writing code using Amazon Honeycode.",
    url: "https://www.rohinigaonkar.com/community-videos/v/y6lfddx3yf2e86ey2zz4mbj5p4nmzn",
    date: "2020-09-11",
    tags: ["Honeycode", "No-Code", "App Development"]
  },

  // === YouTube Videos (direct URLs from channel) ===
  {
    platform: "youtube",
    type: "video",
    title: "TWIL: Building Chrome Extensions with Cursor & Google Gemini Part 2",
    description: "Part 2 of building Chrome extensions using Cursor and Google Gemini — vibe coding in action.",
    url: "https://www.youtube.com/watch?v=4ymLAk8ZLVA",
    date: "2025-03-01",
    tags: ["Vibe Coding", "Chrome Extensions", "Cursor", "Gemini"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "TWIL: Building Chrome Extensions with Cursor",
    description: "Part 1 of building Chrome extensions using Cursor — vibe coding walkthrough.",
    url: "https://www.youtube.com/watch?v=Tof4_4ZNdKM",
    date: "2025-02-15",
    tags: ["Vibe Coding", "Chrome Extensions", "Cursor"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "Top 15 Tips for AWS Cloud Certifications | Get Certified",
    description: "Practical tips and strategies to help you prepare for and pass AWS Cloud certification exams.",
    url: "https://www.youtube.com/watch?v=nt6O3AHXtq8",
    date: "2023-01-15",
    tags: ["AWS", "Certifications", "Tips", "Career"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "AWS Solutions Architect Pro Certification | Study Plan | Discount Voucher",
    description: "Study plan and preparation strategy for the AWS Solutions Architect Professional certification.",
    url: "https://www.youtube.com/watch?v=RoNiuwqB8tA",
    date: "2023-01-01",
    tags: ["AWS", "Solutions Architect", "Certification", "Study Plan"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "Kubernetes Concepts Simple Explanation | Crash Course",
    description: "Crash course on Kubernetes concepts — how to get started with Kubernetes explained simply.",
    url: "https://www.youtube.com/watch?v=OnlZwol0UKU",
    date: "2022-10-01",
    tags: ["Kubernetes", "Containers", "Crash Course", "Getting Started"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "Container Orchestrators: Control Plane and Worker Plane",
    description: "Explaining the architecture of container orchestrators — control plane vs worker plane concepts.",
    url: "https://www.youtube.com/watch?v=O4Jo3zhEQIo",
    date: "2022-09-15",
    tags: ["Containers", "Orchestration", "Architecture"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "Container Orchestrators | Docker vs Kubernetes | AWS ECS vs EKS",
    description: "Comparing container orchestrators — Docker vs Kubernetes, and opinions on AWS ECS vs EKS.",
    url: "https://www.youtube.com/watch?v=-px6kdZv9BA",
    date: "2022-09-01",
    tags: ["Docker", "Kubernetes", "ECS", "EKS", "Containers"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "Docker, Containers on Cloud",
    description: "Introduction to Docker and running containers on the cloud.",
    url: "https://www.youtube.com/watch?v=lr29fmguC0k",
    date: "2022-08-15",
    tags: ["Docker", "Containers", "Cloud"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "How to Get Cloud Experience Without a Job | Tips for Freshers & Career Changers",
    description: "Tips for freshers and career changers on gaining cloud experience, building your resume, and breaking into the industry.",
    url: "https://www.youtube.com/watch?v=ks4MdFM4bO4",
    date: "2022-07-01",
    tags: ["Career", "Cloud", "Freshers", "Resume Tips"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "AWS Application Composer: From Diagram to Infrastructure as Code",
    description: "Walkthrough of AWS Application Composer — visually designing serverless applications and generating IaC.",
    url: "https://www.youtube.com/watch?v=L4kUiVSPOPY",
    date: "2023-06-01",
    tags: ["Application Composer", "IaC", "Serverless", "Visual Development"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "AWS CloudFormation: Infrastructure as Code",
    description: "Introduction to AWS CloudFormation for defining and provisioning cloud infrastructure as code.",
    url: "https://www.youtube.com/watch?v=rM0LO8fxEBg",
    date: "2022-06-01",
    tags: ["CloudFormation", "IaC", "AWS"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "AWS Cloud9: Cloud-Based IDE",
    description: "Overview of AWS Cloud9 — a cloud-based integrated development environment for writing, running, and debugging code.",
    url: "https://www.youtube.com/watch?v=3SjObeRArJI",
    date: "2022-05-01",
    tags: ["Cloud9", "IDE", "Developer Tools"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "Viddy: A Modern Linux Watch Command | Open Source | Time Travel Output",
    description: "Showcasing Viddy — a modern replacement for the Linux watch command with time travel output capabilities.",
    url: "https://www.youtube.com/watch?v=v9DJPK8Icfk",
    date: "2022-04-01",
    tags: ["Linux", "Open Source", "CLI", "Developer Tools"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "How to Become an Amazon SDE",
    description: "Advice and insights on how to prepare for and land a Software Development Engineer role at Amazon.",
    url: "https://www.youtube.com/watch?v=v0yW-LnmzwA",
    date: "2022-03-01",
    tags: ["Amazon", "SDE", "Career", "Interview Prep"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "Skills Required for AWS Solutions Architect",
    description: "Breakdown of the key skills needed to succeed as an AWS Solutions Architect.",
    url: "https://www.youtube.com/watch?v=I3PG2n4oTnc",
    date: "2022-02-01",
    tags: ["AWS", "Solutions Architect", "Career", "Skills"]
  },
  {
    platform: "youtube",
    type: "video",
    title: "Career & Certification in AWS Cloud",
    description: "Overview of career paths and certification options in the AWS Cloud ecosystem.",
    url: "https://www.youtube.com/watch?v=AmoD8HZ7LWs",
    date: "2022-01-15",
    tags: ["AWS", "Career", "Certifications", "Cloud"]
  },

  // === Social Posts ===
  {
    platform: "linkedin",
    type: "social",
    title: "Built Demos for Amazon Q Featured in Adam Selipsky's CEO Keynote at AWS re:Invent 2023",
    description: "Worked with the Keynote team on building demos for Amazon Q (Preview), featured in the CEO keynote at AWS re:Invent 2023. An intense collaborative effort spanning several weeks.",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7135669024130007040/",
    date: "2023-11-29",
    tags: ["Amazon Q", "re:Invent 2023", "GenAI", "AWS", "Keynote"]
  },

  // Add more social posts here — just share the URL + content and I'll format them.
  // Instagram (@techwithrohini), LinkedIn, X/Twitter all work.

  // === Personal GitHub Projects (github.com/rohinigaonkar) ===
  {
    platform: "github",
    type: "repo",
    title: "baby-care-agent",
    description: "A RAG-powered AI assistant that helps parents with baby care advice, combining document knowledge with real-time web info. Built with Streamlit, Google Gemini, and FAISS.",
    url: "https://github.com/rohinigaonkar/baby-care-agent",
    date: "2025-05-02",
    tags: ["RAG", "Google Gemini", "FAISS", "Streamlit", "AI"],
    meta: { stars: 2, forks: 1, language: "Python" }
  },
  {
    platform: "github",
    type: "repo",
    title: "mcp-math-macos",
    description: "MCP server for Math and macOS operations — exploring Model Context Protocol integrations.",
    url: "https://github.com/rohinigaonkar/mcp-math-macos",
    date: "2025-04-04",
    tags: ["MCP", "Model Context Protocol", "macOS", "Python"],
    meta: { stars: 4, forks: 1, language: "Python" }
  },
  {
    platform: "github",
    type: "repo",
    title: "gen-ai-news-plugin",
    description: "Chrome extension plugin for weekly Generative AI news aggregation.",
    url: "https://github.com/rohinigaonkar/gen-ai-news-plugin",
    date: "2025-03-11",
    tags: ["Chrome Extension", "Generative AI", "JavaScript"],
    meta: { stars: 0, forks: 0, language: "JavaScript" }
  },
  {
    platform: "github",
    type: "repo",
    title: "online-shopping-tax-compute",
    description: "Compute tax for Canadian online shopping — a handy utility tool.",
    url: "https://github.com/rohinigaonkar/online-shopping-tax-compute",
    date: "2025-03-23",
    tags: ["Tax", "Canada", "JavaScript", "Utility"],
    meta: { stars: 0, forks: 0, language: "JavaScript" }
  },
  {
    platform: "github",
    type: "repo",
    title: "chain-of-thought-example1",
    description: "Example implementation of chain-of-thought prompting patterns.",
    url: "https://github.com/rohinigaonkar/chain-of-thought-example1",
    date: "2025-04-09",
    tags: ["Chain of Thought", "AI", "Prompting", "Python"],
    meta: { stars: 0, forks: 0, language: "Python" }
  },
  {
    platform: "github",
    type: "repo",
    title: "mcp-gmail-math",
    description: "MCP server for Math and Gmail operations — exploring MCP integrations with email.",
    url: "https://github.com/rohinigaonkar/mcp-gmail-math",
    date: "2025-04-04",
    tags: ["MCP", "Gmail", "Python"],
    meta: { stars: 0, forks: 0, language: "Python" }
  },

  // === Contributions to AWS Open Source (via github.com/gaonkarr) ===
  {
    platform: "github",
    type: "repo",
    title: "build-on-aws/content — Build on AWS Livestream Show Notes",
    description: "Contributed show notes for Build on Weekly S3 Episodes and livestream updates for 2024 to the official Build on AWS content repository.",
    url: "https://github.com/build-on-aws/content/pull/1014",
    date: "2024-01-29",
    tags: ["Build on AWS", "Livestream", "Community"],
    meta: { stars: 0, forks: 0, language: "Markdown" }
  },
  {
    platform: "github",
    type: "repo",
    title: "build-on-aws/content — Sustainable Software Development Life Cycle (S-SDLC)",
    description: "Contributed updates to the Sustainable Software Development Life Cycle post on the Build on AWS community site.",
    url: "https://github.com/build-on-aws/content/pull/973",
    date: "2023-12-11",
    tags: ["Sustainability", "SDLC", "Build on AWS"],
    meta: { stars: 0, forks: 0, language: "Markdown" }
  },
  {
    platform: "github",
    type: "repo",
    title: "build-on-aws/content — Cloud Account Fundamentals",
    description: "Published a new post on cloud account fundamentals to the Build on AWS community content repository.",
    url: "https://github.com/build-on-aws/content/pull/782",
    date: "2023-09-26",
    tags: ["AWS", "Cloud", "Fundamentals", "Build on AWS"],
    meta: { stars: 0, forks: 0, language: "Markdown" }
  },
  {
    platform: "github",
    type: "repo",
    title: "build-on-aws/content — Sustainable Data Management Practices Series",
    description: "Published a new series on sustainable data management practices to the Build on AWS community site.",
    url: "https://github.com/build-on-aws/content/pull/778",
    date: "2023-09-25",
    tags: ["Sustainability", "Data Management", "Build on AWS"],
    meta: { stars: 0, forks: 0, language: "Markdown" }
  },
  {
    platform: "github",
    type: "repo",
    title: "build-on-aws/content — Serverless Development with Application Composer & SAM",
    description: "Published tutorial on using AWS Application Composer and SAM for visual serverless app development.",
    url: "https://github.com/build-on-aws/content/pull/555",
    date: "2023-07-17",
    tags: ["Application Composer", "SAM", "Serverless", "Build on AWS"],
    meta: { stars: 0, forks: 0, language: "Markdown" }
  },
  {
    platform: "github",
    type: "repo",
    title: "build-on-aws/aws-elastic-beanstalk-cdk-pipelines",
    description: "Source code for the 'Deploy Your Web Application with AWS Elastic Beanstalk and CDK Pipelines' tutorial on Build on AWS.",
    url: "https://github.com/build-on-aws/aws-elastic-beanstalk-cdk-pipelines",
    date: "2023-03-29",
    tags: ["Elastic Beanstalk", "CDK", "Pipelines", "Build on AWS"],
    meta: { stars: 2, forks: 1, language: "TypeScript" }
  },
  {
    platform: "github",
    type: "repo",
    title: "build-on-aws/ci-cd-iac-aws-cloudformation",
    description: "Source code for the 'Build a CI/CD Pipeline to Improve Your IaC with CloudFormation' tutorial using Amazon CodeCatalyst.",
    url: "https://github.com/build-on-aws/ci-cd-iac-aws-cloudformation",
    date: "2023-03-03",
    tags: ["CloudFormation", "CodeCatalyst", "CI/CD", "Build on AWS"],
    meta: { stars: 0, forks: 0, language: "YAML" }
  },

  // === Blog Posts (from rohinigaonkar.com/blogs — NOT already listed) ===
  {
    platform: "community-aws",
    type: "blog",
    title: "Getting Started with Amazon Q Developer in Visual Studio Code",
    description: "Blog post companion to the AWS event session, walking through how to set up and use Amazon Q Developer for AI-assisted coding.",
    url: "https://www.rohinigaonkar.com/blogs/jm9xm7319vn4kvb2h24c9lf8vynsti",
    date: "2024-05-22",
    tags: ["Amazon Q", "VS Code", "AI", "Developer Tools"]
  },
  {
    platform: "community-aws",
    type: "blog",
    title: "3 Must-Know Tips for AWS re:Invent",
    description: "Essential tips to maximize your experience and get the most out of AWS re:Invent.",
    url: "https://community.aws/posts/three-tips-for-reinvent",
    date: "2023-11-01",
    tags: ["re:Invent", "Tips", "AWS", "Conference"]
  },
  {
    platform: "community-aws",
    type: "blog",
    title: "Drag-and-Drop Development on Serverless Applications: Using AWS Application Composer and AWS SAM",
    description: "How AWS Application Composer and AWS SAM can help you visually design and build serverless applications.",
    url: "https://bit.ly/sam-app-composer",
    date: "2023-06-01",
    tags: ["Application Composer", "SAM", "Serverless", "Visual Development"]
  },
  {
    platform: "community-aws",
    type: "blog",
    title: "Deploy Your Web Application with AWS Elastic Beanstalk and AWS CDK Pipelines",
    description: "Walk-through of deploying a web application using Elastic Beanstalk and CDK Pipelines with best practices like versioning, testing, and rollbacks.",
    url: "https://bit.ly/deploy-webapp-eb-cdk",
    date: "2023-03-23",
    tags: ["Elastic Beanstalk", "CDK", "CI/CD", "Pipelines"]
  },
  {
    platform: "community-aws",
    type: "blog",
    title: "Build a CI/CD Pipeline to Improve Your IaC with CloudFormation",
    description: "How to create a CI/CD pipeline from scratch using Amazon CodeCatalyst to deploy Infrastructure as Code with AWS CloudFormation.",
    url: "https://bit.ly/cicd-awscfn",
    date: "2023-03-08",
    tags: ["CodeCatalyst", "CloudFormation", "CI/CD", "IaC"]
  },
  {
    platform: "devto",
    type: "blog",
    title: "How to 'Be Your Own Cheerleader'",
    description: "Advice on advocating for yourself and being proud of your work and accomplishments in tech.",
    url: "https://www.rohinigaonkar.com/blogs/how-to-be-your-own-cheerleader",
    date: "2022-09-01",
    tags: ["Career", "Community", "Personal Growth"]
  },
  {
    platform: "devto",
    type: "blog",
    title: "The Ultimate Guide to AWS Community: SAARC",
    description: "A comprehensive guide on how to get involved with the AWS Community in India, Bangladesh, Sri Lanka, and Nepal — covering User Groups, programs, and resources.",
    url: "https://www.rohinigaonkar.com/blogs/the-ultimate-guide-to-aws-community-saarc",
    date: "2022-07-10",
    tags: ["AWS", "Community", "SAARC", "User Groups"]
  },
  {
    platform: "devto",
    type: "blog",
    title: "How to Stop Overspending — AWS Cost Optimisation Tips",
    description: "Typical cost savings tips from a Solutions Architect — obvious but often ignored items to save cost as you build and grow on AWS.",
    url: "https://www.rohinigaonkar.com/blogs/how-to-stop-overspending-aws-cost-optimisation-tips",
    date: "2022-03-01",
    tags: ["AWS", "Cost Optimization", "Cloud", "Best Practices"]
  },

  // === SlideShare Presentations ===
  {
    platform: "aws",
    type: "talk",
    title: "AWS re:Invent re:Cap General Deck 2022–2023",
    description: "Slide deck recapping key announcements and highlights from AWS re:Invent 2022.",
    url: "https://www.slideshare.net/rohinigaonkar",
    date: "2023-01-15",
    tags: ["re:Invent", "re:Cap", "AWS", "Announcements"]
  },
];
