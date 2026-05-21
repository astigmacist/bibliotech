import { EventsClient } from "./EventsClient";

export default function EventsPage() {
  return (
    <div className="grid gap-6">
      <section>
        <p className="text-sm font-black uppercase text-teal-700">Система событий</p>
        <h1 className="mt-2 text-4xl font-black">Хакатоны, стартап-события и регистрация</h1>
      </section>
      <EventsClient />
    </div>
  );
}
