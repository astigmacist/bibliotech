"use client";

import { useMemo, useState } from "react";

type Book = {
  id: string;
  title: string;
  author: string;
  category: string;
  zone: string;
  level: string;
  summary: string;
  pdfUrl?: string;
  chapters: string[];
  aiSummary: string;
  task: string;
};

const books: Book[] = [
  {
    id: "ai-basics",
    title: "AI для учебы и проектов",
    author: "Future Library Lab",
    category: "AI",
    zone: "AI Zone",
    level: "Beginner",
    summary: "Как использовать нейросети для поиска информации, конспектов, изображений и учебных проектов.",
    pdfUrl: "/sample-books/ai-learning.pdf",
    chapters: ["Что такое AI-помощник", "Как писать хороший prompt", "Проверка фактов", "Генерация текста и изображений"],
    aiSummary: "AI помогает ученику быстрее разобраться в теме, но итоговый материал нужно проверять и оформлять самостоятельно.",
    task: "Составьте prompt для AI-помощника и получите план мини-проекта."
  },
  {
    id: "prompt-lab",
    title: "Лаборатория промптов",
    author: "AI Zone",
    category: "AI",
    zone: "AI Zone",
    level: "Practice",
    summary: "Практические шаблоны запросов для текста, презентаций, изображений и исследования.",
    chapters: ["Роли и контекст", "Формат ответа", "Промпты для исследования", "Промпты для дизайна"],
    aiSummary: "Хороший prompt задает роль, цель, формат и критерии качества результата.",
    task: "Создайте три промпта: для поиска, генерации изображения и объяснения сложной темы."
  },
  {
    id: "web-ai",
    title: "Сайт с нуля через AI",
    author: "Vibe Coding Room",
    category: "Coding",
    zone: "Vibe Coding Room",
    level: "Workshop",
    summary: "От идеи до первой страницы: структура, текст, дизайн, верстка и проверка кода.",
    chapters: ["Идея сайта", "Структура страниц", "HTML/CSS через AI", "Проверка и публикация"],
    aiSummary: "Vibe coding ускоряет старт, но ученик должен понимать структуру, компоненты и логику проекта.",
    task: "Соберите прототип страницы для школьного проекта и сохраните код в Coding Room."
  },
  {
    id: "app-sprint",
    title: "Мини-приложение за 60 минут",
    author: "Vibe Coding Room",
    category: "Coding",
    zone: "Vibe Coding Room",
    level: "Sprint",
    summary: "Быстрое проектирование интерфейса, состояния, данных и демо-сценария.",
    chapters: ["Проблема пользователя", "Экран и состояние", "Данные", "Демо-презентация"],
    aiSummary: "Даже маленькое приложение должно иметь понятную цель, пользователя и один рабочий сценарий.",
    task: "Опишите пользователя, создайте один экран и добавьте интерактивное действие."
  },
  {
    id: "vr-models",
    title: "VR-экскурсии и 3D-модели",
    author: "VR/AR Education Hall",
    category: "VR/AR",
    zone: "VR/AR Education Hall",
    level: "Immersive",
    summary: "Как учиться через 3D-сцены, виртуальные объекты и интерактивные уроки.",
    chapters: ["Что такое immersive learning", "3D-модели", "Виртуальный тур", "Заметки после VR-урока"],
    aiSummary: "VR/AR помогает увидеть объект в пространстве и лучше понять сложные темы через действие.",
    task: "Выберите 3D-модель и запишите три вывода после виртуального тура."
  },
  {
    id: "space-vr",
    title: "Космос в VR: интерактивный урок",
    author: "VR/AR Education Hall",
    category: "VR/AR",
    zone: "VR/AR Education Hall",
    level: "3D Lesson",
    summary: "Учебный сценарий по солнечной системе, орбитам и визуализации движения планет.",
    chapters: ["Солнечная система", "Орбиты", "Масштаб", "Как объяснить тему через 3D"],
    aiSummary: "3D-сцена делает абстрактные процессы наглядными: движение, масштаб и взаимное расположение объектов.",
    task: "Откройте VR Hall и сравните две модели: планета и орбита."
  },
  {
    id: "digital-reading",
    title: "Цифровое чтение и исследование",
    author: "Anti-Gravity Reading Hall",
    category: "Reading",
    zone: "Anti-Gravity Reading Hall",
    level: "Research",
    summary: "Как читать цифровые материалы, делать закладки, заметки и превращать чтение в проект.",
    chapters: ["Цель чтения", "Закладки", "Конспект", "Проектный вывод"],
    aiSummary: "Чтение становится рабочим процессом, когда ученик фиксирует идеи, вопросы и следующий шаг.",
    task: "Откройте материал, сохраните закладку и напишите короткий вывод."
  },
  {
    id: "startup-map",
    title: "Стартап-карта школьника",
    author: "Startup Studio",
    category: "Startup",
    zone: "Стартап / События",
    level: "MVP",
    summary: "Проблема, аудитория, решение, прототип и короткий pitch для Demo Day.",
    chapters: ["Проблема", "Аудитория", "Решение", "MVP", "Pitch"],
    aiSummary: "Стартап начинается не с идеи, а с понятной проблемы и проверки первого решения.",
    task: "Заполните карту: проблема, пользователь, решение, первый MVP."
  }
];

const categories = ["Все", "AI", "Coding", "VR/AR", "Reading", "Startup"];

export function LibraryClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Все");
  const [selectedBook, setSelectedBook] = useState<Book>(books[0]);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [note, setNote] = useState("Главная мысль: ");

  const filteredBooks = useMemo(() => {
    const normalized = query.toLowerCase();
    return books.filter((book) => {
      const categoryMatch = category === "Все" || book.category === category;
      const queryMatch = [book.title, book.author, book.category, book.zone, book.summary].some((field) =>
        field.toLowerCase().includes(normalized)
      );
      return categoryMatch && queryMatch;
    });
  }, [category, query]);

  async function bookmark(bookId: string) {
    setBookmarks((items) => (items.includes(bookId) ? items : [bookId, ...items]));
    await fetch("/api/bookmarks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookId, page: 1, note: "Сохранено из цифровой библиотеки" })
    }).catch(() => undefined);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
      <section className="glass rounded-lg p-5">
        <div className="grid gap-3 md:grid-cols-[1fr_auto]">
          <input
            className="rounded-lg border border-white/15 bg-black/30 px-4 py-3"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Поиск: AI, кодинг, VR, чтение, стартап..."
          />
          <select
            className="rounded-lg border border-white/15 bg-black/30 px-4 py-3"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>

        <div className="mt-5 grid gap-3">
          {filteredBooks.map((book) => (
            <article key={book.id} className="rounded-lg border border-white/10 bg-white/5 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-black uppercase text-cyanGlow">{book.zone}</span>
                  <h2 className="mt-1 text-xl font-black">{book.title}</h2>
                  <p className="mt-1 text-sm text-slate-400">{book.author} · {book.level}</p>
                </div>
                <button className="rounded-lg border border-cyanGlow/40 px-3 py-2 text-sm font-black text-cyanGlow" onClick={() => bookmark(book.id)}>
                  {bookmarks.includes(book.id) ? "В закладках" : "Закладка"}
                </button>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-300">{book.summary}</p>
              <button className="mt-4 rounded-lg bg-cyanGlow px-4 py-2 font-black text-void" onClick={() => setSelectedBook(book)}>
                Открыть материал
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="glass rounded-lg p-5">
        <p className="text-sm font-black uppercase text-solar">Reader-view</p>
        <h2 className="mt-2 text-3xl font-black">{selectedBook.title}</h2>
        <p className="mt-3 text-slate-300">{selectedBook.summary}</p>

        <div className="mt-5 grid gap-4 rounded-lg border border-cyanGlow/20 bg-black/30 p-5">
          <div>
            <h3 className="text-xl font-black text-cyanGlow">Главы</h3>
            <ol className="mt-3 grid gap-2 pl-5 text-slate-200">
              {selectedBook.chapters.map((chapter) => <li key={chapter}>{chapter}</li>)}
            </ol>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/5 p-4">
            <h3 className="font-black text-solar">AI-конспект</h3>
            <p className="mt-2 text-slate-300">{selectedBook.aiSummary}</p>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/5 p-4">
            <h3 className="font-black">Практическое задание</h3>
            <p className="mt-2 text-slate-300">{selectedBook.task}</p>
          </div>

          <textarea
            className="min-h-28 rounded-lg border border-white/15 bg-black/30 p-4 text-slate-100"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Заметки по материалу..."
          />

          <div className="flex flex-wrap gap-3">
            <button className="rounded-lg bg-cyanGlow px-4 py-2 font-black text-void" onClick={() => bookmark(selectedBook.id)}>
              Сохранить закладку
            </button>
            <button className="rounded-lg border border-white/15 px-4 py-2 font-black">
              Добавить в проект
            </button>
          </div>

          <p className="text-sm text-slate-500">PDF: {selectedBook.pdfUrl ?? "файл пока не загружен, материал доступен как интерактивная карточка"}</p>
        </div>
      </section>
    </div>
  );
}
