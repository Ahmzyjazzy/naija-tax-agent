from google.adk.agents import Agent

from .tools.search import google_search_grounding
from .tools.cac_public_search import cac_public_search
from .prompt import ROOT_AGENT_INSTR

root_agent = Agent(
    model="gemini-2.0-flash-001",
    name="naija_tax_agent",
    description="Nigeria Tax Expert AI Agent",
    instruction=ROOT_AGENT_INSTR,
    tools=[
        google_search_grounding,
        cac_public_search
    ],
)