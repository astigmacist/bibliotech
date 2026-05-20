"use client";

import { useState } from "react";

const initialEvents = [
  {
    id: "hackathon",
    title: "Qyzylorda AI Hackathon",
    type: "Хакатон",
    startsAt: "12 июля 2026, 10:00",
    location: "Vibe Coding Room",
    description: "48 часов на создание AI-прототипа для образования, города или библиотеки."
  },
  {
    id: "demo-day",
    title: "Startup Demo Day",
    type: "Стартап",
    startsAt: "2 августа 2026, 14:00",
    location: "Anti-Gravity Hall",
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
          <span className="text-sm font-black uppercase text-cyanGlow">{event.type}</span>
          <h2 className="mt-2 text-2xl font-black">{event.title}</h2>
          <p className="mt-3 text-slate-300">{event.description}</p>
          <div className="mt-4 grid gap-2 text-sm text-slate-400">
            <span>{event.startsAt}</span>
            <span>{event.location}</span>
          </div>
          <button className="mt-5 rounded-lg bg-cyanGlow px-4 py-3 font-black text-void" onClick={() => register(event.id)}>
            {registered.includes(event.id) ? "Вы зарегистрированы" : "Зарегистрироваться"}
          </button>
        </article>
      ))}
    </div>
  );
}
