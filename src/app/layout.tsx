import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/providers/AppProviders";
import Chatbot from "@/components/chatbot/chatbot";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CareSync — Telehealth & Specialist Care Booking Platform",
  description:
    "Connect with verified medical specialists, inspect real-time consultation slots, get AI-guided health triage, and book in-person or video consultations securely.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={jakarta.variable}>
      <body className="font-sans">
        <AppProviders>
          {children}
          {/* Floating AI Chatbot mounted once globally per Gemini Chatbot guide */}
          <Chatbot />
        </AppProviders>
      </body>
    </html>
  );
}
