[← Back to Start](../README.md)

---

# 💡 Examples

This directory contains ready-to-use GenAIScript examples that demonstrate practical AI agent implementations.

## Available Examples

### [LinkedIn Post Generator](./linkedin-post.genai.mts)
Create engaging professional LinkedIn posts with customizable tone, length, hashtags, and CTAs.

**Usage:**
```bash
genaiscript run linkedin-post --vars topic="AI in software development" tone="professional" length="medium"
```

### [Creative Writer](./creative-writer.genai.mts)
A minimal planner → writer → evaluator workflow that demonstrates structured content generation with tweet-sized outputs.

**Usage:**
```bash
genaiscript run creative-writer --vars topic="Building Better AI Agents"
```

### [Meeting Summarizer](./meeting-summarizer.genai.mts)
Extract action items, decisions, key discussion points, and attendees from meeting notes.

**Usage:**
```bash
genaiscript run meeting-summarizer data/notes.txt
```

### [Performance Review](./performance-review.genai.mts)
Generate comprehensive performance reviews with structured feedback, achievements, and development areas.

**Usage:**
```bash
genaiscript run performance-review --vars employeeName="John Doe" period="Q4 2024"
```

## Learning Path

If you're new to GenAIScript, we recommend starting with the [Exercises](../exercises/) which provide a progressive learning path from beginner to advanced topics.

## Getting Help

- **Documentation:** [GenAIScript Docs](https://microsoft.github.io/genaiscript/)
- **Exercises:** Start with [Exercise 1: Hello AI Agent](../exercises/01-hello-agent.md)
- **Workshop Materials:** See the [main README](../README.md)

---

Happy building! 🚀
