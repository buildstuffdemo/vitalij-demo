script({
  title: "Performance Review Writer",
  description: "Transform rough notes into professional quarterly/annual performance reviews",
  model: "github:openai/gpt-5",
  files: "*.txt,*.md",
  group: "productivity",
  parameters: {
    achievements: {
      type: "string",
      description: "Your key accomplishments (comma-separated or bullet points)"
    },
    challenges: {
      type: "string",
      description: "Challenges you faced and overcame"
    },
    goals: {
      type: "string",
      description: "Goals for next period"
    },
    period: {
      type: "string",
      description: "Review period",
      enum: ["Q1", "Q2", "Q3", "Q4", "Annual"],
      default: "Q4"
    },
    role: {
      type: "string",
      description: "Your job role/title",
      default: "Software Engineer"
    }
  }
})

// Get user parameters
// Support reading accomplishments from an input file (plain text) similar to meeting-summarizer
let achievements = env.vars.achievements
if (env.files && env.files.length > 0) {
  achievements = env.files[0].content
  def("ACHIEVEMENTS", achievements, { maxTokens: 4000, lineNumbers: false })
}
const challenges = env.vars.challenges || "No specific challenges noted"
const goals = env.vars.goals || "Continue growth and impact"
const period = env.vars.period || "Q4"
const role = env.vars.role || "Software Engineer"

// Validate required parameters
if (!achievements) {
  cancel("Achievements are required. Use --vars achievements='Your accomplishments'")
}

// Main prompt
$`You are an experienced career coach and performance review expert. You help professionals articulate their impact clearly and professionally.

Transform the following rough notes into a polished, professional performance review.

## Input Information:

**Role:** ${role}
**Review Period:** ${period}
**Achievements:** ${achievements}
**Challenges Overcome:** ${challenges}
**Future Goals:** ${goals}

## Instructions:

Create a comprehensive performance review with the following structure:

### 1. Executive Summary
- 2-3 sentences that capture the overall period
- Highlight the most significant impact
- Set a positive, accomplished tone

### 2. Key Achievements
For each achievement:
- Use the STAR format (Situation, Task, Action, Result)
- Quantify impact where possible (metrics, percentages, time saved)
- Highlight business value and stakeholder impact
- Use strong action verbs (led, delivered, improved, implemented, optimized)
- Format as bullet points for clarity

Example format:
• **[Achievement Title]:** [Situation] Led [action] which resulted in [quantified result]. Impact: [business value].

### 3. Challenges & Problem-Solving
- Describe challenges faced professionally
- Emphasize problem-solving approach
- Show growth and learning
- Highlight resilience and adaptability
- Frame negatives as learning opportunities

### 4. Skills & Competencies Demonstrated
List 4-6 key competencies shown, such as:
- Technical skills
- Leadership and collaboration
- Communication and influence
- Innovation and initiative
- Strategic thinking
- Continuous learning

### 5. Areas for Growth & Development
- 2-3 areas for professional development
- Frame positively (growth opportunities, not weaknesses)
- Show self-awareness
- Align with career progression

### 6. Goals for Next ${period === "Annual" ? "Year" : "Quarter"}
- 3-5 SMART goals (Specific, Measurable, Achievable, Relevant, Time-bound)
- Mix of immediate and stretch goals
- Align with team/company objectives
- Show ambition and commitment to growth

### 7. Closing Statement
- Summarize your commitment
- Express enthusiasm for future contributions
- Thank stakeholders/team if appropriate

## Writing Style Guidelines:

**Tone:**
- Professional and confident, not arrogant
- Positive and forward-looking
- Authentic and genuine
- Action-oriented

**Language:**
- Use active voice ("I led..." not "Was responsible for...")
- Be specific, not vague ("Reduced deployment time by 40%" not "Improved processes")
- Avoid empty phrases ("hard worker", "team player" without context)
- Use industry-appropriate terminology

**Formatting:**
- Clear section headers
- Bullet points for achievements
- Bold for emphasis on key points
- Consistent structure throughout

**Quality Standards:**
✅ "Led migration of 15 microservices to Kubernetes, reducing infrastructure costs by 30% and improving deployment frequency from weekly to daily."
❌ "Worked on Kubernetes migration project and helped the team."

✅ "Mentored 3 junior engineers through pair programming sessions, resulting in 2 promotions and improved code review quality scores by 25%."
❌ "Helped junior engineers learn and grow."

Generate the performance review now, making sure to:
- Elevate the language professionally
- Quantify impact wherever possible
- Show clear cause-and-effect relationships
- Demonstrate business value
- Balance confidence with humility
- Make it compelling and memorable`

// Output formatting
env.output.heading(2, "Your Performance Review")
env.output.fence("markdown", "")
