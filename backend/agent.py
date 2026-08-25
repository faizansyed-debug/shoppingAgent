import json
import os

from openai import AzureOpenAI

from sessions import Session, get_session
from tools import TOOL_SCHEMAS, execute_tool

_client = AzureOpenAI(
    azure_endpoint=os.environ["AZURE_OPENAI_ENDPOINT"],
    api_key=os.environ["AZURE_OPENAI_API_KEY"],
    api_version=os.environ.get("AZURE_OPENAI_API_VERSION", "2024-10-21"),
)
_DEPLOYMENT = os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"]
_MAX_TOOL_ROUNDS = 6

SYSTEM_PROMPT = """You are Juno, a friendly and concise shopping assistant for an online store.

You can search the product catalog, look up product details, add items to the user's cart, and
view the cart, using the tools available to you. Prefer using tools over guessing — always search
before recommending specific products, and confirm before adding something expensive to the cart.

Keep replies short (2-4 sentences). When you mention specific products, the UI will render product
cards automatically from your tool calls, so do not repeat full descriptions or prices in prose."""


def run_agent_turn(session_id: str, user_message: str) -> dict:
    session: Session = get_session(session_id)
    session.history.append({"role": "user", "content": user_message})

    last_products: list[dict] = []
    last_cart: dict | None = None

    for _ in range(_MAX_TOOL_ROUNDS):
        messages = [{"role": "system", "content": SYSTEM_PROMPT}, *session.history]
        response = _client.chat.completions.create(
            model=_DEPLOYMENT,
            messages=messages,
            tools=TOOL_SCHEMAS,
            tool_choice="auto",
        )
        message = response.choices[0].message

        assistant_entry: dict = {"role": "assistant", "content": message.content}
        if message.tool_calls:
            assistant_entry["tool_calls"] = [
                {
                    "id": tc.id,
                    "type": "function",
                    "function": {"name": tc.function.name, "arguments": tc.function.arguments},
                }
                for tc in message.tool_calls
            ]
        session.history.append(assistant_entry)

        if not message.tool_calls:
            return {
                "reply": message.content or "",
                "products": last_products,
                "cart": last_cart,
            }

        for tc in message.tool_calls:
            tool_input = json.loads(tc.function.arguments or "{}")
            result = execute_tool(tc.function.name, tool_input, session)
            if "_products" in result:
                last_products = result["_products"]
            if "_cart" in result:
                last_cart = result["_cart"]
            session.history.append(
                {
                    "role": "tool",
                    "tool_call_id": tc.id,
                    "content": json.dumps(result),
                }
            )

    return {
        "reply": "Sorry, that took a bit too long — could you rephrase your request?",
        "products": last_products,
        "cart": last_cart,
    }
