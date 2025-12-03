script({
    group: "mystery-case",
    title: "Cipher Breaker (Lazy)",
    model: "github:gpt-4o",
    files: "mystery-case/assets/encrypted-note.txt"
})

defTool("solve_math", "Calculates the Satoshi Magic Number", {}, () => {
    return (2009 * 50).toString()
})

defTool("hex_to_string", "Decodes a hex string to text",
    { hex: { type: "string" } },
    ({ hex }) => {
        const cleanHex = hex.replace(/0x/g, "").replace(/\s/g, "")
        let str = ""
        for (let i = 0; i < cleanHex.length; i += 2) {
            str += String.fromCharCode(parseInt(cleanHex.substring(i, 2), 16))
        }
        return str
    }
)

def("NOTE", env.files[0].content)

$`Read the NOTE.
1. Use the 'hex_to_string' tool to decode the hex code.
2. Use the 'solve_math' tool to solve the riddle.
3. Combine them to reveal the secret.`
