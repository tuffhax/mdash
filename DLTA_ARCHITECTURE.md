# DLTA Architecture

## Overview
DLTA is a spaceship connecting to the Mars habitat, acting as a modular AI assistant integrated into the Martian Habitat Dashboard. It provides mission support, diagnostics, and crew assistance through natural language interaction.

## Components

### DLTA_CONFIG
- **Purpose:** Stores configuration settings for API communication
- **Properties:**
  - `apiUrl`: Gemini API endpoint
  - `systemPrompt`: Base prompt defining DLTA's personality and role
  - `timeout`: Request timeout in milliseconds
  - `maxTokens`: Maximum response length

### dltaState
- **Purpose:** Manages runtime state and persistence
- **Properties:**
  - `apiKey`: User-provided Gemini API key (stored in localStorage)
  - `chatHistory`: Array of conversation entries
  - `theme`: UI theme preference

### dltaToast
- **Purpose:** Provides non-intrusive notifications
- **Features:**
  - Animated fade-in/out
  - Color-coded by message type (info, error)
  - Auto-dismiss after 3 seconds

### sendDltaMessage()
- **Purpose:** Handles API communication with Gemini
- **Process:**
  1. Validates API key presence
  2. Constructs payload with system prompt and user message
  3. Makes POST request to Gemini API
  4. Parses response and updates chat history
  5. Handles errors gracefully

## Integration
- DLTA operates independently from main dashboard systems
- Shares CSS styling for consistent UI
- Uses localStorage for persistence across sessions
- No external dependencies beyond Gemini API

## Future Enhancements
- Voice input/output capabilities
- Integration with habitat sensors for contextual responses
- Multi-language support for international crews
- Offline mode with cached responses