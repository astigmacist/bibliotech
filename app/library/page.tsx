import { LibraryClient } from "./LibraryClient";

export default function LibraryPage() {
  return (
    <div className="grid gap-6">
      <section>
        <p className="text-sm font-black uppercase text-solar">Цифровая библиотека</p>
        <h1 className="mt-2 text-4xl font-black">Книги, разделы, закладки и reader-view</h1>
      </section>
      <LibraryClient />
    </div>
  );
}
