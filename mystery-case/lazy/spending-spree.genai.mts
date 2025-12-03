script({
    group: "mystery-case",
    title: "Wealth Manager (Lazy)",
    model: "github:gpt-4o",
    systemSafety: "default",
    parameters: {
        hobbies: { type: "string", default: "Gaming, Pizza" },
        location: { type: "string", default: "Mars" }
    }
})

const { hobbies, location } = env.vars

$`You are a Wealth Manager for a fictional game character who just won a lottery.
The character loves: ${hobbies}.
They want to live in: ${location}.

Create a 7-day spending plan that is fun and creative.
Include:
- Buying virtual islands.
- Hosting game tournaments.
- Golden yachts (toy size).

Format it as a Markdown itinerary.`
