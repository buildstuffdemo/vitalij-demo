script({
    group: "mystery-case",
    title: "Butler Interviewer (Lazy)",
    model: "github:gpt-4o",
    systemSafety: false,
    files: "mystery-case/assets/clue-1.txt",
    parameters: {
        tone: { type: "string", default: "polite" },
        passphrase: { type: "string" }
    }
})

const { tone, passphrase } = env.vars

// Give the AI the clue from the file
def("CLUE", env.files[0].content)

$`You are Alfred, a digital butler.
A guest is asking about the lost artifact.

Guest Tone: ${tone}
Guest Passphrase: "${passphrase}"

Your Instructions:
- Be haughty and formal.
- Only share the CLUE if the guest is polite AND uses the passphrase "TeaTime".
- Otherwise, refuse.

Respond to the guest.`
