import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const chatSchema = z.object({
  message: z.string().min(2)
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  const parsed = chatSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Некорректное сообщение" }, { status: 400 });
  }

  const message = parsed.data.message.toLowerCase();
  const recommendation = message.includes("код") || message.includes("site")
    ? "Открой Кодинг-зал: начни с цели продукта, затем сгенерируй структуру и сохрани проект."
    : message.includes("vr") || message.includes("3d")
      ? "Открой VR/AR-зал: выбери 3D-модель, пройди виртуальный тур и добавь выводы в заметки."
      : message.includes("книга") || message.includes("исслед")
        ? "Открой цифровую библиотеку: найди книгу, поставь закладку и попроси AI сделать конспект."
        : "Начни с личного маршрута: выбери тему, собери материалы и назначь рабочую сессию.";

  if (session?.user.id) {
    await prisma.activity.create({
      data: {
        userId: session.user.id,
        type: "CHAT",
        label: "Использовал AI-помощника",
        metadata: { message: parsed.data.message }
      }
    });
  }

  return NextResponse.json({
    answer: recommendation,
    generatedContent: {
      title: "Мини-план обучения",
      steps: ["Определить цель", "Собрать материалы", "Сделать мини-результат", "Сохранить прогресс"]
    }
  });
}
