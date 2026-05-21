import Link from "next/link";
import { MotionPanel } from "@/app/components/MotionPanel";

const modules = [
  ["Авторизация", "Регистрация и вход, роли: ученик, преподаватель, админ"],
  ["Личный кабинет", "Сохраненные книги, активность, доступ к AI-помощнику"],
  ["Цифровая библиотека", "Книги, категории, поиск, закладки и режим чтения"],
  ["Кодинг-зал", "Редактор кода, AI-помощник и сохранение проектов"],
  ["VR/AR зал", "Three.js сцены, виртуальные туры и 3D-модели"],
  ["Админ-панель", "Пользователи, книги, события и аналитика"]
];

export default function HomePage() {
  return (
    <div className="grid gap-8">
      <section className="glass overflow-hidden rounded-lg p-8 md:p-12">
        <p className="mb-4 text-sm font-black uppercase text-teal-700">Образовательная платформа Кызылорды</p>
        <h1 className="holo-text max-w-5xl text-5xl font-black leading-none md:text-7xl">
          KyzylordaHub Library
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Рабочая цифровая библиотека и образовательный hub: личный кабинет, AI-помощник,
          электронные материалы, зона кодинга, VR/AR-уроки, события и админ-панель.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/auth/register" className="rounded-lg bg-sky-600 px-5 py-3 font-black text-white">
            Создать аккаунт
          </Link>
          <Link href="/dashboard" className="rounded-lg border border-slate-200 bg-white px-5 py-3 font-black text-slate-800">
            Открыть кабинет
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {modules.map(([title, text]) => (
          <MotionPanel key={title} className="glass rounded-lg p-5">
            <h2 className="text-xl font-black">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
          </MotionPanel>
        ))}
      </section>
    </div>
  );
}
