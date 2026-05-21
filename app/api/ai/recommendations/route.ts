import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const interest = (searchParams.get("interest") ?? "ai").toLowerCase();

  const books = await prisma.book.findMany({
    where: {
      OR: [
        { title: { contains: interest, mode: "insensitive" } },
        { summary: { contains: interest, mode: "insensitive" } },
        { category: { contains: interest, mode: "insensitive" } },
        { tags: { has: interest } }
      ]
    },
    take: 4
  });

  return NextResponse.json({
    recommendations: books,
    route: {
      zone: interest.includes("vr") ? "VR/AR-зал" : interest.includes("код") ? "Кодинг-зал" : "AI-зона",
      nextStep: "Сохраните одну книгу, откройте рабочую зону и соберите мини-проект."
    }
  });
}
