import { CodingWorkspace } from "./CodingWorkspace";

export default function CodingRoomPage() {
  return (
    <div className="grid gap-6">
      <section>
        <p className="text-sm font-black uppercase text-teal-700">Кодинг-зал</p>
        <h1 className="mt-2 text-4xl font-black">Онлайн-редактор кода с AI-помощником</h1>
      </section>
      <CodingWorkspace />
    </div>
  );
}
