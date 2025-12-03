| [← Back to README](../README.md) · [← Exercise 3](./03-custom-tools.md) | **Exercise 4: File Operations** | [Next: Exercise 5 →](./05-production-agent.md) |
| :--------------------------------------------------------------------- | :-----------------------------: | ---------------------------------------------: |

---


# Exercise 4: File Operations 📁

**Difficulty:** Intermediate  
**Duration:** 20-25 minutes  
**Goal:** Master reading and writing files with GenAIScript

## 🎯 Learning Objectives

- ✅ Read files with `workspace.readText()`
- ✅ Write files with `workspace.writeText()`
- ✅ Find files with patterns
- ✅ Process multiple files
- ✅ Generate file outputs
- ✅ Use `defFileOutput()` for expected outputs

## 🔨 Your Task: Build a Documentation Generator

Create scripts that read code files and generate documentation.

### Step 1: Read and Analyze Files

```typescript
script({
  title: "Code Analyzer",
  description: "Analyzes code files and provides insights",
  model: "github:openai/gpt-5",
  parameters: {
    filePath: {
      type: "string",
      description: "Path to file to analyze"
    }
  }
})

const filePath = env.vars.filePath

// Read the file
const fileContent = await workspace.readText(filePath)

if (!fileContent) {
  cancel(`Could not read file: ${filePath}`)
}

def("CODE_CONTENT", fileContent, {
  language: "typescript",
  maxTokens: 2000,
  lineNumbers: true
})

$`Analyze the CODE_CONTENT and provide:

1. **Purpose**: What does this code do?
2. **Key Functions**: List main functions/methods
3. **Dependencies**: External libraries used
4. **Code Quality**: Observations about structure
5. **Suggestions**: 2-3 improvement recommendations

Be specific and actionable.`
```

### Step 2: Write Generated Documentation

```typescript
script({
  title: "README Generator",
  description: "Generates README.md for projects",
  model: "github:openai/gpt-5",
  parameters: {
    projectName: {
      type: "string",
      description: "Project name"
    },
    description: {
      type: "string",
      description: "Project description"
    }
  }
})

const projectName = env.vars.projectName
const description = env.vars.description

// Define expected output
defFileOutput(
  "README.md",
  "Complete project README with installation, usage, and examples"
)

$`Create a professional README.md for: ${projectName}

Description: ${description}

Include these sections:
# ${projectName}

## Description
${description}

## Installation
\`\`\`bash
npm install ${projectName.toLowerCase()}
\`\`\`

## Usage
[Provide example usage code]

## Features
- List key features

## API Documentation
- Document main functions

## Contributing
- How to contribute

## License
MIT

Make it professional and complete. Write the content to README.md`

// Note: You would typically add logic here to actually write the file
// For this exercise, the LLM will generate the content
```

### Step 3: Process Multiple Files

```typescript
script({
  title: "Batch File Processor",
  description: "Processes multiple files and generates summary",
  model: "github:openai/gpt-5",
})

// Find all TypeScript files
const files = await workspace.findFiles("**/*.ts", {
  ignore: ["**/node_modules/**", "**/dist/**"]
})

if (files.length === 0) {
  cancel("No TypeScript files found")
}

console.log(`Found ${files.length} TypeScript files`)

// Read and analyze each file
for (let i = 0; i < Math.min(files.length, 5); i++) {
  const content = await workspace.readText(files[i])
  def(`FILE_${i + 1}`, content, {
    maxTokens: 500,
    lineNumbers: true
  })
}

$`Analyze the TypeScript files provided.

You have ${Math.min(files.length, 5)} files to review.

Create a project summary:

1. **Project Structure**: What's the architecture?
2. **Main Components**: Key files and their purposes
3. **Code Patterns**: Common patterns used
4. **Technology Stack**: Libraries and frameworks
5. **Recommendations**: Suggestions for improvement

Format as a markdown document.`
```

## 🎨 Challenge: Build a Blog Post Generator

Create a complete workflow that:
1. Reads a topic/outline file
2. Generates a blog post
3. Writes it to a markdown file
4. Creates metadata (frontmatter)

```typescript
script({
  title: "Blog Post Generator",
  description: "Generates complete blog posts from outlines",
  model: "github:openai/gpt-5",
  parameters: {
    outlineFile: {
      type: "string",
      description: "Path to outline file"
    },
    author: {
      type: "string",
      description: "Author name",
      default: "Anonymous"
    }
  }
})

const outlineFile = env.vars.outlineFile
const author = env.vars.author

// Read the outline
const outline = await workspace.readText(outlineFile)

if (!outline) {
  cancel("Could not read outline file")
}

def("BLOG_OUTLINE", outline)

// Define output file
const outputPath = "generated-blog-post.md"
defFileOutput(
  outputPath,
  "Complete blog post with frontmatter, content, and conclusion"
)

$`Create a complete blog post based on the BLOG_OUTLINE.

**Author:** ${author}
**Date:** ${new Date().toISOString().split('T')[0]}

## Instructions:

1. **Frontmatter** (YAML):
\`\`\`yaml
---
title: "[Create engaging title]"
date: ${new Date().toISOString().split('T')[0]}
author: ${author}
tags: [list, relevant, tags]
description: "[Brief description]"
---
\`\`\`

2. **Introduction** (2-3 paragraphs)
   - Hook the reader
   - Explain why this matters
   - Preview what's coming

3. **Main Content** (Follow the outline)
   - Use ## headers for main sections
   - Include code examples if relevant
   - Add bullet points for lists
   - Use **bold** for emphasis

4. **Conclusion** (1-2 paragraphs)
   - Summarize key points
   - Call to action
   - Next steps

5. **Formatting**:
   - Professional markdown
   - Readable structure
   - Code blocks for examples
   - Links where appropriate

Write the complete blog post to ${outputPath}`

// After generation, you could add:
// const blogContent = "...generated content..."
// await workspace.writeText(outputPath, blogContent)
```

## 🧪 Practical Exercise: Code Documentation System

Build a complete system that:

**Input:** A directory of code files  
**Process:** Analyze each file  
**Output:** Complete documentation

```typescript
script({
  title: "Documentation System",
  description: "Generates comprehensive documentation from code",
  model: "github:openai/gpt-5",
})

// 1. Find all source files
const sourceFiles = await workspace.findFiles("src/**/*.ts")

// 2. Create docs directory structure
const docsPath = "docs/api"

// 3. Process each file
for (const file of sourceFiles.slice(0, 5)) {
  const content = await workspace.readText(file)
  
  // Generate doc filename
  const docFile = file.replace("src/", "docs/").replace(".ts", ".md")
  
  def("SOURCE_CODE", content, {
    language: "typescript",
    maxTokens: 2000,
    lineNumbers: true
  })
  
  defFileOutput(docFile, "API documentation for this module")
  
  // Process with AI...
}

$`Generate API documentation for each source file.

For each file, create:
- Module overview
- Function/class documentation
- Parameters and return types
- Usage examples
- Notes and warnings

Format as markdown.`
```

## ✅ Success Criteria

- ✅ Can read files from disk
- ✅ Can write generated content to files
- ✅ Can find files with patterns
- ✅ Can process multiple files
- ✅ Understand defFileOutput()
- ✅ Handle file errors gracefully

## 💡 Key Takeaways

- **workspace.readText()** reads file content
- **workspace.writeText()** writes to files
- **workspace.findFiles()** finds files by pattern
- **defFileOutput()** declares expected outputs
- **File paths** can be absolute or relative
- **Error handling** is important for file operations
- **Batch processing** enables powerful workflows

## 🚀 Next Steps

**Excellent!** You can now work with files!

→ Continue to [Exercise 5: Production Agent](./05-production-agent.md)

## 💾 Save Your Work

```bash
git add genaisrc/*.genai.mts
git commit -m "Complete Exercise 4: File Operations"
```
