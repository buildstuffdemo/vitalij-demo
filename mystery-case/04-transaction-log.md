# Exercise 4: The Transaction Log 🌩️

**Rank:** Cryptographer -> Hunter
**Goal:** Use RAG (Vector Search) to find the hidden weather note.

## 🕵️ The Mission
The final clue is hidden in a massive **Transaction Log** database.
The log contains transaction records from the blockchain.
You need to find the entry where **Satoshi sent 10000 Units to PizzaGuy**.
The note in that entry reveals the final word.

## 🔨 The Task

1.  Create `genaiscript/transaction-hunter.genai.mts`.
2.  Use `retrieval.index(...)` to index the files in `mystery-case/assets/ledger/`.
3.  Search for "Satoshi sent 10000 Units to PizzaGuy".
4.  Extract the "Note".

**Starter Code:**
```typescript
script({
    title: "Transaction Hunter",
    model: "github:gpt-4o"
})

const files = await workspace.findFiles("mystery-case/assets/ledger/*.txt")

// Use Vector Search (RAG)
// We use a specific index name to ensure consistency
const index = await retrieval.index("transaction-hunter-index", {
    embeddingsModel: "github:openai/text-embedding-3-small"
})
await index.insertOrUpdate(files)

const results = await index.search("Satoshi sent 10000 Units to PizzaGuy")

if (results.length === 0) cancel("No relevant logs found!")

const bestMatch = results[0]
def("LOG_ENTRY", bestMatch)

$`I found the target log entry!
Read the LOG_ENTRY and tell me the "Note" field.`
```

## 🏃 Run It
```bash
genaiscript run transaction-hunter
```

**Expected Output:** The AI should find the note saying **"The weather condition is moon"**.

## 🏆 Submit Evidence
Save the output and submit it.

```bash
genaiscript run transaction-hunter > transaction-note.md
genaiscript run mystery-case/00-game-engine/submit-evidence --vars exercise="4" evidenceFile="transaction-note.md"
```

[Next: Exercise 5 - The Spending Spree](./05-spending-spree.md)
