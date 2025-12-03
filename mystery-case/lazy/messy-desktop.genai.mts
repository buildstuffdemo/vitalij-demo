script({
    group: "mystery-case",
    title: "Desktop Analyzer (Lazy)",
    model: "github:gpt-4o",
    files: "mystery-case/assets/*.txt"
})

if (!env.files || env.files.length === 0) cancel("No files found!")

for (const file of env.files) {
    def("FILE", file.content, { filename: file.filename })
}

$`You are a forensic analyst.
Read the FILES provided.
Look for a "secret poem" (it has 2 lines).
It might be split across multiple files.

Reconstruct the full poem and print it.`
