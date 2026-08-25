import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ChatPreviewSection from "@/components/ChatPreviewSection";
import ProductGrid from "@/components/ProductGrid";
import ChatWidget from "@/components/chat/ChatWidget";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <ChatPreviewSection />
        <ProductGrid />
      </main>
      <ChatWidget />
    </>
  );
}
