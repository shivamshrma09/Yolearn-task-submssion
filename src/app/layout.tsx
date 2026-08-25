import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YoLearn.ai | Continue Your Preparation",
  description: "AI powered personalized tutor, board exam mock tests, subject progress analytics, and daily study plans.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}
