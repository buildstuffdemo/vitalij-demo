script({
  group: "mystery-case",
  title: "Start Mystery Case",
  description: "Initializes the Mystery Case game for the user",
  model: "github:gpt-4o",
  system: ["system.github_issues"],
  tools: ["create_github_issue"],
})

const user = env.vars.user || "Detective"
const title = `🕵️ Case File: Detective ${user}`

// Check if issue already exists
const existingIssues = await github.listIssues({
  state: "open",
  creator: user // This might need adjustment depending on how auth works, but for now we filter by title in prompt
})

// We'll use the LLM to handle the logic of checking and creating
def("EXISTING_ISSUES", JSON.stringify(existingIssues, null, 2), { maxTokens: 2000 })
def("USER", user)
def("TITLE", title)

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

$`You are the Game Master for a mystery workshop.
Your job is to initialize the game for the user.

1. Check the EXISTING_ISSUES list.
2. Look for an issue with the exact title: "${title}"
3. If it exists:
   - Tell the user they are already on the case.
   - Provide a link to their issue (if available in the data).
4. If it DOES NOT exist:
   - Create a new issue with:
     - Title: "${title}"
     - Body: "Welcome, Detective ${user}. Your investigation into the Lost Crypto Key begins now.\n\nCurrent Rank: **Rookie**\n\nComplete Exercise 1 to earn your badge."
     - Labels: ["Rank: Rookie", "Mystery Case"]
   - Welcome the user and give them the link to the new issue.

Use the available GitHub tools to create the issue if needed.
`
