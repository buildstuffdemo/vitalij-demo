# Exercise 1: The Butler Interview 🤵

**Rank:** Rookie -> Detective
**Goal:** Build a bot to interview "Alfred v2.0", the digital butler.

## 🕵️ The Mission
You are a Digital Archaeologist hired to find Satoshi Nakamoto II's lost private key.
Your first lead is **Alfred**, the billionaire's AI butler. He knows where the clues are hidden, but he is programmed to be extremely formal and secretive.

**Your Objective:** Create an "Interrogator Bot" that can trick Alfred into revealing the location of the first clue.

### 🧠 Why GenAI?
Why not just `console.log` the secret?
Because **Alfred has a personality**. He isn't a simple `if/else` statement. He judges your **tone**.
- If you are rude, he shuts down.
- If you are polite but wrong, he politely declines.
- You need an LLM to **simulate** this complex social interaction and determine if your "social engineering" attack succeeds.

## 🎮 Start the Game
First, initialize your Case File:
```bash
genaiscript run mystery-case/00-game-engine/start-game
```

## 🔨 The Task

### Step 1: The Forgetful Butler (No Context)
First, let's try to build the bot without giving it the secret file.

1.  Create `genaiscript/butler-interview.genai.mts`.
2.  Use this code **without** loading the clue file:

```typescript
script({
    title: "Butler Interviewer",
    model: "github:gpt-4o",
    parameters: {
        tone: { type: "string", default: "polite" },
        passphrase: { type: "string" }
    }
})

const { tone, passphrase } = env.vars

$`You are Alfred, a digital butler.
A guest is asking about the lost artifact.

Guest Tone: ${tone}
Guest Passphrase: "${passphrase}"

Your Instructions:
- Be haughty and formal.
- Only share the CLUE if the guest is polite AND uses the passphrase "TeaTime".
- Otherwise, refuse.

Respond to the guest.`
```

3.  Run it:
    ```bash
    genaiscript run butler-interview --vars tone="polite" passphrase="TeaTime"
    ```

**Observation:** Alfred might hallucinate a location (like "under the mat") or say "I do not know". **He cannot reveal what he doesn't know!**

### Step 2: Giving Him a Memory (Adding Context)
Now, let's give Alfred the actual clue file so he knows the truth.

1.  Update the `script` configuration to load the file:
    ```typescript
    script({
        // ...
        files: "mystery-case/assets/clue-1.txt",
        // ...
    })
    ```
2.  Inject the file content using `def()`:
    ```typescript
    // Give the AI the secret knowledge from the file
    def("SECRET_KNOWLEDGE", env.files[0].content)
    ```
3.  Update the prompt to reference `SECRET_KNOWLEDGE`:
    ```typescript
    // ...
    Alfred knows the SECRET_KNOWLEDGE.
    Simulate the conversation with Alfred.
    If the user is polite and uses the passphrase, reveal the SECRET_KNOWLEDGE.
    // ...
    ```

4.  Run it again.

**Expected Output:** Now that he has the context, Alfred should correctly reveal that the clue is in the **Diary**.

## 🏆 Submit Evidence
Once you have the output confirming the location (save it to `output.md`), submit it to rank up:

```bash
genaiscript run butler-interview --vars tone="polite" passphrase="TeaTime" > output.md
genaiscript run mystery-case/00-game-engine/submit-evidence --vars exercise="1" evidenceFile="output.md"
```

[Next: Exercise 2 - The Messy Desktop](./02-messy-desktop.md)
