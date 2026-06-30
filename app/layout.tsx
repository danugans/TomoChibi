import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chibi Companion AI — Your Anime Friend",
  description: "Chat with your personal anime chibi companion. Emotional, expressive, and always here for you.",
  keywords: ["anime", "AI", "companion", "chibi", "chat", "visual novel"],
  openGraph: {
    title: "Chibi Companion AI",
    description: "Your personal anime companion who remembers you and grows with you",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <meta name="theme-color" content="#FFE4F0" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className="font-[Nunito] antialiased">
        {children}
      </body>
    </html>
  );
}
