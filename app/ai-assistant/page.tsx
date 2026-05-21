import { AIChat } from "./AIChat";

export default function AIAssistantPage() {
  return (
    <div className="grid gap-6">
      <section>
        <p className="text-sm font-black uppercase text-teal-700">AI-помощник</p>
        <h1 className="mt-2 text-4xl font-black">Чат, рекомендации и генерация учебного контента</h1>
      </section>
      <AIChat />
    </div>
  );
}
