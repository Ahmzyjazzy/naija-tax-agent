# Naija Tax Agent

Naija Tax Agent is an intelligent agent that provides assistance with Nigerian tax-related queries and business registration matters. The agent leverages Google's Gemini 2.0 model and includes specialized tools for searching business registrations through Nigeria's Corporate Affairs Commission (CAC).

## Features

- 🤖 AI-powered responses using Google's Gemini 2.0 model
- 🔍 CAC public search integration for business name verification
- 🌐 Google search grounding for up-to-date tax information
- 📚 Expert knowledge in Nigerian tax matters

## Prerequisites

- Python 3.11 or higher
- Google ADK account and credentials

## Installation

1. Clone the repository:

2. Install dependencies using uv:

```bash
uv sync
```

## Development

### Running the Project

There are several make commands available for development:

```bash
# Start the API server
uv run adk api_server naija-tax --allow_origins="*"

# Launch the playground interface
uv run adk web --port 8501
```

The API server runs with CORS enabled for all origins, while the playground interface is available on port 8501.

## Project Structure

```
app/
├── naija-tax/                      # Main package directory
│   ├── __init__.py
│   ├── agent.py                    # Main agent implementation
│   ├── prompt.py                   # Agent prompts and instructions
│   ├── tools/                      # Agent tools directory
│   │   ├── cac_public_search.py
│   │   └── search.py
```


## Tools

### CAC Public Search

Integrates with the Corporate Affairs Commission's public search API to verify business name availability and retrieve registration information.

### Google Search Grounding

Provides up-to-date information about Nigerian tax laws, regulations, and procedures through grounded search results.


## Author

- Ahmed Olanrewaju ([@ahmzyjazzy](https://github.com/ahmzyjazzy))