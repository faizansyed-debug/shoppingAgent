"use client";

import { useChat } from "@/lib/chatStore";
import ChatBubbleButton from "./ChatBubbleButton";
import ChatPanel from "./ChatPanel";
import ChatFullscreen from "./ChatFullscreen";

export default function ChatWidget() {
  const { isOpen, isFullscreen } = useChat();

  if (!isOpen) return <ChatBubbleButton />;
  if (isFullscreen) return <ChatFullscreen />;
  return <ChatPanel />;
}
