[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/buildstuffdemo/advanced)
# 🤖 BuildStuff - How to build your own AI Agents

<img height="400" alt="qr code" src="assets/gh-qr-buildstuff.png" />

Welcome to the BuildStuff Conference Workshop on building AI Agents! This repository contains all the materials you'll need to follow along and complete the exercises.

## 🚀 Quick Start
- Clone or open the repository in Codespaces using the badge above.
- Run `npm install` to set up the CLI tooling.
- Start with Exercise 1 and work through the roadmap below; examples are ready-to-run references if you get stuck.

## 🧭 Workshop Roadmap
| Exercise | Level | Time | Skill Focus |
| --- | --- | --- | --- |
| [Hello AI Agent](exercises/01-hello-agent.md) | Beginner | 5-10 min | Agent fundamentals, prompt parameters |
| [Context Management](exercises/02-context-management.md) | Beginner-Intermediate | 10-15 min | Managing context with `def()`, working with files |
| [Custom Tools](exercises/03-custom-tools.md) | Intermediate | 10-15 min | Extending agents with `defTool()` |
| [File Operations](exercises/04-file-operations.md) | Intermediate | 10-15 min | File discovery, documentation builders |
| [Production Agent](exercises/05-production-agent.md) | Advanced | 15-20 min | Error handling, security, optimization |

## 💡 Example Playbook
| Example | What it Shows |
| --- | --- |
| [LinkedIn Post Generator](examples/linkedin-post.genai.mts) | Professional post generation with hashtags and CTAs |
| [Creative Writer](examples/creative-writer.genai.mts) | Planner → writer → evaluator workflow |
| [Meeting Summarizer](examples/meeting-summarizer.genai.mts) | Extracting action items, decisions, key points |
| [Performance Review](examples/performance-review.genai.mts) | Structured performance review generation |

## 🛠️ Troubleshooting and Common Issues

- ⚠️ `genaiscript` not found
	- Install the CLI and ensure it's in your PATH. Example: `npm install -g genaiscript` (or follow your local installer).

- ⏳ Provider errors (429 / timeouts)
	- These are usually transient; wait and try again. Increase timeouts in examples (if supported) using `--vars timeout=<ms>`.

- 📦 Model output not JSON or wrapped in markdown
	- Inspect `.genaiscript/runs/<example>/<timestamp>/trace.md` to see raw model replies. Many examples include a local fallback parser to recover structured outputs.

- 🧩 Transform errors when running `.genai.mts`
	- Run `genaiscript validate **/*.genai.mts` to find syntax issues. Fix stray characters or unclosed template literals.


### 🤝 Connect with SKi
[<img src="assets/gh-qr-ski.png" alt="Connect with SKi QR code" width="200" />](https://gh.io/ski)<br>
### NFT
[<img width="200" alt="image" src="https://github.com/user-attachments/assets/ae81e363-dff6-4037-9bd9-c262db024735" />](https://zora.co/invite/megamanics)
