"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      role: formData.get("role")
    };

    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      setLoading(false);
      setError("Не удалось создать аккаунт. Попробуйте другой email.");
      return;
    }

    await signIn("credentials", {
      email: payload.email,
      password: payload.password,
      redirect: false
    });

    setLoading(false);
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="glass mx-auto grid max-w-md gap-4 rounded-lg p-6">
      <div>
        <p className="text-sm font-black uppercase text-teal-700">Авторизация</p>
        <h1 className="mt-2 text-3xl font-black">Регистрация</h1>
      </div>
      <input className="rounded-lg border border-slate-200 bg-white/80 px-4 py-3" name="name" placeholder="Имя" required />
      <input className="rounded-lg border border-slate-200 bg-white/80 px-4 py-3" name="email" placeholder="Эл. почта" type="email" required />
      <input className="rounded-lg border border-slate-200 bg-white/80 px-4 py-3" name="password" placeholder="Пароль" type="password" minLength={6} required />
      <select className="rounded-lg border border-slate-200 bg-white/80 px-4 py-3" name="role" defaultValue="STUDENT">
        <option value="STUDENT">Ученик</option>
        <option value="TEACHER">Преподаватель</option>
        <option value="ADMIN">Админ</option>
      </select>
      {error ? <p className="text-sm text-red-300">{error}</p> : null}
      <button className="rounded-lg bg-sky-600 px-4 py-3 font-black text-white" disabled={loading} type="submit">
        {loading ? "Создаем..." : "Создать аккаунт"}
      </button>
      <p className="text-sm text-slate-600">
        Уже есть аккаунт? <Link href="/auth/login" className="text-sky-700">Войти</Link>
      </p>
    </form>
  );
}
