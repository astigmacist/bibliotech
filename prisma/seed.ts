import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const seedBooks = [
  {
    title: "AI для учебы и проектов",
    author: "KyzylordaHub Library Lab",
    category: "AI",
    level: "Начальный",
    summary: "Практическое руководство по AI-поиску, промптам, генерации изображений и проверке фактов.",
    tags: ["ai", "промпт", "исследование", "нейросети"],
    pdfUrl: "/sample-books/ai-learning.pdf"
  },
  {
    title: "Лаборатория промптов",
    author: "AI-зона",
    category: "AI",
    level: "Практика",
    summary: "Шаблоны запросов для текста, презентаций, изображений и учебного исследования.",
    tags: ["ai", "промпт", "генерация"]
  },
  {
    title: "Сайт с нуля через AI",
    author: "Кодинг-зал",
    category: "Кодинг",
    level: "Практикум",
    summary: "От идеи до первой страницы: структура, текст, дизайн и проверка кода.",
    tags: ["coding", "web", "ai", "vibe-coding"]
  },
  {
    title: "Мини-приложение за 60 минут",
    author: "Кодинг-зал",
    category: "Кодинг",
    level: "Спринт",
    summary: "Быстрое проектирование интерфейса, состояния, данных и демо-сценария.",
    tags: ["coding", "app", "prototype"]
  },
  {
    title: "VR-экскурсии и 3D-модели",
    author: "VR/AR-зал",
    category: "VR/AR",
    level: "Иммерсивный",
    summary: "Учебные 3D-сцены, виртуальные туры и интерактивные модели.",
    tags: ["vr", "3d", "education"]
  },
  {
    title: "Космос в VR: интерактивный урок",
    author: "VR/AR-зал",
    category: "VR/AR",
    level: "3D-урок",
    summary: "Сценарий урока по солнечной системе, орбитам и визуализации движения планет.",
    tags: ["vr", "space", "3d"]
  },
  {
    title: "Цифровое чтение и исследование",
    author: "Лаборатория чтения KyzylordaHub",
    category: "Чтение",
    level: "Исследование",
    summary: "Как читать цифровые материалы, делать закладки, заметки и превращать чтение в проект.",
    tags: ["reading", "library", "notes"]
  },
  {
    title: "Стартап-карта школьника",
    author: "Стартап-студия",
    category: "Стартап",
    level: "MVP",
    summary: "Проблема, аудитория, решение, прототип и короткий питч.",
    tags: ["startup", "mvp", "pitch"]
  }
];

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);

  await prisma.user.upsert({
    where: { email: "admin@library.kz" },
    update: {},
    create: {
      name: "Админ",
      email: "admin@library.kz",
      passwordHash,
      role: Role.ADMIN
    }
  });

  await prisma.user.upsert({
    where: { email: "student@library.kz" },
    update: {},
    create: {
      name: "Ученик",
      email: "student@library.kz",
      passwordHash,
      role: Role.STUDENT
    }
  });

  for (const book of seedBooks) {
    await prisma.book.upsert({
      where: { title: book.title },
      update: book,
      create: book
    });
  }

  await prisma.event.upsert({
    where: { title: "KyzylordaHub AI Hackathon" },
    update: {},
    create: {
      title: "KyzylordaHub AI Hackathon",
      type: "Хакатон",
      description: "48 часов на создание AI-прототипа для города, школы или библиотеки.",
      startsAt: new Date("2026-07-12T10:00:00.000Z"),
      location: "Кодинг-зал KyzylordaHub",
      capacity: 80
    }
  });

  await prisma.event.upsert({
    where: { title: "Демо-день стартапов" },
    update: {},
    create: {
      title: "Демо-день стартапов",
      type: "Стартап",
      description: "Питчинг школьных и студенческих MVP перед менторами.",
      startsAt: new Date("2026-08-02T14:00:00.000Z"),
      location: "Главный зал KyzylordaHub",
      capacity: 120
    }
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
