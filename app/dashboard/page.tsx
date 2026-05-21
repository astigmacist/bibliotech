import { getServerSession } from "next-auth";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import { MotionPanel } from "@/app/components/MotionPanel";

const stats = [
  ["Сохраненные книги", "12"],
  ["AI-диалоги", "28"],
  ["Кодинг-проекты", "5"],
  ["События", "3"]
];

const activities = [
  "Открыта книга «AI для учебы и проектов»",
  "Сохранен проект «Школьный помощник»",
  "Регистрация на KyzylordaHub AI Hackathon",
  "Пройден VR-тур «3D-модель солнечной системы»"
];

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="grid gap-6">
      <section className="glass rounded-lg p-6">
        <p className="text-sm font-black uppercase text-teal-700">Личный кабинет</p>
        <h1 className="mt-2 text-4xl font-black">Добро пожаловать{session?.user.name ? `, ${session.user.name}` : ""}</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Здесь ученик видит сохраненные книги, AI-помощника, кодинг-проекты, VR/AR занятия и последние действия.
        </p>
        {!session ? (
          <Link href="/auth/login" className="mt-5 inline-flex rounded-lg bg-sky-600 px-4 py-3 font-black text-white">
            Войти, чтобы сохранять прогресс
          </Link>
        ) : null}
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {stats.map(([label, value]) => (
          <MotionPanel key={label} className="glass rounded-lg p-5">
            <strong className="text-3xl">{value}</strong>
            <p className="mt-2 text-sm text-slate-600">{label}</p>
          </MotionPanel>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="glass rounded-lg p-5">
          <h2 className="text-2xl font-black">Последняя активность</h2>
          <div className="mt-4 grid gap-3">
            {activities.map((activity) => (
              <div key={activity} className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-700">
                {activity}
              </div>
            ))}
          </div>
        </div>
        <div className="glass rounded-lg p-5">
          <h2 className="text-2xl font-black">Следующий шаг</h2>
          <p className="mt-3 text-slate-600">
            Спроси AI-помощника о маршруте, сохрани одну книгу и открой Кодинг-зал, чтобы собрать мини-проект.
          </p>
          <div className="mt-5 grid gap-3">
            <Link className="rounded-lg bg-sky-600 px-4 py-3 text-center font-black text-white" href="/ai-assistant">
              Открыть AI-помощника
            </Link>
            <Link className="rounded-lg border border-slate-200 px-4 py-3 text-center font-black" href="/library">
              Перейти в библиотеку
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
