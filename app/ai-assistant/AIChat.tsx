"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  text: string;
};

export function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: "Напиши, что ты хочешь изучить. Я предложу книги, зоны библиотеки и следующие шаги." }
  ]);
  const [input, setInput] = useState("Хочу создать сайт через AI");
  const [loading, setLoading] = useState(false);

  async function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;

    setMessages((items) => [...items, { role: "user", text }]);
    setInput("");
    setLoading(true);

    const response = await fetch("/api/ai/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text })
    });
    const data = await response.json();

    setMessages((items) => [...items, { role: "assistant", text: data.answer ?? "Не удалось сгенерировать ответ." }]);
    setLoading(false);
  }

  return (
    <div className="glass grid gap-4 rounded-lg p-5">
      <div className="h-[430px] overflow-y-auto rounded-lg border border-slate-200 bg-slate-50/80 p-4">
        <div className="grid gap-3">
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`max-w-[84%] rounded-lg p-4 ${
                message.role === "assistant" ? "bg-sky-600/10 text-sky-950" : "ml-auto bg-sky-600 text-white"
              }`}
            >
              {message.text}
            </div>
          ))}
          {loading ? <div className="text-sm text-slate-500">AI думает...</div> : null}
        </div>
      </div>
      <form onSubmit={sendMessage} className="grid gap-3 md:grid-cols-[1fr_auto]">
        <input
          className="rounded-lg border border-slate-200 bg-white/80 px-4 py-3"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Спроси про книги, кодинг, VR-урок или проект..."
        />
        <button className="rounded-lg bg-sky-600 px-5 py-3 font-black text-white" type="submit">
          Отправить
        </button>
      </form>
    </div>
  );
}
