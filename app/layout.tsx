import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DepSecCost — Security Debt Calculator for GitHub Repos",
  description: "Scan your GitHub repositories for outdated dependencies with known vulnerabilities and quantify your security debt in dollars. Built for CTOs and security teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="051d6787-5336-4524-a625-a1abc97cb6e3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
