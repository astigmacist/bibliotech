"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const result = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false
    });

    setLoading(false);

    if (result?.error) {
      setError("Неверный email или пароль.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="glass mx-auto grid max-w-md gap-4 rounded-lg p-6">
      <div>
        <p className="text-sm font-black uppercase text-solar">Авторизация</p>
        <h1 className="mt-2 text-3xl font-black">Вход</h1>
      </div>
      <input className="rounded-lg border border-white/15 bg-black/30 px-4 py-3" name="email" placeholder="Email" type="email" required />
      <input className="rounded-lg border border-white/15 bg-black/30 px-4 py-3" name="password" placeholder="Пароль" type="password" required />
      {error ? <p className="text-sm text-red-300">{error}</p> : null}
      <button className="rounded-lg bg-cyanGlow px-4 py-3 font-black text-void" disabled={loading} type="submit">
        {loading ? "Входим..." : "Войти"}
      </button>
      <p className="text-sm text-slate-300">
        Нет аккаунта? <Link href="/auth/register" className="text-cyanGlow">Зарегистрироваться</Link>
      </p>
      <p className="rounded-lg border border-white/10 bg-white/5 p-3 text-xs leading-5 text-slate-400">
        Демо после seed: admin@library.kz / password123
      </p>
    </form>
  );
}
