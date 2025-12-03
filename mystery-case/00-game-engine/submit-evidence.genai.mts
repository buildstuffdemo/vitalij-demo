script({
    group: "mystery-case",
    title: "Submit Evidence",
    description: "Validates evidence and updates the detective's rank",
    model: "github:gpt-4o",
    system: ["system.github_issues"],
    parameters: {
        exercise: {
            type: "string",
            description: "The exercise ID (e.g., 1, 2, 3, 4, 5)",
            required: true
        },
        evidenceFile: {
            type: "string",
            description: "Path to the evidence file (e.g., output.md)",
            required: true
        },
        user: {
            type: "string",
            description: "Your username",
            default: "Detective"
        }
    }
})

const exerciseId = env.vars.exercise
const evidencePath = env.vars.evidenceFile
const user = env.vars.user

defTool("create_github_issue", "Creates a GitHub issue with optional labels", {
    type: "object",
    properties: {
        title: { type: "string", description: "Issue title" },
        body: { type: "string", description: "Issue body" },
        labels: {
            type: "array",
            description: "Labels to attach to the issue",
            items: { type: "string" },
            default: []
        }
    },
    required: ["title", "body"],
    additionalProperties: false
}, async ({ title, body, labels = [] }) => {
    const issue = await github.createIssue(title, body, { labels })
    return JSON.stringify(issue, null, 2)
})

// Read the evidence file
const evidenceContent = await workspace.readText(evidencePath)
if (!evidenceContent) {
    cancel(`Could not read evidence file: ${evidencePath}`)
}

// Define Game Rules
const gameRules = {
    "1": { rank: "Detective", label: "Rank: Detective", prevLabel: "Rank: Rookie" },
    "2": { rank: "Analyst", label: "Rank: Analyst", prevLabel: "Rank: Detective" },
    "3": { rank: "Cryptographer", label: "Rank: Cryptographer", prevLabel: "Rank: Analyst" },
    "4": { rank: "Hunter", label: "Rank: Hunter", prevLabel: "Rank: Cryptographer" },
    "5": { rank: "Tycoon", label: "Rank: Tycoon", prevLabel: "Rank: Hunter" }
}

const rule = gameRules[exerciseId]
if (!rule) cancel("Invalid exercise ID")

// Find the User's Issue
const title = `🕵️ Case File: Detective ${user}`
const issues = await github.listIssues({ state: "open" })

def("EVIDENCE", evidenceContent)
def("ISSUES", JSON.stringify(issues, null, 2))
def("USER", user)
def("TARGET_TITLE", title)
def("NEW_RANK", rule.rank)
def("NEW_LABEL", rule.label)
def("OLD_LABEL", rule.prevLabel)

$`You are the Game Master.
1. Check the ISSUES list for an issue with title "${title}".
   - If found, use its number for updates.
   - If NOT found, tell the user to run 'start-game' first.
2. Analyze the EVIDENCE.Does it look like a valid attempt at the exercise ? (It should not be empty or error text).
3. If valid:
- Post a comment on the issue: "✅ Evidence for Exercise ${exerciseId} accepted! Good work, Detective."
    - Remove the label "${rule.prevLabel}" from the issue.
   - Add the label "${rule.label}" to the issue.
   - Tell the user they have been promoted to ** ${rule.rank}**.
4. If invalid:
- Tell the user why the evidence was rejected.
`
