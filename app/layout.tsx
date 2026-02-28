import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kratik Jain | Full Stack Developer",
  description: "Portfolio of Kratik Jain - Junior Software Developer specializing in .NET Core and React.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`antialiased bg-slate-950 text-slate-50 selection:bg-blue-500/30 selection:text-blue-200`}
      >
        {children}
      </body>
    </html>
  );
}
