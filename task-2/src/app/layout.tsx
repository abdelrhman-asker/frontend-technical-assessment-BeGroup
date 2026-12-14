import type { Metadata } from "next";
import type { ReactNode } from "react";

import { archivoBlack, inter } from "@/styles/fonts";

import "./globals.css";

export const metadata: Metadata = {
  title: "Task 2",
  description: "Frontend technical task",
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${inter.variable} ${archivoBlack.variable}`}>
      <body>{children}</body>
    </html>
  );
}
