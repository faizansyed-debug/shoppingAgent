from dataclasses import dataclass, field


@dataclass
class Session:
    history: list[dict] = field(default_factory=list)
    cart: dict[str, int] = field(default_factory=dict)  # product_id -> quantity


_SESSIONS: dict[str, Session] = {}


def get_session(session_id: str) -> Session:
    if session_id not in _SESSIONS:
        _SESSIONS[session_id] = Session()
    return _SESSIONS[session_id]
