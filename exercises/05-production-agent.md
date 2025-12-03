| [← Back to README](../README.md) · [← Exercise 4](./04-file-operations.md) | **Exercise 5: Production Agent** | [View Examples →](../examples/README.md) |
| :----------------------------------------------------------------------- | :------------------------------: | --------------------------------: |

---


# Exercise 5: Production-Ready Agent 🚀

**Difficulty:** Advanced  
**Duration:** 30-40 minutes  
**Goal:** Build a complete, production-ready AI agent with all best practices

## 🎯 Learning Objectives

- ✅ Implement error handling
- ✅ Add input validation
- ✅ Implement caching
- ✅ Add security checks
- ✅ Create comprehensive prompts
- ✅ Add testing and validation
- ✅ Document thoroughly
- ✅ Optimize for production use

## 📚 Background

A production-ready agent requires:
- **Reliability**: Handle errors gracefully
- **Security**: Validate inputs, prevent injection
- **Performance**: Use caching, optimize tokens
- **Maintainability**: Clear code, good documentation
- **Testability**: Validate outputs, handle edge cases

## 🔨 Your Task: Build a Complete Content Creation Agent

Create a production-grade agent for automated content creation with all best practices.

### Complete Production Agent Template

```typescript
script({
  title: "Production Content Creator",
  description: "Enterprise-grade content creation agent with full error handling and optimization",
  model: "github:openai/gpt-5",
  cache: true,                    // Enable caching
  systemSafety: "default",        // Enable safety checks
  group: "production",
  parameters: {
    contentType: {
      type: "string",
      description: "Type of content to create",
      enum: ["article", "blog", "social", "email", "documentation"],
      default: "article"
    },
    topic: {
      type: "string",
      description: "Content topic (required)"
    },
    tone: {
      type: "string",
      description: "Content tone",
      enum: ["professional", "casual", "technical", "persuasive"],
      default: "professional"
    },
    length: {
      type: "string",
      description: "Content length",
      enum: ["short", "medium", "long"],
      default: "medium"
    },
    audience: {
      type: "string",
      description: "Target audience",
      default: "general"
    },
    outputFile: {
      type: "string",
      description: "Output file path (optional)"
    }
  }
})

// ============================================
// 1. INPUT VALIDATION
// ============================================

const contentType = env.vars.contentType || "article"
const topic = env.vars.topic
const tone = env.vars.tone || "professional"
const length = env.vars.length || "medium"
const audience = env.vars.audience || "general"
const outputFile = env.vars.outputFile

// Validate required parameters
if (!topic || topic.trim().length === 0) {
  cancel("❌ Error: Topic is required. Use --vars topic='Your Topic'")
}

if (topic.length < 3) {
  cancel("❌ Error: Topic must be at least 3 characters long")
}

if (topic.length > 200) {
  cancel("❌ Error: Topic is too long (max 200 characters)")
}

// ============================================
// 2. CONTENT SAFETY CHECK
// ============================================

// Check for potential prompt injection or harmful content
try {
  const safety = await host.contentSafety()
  if (safety) {
    const result = await safety.detectPromptInjection(topic)
    if (result?.detected) {
      cancel("⚠️ Security: Potential prompt injection detected in topic")
    }
  }
} catch (error) {
  // Safety check unavailable - continue with caution
  console.log("⚠️ Content safety check unavailable")
}

// ============================================
// 3. CONFIGURATION & CONTEXT
// ============================================

// Define content specifications
const contentSpecs = {
  article: {
    short: "500-700 words, 5-7 sections",
    medium: "1000-1500 words, 8-12 sections",
    long: "2000-3000 words, 15-20 sections"
  },
  blog: {
    short: "400-600 words, conversational",
    medium: "800-1200 words, detailed",
    long: "1500-2000 words, comprehensive"
  },
  social: {
    short: "100-150 words",
    medium: "150-250 words",
    long: "250-400 words"
  },
  email: {
    short: "200-300 words, brief",
    medium: "400-600 words, detailed",
    long: "700-1000 words, comprehensive"
  },
  documentation: {
    short: "500-800 words, concise",
    medium: "1000-1500 words, detailed",
    long: "2000-3000 words, comprehensive"
  }
}

const spec = contentSpecs[contentType]?.[length] || "medium length"

// Define quality guidelines
const qualityStandards = {
  professional: "Authoritative, clear, industry-focused",
  casual: "Conversational, relatable, friendly",
  technical: "Precise, detailed, jargon-appropriate",
  persuasive: "Compelling, evidence-based, action-oriented"
}

// ============================================
// 4. OUTPUT DEFINITION
// ============================================

if (outputFile) {
  defFileOutput(
    outputFile,
    `${contentType} about ${topic} in ${tone} tone`
  )
}

// ============================================
// 5. STRUCTURED PROMPT
// ============================================

$`You are an expert content creator specializing in ${contentType} creation.

## Assignment

**Content Type:** ${contentType}
**Topic:** ${topic}
**Tone:** ${tone} (${qualityStandards[tone]})
**Length:** ${spec}
**Target Audience:** ${audience}

## Quality Requirements

1. **Structure**
   - Clear hierarchy with headers
   - Logical flow and transitions
   - Scannable format

2. **Content Quality**
   - Original insights and perspectives
   - Factual and accurate information
   - Relevant examples and evidence
   - Clear and concise language

3. **Audience Focus**
   - Appropriate complexity for ${audience}
   - Address their needs and interests
   - Use relevant terminology
   - Provide actionable value

4. **Formatting**
   - Markdown formatting
   - Code blocks if relevant
   - Bullet points for lists
   - Bold for emphasis
   - Links where appropriate

## Content Structure for ${contentType}

${contentType === "article" ? `
### Article Structure:
1. **Compelling Title** (6-10 words)
2. **Introduction** (hook + context + preview)
3. **Main Sections** (3-5 major points with H2 headers)
4. **Supporting Details** (examples, data, quotes)
5. **Conclusion** (summary + takeaway + CTA)
6. **Meta Description** (150-160 characters)
` : ""}

${contentType === "blog" ? `
### Blog Post Structure:
1. **Catchy Title**
2. **Personal Hook** (story or question)
3. **Main Content** (conversational sections)
4. **Practical Tips** (actionable advice)
5. **Closing Thoughts** (call to action)
` : ""}

${contentType === "social" ? `
### Social Post Structure:
1. **Attention-Grabbing Opening**
2. **Value Delivery** (key insight)
3. **Engagement Hook** (question or CTA)
4. **Hashtags** (3-5 relevant tags)
` : ""}

${contentType === "email" ? `
### Email Structure:
1. **Subject Line** (compelling, under 50 chars)
2. **Preheader** (40-50 chars)
3. **Personalized Greeting**
4. **Main Message** (clear and scannable)
5. **Single Clear CTA**
6. **Professional Closing**
` : ""}

${contentType === "documentation" ? `
### Documentation Structure:
1. **Overview** (what it does)
2. **Installation/Setup**
3. **Usage Examples** (code samples)
4. **API Reference** (if applicable)
5. **Common Issues & Solutions**
6. **Additional Resources**
` : ""}

## Style Guidelines

**Tone: ${tone}**
- ${qualityStandards[tone]}
- Consistent voice throughout
- Appropriate language level
- Engaging and readable

**Quality Checklist:**
✅ Clear and focused on topic
✅ Well-structured and organized
✅ Free of errors and typos
✅ Appropriate for ${audience}
✅ Matches ${tone} tone
✅ Meets length requirement: ${spec}

## Output Instructions

${outputFile ? `Write the complete ${contentType} to ${outputFile}` : `Generate the complete ${contentType} content`}

Make it exceptional, professional, and ready to publish.`

// ============================================
// 6. POST-PROCESSING & VALIDATION
// ============================================

// Output formatting
env.output.heading(2, `Generated ${contentType.charAt(0).toUpperCase() + contentType.slice(1)}`)
env.output.fence("markdown", "")

// Log completion
console.log(`✅ Successfully generated ${contentType} about "${topic}"`)
console.log(`   Tone: ${tone} | Length: ${length} | Audience: ${audience}`)
if (outputFile) {
  console.log(`   Output: ${outputFile}`)
}

// ============================================
// 7. TESTING & VALIDATION (Optional)
// ============================================

// You can add tests configuration
// tests: {
//   rubric: "Content is well-structured, valuable, and matches requirements",
//   facts: `Content is about ${topic} and uses ${tone} tone`,
//   asserts: [
//     { type: "contains", value: topic }
//   ]
// }
```

## 🎨 Challenge: Add Advanced Features

### Challenge 1: Add Caching Strategy

```typescript
// Use cache key for repeated requests
const { text } = await runPrompt((_) => {
  _.def("TOPIC", topic)
  _.$`Generate 5 title options for ${contentType} about TOPIC`
}, {
  model: "small",
  cache: `titles-${contentType}-${topic}`,  // Cache key
  label: "title-generation"
})
```

### Challenge 2: Implement Retry Logic

```typescript
// Error handling with retry
let attempts = 0
const maxAttempts = 3

while (attempts < maxAttempts) {
  try {
    const result = await runPrompt(/* ... */)
    if (result.error) {
      attempts++
      console.log(`⚠️ Attempt ${attempts} failed, retrying...`)
      continue
    }
    break
  } catch (error) {
    attempts++
    if (attempts >= maxAttempts) {
      cancel(`❌ Failed after ${maxAttempts} attempts`)
    }
  }
}
```

### Challenge 3: Add Monitoring and Metrics

```typescript
// Track performance
const startTime = Date.now()

// ... your generation logic ...

const endTime = Date.now()
const duration = ((endTime - startTime) / 1000).toFixed(2)

console.log(`⏱️ Generation completed in ${duration}s`)
console.log(`📊 Estimated tokens used: ~${Math.ceil(topic.length * 1.5)}`)
```

## ✅ Success Criteria

Your production agent should have:

- ✅ **Complete error handling** (validate all inputs)
- ✅ **Security checks** (prevent injection, harmful content)
- ✅ **Performance optimization** (caching, token limits)
- ✅ **Clear documentation** (comments, parameter descriptions)
- ✅ **Logging** (track execution, errors, metrics)
- ✅ **Output validation** (check generated content)
- ✅ **Edge case handling** (empty inputs, long inputs, etc.)
- ✅ **Professional code** (clean, maintainable, tested)

## 💡 Production Checklist

```typescript
// ✅ Use this checklist for production agents

// 1. Configuration
☑ Model selection appropriate for task
☑ Temperature set correctly (0.3 for facts, 0.8 for creativity)
☑ Cache enabled for repeated operations
☑ Safety checks enabled

// 2. Input Validation
☑ All required parameters checked
☑ Input length validation
☑ Type validation
☑ Harmful content detection

// 3. Error Handling
☑ Graceful failures with clear messages
☑ Retry logic for transient errors
☑ Timeout handling
☑ Resource cleanup

// 4. Performance
☑ Token optimization with maxTokens
☑ Caching strategy implemented
☑ Batch operations where possible
☑ Model selection (use "small" when appropriate)

// 5. Security
☑ Input sanitization
☑ Prompt injection detection
☑ API key protection
☑ Output validation

// 6. Monitoring
☑ Logging key events
☑ Performance metrics
☑ Error tracking
☑ Usage statistics

// 7. Documentation
☑ Clear parameter descriptions
☑ Usage examples
☑ Error messages are helpful
☑ Code comments for complex logic

// 8. Testing
☑ Test with valid inputs
☑ Test with invalid inputs
☑ Test edge cases
☑ Test error conditions
```

## 🚀 Deployment Strategies

### 1. CLI Tool

```bash
#!/bin/bash
# content-creator.sh

genaiscript run production-content-creator \
  --vars contentType="article" \
  topic="$1" \
  tone="professional" \
  outputFile="output.md"
```

### 2. Automated Workflow

```yaml
# .github/workflows/content-generation.yml
name: Content Generation
on:
  workflow_dispatch:
    inputs:
      topic:
        description: 'Content topic'
        required: true

jobs:
  generate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - name: Install GenAIScript
        run: npm install -g genaiscript
      - name: Generate Content
        run: |
          genaiscript run production-content-creator \
            --vars topic="${{ github.event.inputs.topic }}"
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

### 3. Integration Script

```javascript
// integration.js
const { exec } = require('child_process')

function generateContent(topic, options) {
  return new Promise((resolve, reject) => {
    const cmd = `genaiscript run production-content-creator --vars topic="${topic}" ${options}`
    exec(cmd, (error, stdout, stderr) => {
      if (error) reject(error)
      else resolve(stdout)
    })
  })
}

// Usage
generateContent("AI in Healthcare", "tone=technical")
  .then(content => console.log(content))
  .catch(err => console.error(err))
```

## 🎓 Final Exercise: Your Custom Production Agent

Build your own production-ready agent for a real use case in your life:

**Ideas:**
- Personal journaling assistant
- Code review bot
- Email response generator
- Weekly report creator
- Learning path planner
- Resume optimizer

**Requirements:**
- All production best practices
- Custom tools (if needed)
- File operations (if needed)
- Complete error handling
- Security checks
- Performance optimization
- Documentation
- Tests (optional)

## 🏆 Congratulations!

You've completed all exercises! You now know how to:

✅ Create GenAIScript agents  
✅ Manage context effectively  
✅ Build custom tools  
✅ Work with files  
✅ Deploy production-ready agents  

## 📚 Continue Learning

- **Explore**: [Examples](../examples/) for more patterns
- **Documentation**: [GenAIScript Docs](https://microsoft.github.io/genaiscript/) for full reference
- **Community**: Join GenAIScript community for support

## 💾 Save Your Work

```bash
git add genaisrc/production-content-creator.genai.mts
git commit -m "Complete Exercise 5: Production Agent"
```

---

**🎉 You're now ready to build professional AI agents!** 

Share what you built and keep exploring! 🚀
