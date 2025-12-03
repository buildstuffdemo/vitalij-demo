# Exercise 3: The Cipher Breaker 🔐

**Rank:** Analyst -> Cryptographer
**Goal:** Build a tool to decrypt the "Satoshi Puzzle".

## 🕵️ The Mission
You found a note in the diary about a "Satoshi Puzzle" (`mystery-case/assets/encrypted-note.txt`).
It contains a hex code and a math riddle.
The AI is bad at math and hex decoding on its own. You need to give it a **Calculator Tool**.

## 🔨 The Task

1.  Create `genaiscript/cipher-breaker.genai.mts`.
2.  Load the encrypted note.
3.  Define a tool `solve_math` that calculates: `(Year of Bitcoin Genesis) * (Block Reward 2009)`.
    *   *Hint:* Genesis = 2009, Reward = 50.
4.  Define a tool `hex_to_string` to decode the hex.

**Starter Code:**
```typescript
script({
    title: "Cipher Breaker",
    model: "github:gpt-4o",
    files: "mystery-case/assets/encrypted-note.txt"
})

// Tool 1: Math Solver
defTool("solve_math", "Calculates the Satoshi Magic Number", {}, () => {
    return (2009 * 50).toString()
})

// Tool 2: Hex Decoder
defTool("hex_to_string", "Decodes a hex string to text",
    { hex: { type: "string" } },
    ({ hex }) => {
        // Remove '0x' and spaces
        const cleanHex = hex.replace(/0x/g, "").replace(/\s/g, "")
        let str = ""
        for (let i = 0; i < cleanHex.length; i += 2) {
            str += String.fromCharCode(parseInt(cleanHex.substr(i, 2), 16))
        }
        return str
    }
)

def("NOTE", env.files[0].content)

$`Read the NOTE.
1. Use the 'hex_to_string' tool to decode the hex code.
2. Use the 'solve_math' tool to solve the riddle.
3. Combine them to reveal the secret.`
```

## 🏃 Run It
```bash
genaiscript run cipher-breaker
```

**Expected Output:** The hex decodes to "Satoshi" and the math is "100450". The secret might be "Satoshi100450".

## 🏆 Submit Evidence
```bash
genaiscript run cipher-breaker > cipher-solution.md
genaiscript run mystery-case/00-game-engine/submit-evidence --vars exercise="3" evidenceFile="cipher-solution.md"
```

[Next: Exercise 4 - The Transaction Log](./04-transaction-log.md)
