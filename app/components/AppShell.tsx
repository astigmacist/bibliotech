"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const navItems = [
  { href: "/dashboard", label: "Кабинет" },
  { href: "/library", label: "Библиотека" },
  { href: "/ai-assistant", label: "AI-помощник" },
  { href: "/coding-room", label: "Кодинг" },
  { href: "/vr-hall", label: "VR/AR" },
  { href: "/events", label: "События" },
  { href: "/admin", label: "Админ" }
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { data: session, status } = useSession();

  return (
    <div className="relative min-h-screen">
      <header className="glass sticky top-0 z-30 border-x-0 border-t-0">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <Link href="/" className="flex items-center gap-3 font-black">
            <span className="grid h-10 w-10 place-items-center rounded-lg border border-cyanGlow bg-cyanGlow/10 shadow-hologram">
              AG
            </span>
            <span>Антигравитационная библиотека</span>
          </Link>

          <nav className="flex flex-wrap gap-2 text-sm text-slate-300">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 transition hover:bg-white/10 ${
                  pathname === item.href ? "bg-cyanGlow/15 text-white" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 text-sm">
            {status === "authenticated" ? (
              <>
                <span className="hidden text-slate-300 md:inline">
                  {session.user.email} · {session.user.role}
                </span>
                <button
                  className="focus-ring rounded-lg border border-white/15 px-3 py-2 text-slate-200"
                  type="button"
                  onClick={() => signOut({ callbackUrl: "/auth/login" })}
                >
                  Выйти
                </button>
              </>
            ) : (
              <Link className="rounded-lg bg-cyanGlow px-4 py-2 font-black text-void" href="/auth/login">
                Войти
              </Link>
            )}
          </div>
        </div>
      </header>
      <main className="relative z-10 mx-auto max-w-7xl px-5 py-8">{children}</main>
    </div>
  );
}
