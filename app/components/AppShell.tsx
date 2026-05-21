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
            <span className="grid h-10 w-10 place-items-center rounded-lg border border-sky-200 bg-sky-50 text-sky-700 shadow-hologram">
              KH
            </span>
            <span>KyzylordaHub Library</span>
          </Link>

          <nav className="flex flex-wrap gap-2 text-sm text-slate-600">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 transition hover:bg-sky-50 ${
                  pathname === item.href ? "bg-sky-100 text-sky-800" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 text-sm">
            {status === "authenticated" ? (
              <>
                <span className="hidden text-slate-600 md:inline">
                  {session.user.email} · {session.user.role}
                </span>
                <button
                  className="focus-ring rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700"
                  type="button"
                  onClick={() => signOut({ callbackUrl: "/auth/login" })}
                >
                  Выйти
                </button>
              </>
            ) : (
              <Link className="rounded-lg bg-sky-600 px-4 py-2 font-black text-white" href="/auth/login">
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
