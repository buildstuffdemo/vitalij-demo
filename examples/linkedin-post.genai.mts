script({
  title: "LinkedIn Post Generator",
  description: "Create engaging professional LinkedIn posts with hashtags and CTAs",
  model: "github:openai/gpt-5",
  group: "productivity",
  parameters: {
    topic: {
      type: "string",
      description: "Main topic or idea for the post"
    },
    tone: {
      type: "string",
      description: "Tone of the post",
      enum: ["professional", "casual", "inspirational", "educational", "storytelling"],
      default: "professional"
    },
    length: {
      type: "string",
      description: "Post length",
      enum: ["short", "medium", "long"],
      default: "medium"
    },
    includeEmojis: {
      type: "string",
      description: "Include emojis",
      enum: ["yes", "no"],
      default: "yes"
    }
  }
})

// Get user parameters
const topic = env.vars.topic || "AI and Technology"
const tone = env.vars.tone || "professional"
const length = env.vars.length || "medium"
const includeEmojis = env.vars.includeEmojis || "yes"

// Validate required parameters
if (!topic) {
  cancel("Topic is required. Use --vars topic='Your Topic'")
}

// Define length specifications
const lengthSpecs = {
  short: "100-150 words, 2-3 paragraphs",
  medium: "150-200 words, 3-4 paragraphs",
  long: "200-300 words, 4-6 paragraphs"
}

// Define tone guidelines
const toneGuidelines = {
  professional: "Authoritative, clear, industry-focused. Use professional language.",
  casual: "Conversational, friendly, relatable. Like talking to a colleague.",
  inspirational: "Motivating, uplifting, action-oriented. Inspire the reader.",
  educational: "Informative, instructional, valuable insights. Teach something.",
  storytelling: "Narrative-driven, personal experience, engaging journey."
}

// Main prompt
$`You are an expert LinkedIn content creator who understands what makes posts engaging and shareable.

Create a compelling LinkedIn post about: **${topic}**

## Requirements:

**Tone:** ${tone}
${toneGuidelines[tone]}

**Length:** ${lengthSpecs[length]}

**Structure:**
1. **Hook (First Line):** Grab attention immediately. Make them stop scrolling.
   - Ask a provocative question, OR
   - Share a surprising statistic, OR
   - Start with a bold statement, OR
   - Tell a micro-story

2. **Body:** Deliver value through:
   - Key insights or lessons learned
   - Personal experiences or observations
   - Practical tips or frameworks
   - Thought-provoking perspectives
   - Use line breaks for readability (after every 1-2 sentences)

3. **Call-to-Action:** End with engagement:
   - Ask a question to spark discussion
   - Invite comments or experiences
   - Encourage sharing or tagging
   - Prompt reflection

**Formatting:**
- Use line breaks between sections for easy reading
- ${includeEmojis === "yes" ? "Add relevant emojis (2-4 total, not excessive)" : "No emojis"}
- Keep paragraphs short (1-3 sentences)
- Use bullet points if listing items (optional)

**Hashtags:**
- Include 3-5 relevant hashtags at the end
- Mix popular and niche hashtags
- Place hashtags on a new line after the CTA

**Style Guidelines:**
- Be authentic and genuine
- Provide actionable value
- Avoid corporate jargon or buzzwords
- Write like a human, not a bot
- Make it shareable and comment-worthy

**Example Quality Standards:**
${tone === "professional" ? `
✅ "Here's what 5 years of leading engineering teams taught me..."
❌ "Excited to announce we're leveraging synergies in the space..."
` : ""}
${tone === "inspirational" ? `
✅ "The best advice I received wasn't from a mentor. It was from a failure..."
❌ "Stay positive and never give up on your dreams..."
` : ""}

Generate the LinkedIn post now. Focus on making it authentic, valuable, and engaging.`

// Output formatting instructions
env.output.heading(2, "Your LinkedIn Post")
env.output.fence("text", "Copy and paste this into LinkedIn:")
