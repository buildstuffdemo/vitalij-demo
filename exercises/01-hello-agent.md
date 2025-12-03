| [← Back to README](../README.md) | **Exercise 1: Hello AI Agent** | [Next: Exercise 2 →](./02-context-management.md) |
| :------------------------------- | :-----------------------------: | -----------------------------------------------: |

---


# Exercise 1: Hello AI Agent 👋

**Difficulty:** Beginner  
**Duration:** 10-15 minutes  
**Goal:** Create your first GenAIScript agent and understand basic configuration

## 🎯 Learning Objectives

By completing this exercise, you will:
- ✅ Create a GenAIScript file from scratch
- ✅ Understand script configuration
- ✅ Use parameters for dynamic input
- ✅ Run scripts from the command line
- ✅ Customize prompts for different outputs

## 📚 Background

Every GenAIScript starts with a `script()` configuration block that defines:
- **title**: What the script does
- **description**: Detailed explanation
- **model**: Which LLM to use
- **parameters**: Input values from users

The `$` template literal is used to write prompts to the AI.

## 🔨 Your Task

Create a personalized hello bot that greets the user and delivers a funny, customized poem.

### Step 1: Create the File

![New File button](../assets/newfile.png)

Use the New File button in your editor's Explorer to create `genaisrc/hello-bot.genai.mts`.

OR open terminal and run:

```bash
genaiscript scripts create hello-bot
```

### Step 2: Add Basic Configuration

Open `genaisrc/hello-bot.genai.mts` in your editor and add:

```typescript
$`Write a short poem in code.`
```

### Step 3: Run Your Script

```bash
genaiscript run hello-bot
```

**Expected Output:** A playful greeting promising a silly poem.

### Step 4: Add Poem Ingredients

Let's make it personal and lyrical. Update your script:

```typescript
script({
  title: "Personal Hello Bot",
  description: "A bot that writes funny greeting poems tailored to you",
  model: "github:openai/gpt-5",
  parameters: {
    name: {
      type: "string",
      description: "Who should the poem greet?",
      default: "Friend"
    },
    humor: {
      type: "string",
      description: "Preferred humor style",
      enum: ["punny", "dry", "sarcastic", "wholesome"],
      default: "punny"
    },
    topic: {
      type: "string",
      description: "Poem inspiration",
      default: "random"
    }
  }
})

const { name, humor, topic } = env.vars

const topicPrompts: Record<string, string> = {
  tech: "A glitchy laptop doing jazz hands",
  animals: "A disco-dancing penguin with snacks",
  food: "A slice of pizza leading a parade",
  random: "A daydream that mistook itself for confetti"
}

const topicPrompt = topicPrompts[topic] ?? `A spontaneous riff about ${topic}`

$`Hey ${name}! Here's a ${humor} ${topic} poem:

${topicPrompt}`
```

Because `topic` is free text, try anything from "sunset road trips" to "coffee-powered robots"—the bot improvises when it doesn't recognize a preset keyword.

### Step 5: Test With Different Parameters

```bash
# Use your own name and preferences
genaiscript run hello-bot --vars name="Your Name" humor="dry" topic="tech"

# Try different topics and humor styles
genaiscript run hello-bot --vars name="Alice" humor="sarcastic" topic="food"
genaiscript run hello-bot --vars name="Bob" humor="wholesome" topic="animals"
```

## 🎨 Challenge: Enhance Your Hello Bot

Now it's your turn! Enhance the bot with these features:

### Challenge 1: Add More Parameters

Add an `ending` parameter for the type of poetic send-off you want:

```typescript
parameters: {
  name: { type: "string", default: "Friend" },
  humor: { type: "string", default: "punny" },
  topic: { type: "string", default: "random" },
  ending: {
    type: "string",
    description: "Poem ending flavor",
    enum: ["haiku", "limerick", "anthem", "wholesome"],
    default: "haiku"
  }
}
```

Update the prompt to deliver different endings based on that choice.

### Challenge 2: Make It Context-Aware

Add logic to customize responses:

```typescript
const { name, humor, topic, ending } = env.vars

const imageryByTopic: Record<string, string> = {
  tech: "a stubborn server that secretly wants to rhyme",
  animals: "a penguin applying glitter to its tuxedo",
  food: "a cupcake planning a world tour",
  random: "an elevator giving motivational speeches"
}

const endingByStyle: Record<string, string> = {
  haiku: "Three tiny lines / wobble with comedic grace / bow politely now.",
  limerick: "There once was a rhyme in your feed / that danced with delightful stampede.",
  anthem: "Raise your mug, sing along, let the goofy refrain carry on!",
  wholesome: "Everybody giggled, hugged, and saved a snack for you."
}

$`Hey ${name}! Here's a ${humor} ${topic} poem.

Imagine ${imageryByTopic[topic] ?? imageryByTopic.random}.
Ending: ${endingByStyle[ending] ?? endingByStyle.haiku}

Need a different combo? Just tweak the parameters!`
```

### Challenge 3: Share It With the Community

Post your favorite greeting poem as a comment in the [Hello Agent discussion](https://github.com/orgs/buildstuffdemo/discussions/2):

```bash
# Capture a run
genaiscript run hello-bot --vars name="Pat" humor="punny" topic="tech" > poem-output.md

# Post it (requires GitHub CLI auth)
gh discussion comment 2 --repo buildstuffdemo/advanced --body "$(cat poem-output.md)"
```

Feel free to add context about the parameters you used so others can try your combo.

## ✅ Success Criteria

You've completed this exercise when:
- ✅ Your script runs without errors
- ✅ It accepts and uses parameters correctly
- ✅ The output changes based on different inputs
- ✅ You understand how to configure scripts
- ✅ You can explain what each part does

## 🧪 Test Your Understanding

Answer these questions:

1. **What does the `script()` function do?**
   <details>
   <summary>Show Answer</summary>
   It configures the GenAI script with metadata, model settings, and parameters.
   </details>

2. **How do you access parameter values in the script?**
   <details>
   <summary>Show Answer</summary>
   Using `env.vars.parameterName` - example: `env.vars.name`
   </details>

3. **What does the `$` template literal do?**
   <details>
   <summary>Show Answer</summary>
   It creates the prompt that will be sent to the LLM.
   </details>

## 💡 Key Takeaways

- GenAIScript uses TypeScript/JavaScript for LLM orchestration
- `script()` configures your agent's behavior
- Parameters make scripts reusable and dynamic
- `env.vars` accesses user-provided values
- The `$` template builds your prompt

## 🔗 Related Concepts

- **Model Selection**: Different models for different tasks
- **Parameters**: Make scripts configurable
- **Prompts**: Instructions to the LLM

## 📖 Additional Resources

- [GenAIScript Documentation](https://microsoft.github.io/genaiscript/)

## 🚀 Next Steps

**Congratulations!** 🎉 You've created your first AI agent!

**Ready for more?** → Continue to [Exercise 2: Context Management](./02-context-management.md)

## 💾 Save Your Work

```bash
# Commit your script
git add genaisrc/hello-bot.genai.mts
git commit -m "Complete Exercise 1: Hello AI Agent"
```

---

**Great job!** You're on your way to building powerful AI agents! 🚀
