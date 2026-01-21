import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mini RAG Application",
  description: "A production-ready RAG app with vector search, reranking, and LLM-powered answers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
