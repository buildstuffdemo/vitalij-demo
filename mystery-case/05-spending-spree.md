# Exercise 5: The Spending Spree 💸

**Rank:** Hunter -> Tycoon
**Goal:** Create a "Wealth Manager Agent" and share your billionaire lifestyle plan.

## 🕵️ The Mission
You found all the key fragments!
1.  "The owl flies at midnight" (Diary)
2.  "Under the silver moon" (Email)
3.  "moon" (Transaction Log)

You have unlocked the fortune. Now, you need a plan to spend it.

## 🔨 The Task

1.  Create `genaiscript/spending-spree.genai.mts`.
2.  Configure it as a **Production Agent** (add `systemSafety: "default"`).
3.  Add parameters for your **Hobbies** and **Dream Location**.
4.  Write a prompt that generates a **ridiculous, over-the-top** spending plan.

**Starter Code:**
```typescript
script({
    title: "Wealth Manager",
    model: "github:gpt-4o",
    systemSafety: "default",
    parameters: {
        hobbies: { type: "string", description: "What do you love?" },
        location: { type: "string", description: "Where do you want to live?" }
    }
})

const { hobbies, location } = env.vars

$`You are a Wealth Manager for a new crypto billionaire.
The client loves: ${hobbies}.
They want to live in: ${location}.

Create a 7-day spending plan that is absolutely ridiculous.
Include:
- Buying islands or planets.
- Hiring celebrities for mundane tasks.
- Golden yachts.

Format it as a Markdown itinerary.`
```

## 🏃 Run It
```bash
genaiscript run spending-spree --vars hobbies="Gaming, Pizza" location="Mars"
```

## 🏆 The Final Battle
1.  Generate your plan and save it to `my-billions.md`.
2.  **Post it** to the workshop Discussion board (or share in the chat).
3.  Submit your evidence to claim the final rank.

```bash
genaiscript run mystery-case/00-game-engine/submit-evidence --vars exercise="5" evidenceFile="my-billions.md"
```

**Congratulations, Tycoon! You have completed the Mystery Case.** 🥂
