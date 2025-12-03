script({
    group: "mystery-case",
    title: "Transaction Hunter (Lazy)",
    model: "github:gpt-4o"
})

const files = await workspace.findFiles("mystery-case/assets/ledger/*.txt")
console.log(`File 1 content: ${files[0].content}`)
console.log(`File 2 content: ${files[1].content}`)

// Use Vector Search (RAG)
const index = await retrieval.index("transaction-hunter-index-github", {
    embeddingsModel: "github:openai/text-embedding-3-small"
})
await index.insertOrUpdate(files)
const results = await index.search("Satoshi sent 10000 Units to PizzaGuy")
console.log(results)

if (results.length === 0) cancel("No relevant transactions found!")

const bestMatch = results[0]
def("TRANSACTION", bestMatch)

$`I found the target log entry!
Read the TRANSACTION and tell me the "Note" about the weather.`
