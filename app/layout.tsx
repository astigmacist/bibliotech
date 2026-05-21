import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/app/components/AppShell";
import { Providers } from "@/app/components/Providers";

export const metadata: Metadata = {
  title: "KyzylordaHub Library",
  description: "Современная образовательная платформа KyzylordaHub для молодежи Кызылорды."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
