# GenAIScript Architecture - Class Diagram

```mermaid
classDiagram
    %% Core Script Configuration
    class PromptScript {
        +string title
        +string description
        +ModelType model
        +number temperature
        +number maxTokens
        +PromptParameters parameters
        +PromptTest[] tests
    }
    
    class PromptDefinition {
        +string id
        +string title
        +string description
    }
    
    class ModelOptions {
        +ModelType model
        +number temperature
        +number topP
        +number maxTokens
        +ChatToolChoice toolChoice
    }
    
    %% Execution Context
    class ChatGenerationContext {
        +PromptHost host
        +ExpansionVariables env
        +WorkspaceFileSystem workspace
        +Retrieval retrieval
        +defTool()
        +runPrompt()
        +generateImage()
    }
    
    class PromptHost {
        +exec() ShellOutput
        +select() string
        +confirm() boolean
        +fetch() Response
    }
    
    class WorkspaceFileSystem {
        +findFiles() WorkspaceFile[]
        +readText() string
        +writeText()
        +grep() WorkspaceGrepResult[]
    }
    
    %% File System
    class WorkspaceFile {
        +string filename
        +string content
        +string? language
    }
    
    class WorkspaceFileWithScore {
        +number score
    }
    
    %% Chat Messages
    class ChatMessage {
        <<interface>>
    }
    
    class ChatUserMessage {
        +string role = "user"
        +ChatContentPart[] content
    }
    
    class ChatAssistantMessage {
        +string role = "assistant"
        +string content
        +ChatMessageToolCall[] tool_calls
    }
    
    class ChatSystemMessage {
        +string role = "system"
        +string content
    }
    
    class ChatToolMessage {
        +string role = "tool"
        +string content
        +string tool_call_id
    }
    
    %% Content Parts
    class ChatContentPart {
        <<interface>>
    }
    
    class ChatContentPartText {
        +string type = "text"
        +string text
    }
    
    class ChatContentPartImage {
        +string type = "image_url"
        +object image_url
    }
    
    class ChatContentPartFile {
        +string type = "file"
        +string filename
        +string content
    }
    
    %% Tools
    class ToolDefinition {
        +string name
        +string description
        +JSONSchema parameters
    }
    
    class ToolCallContext {
        +OutputTrace trace
        +ChatGenerationContext context
    }
    
    %% Retrieval & Search
    class Retrieval {
        +index() WorkspaceFileIndex
        +vectorSearch() WorkspaceFileWithScore[]
        +fuzzSearch() WorkspaceFileWithScore[]
    }
    
    class WorkspaceFileIndex {
        +insertOrUpdate()
        +search() WorkspaceFileWithScore[]
    }
    
    %% Output & Results
    class RunPromptResult {
        +string text
        +string[] fileEdits
        +ChatMessage[] messages
        +RunPromptUsage usage
    }
    
    class GenerationOutput {
        +string text
        +ChatMessage[] messages
        +ToolCallContent[] toolCalls
        +FileEdit[] fileEdits
    }
    
    %% GitHub Integration
    class GitHub {
        +listIssues() GitHubIssue[]
        +getPullRequest() GitHubPullRequest
        +getFile() GitHubFile
        +createIssue()
    }
    
    class GitHubIssue {
        +string title
        +string body
        +string state
        +GitHubUser author
    }
    
    %% Parsers
    class Parsers {
        +CSV() CSVObject
        +YAML() YAMLObject
        +JSON5() JSON5Object
        +XML() XMLObject
        +PDF() string
        +DOCX() string
    }
    
    %% MCP (Model Context Protocol)
    class McpClient {
        +listTools() ToolDefinition[]
        +callTool() McpServerToolResult
        +listResources() ResourceReference[]
    }
    
    class McpServerConfig {
        +string id
        +string command
        +string[] args
        +Record env
    }
    
    %% Relationships
    PromptScript --|> PromptDefinition
    PromptScript --|> ModelOptions
    
    ChatUserMessage --|> ChatMessage
    ChatAssistantMessage --|> ChatMessage
    ChatSystemMessage --|> ChatMessage
    ChatToolMessage --|> ChatMessage
    
    ChatContentPartText --|> ChatContentPart
    ChatContentPartImage --|> ChatContentPart
    ChatContentPartFile --|> ChatContentPart
    
    WorkspaceFileWithScore --|> WorkspaceFile
    
    ChatGenerationContext --> PromptHost
    ChatGenerationContext --> WorkspaceFileSystem
    ChatGenerationContext --> Retrieval
    ChatGenerationContext --> Parsers
    ChatGenerationContext --> GitHub
    
    WorkspaceFileSystem --> WorkspaceFile
    Retrieval --> WorkspaceFileIndex
    WorkspaceFileIndex --> WorkspaceFileWithScore
    
    ToolCallContext --> ChatGenerationContext
    
    PromptHost --> McpClient
    McpClient --> McpServerConfig
```

## Key Components

### Core Script Layer
- **PromptScript**: Main configuration for GenAI scripts
- **ModelOptions**: LLM model settings and parameters

### Execution Context
- **ChatGenerationContext**: Runtime context with access to all capabilities
- **PromptHost**: System interactions (shell, UI, fetch)

### Message System
- **ChatMessage**: Unified message interface for conversations
- Supports user, assistant, system, and tool messages

### File Operations
- **WorkspaceFileSystem**: File I/O operations
- **WorkspaceFile**: File representation with content

### Advanced Features
- **Retrieval**: RAG with vector and fuzzy search
- **GitHub**: GitHub API integration
- **Parsers**: Multi-format document parsing
- **McpClient**: Model Context Protocol for external tools
