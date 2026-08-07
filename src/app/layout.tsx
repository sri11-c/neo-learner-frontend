import type { Metadata } from "next";
import "./globals.css";
import ClientProviders from "@/contexts/ClientProviders";
import { AIKnowledgeOrb } from "@/components/shared/AIKnowledgeOrb";
import FloatingLanguages from "@/components/shared/FloatingLanguages";
import ProtectedRoute from "@/components/shared/ProtectedRoute";

const geistSans = { variable: "font-sans" };
const geistMono = { variable: "font-mono" };

export const metadata: Metadata = {
  title: "NeoLearner - AI-Powered Literacy Assistant",
  description: "A premium interactive language learning tool built for adults and children acquiring basic literacy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${geistSans.variable} ${geistMono.variable} h-full antialiased bg-background text-foreground`}>
        <ClientProviders>
          <ProtectedRoute>
            <FloatingLanguages />
            {children}
            <AIKnowledgeOrb />
          </ProtectedRoute>
        </ClientProviders>
      </body>
    </html>
  );
}
