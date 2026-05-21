import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const adminCards = [
  ["Пользователи", "Управление учениками, преподавателями и администраторами"],
  ["Книги", "Загрузка PDF, категории, теги и описание материалов"],
  ["События", "Создание хакатонов, демо-дней и образовательных мастерских"],
  ["Аналитика", "Активные пользователи, книги, проекты и регистрации"]
];

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  const isAdmin = session?.user.role === "ADMIN";

  return (
    <div className="grid gap-6">
      <section className="glass rounded-lg p-6">
        <p className="text-sm font-black uppercase text-teal-700">Админ-панель</p>
        <h1 className="mt-2 text-4xl font-black">Управление платформой</h1>
        {!isAdmin ? (
          <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-slate-700">
            Backend-маршруты админки защищены. Войдите под админ-аккаунтом после заполнения базы данных.
          </p>
        ) : null}
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {adminCards.map(([title, text]) => (
          <article key={title} className="glass rounded-lg p-5">
            <h2 className="text-xl font-black">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <form className="glass grid gap-3 rounded-lg p-5">
          <h2 className="text-2xl font-black">Загрузить книгу</h2>
          <input className="rounded-lg border border-slate-200 bg-white/80 px-4 py-3" placeholder="Название книги" />
          <input className="rounded-lg border border-slate-200 bg-white/80 px-4 py-3" placeholder="Категория" />
          <input className="rounded-lg border border-slate-200 bg-white/80 px-4 py-3" placeholder="Ссылка на PDF" />
          <button className="rounded-lg bg-sky-600 px-4 py-3 font-black text-white" type="button">Отправить в /api/books</button>
        </form>
        <div className="glass rounded-lg p-5">
          <h2 className="text-2xl font-black">Снимок аналитики</h2>
          <div className="mt-4 grid gap-3">
            {["Пользователи: защищенный API", "Книги: Prisma + PostgreSQL", "Проекты: сохранение по пользователю", "События: регистрация включена"].map((item) => (
              <div key={item} className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-600">{item}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
