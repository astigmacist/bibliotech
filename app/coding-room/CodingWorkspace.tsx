"use client";

import { useState } from "react";

const starterCode = `function создатьМаршрут(тема) {
  return [
    "Изучить тему: " + тема,
    "Собрать прототип",
    "Показать демо"
  ];
}

console.log(создатьМаршрут("AI-библиотека"));`;

export function CodingWorkspace() {
  const [title, setTitle] = useState("Приложение для школьного проекта");
  const [code, setCode] = useState(starterCode);
  const [aiNotes, setAiNotes] = useState("AI-подсказка: добавьте роли пользователя и сохранение прогресса в личном кабинете.");
  const [saved, setSaved] = useState(false);

  async function saveProject() {
    setSaved(false);
    const response = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, language: "javascript", code, aiNotes })
    });

    if (response.ok || response.status === 401) {
      setSaved(true);
    }
  }

  function askAI() {
    setAiNotes("AI-помощник: разделите проект на авторизацию, dashboard, хранение проектов и ленту активности.");
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="glass rounded-lg p-5">
        <input
          className="mb-4 w-full rounded-lg border border-slate-200 bg-white/80 px-4 py-3 text-xl font-black"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <textarea
          className="min-h-[520px] w-full rounded-lg border border-sky-200 bg-slate-950 p-4 font-mono text-sm leading-6 text-sky-50"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          spellCheck={false}
        />
      </section>
      <aside className="glass grid content-start gap-4 rounded-lg p-5">
        <h2 className="text-2xl font-black">AI-помощник по коду</h2>
        <p className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-600">{aiNotes}</p>
        <button className="rounded-lg border border-sky-300/40 px-4 py-3 font-black text-sky-700" onClick={askAI}>
          Попросить архитектуру
        </button>
        <button className="rounded-lg bg-sky-600 px-4 py-3 font-black text-white" onClick={saveProject}>
          Сохранить проект
        </button>
        {saved ? <p className="text-sm text-emerald-600">Проект отправлен в API или готов к сохранению после входа.</p> : null}
        <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-4">
          <h3 className="font-black">Интерактивный интерфейс</h3>
          <p className="mt-2 text-sm text-slate-600">Эта зона готова к подключению Monaco/CodeMirror и sandbox-запуска кода.</p>
        </div>
      </aside>
    </div>
  );
}
