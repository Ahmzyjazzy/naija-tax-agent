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

```bash
git clone https://github.com/ahmzyjazzy/naija-tax-agent.git
cd naija-tax-agent
```

2. Install dependencies using uv:

```bash
make install
```

This will automatically:

- Install uv if not already installed
- Sync Python dependencies using uv

## Development

### Running the Project

There are several make commands available for development:

```bash
# Start the API server
make dev

# Launch the playground interface
make playground
```

The API server runs with CORS enabled for all origins, while the playground interface is available on port 8501.

## Project Structure

```
naija-tax-agent/
├── Makefile                           # Build automationdependencies
├── README.md                          # Project documentation
├── app/                               # Main package directory
|   ├── pyproject.toml                 # Project metadata and 
|   ├── naija-tax/                     # Main package directory
|   │   ├── __init__.py
│   │   ├── agent.py                   # Main agent implementation
│   │   ├── prompt.py                  # Agent prompts and instructions
│   │   ├── tools/                     # Agent tools directory
│   │   │   ├── cac_public_search.py
│   │   │   └── search.py
├── frontend/                          # Frontend application
|   ├── README.md                      # Frontend documentation
├── widget/                            # SDK wrapper for frontend 
|   ├── README.md                      # Frontend 


```

## Usage

```python
from naija_tax.agent import root_agent

# Initialize the agent
response = root_agent.chat("What are the requirements for registering a business in Nigeria?")
print(response)

# Check business name availability
response = root_agent.chat("Is the business name 'TechNova Solutions Limited' available?")
print(response)
```

## Tools

### CAC Public Search

Integrates with the Corporate Affairs Commission's public search API to verify business name availability and retrieve registration information.

### Google Search Grounding

Provides up-to-date information about Nigerian tax laws, regulations, and procedures through grounded search results.

## Development

### Code Quality

The project uses several tools to maintain code quality:

- Ruff for linting and code formatting
- MyPy for type checking
- Codespell for spelling checks

All dependencies are managed using uv. Run the linting suite with:

```bash
make lint
```

This will:

- Sync development dependencies
- Check for spelling errors with codespell
- Run Ruff for code checks and formatting
- Perform type checking with MyPy

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Author

- Ahmed Olanrewaju ([@ahmzyjazzy](https://github.com/ahmzyjazzy))

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request
