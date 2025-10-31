import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Binary Tree Sort Visualizer",
  description:
    "Interactive demonstration of a binary search tree sort algorithm with a C++ reference implementation."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
