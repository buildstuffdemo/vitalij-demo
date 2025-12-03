| [← Back to README](../README.md) · [← Exercise 2](./02-context-management.md) | **Exercise 3: Custom Tools** | [Next: Exercise 4 →](./04-file-operations.md) |
| :------------------------------------------------------------------------- | :---------------------------: | ---------------------------------------------: |

---


# Exercise 3: Custom Tools 🔧

**Difficulty:** Intermediate  
**Duration:** 20-25 minutes  
**Goal:** Build custom tools that extend your AI agent's capabilities

## 🎯 Learning Objectives

- ✅ Create custom tools with `defTool()`
- ✅ Understand tool parameters and schemas
- ✅ Enable tools in script configuration
- ✅ Build reusable functionality
- ✅ Combine tools for complex workflows

## 📚 Background

Tools are functions that AI agents can call to perform actions. GenAIScript allows you to create custom tools that:
- Perform calculations
- Make API calls
- Process data
- Interact with external systems
- Extend agent capabilities

## 🔨 Your Task: Build a Productivity Tool Suite

Create an AI agent with custom tools for productivity tasks.

### Step 1: Simple Calculator Tool

```typescript
script({
  title: "Productivity Assistant with Tools",
  description: "AI agent with custom productivity tools",
  model: "github:openai/gpt-5",
})

// Define a calculator tool
defTool(
  "calculator",
  "Performs basic math calculations",
  {
    operation: {
      type: "string",
      description: "Math operation",
      enum: ["add", "subtract", "multiply", "divide"]
    },
    a: {
      type: "number",
      description: "First number"
    },
    b: {
      type: "number",
      description: "Second number"
    }
  },
  async ({ operation, a, b }) => {
    switch (operation) {
      case "add": return a + b
      case "subtract": return a - b
      case "multiply": return a * b
      case "divide": return b !== 0 ? a / b : "Error: Division by zero"
      default: return "Unknown operation"
    }
  }
)

$`I'm your productivity assistant with helpful tools!

I can perform calculations for you. For example:
- Calculate time estimates
- Compare numbers
- Do basic math

Try asking me to calculate something!`
```

Test it:
```bash
genaiscript run productivity-assistant
# Then ask: "What's 150 * 24?"
```

### Step 2: Time Management Tool

```typescript
// Add to your script

defTool(
  "time_until_deadline",
  "Calculates time remaining until a deadline",
  {
    deadline: {
      type: "string",
      description: "Deadline date in YYYY-MM-DD format"
    }
  },
  async ({ deadline }) => {
    const deadlineDate = new Date(deadline)
    const now = new Date()
    const diffMs = deadlineDate.getTime() - now.getTime()
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))
    
    if (diffDays < 0) {
      return `Deadline passed ${Math.abs(diffDays)} days ago`
    } else if (diffDays === 0) {
      return "Deadline is today!"
    } else {
      return `${diffDays} days until deadline`
    }
  }
)
```

### Step 3: Task Priority Calculator

```typescript
defTool(
  "calculate_priority",
  "Calculates task priority based on urgency and importance",
  {
    urgency: {
      type: "number",
      description: "Urgency score (1-10)"
    },
    importance: {
      type: "number",
      description: "Importance score (1-10)"
    },
    effort: {
      type: "number",
      description: "Effort required (1-10)"
    }
  },
  async ({ urgency, importance, effort }) => {
    // Priority = (Urgency + Importance) / Effort
    const priorityScore = (urgency + importance) / effort
    
    let priority = "Low"
    if (priorityScore > 5) priority = "High"
    else if (priorityScore > 3) priority = "Medium"
    
    return {
      score: priorityScore.toFixed(2),
      priority,
      recommendation: priority === "High" 
        ? "Do this first!" 
        : priority === "Medium"
        ? "Schedule this soon"
        : "Do this when you have time"
    }
  }
)
```

## 🎨 Challenge: Build Advanced Tools

### Challenge 1: Text Analysis Tool

```typescript
defTool(
  "analyze_text",
  "Analyzes text and returns statistics",
  {
    text: {
      type: "string",
      description: "Text to analyze"
    }
  },
  async ({ text }) => {
    const words = text.split(/\s+/).filter(w => w.length > 0)
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0)
    const avgWordLength = words.reduce((sum, w) => sum + w.length, 0) / words.length
    
    return {
      wordCount: words.length,
      sentenceCount: sentences.length,
      avgWordLength: avgWordLength.toFixed(1),
      readingTime: `${Math.ceil(words.length / 200)} min`
    }
  }
)
```

### Challenge 2: API Integration Tool

```typescript
defTool(
  "fetch_quote",
  "Fetches an inspirational quote",
  {},
  async () => {
    // In production, you'd call a real API
    // For this exercise, we'll simulate it
    const quotes = [
      { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
      { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
      { text: "Stay hungry, stay foolish.", author: "Steve Jobs" }
    ]
    
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)]
    return `"${randomQuote.text}" - ${randomQuote.author}`
  }
)
```

### Challenge 3: Complete Productivity Agent

Combine all tools into a comprehensive agent:

```typescript
script({
  title: "Complete Productivity Agent",
  description: "AI agent with multiple productivity tools",
  model: "github:openai/gpt-5",
  parameters: {
    task: {
      type: "string",
      description: "What you want help with",
      enum: ["planning", "analysis", "motivation", "calculation"],
      default: "planning"
    }
  }
})

// All your tools here...

const task = env.vars.task

$`I'm your complete productivity assistant with these capabilities:

**Tools Available:**
1. 📊 Calculator - Math operations
2. ⏰ Time Until Deadline - Track deadlines
3. 🎯 Priority Calculator - Prioritize tasks
4. 📝 Text Analyzer - Analyze writing
5. 💡 Quote Fetcher - Get inspiration

**Current Task:** ${task}

How can I help you be more productive today? Feel free to ask me to use any of my tools!`
```

## ✅ Success Criteria

- ✅ Created at least 3 custom tools
- ✅ Tools have proper parameter schemas
- ✅ Tools return useful data
- ✅ Agent can use tools correctly
- ✅ Combined tools for complex tasks

## 💡 Key Takeaways

- **defTool()** creates custom functions for AI agents
- **Clear descriptions** help the AI know when to use tools
- **Type schemas** ensure correct parameter passing
- **Async functions** enable API calls and complex operations
- **Return values** can be objects or simple values
- **Tools extend capabilities** beyond pure text generation

## 🚀 Next Steps

**Awesome!** You've built custom tools!

→ Continue to [Exercise 4: File Operations](./04-file-operations.md)

## 💾 Save Your Work

```bash
git add genaisrc/productivity-assistant.genai.mts
git commit -m "Complete Exercise 3: Custom Tools"
```
