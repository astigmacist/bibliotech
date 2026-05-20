import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const seedBooks = [
  {
    title: "AI для учебы и проектов",
    author: "Future Library Lab",
    category: "AI",
    level: "Beginner",
    summary: "Практическое руководство по AI-поиску, промптам, генерации изображений и проверке фактов.",
    tags: ["ai", "prompt", "research", "нейросети"],
    pdfUrl: "/sample-books/ai-learning.pdf"
  },
  {
    title: "Лаборатория промптов",
    author: "AI Zone",
    category: "AI",
    level: "Practice",
    summary: "Шаблоны запросов для текста, презентаций, изображений и учебного исследования.",
    tags: ["ai", "prompt", "генерация"]
  },
  {
    title: "Сайт с нуля через AI",
    author: "Vibe Coding Room",
    category: "Coding",
    level: "Workshop",
    summary: "От идеи до первой страницы: структура, текст, дизайн и проверка кода.",
    tags: ["coding", "web", "ai", "vibe-coding"]
  },
  {
    title: "Мини-приложение за 60 минут",
    author: "Vibe Coding Room",
    category: "Coding",
    level: "Sprint",
    summary: "Быстрое проектирование интерфейса, состояния, данных и демо-сценария.",
    tags: ["coding", "app", "prototype"]
  },
  {
    title: "VR-экскурсии и 3D-модели",
    author: "VR/AR Education Hall",
    category: "VR/AR",
    level: "Immersive",
    summary: "Учебные 3D-сцены, виртуальные туры и интерактивные модели.",
    tags: ["vr", "3d", "education"]
  },
  {
    title: "Космос в VR: интерактивный урок",
    author: "VR/AR Education Hall",
    category: "VR/AR",
    level: "3D Lesson",
    summary: "Сценарий урока по солнечной системе, орбитам и визуализации движения планет.",
    tags: ["vr", "space", "3d"]
  },
  {
    title: "Цифровое чтение и исследование",
    author: "Anti-Gravity Reading Hall",
    category: "Reading",
    level: "Research",
    summary: "Как читать цифровые материалы, делать закладки, заметки и превращать чтение в проект.",
    tags: ["reading", "library", "notes"]
  },
  {
    title: "Стартап-карта школьника",
    author: "Startup Studio",
    category: "Startup",
    level: "MVP",
    summary: "Проблема, аудитория, решение, прототип и короткий pitch.",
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
    where: { title: "Qyzylorda AI Hackathon" },
    update: {},
    create: {
      title: "Qyzylorda AI Hackathon",
      type: "Хакатон",
      description: "48 часов на создание AI-прототипа для города, школы или библиотеки.",
      startsAt: new Date("2026-07-12T10:00:00.000Z"),
      location: "Vibe Coding Room",
      capacity: 80
    }
  });

  await prisma.event.upsert({
    where: { title: "Startup Demo Day" },
    update: {},
    create: {
      title: "Startup Demo Day",
      type: "Стартап",
      description: "Питчинг школьных и студенческих MVP перед менторами.",
      startsAt: new Date("2026-08-02T14:00:00.000Z"),
      location: "Anti-Gravity Hall",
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
