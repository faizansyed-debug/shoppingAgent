"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { sendChatMessage } from "./api";
import type { Cart, ChatSession, Message } from "./types";

const STORAGE_KEY = "shopping-agent-sessions";

function createEmptySession(): ChatSession {
  return {
    id: crypto.randomUUID(),
    title: "New chat",
    messages: [],
    createdAt: Date.now(),
  };
}

type ChatContextValue = {
  sessions: ChatSession[];
  activeSessionId: string;
  activeSession: ChatSession | undefined;
  isOpen: boolean;
  isFullscreen: boolean;
  isLoading: boolean;
  prefill: string;
  cart: Cart | null;
  openChat: (prefillText?: string) => void;
  closeChat: () => void;
  setFullscreen: (value: boolean) => void;
  newSession: () => void;
  selectSession: (id: string) => void;
  sendMessage: (text: string) => Promise<void>;
  consumePrefill: () => void;
};

const ChatContext = createContext<ChatContextValue | null>(null);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [prefill, setPrefill] = useState("");
  const [cart, setCart] = useState<Cart | null>(null);
  const hydrated = useRef(false);

  useEffect(() => {
    let initial: ChatSession[] = [];
    let initialActive = "";
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          sessions: ChatSession[];
          activeSessionId: string;
        };
        if (parsed.sessions?.length) {
          initial = parsed.sessions;
          initialActive = parsed.activeSessionId ?? parsed.sessions[0].id;
        }
      }
    } catch {
      // ignore corrupt storage
    }
    if (!initial.length) {
      const first = createEmptySession();
      initial = [first];
      initialActive = first.id;
    }
    // localStorage is only available client-side, so hydration must happen post-mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSessions(initial);
    setActiveSessionId(initialActive);
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ sessions, activeSessionId }),
    );
  }, [sessions, activeSessionId]);

  const activeSession = sessions.find((s) => s.id === activeSessionId);

  const openChat = useCallback((prefillText?: string) => {
    setIsOpen(true);
    if (prefillText) setPrefill(prefillText);
  }, []);

  const closeChat = useCallback(() => {
    setIsOpen(false);
    setIsFullscreen(false);
  }, []);

  const newSession = useCallback(() => {
    const session = createEmptySession();
    setSessions((prev) => [session, ...prev]);
    setActiveSessionId(session.id);
  }, []);

  const selectSession = useCallback((id: string) => {
    setActiveSessionId(id);
  }, []);

  const consumePrefill = useCallback(() => setPrefill(""), []);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || !activeSessionId) return;

      const userMessage: Message = {
        id: crypto.randomUUID(),
        role: "user",
        text: trimmed,
        createdAt: Date.now(),
      };

      setSessions((prev) =>
        prev.map((s) =>
          s.id === activeSessionId
            ? {
                ...s,
                title: s.messages.length === 0 ? trimmed.slice(0, 40) : s.title,
                messages: [...s.messages, userMessage],
              }
            : s,
        ),
      );
      setIsLoading(true);

      try {
        const response = await sendChatMessage(activeSessionId, trimmed);
        const agentMessage: Message = {
          id: crypto.randomUUID(),
          role: "agent",
          text: response.reply,
          products: response.products,
          createdAt: Date.now(),
        };
        setSessions((prev) =>
          prev.map((s) =>
            s.id === activeSessionId
              ? { ...s, messages: [...s.messages, agentMessage] }
              : s,
          ),
        );
        if (response.cart) setCart(response.cart);
      } catch {
        const errorMessage: Message = {
          id: crypto.randomUUID(),
          role: "agent",
          text: "Sorry, I couldn't reach the shopping agent. Is the backend running?",
          createdAt: Date.now(),
        };
        setSessions((prev) =>
          prev.map((s) =>
            s.id === activeSessionId
              ? { ...s, messages: [...s.messages, errorMessage] }
              : s,
          ),
        );
      } finally {
        setIsLoading(false);
      }
    },
    [activeSessionId],
  );

  return (
    <ChatContext.Provider
      value={{
        sessions,
        activeSessionId,
        activeSession,
        isOpen,
        isFullscreen,
        isLoading,
        prefill,
        cart,
        openChat,
        closeChat,
        setFullscreen: setIsFullscreen,
        newSession,
        selectSession,
        sendMessage,
        consumePrefill,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used within ChatProvider");
  return ctx;
}
