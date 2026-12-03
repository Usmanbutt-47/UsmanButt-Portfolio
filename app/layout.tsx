import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Usman Butt — Frontend Developer",
  description: "Usman Butt is a frontend developer with 7+ years of experience building modern, responsive digital experiences.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}