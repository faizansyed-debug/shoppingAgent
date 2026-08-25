import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import SessionSidebar from "./SessionSidebar";

export default function ChatFullscreen() {
  return (
    <div className="fixed inset-4 z-50 flex overflow-hidden rounded-2xl border border-border bg-background shadow-2xl sm:inset-10">
      <SessionSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <ChatHeader />
        <MessageList />
        <ChatInput />
      </div>
    </div>
  );
}
