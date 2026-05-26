import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Domain Snipe Alerter – Get Alerts When Domains You Searched Get Registered",
  description: "Monitor domains you've searched and get instant email or webhook alerts when they get registered by someone else. Perfect for domain investors, startup founders, and side project builders."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="565418c8-933a-45a6-a094-b71a0bdefe6b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
