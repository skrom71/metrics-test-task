import type { Metadata } from "next";
import { inter } from "./fonts";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressContentEditableWarning>
      <head>
        <link rel="icon" href="data:," />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
