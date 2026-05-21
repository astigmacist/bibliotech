"use client";

import { useState } from "react";

const initialEvents = [
  {
    id: "hackathon",
    title: "KyzylordaHub AI Hackathon",
    type: "Хакатон",
    startsAt: "12 июля 2026, 10:00",
    location: "Кодинг-зал KyzylordaHub",
    description: "48 часов на создание AI-прототипа для образования, города или библиотеки."
  },
  {
    id: "demo-day",
    title: "Демо-день стартапов",
    type: "Стартап",
    startsAt: "2 августа 2026, 14:00",
    location: "Главный зал KyzylordaHub",
    description: "Питчинг школьных и студенческих MVP перед менторами и партнерами."
  }
];

export function EventsClient() {
  const [registered, setRegistered] = useState<string[]>([]);

  async function register(eventId: string) {
    setRegistered((items) => (items.includes(eventId) ? items : [eventId, ...items]));
    await fetch("/api/events/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventId })
    }).catch(() => undefined);
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {initialEvents.map((event) => (
        <article key={event.id} className="glass rounded-lg p-5">
          <span className="text-sm font-black uppercase text-sky-700">{event.type}</span>
          <h2 className="mt-2 text-2xl font-black">{event.title}</h2>
          <p className="mt-3 text-slate-600">{event.description}</p>
          <div className="mt-4 grid gap-2 text-sm text-slate-500">
            <span>{event.startsAt}</span>
            <span>{event.location}</span>
          </div>
          <button className="mt-5 rounded-lg bg-sky-600 px-4 py-3 font-black text-white" onClick={() => register(event.id)}>
            {registered.includes(event.id) ? "Вы зарегистрированы" : "Зарегистрироваться"}
          </button>
        </article>
      ))}
    </div>
  );
}
