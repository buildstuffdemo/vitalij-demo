script({
    title: "Embedding Repro",
    model: "tiny",
    system: ["system.retrieval_web_search"] // same as the retrieval.webSearch below
})

const files = await workspace.findFiles("mystery-case/assets/**/*.txt")
console.log(`Found ${files.length} files`)

const index = await retrieval.index("mystery-case-index") //creates or loads an existing index.
//retrieval.webSearch("latest news on AI advancements").then(results => {
//    console.log(results);
//});
await index.insertOrUpdate(files)

const res = await index.search("all of the Transactions")
def("RAG", res)

const results = await retrieval.vectorSearch("how was the first pizza bought", files, {
    embeddingsModel: "ollama:nomic-embed-text"
})
console.log(results)

$`search the web for latest news on AI advancements and create a haiku about it`