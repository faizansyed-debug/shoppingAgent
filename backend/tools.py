import catalog
from sessions import Session

TOOL_SCHEMAS = [
    {
        "type": "function",
        "function": {
            "name": "search_products",
            "description": "Search the product catalog by free-text query, category, and/or max price. "
            "Use this whenever the user asks to find, browse, or get recommendations for products.",
            "parameters": {
                "type": "object",
                "properties": {
                    "query": {"type": "string", "description": "Free-text search terms, e.g. 'wireless headphones'."},
                    "category": {
                        "type": "string",
                        "description": "Optional category filter.",
                        "enum": ["electronics", "home", "apparel", "accessories", "fitness"],
                    },
                    "max_price": {"type": "number", "description": "Optional maximum price in USD."},
                },
                "required": [],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "get_product_details",
            "description": "Get full details for a single product by its id.",
            "parameters": {
                "type": "object",
                "properties": {
                    "product_id": {"type": "string"},
                },
                "required": ["product_id"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "add_to_cart",
            "description": "Add a product to the shopping cart, or increase its quantity if already in the cart.",
            "parameters": {
                "type": "object",
                "properties": {
                    "product_id": {"type": "string"},
                    "quantity": {"type": "integer", "description": "Defaults to 1.", "minimum": 1},
                },
                "required": ["product_id"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "view_cart",
            "description": "View the current contents of the shopping cart and its total price.",
            "parameters": {"type": "object", "properties": {}, "required": []},
        },
    },
]


def _cart_summary(session: Session) -> dict:
    items = []
    total = 0.0
    for product_id, quantity in session.cart.items():
        product = catalog.get_product(product_id)
        if not product:
            continue
        items.append({"product": product, "quantity": quantity})
        total += product["price"] * quantity
    return {"items": items, "total": round(total, 2)}


def execute_tool(name: str, tool_input: dict, session: Session) -> dict:
    """Runs a tool call and returns a JSON-serializable result.

    Also returns a `_products` key on results that should surface as
    structured product cards in the chat UI (search results, cart state).
    """
    if name == "search_products":
        results = catalog.search_products(
            query=tool_input.get("query"),
            category=tool_input.get("category"),
            max_price=tool_input.get("max_price"),
        )
        return {"results": results, "_products": results}

    if name == "get_product_details":
        product = catalog.get_product(tool_input["product_id"])
        if not product:
            return {"error": "Product not found"}
        return {"product": product, "_products": [product]}

    if name == "add_to_cart":
        product_id = tool_input["product_id"]
        quantity = tool_input.get("quantity", 1)
        if not catalog.get_product(product_id):
            return {"error": "Product not found"}
        session.cart[product_id] = session.cart.get(product_id, 0) + quantity
        cart = _cart_summary(session)
        return {"cart": cart, "_cart": cart}

    if name == "view_cart":
        cart = _cart_summary(session)
        return {"cart": cart, "_cart": cart}

    return {"error": f"Unknown tool: {name}"}
