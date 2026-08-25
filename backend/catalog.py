import json
from pathlib import Path

_DATA_PATH = Path(__file__).parent / "data" / "products.json"
_PRODUCTS = json.loads(_DATA_PATH.read_text(encoding="utf-8"))
_BY_ID = {p["id"]: p for p in _PRODUCTS}


def all_products() -> list[dict]:
    return _PRODUCTS


def get_product(product_id: str) -> dict | None:
    return _BY_ID.get(product_id)


def search_products(
    query: str | None = None,
    category: str | None = None,
    max_price: float | None = None,
) -> list[dict]:
    results = _PRODUCTS
    if category:
        results = [p for p in results if p["category"].lower() == category.lower()]
    if max_price is not None:
        results = [p for p in results if p["price"] <= max_price]
    if query:
        terms = query.lower().split()
        results = [
            p
            for p in results
            if all(
                t in p["name"].lower() or t in p["description"].lower() or t in p["category"].lower()
                for t in terms
            )
        ]
    return results
