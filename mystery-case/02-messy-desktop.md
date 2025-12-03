# Exercise 2: The Messy Desktop 🖥️

**Rank:** Detective -> Analyst
**Goal:** Analyze disorganized notes to find the secret poem.

## 🕵️ The Mission
Alfred revealed that the first clue is hidden in Satoshi's **Diary** and **Emails**.
You have gained access to his desktop files (located in `mystery-case/assets/`).
You need to read these files and extract the **Secret Poem lines**.

## 🔨 The Task

1.  Create `genaiscript/messy-desktop.genai.mts`.
2.  Configure it to accept text files: `files: "mystery-case/assets/*.txt"`.
3.  Use `def()` to inject the file content into the context.
4.  Write a prompt to find the secret poem.

**Starter Code:**
```typescript
script({
    title: "Desktop Analyzer",
    model: "github:gpt-4o",
    files: "mystery-case/assets/*.txt" // Automatically load these files
})

// Check if we have files
if (!env.files || env.files.length === 0) cancel("No files found!")

// Inject files into context
// env.files is an array of { filename, content }
for (const file of env.files) {
    def("FILE", file.content, { filename: file.filename })
}

$`You are a forensic analyst.
Read the FILES provided.
Look for a "secret poem" (it has 2 lines).
It might be split across multiple files.

Reconstruct the full poem and print it.`
```

## 🏃 Run It
```bash
genaiscript run messy-desktop
```

**Expected Output:** The AI should find the lines "The owl flies at midnight" and "Under the silver moon".

## 🏆 Submit Evidence
Save the output and submit it.

```bash
genaiscript run messy-desktop > secret-poem.md
genaiscript run mystery-case/00-game-engine/submit-evidence --vars exercise="2" evidenceFile="secret-poem.md"
```

[Next: Exercise 3 - The Cipher Breaker](./03-cipher-breaker.md)
