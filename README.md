✦ Nav AI — Your AI Navigator
Lost in a sea of AI tools? Nav AI is a web-based AI tools directory and recommendation platform. Tell it what you're building, and it points you to the best tools for the job.

Features
-> Talk with AI: chat interface that recommends the top tools for a category (e.g. "best tool for coding"). Supports requests like "top 2 image tools". General questions are answered by an LLM via the Groq API.
-> AI Tools directory: 30 categories, each with a curated top 4 and a View more toggle for additional tools.
-> Tool pages: a profile page for every tool with a link to its official site.
-> How to use AI: interactive guide covering how LLMs work, a live token counter and cost estimator, and a prompt builder.
-> Auth pages: login and registration UI with password validation and strength meter (front-end only).
-> Dark, responsive UI with a collapsible sidebar.

Tech Stack
-> HTML, CSS, vanilla JavaScript (no framework, no build step)
-> Groq API for general chat answers
-> Google Fonts: Space Grotesk, Inter

Project Structure
├── index.html          # Landing page
├── login.html          # Sign in
├── register.html       # Create account
├── talk.html           # Chat page
├── talk-ai.js          # Chat logic + Groq call + tool cards
├── Tools.html          # AI tools directory
├── Script.js           # Renders categories and tools
├── tool-page.html      # Dynamic tool detail page
├── how-to-use-ai.html  # Interactive AI guide
└── Data.js             # All tools + categories (single source of truth)
