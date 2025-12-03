script({
  title: "Meeting Summarizer",
  description: "Transform messy meeting notes into structured summaries with action items",
  model: "github:openai/gpt-5",
  temperature: 1.0,
  group: "productivity",
  files: "*.txt,*.md",
  parameters: {
    meetingType: {
      type: "string",
      description: "Type of meeting",
      enum: ["standup", "planning", "retrospective", "1-on-1", "general"],
      default: "general"
    },
    outputFormat: {
      type: "string",
      description: "Output format",
      enum: ["markdown", "email", "slack"],
      default: "markdown"
    }
  }
})

// Get parameters
const meetingType = env.vars.meetingType || "general"
const outputFormat = env.vars.outputFormat || "markdown"

// Get meeting notes from files or stdin
let meetingNotes = ""

if (env.files && env.files.length > 0) {
  // Read from provided file
  meetingNotes = env.files[0].content
  def("MEETING_NOTES", meetingNotes, {
    maxTokens: 4000,
    lineNumbers: false
  })
} else {
  cancel("Please provide meeting notes as input. Use: genaiscript run meeting-summarizer < data/notes.txt")
}

// Validate input
if (!meetingNotes || meetingNotes.trim().length < 10) {
  cancel("Meeting notes are too short or empty. Please provide detailed notes.")
}

// Main prompt
$`You are an expert at processing meeting notes and extracting actionable information.

Transform the following raw meeting notes into a clear, structured summary.

## Raw Meeting Notes:
\`\`\`
${meetingNotes}
\`\`\`

## Context:
Meeting Type: ${meetingType}
Output Format: ${outputFormat}

## Instructions:

Create a comprehensive meeting summary with the following structure:

### 1. Meeting Header
Include (extract or infer from notes):
- Meeting title/subject
- Date (if available)
- Attendees (if mentioned)
- Duration (if mentioned)

### 2. Executive Summary
- 2-3 sentences capturing the key outcomes
- Main decisions made
- Overall meeting status (on-track, blocked, action-needed)

### 3. Key Discussion Points
Organize main topics discussed:
- Group related items together
- Use clear section headers
- Bullet points for sub-topics
- Capture important context and rationale

### 4. Decisions Made
List all decisions clearly:
- What was decided
- Who made the decision (if mentioned)
- Rationale (if provided)
- Format: "**Decision:** [description] - *Decided by:* [person/team]"

### 5. Action Items
This is critical! Extract ALL action items:
- **Format:** "[ ] @[Owner] - [Action description] - Due: [date/timeframe]"
- If owner not specified, mark as "[Unassigned]"
- If due date not specified, mark as "[No deadline]"
- Prioritize if urgency is mentioned (🔴 High, 🟡 Medium, 🟢 Low)
- Be specific and actionable

Example:
- [ ] 🔴 @Sarah - Review PR #123 and provide feedback - Due: EOD Friday
- [ ] 🟡 @Team - Schedule follow-up meeting for architecture discussion - Due: Next week
- [ ] 🟢 @John - Research alternatives to current logging solution - Due: [No deadline]

### 6. Blockers & Risks
Identify anything blocking progress:
- Technical blockers
- Resource constraints
- Dependencies on other teams
- Risks that need mitigation

### 7. Questions & Open Items
List unresolved questions:
- Questions that need answering
- Topics requiring follow-up
- Information gaps

### 8. Next Steps
Immediate next actions:
- When is the next meeting
- What needs to happen before then
- Who needs to be consulted

${meetingType === "retrospective" ? `
### 9. Retrospective-Specific Sections
**What Went Well:**
- Positive aspects to continue

**What Could Be Improved:**
- Areas for improvement
- Constructive feedback

**Action Items for Improvement:**
- Specific changes to implement
` : ""}

${meetingType === "planning" ? `
### 9. Planning-Specific Sections
**Sprint/Iteration Goals:**
- Main objectives

**Commitments:**
- What the team committed to deliver

**Capacity Considerations:**
- Team availability
- Known constraints
` : ""}

${meetingType === "standup" ? `
### 9. Standup-Specific Sections
**Progress Updates:**
- What was completed

**Today's Focus:**
- What's being worked on

**Blockers:**
- What's preventing progress
` : ""}

## Formatting Guidelines:

${outputFormat === "markdown" ? `
**Markdown Format:**
- Use proper headers (##, ###)
- Bullet points for lists
- **Bold** for emphasis
- \`code\` for technical terms
- Checkboxes for action items [ ]
` : ""}

${outputFormat === "email" ? `
**Email Format:**
- Professional greeting
- Clear subject line suggestion
- Concise paragraphs
- Numbered lists for action items
- Professional closing
` : ""}

${outputFormat === "slack" ? `
**Slack Format:**
- Short, scannable format
- Use emojis for visual clarity (📝 📊 ✅ ⚠️)
- @mentions for action items
- Link format for references
- Keep it under 2000 characters if possible
` : ""}

## Quality Standards:

✅ **Good:**
"[ ] @Sarah - Review API design document and provide feedback on error handling approach - Due: Friday 5pm"

❌ **Bad:**
"Sarah needs to review something"

✅ **Good:**
"**Decision:** Migrate to PostgreSQL for better JSON query support. Will reduce query time by ~40%. *Decided by:* Engineering team lead"

❌ **Bad:**
"Decided to use PostgreSQL"

## Important Notes:
- Be objective and factual
- Don't add information not in the notes
- If something is unclear, note it in "Questions & Open Items"
- Preserve technical details and specifics
- Use people's names as mentioned in notes
- Flag urgent items clearly

Generate the meeting summary now, ensuring it's:
- Clear and easy to scan
- Action-oriented
- Complete (captures all important points)
- Well-structured
- Ready to share with the team`

// Output formatting
env.output.heading(2, "Meeting Summary")
