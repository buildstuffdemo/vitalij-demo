| [← Back to README](../README.md) · [← Exercise 1](./01-hello-agent.md) | **Exercise 2: Context Management** | [Next: Exercise 3 →](./03-custom-tools.md) |
| :--------------------------------------------------------------------- | :---------------------------------: | -------------------------------------------: |

---


# Exercise 2: Context Management 📊

**Difficulty:** Beginner-Intermediate  
**Duration:** 15-20 minutes  
**Goal:** Learn to manage context effectively using `def()` and work with data

## 🎯 Learning Objectives

By completing this exercise, you will:
- ✅ Understand the importance of context management
- ✅ Use `def()` to inject data into LLM context
- ✅ Work with files and structured data
- ✅ Optimize token usage
- ✅ Handle different data formats

## 📚 Background

The `def()` function is crucial for managing what the LLM sees. It defines variables that become part of the AI's context. This is how you:
- Provide data for analysis
- Give the AI specific information to work with
- Control token usage
- Structure inputs effectively

**Key Concept:** LLMs are stateless - they only know what you put in the context!

## 🔨 Your Task

Create a script that analyzes your daily accomplishments and generates a summary.

### Step 1: Create Sample Data

First, create a sample data file:

```bash
# Create a data file
cat > data/daily-accomplishments.txt << 'EOF'
Daily Accomplishments - November 5, 2024

Morning:
- Completed code review for PR #234
- Fixed bug in authentication module
- Updated documentation for API endpoints

Afternoon:
- Team meeting - discussed Q4 roadmap
- Pair programming session with new team member
- Researched new testing framework options

Evening:
- Responded to 15 emails
- Planned tomorrow's sprint tasks
- Wrote draft for technical blog post
EOF
```

### Step 2: Create the Script

Create `genaisrc/daily-summary.genai.mts`:

```typescript
script({
  title: "Daily Accomplishment Summarizer",
  description: "Analyzes daily accomplishments and creates a summary",
  model: "github:openai/gpt-5",
  files: "*.txt"
})

// Check if file is provided
if (!env.files || env.files.length === 0) {
  cancel("Please provide a file with your daily accomplishments")
}

// Get the file content
const accomplishments = env.files[0].content

// Use def() to add it to context with a clear name
def("DAILY_ACCOMPLISHMENTS", accomplishments, {
  maxTokens: 2000,
  lineNumbers: false
})

$`Analyze the DAILY_ACCOMPLISHMENTS and create a professional summary.

Include:
1. **Overall Summary** (2-3 sentences)
2. **Key Achievements** (bullet points)
3. **Categories** (group similar tasks)
4. **Impact Assessment** (what was the business value?)
5. **Tomorrow's Focus** (based on what was accomplished)

Make it concise and focused on impact.`
```

### Step 3: Run the Script

```bash
genaiscript run daily-summary data/daily-accomplishments.txt
```

**Expected Output:** A well-structured summary of your day!

## 🎨 Challenge: Advanced Context Management

### Challenge 1: Handle Multiple Files

Update your script to handle multiple days:

```typescript
script({
  title: "Weekly Accomplishment Summarizer",
  description: "Analyzes multiple days of accomplishments",
  model: "github:openai/gpt-5",
  files: "*.txt"
})

if (!env.files || env.files.length === 0) {
  cancel("Please provide files with your daily accomplishments")
}

// Process each file
env.files.forEach((file, index) => {
  def(`DAY_${index + 1}`, file.content, {
    maxTokens: 1500,
    lineNumbers: false
  })
})

$`Analyze all the daily accomplishment files and create a weekly summary.

You have ${env.files.length} days of data.

Create:
1. **Weekly Overview** (key themes and patterns)
2. **Top Achievements** (3-5 most impactful items)
3. **Skills Demonstrated** (what competencies were shown)
4. **Recommendations** (what to focus on next week)

Format as a professional weekly report.`
```

Test with multiple files:

```bash
# Create more sample files
cat > /tmp/day1.txt << 'EOF'
Day 1: Completed migration project, mentored junior dev
EOF

cat > /tmp/day2.txt << 'EOF'
Day 2: Fixed production bug, wrote tests, code review
EOF

# Run with multiple files
genaiscript run weekly-summary /tmp/day*.txt
```

### Challenge 2: Structured Data with defData

Work with JSON data:

```typescript
script({
  title: "Task Performance Analyzer",
  description: "Analyzes task completion data",
  model: "github:openai/gpt-5",
})

// Sample structured data
const taskData = [
  { task: "Code Review", time: 2, priority: "high", completed: true },
  { task: "Bug Fix", time: 3, priority: "critical", completed: true },
  { task: "Documentation", time: 1, priority: "medium", completed: true },
  { task: "Team Meeting", time: 1, priority: "medium", completed: true },
  { task: "Feature Development", time: 4, priority: "high", completed: false }
]

// Use defData for structured data
defData("TASK_DATA", taskData, {
  sliceHead: 10 // Show first 10 rows
})

$`Analyze the TASK_DATA and provide insights.

Questions to answer:
1. What's the completion rate?
2. How much time was spent on each priority level?
3. Which task is incomplete and why might that be?
4. What patterns do you see in how time is allocated?
5. Recommendations for tomorrow's planning

Provide data-driven insights.`
```

### Challenge 3: Token Optimization

Learn to manage large files efficiently:

```typescript
script({
  title: "Efficient File Analyzer",
  description: "Demonstrates token optimization techniques",
  model: "github:openai/gpt-5",
  files: "*.md,*.txt"
})

if (!env.files || env.files.length === 0) {
  cancel("Please provide files to analyze")
}

// Technique 1: Use maxTokens to limit size
def("FILE_CONTENT", env.files[0].content, {
  maxTokens: 1000, // Limit to 1000 tokens
  lineNumbers: true
})

// Technique 2: Use sliceHead/sliceTail for previews
def("FILE_PREVIEW_START", env.files[0].content, {
  sliceHead: 50, // First 50 lines
  lineNumbers: true
})

def("FILE_PREVIEW_END", env.files[0].content, {
  sliceTail: 20, // Last 20 lines
  lineNumbers: true
})

// Technique 3: Filter by file type
def("MARKDOWN_FILES", env.files, {
  endsWith: ".md",
  maxTokens: 500
})

$`Analyze the provided file content efficiently.

You have:
- Full content (limited to 1000 tokens)
- Preview of start (first 50 lines)
- Preview of end (last 20 lines)
- Markdown files only

Provide a summary focusing on:
1. File structure
2. Main topics
3. Key sections
4. Notable patterns

Be concise - you have limited context.`
```

## 🧪 Practical Exercise: Build a Meeting Notes Analyzer

Create a complete script that:
1. Takes meeting notes as input
2. Uses `def()` to add them to context
3. Extracts action items
4. Identifies decisions made
5. Lists attendees mentioned
6. Suggests follow-up tasks

**Starter Template:**

```typescript
script({
  title: "Meeting Notes Analyzer",
  description: "Extract key information from meeting notes",
  model: "github:openai/gpt-5",
  files: "*.txt,*.md"
})

// Your code here:
// 1. Check for input files
// 2. Use def() to add notes to context
// 3. Create a comprehensive prompt
// 4. Extract structured information

if (!env.files || env.files.length === 0) {
  cancel("Please provide meeting notes file")
}

const notes = env.files[0].content

def("MEETING_NOTES", notes, {
  maxTokens: 3000,
  lineNumbers: false
})

$`Analyze the MEETING_NOTES and extract:

## Action Items
List all action items with:
- Who is responsible
- What needs to be done
- When it's due

## Decisions Made
List all decisions with:
- What was decided
- Rationale (if mentioned)

## Attendees
List everyone mentioned in the notes

## Key Discussion Points
Main topics discussed (3-5 bullet points)

## Follow-up Required
What needs to happen next

Format clearly with headers and bullet points.`
```

**Test it:**

```bash
# Create sample meeting notes
cat > /tmp/meeting.txt << 'EOF'
Product Planning Meeting - November 5, 2024
Attendees: Sarah (PM), John (Eng Lead), Maria (Designer)

Discussed Q4 feature priorities:
- User authentication improvements (John to lead)
- New dashboard design (Maria working on mockups)
- Performance optimization (needs more research)

Decisions:
- Launch authentication v2 by Nov 30
- Dashboard redesign pushed to Q1
- Hire another backend engineer

Action Items:
- John: Review architecture proposal by EOW
- Sarah: Update roadmap doc
- Maria: Present design concepts next week
EOF

genaiscript run meeting-notes-analyzer /tmp/meeting.txt
```

## ✅ Success Criteria

You've mastered context management when you can:
- ✅ Use `def()` to add data to context
- ✅ Work with files using `env.files`
- ✅ Handle structured data with `defData()`
- ✅ Optimize token usage with maxTokens
- ✅ Filter and slice data appropriately
- ✅ Process multiple files

## 🧪 Test Your Understanding

1. **What is the purpose of `def()`?**
   <details>
   <summary>Show Answer</summary>
   `def()` adds variables to the LLM's context, making data available for the AI to process and analyze.
   </details>

2. **Why use maxTokens?**
   <details>
   <summary>Show Answer</summary>
   To limit context size, reduce costs, and prevent exceeding token limits. Especially important for large files.
   </details>

3. **When should you use `defData()` vs `def()`?**
   <details>
   <summary>Show Answer</summary>
   Use `defData()` for structured data like arrays and objects. It formats them nicely for the LLM. Use `def()` for text content.
   </details>

4. **What does `sliceHead: 50` do?**
   <details>
   <summary>Show Answer</summary>
   Shows only the first 50 lines of the content, useful for previewing large files without using all tokens.
   </details>

## 💡 Key Takeaways

- **Context is King**: The LLM only knows what you put in the context
- **def() is Essential**: Use it to structure and name your data
- **Token Management**: Always consider token costs
- **Optimization Techniques**: Use maxTokens, slice, and filter
- **Clear Naming**: Use UPPERCASE for def() variables by convention
- **Structured Data**: Use defData() for arrays and objects

## 🎯 Best Practices

```typescript
// ✅ Good: Clear naming and token management
def("USER_PROFILE", profile, {
  maxTokens: 500,
  lineNumbers: false
})

// ❌ Bad: No token limit, unclear naming
def("data", someHugeFile)

// ✅ Good: Structured data with defData
defData("SALES_DATA", salesArray, {
  sliceHead: 100
})

// ✅ Good: File filtering
def("CODE_FILES", env.files, {
  endsWith: ".ts",
  maxTokens: 2000,
  lineNumbers: true
})
```

## 📖 Additional Resources

- [GenAIScript Docs](https://microsoft.github.io/genaiscript/) - Full API reference

## 🚀 Next Steps

**Excellent work!** You now understand context management!

**Ready for more?** → Continue to [Exercise 3: Custom Tools](./03-custom-tools.md)

## 💾 Save Your Work

```bash
git add genaisrc/daily-summary.genai.mts
git add genaisrc/meeting-notes-analyzer.genai.mts
git commit -m "Complete Exercise 2: Context Management"
```

---

**You're making great progress!** Keep going! 🚀
