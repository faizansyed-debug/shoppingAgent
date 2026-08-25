export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Cart = {
  items: CartItem[];
  total: number;
};

export type Message = {
  id: string;
  role: "user" | "agent";
  text: string;
  products?: Product[];
  createdAt: number;
};

export type ChatSession = {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
};

export type ChatResponse = {
  reply: string;
  products?: Product[];
  cart?: Cart | null;
};
