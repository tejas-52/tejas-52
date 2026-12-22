<div align="center">

<a href="https://tejasjagdale.com"><img src="./assets/header.svg" width="720" alt="Terminal: Tejas Jagdale, AI engineer and full-stack developer in Dresden, Germany" /></a>

I build AI agents, RAG tools and full-stack web apps.

**Pick where to go:**

<a href="#projects"><img src="https://img.shields.io/badge/🔥_Projects-F78166?style=for-the-badge" alt="🔥 Projects" /></a>
<a href="#quiz"><img src="https://img.shields.io/badge/🧠_Quiz-A371F7?style=for-the-badge" alt="🧠 Quiz" /></a>
<a href="#play"><img src="https://img.shields.io/badge/🎮_Play-2EA043?style=for-the-badge" alt="🎮 Play" /></a>

</div>

## Projects

### ⭐ [AgentOS](https://github.com/tejas-52/agentos): shared memory for AI agents

When one agent learns something, the others know it. When a fact changes, every agent that relied on it gets told.

<a href="https://tejas-52.github.io/agentos/"><img src="https://raw.githubusercontent.com/tejas-52/agentos/main/docs/board.png" alt="AgentOS live board. Click to open the demo" /></a>

**[▶ Click to play the live demo](https://tejas-52.github.io/agentos/)** and drag its time slider to see what each agent believed at any moment.

<details>
<summary><b>See how it works</b></summary>
<br/>

```text
Agent A learns a fact   ->  saved to one shared graph
Agent B reads the fact  ->  the graph remembers who read it
The fact changes        ->  Agent B gets an alert
Two agents disagree     ->  the conflict is flagged, not hidden
```

In a seeded, synthetic benchmark it flagged 100% of disagreements and had 0 duplicate task claims. See the [method and limits](https://github.com/tejas-52/agentos/blob/main/docs/BENCHMARKS.md).

**Built with:** Python, MCP, Cypher, Relate (graph database)

</details>

### More projects (click one to open it)

<details>
<summary><b>🏠 RentReady AI</b>: prepare a complete rental application</summary>
<br/>

An AI copilot that checks documents, answers questions and builds a report before you apply. The app is available in English, German and Hindi.

**Built with:** React, TypeScript, Vercel AI SDK, Supabase

**[▶ Open the live app](https://rentready-ai-chi.vercel.app)** · [Code](https://github.com/tejas-52/rentready-ai)

</details>

<details>
<summary><b>🧩 Page Chat</b>: ask questions about any web page</summary>
<br/>

A Chrome extension that summarizes the page you are on and answers questions about it. It uses a local LLM, so it needs no API key.

```text
Chrome extension  ->  FastAPI  ->  LangChain loads the page  ->  local LLM  ->  answer
```

**Built with:** Python, FastAPI, LangChain, Ollama · [Code](https://github.com/tejas-52/page-chat)

</details>

<details>
<summary><b>📚 Simple RAG</b>: see how RAG works, one step at a time</summary>
<br/>

A small RAG pipeline in three files. Everything runs on your own computer.

```text
notes.txt  ->  chunk  ->  embed  ->  find the closest chunks  ->  LLM answers from them
```

**Built with:** Python, sentence-transformers, Ollama · [Code](https://github.com/tejas-52/simple-rag-ollama)

</details>

<details>
<summary><b>🌾 KrishiMitra AI</b>: farming help by voice</summary>
<br/>

A voice-first assistant with crop and pest advice, sustainability guidance and farm business ideas.

**Built with:** React, TypeScript, Supabase Edge Functions · [Code](https://github.com/tejas-52/farm-genius-voice)

</details>

<details>
<summary><b>🩺 AI Health Atlas</b>: health planning for cities</summary>
<br/>

An interactive dashboard for exploring population, disease, environment and healthcare data by district.

**Built with:** R Shiny, Streamlit, SQLite · [Code](https://github.com/tejas-52/ai-health-atlas)

</details>

## Awards

- 🥈 **2nd Prize**, OUTPUT.DD Coding Competition 2026, Dresden
- 🛡️ **Best Project in Cybersecurity**, Fusion 2025 National Hackathon
- 🏆 **Winner**, Technomanthan 2K26

## Quiz

Click an answer to check it.

**Two AgentOS agents grab the same task at the same moment. What happens?**

<details><summary>Both do the work</summary><blockquote>❌ That is the waste AgentOS is built to stop. Try again!</blockquote></details>
<details><summary>Exactly one of them gets it</summary><blockquote>✅ Right! Claiming a task is a single transaction, so there is only one winner.</blockquote></details>
<details><summary>The task is deleted</summary><blockquote>❌ Nothing gets lost. Try again!</blockquote></details>

## Play

Tic-tac-toe against my bot. It makes mistakes sometimes, so you can win.

<!-- TTT:START -->
<div align="center">

| | A | B | C |
|:-:|:-:|:-:|:-:|
| **1** | ⭕ | [⬜](https://github.com/tejas-52/tejas-52/issues/new?title=ttt%7Cmove%7CB1&body=Just%20click%20**Create**%20to%20play%20this%20move.%20You%20don't%20need%20to%20write%20anything.%0A%0AThe%20bot%20replies%20within%20about%20a%20minute.) | ❌ |
| **2** | [⬜](https://github.com/tejas-52/tejas-52/issues/new?title=ttt%7Cmove%7CA2&body=Just%20click%20**Create**%20to%20play%20this%20move.%20You%20don't%20need%20to%20write%20anything.%0A%0AThe%20bot%20replies%20within%20about%20a%20minute.) | ❌ | ⭕ |
| **3** | [⬜](https://github.com/tejas-52/tejas-52/issues/new?title=ttt%7Cmove%7CA3&body=Just%20click%20**Create**%20to%20play%20this%20move.%20You%20don't%20need%20to%20write%20anything.%0A%0AThe%20bot%20replies%20within%20about%20a%20minute.) | [⬜](https://github.com/tejas-52/tejas-52/issues/new?title=ttt%7Cmove%7CB3&body=Just%20click%20**Create**%20to%20play%20this%20move.%20You%20don't%20need%20to%20write%20anything.%0A%0AThe%20bot%20replies%20within%20about%20a%20minute.) | [⬜](https://github.com/tejas-52/tejas-52/issues/new?title=ttt%7Cmove%7CC3&body=Just%20click%20**Create**%20to%20play%20this%20move.%20You%20don't%20need%20to%20write%20anything.%0A%0AThe%20bot%20replies%20within%20about%20a%20minute.) |

You're ❌. **Click any ⬜ to play**, and the bot (⭕) answers within about a minute.

**No one has finished a game yet.** Can you be the first to beat the bot?


<sub>Recent moves: @tejas-52 → C1 (bot → A1) · @tejas-52 → B2 (bot → C2)</sub>

</div>
<!-- TTT:END -->

<p align="center"><sub>To play, click a square and then <b>Create</b>. You need a GitHub account. This page updates within about a minute.</sub></p>

## Tech stack

| Area | Tools |
|:--|:--|
| **AI** | RAG, AI agents, MCP, LangChain, Ollama, scikit-learn |
| **Backend** | Python, FastAPI, Node.js, PostgreSQL, Supabase, Firebase |
| **Frontend** | TypeScript, React, Tailwind CSS |
| **Cloud** | AWS (EC2, Lambda), Docker, GitHub Actions, Vercel |

<div align="center">
<br/>

<a href="https://tejasjagdale.com"><img src="https://img.shields.io/badge/Portfolio-58A6FF?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio" /></a>
<a href="https://www.linkedin.com/in/tejas-jagdale-030a6b270/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge" alt="LinkedIn" /></a>
<a href="mailto:dev@tejasjagdale.com"><img src="https://img.shields.io/badge/Email-2EA043?style=for-the-badge" alt="Email" /></a>

</div>
