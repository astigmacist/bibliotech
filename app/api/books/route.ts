import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const createBookSchema = z.object({
  title: z.string().min(2),
  author: z.string().min(2),
  category: z.string().min(2),
  summary: z.string().min(10),
  level: z.string().default("Начальный"),
  tags: z.array(z.string()).default([]),
  pdfUrl: z.string().optional()
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  const category = searchParams.get("category");

  const books = await prisma.book.findMany({
    where: {
      AND: [
        category && category !== "all" ? { category } : {},
        query
          ? {
              OR: [
                { title: { contains: query, mode: "insensitive" } },
                { author: { contains: query, mode: "insensitive" } },
                { summary: { contains: query, mode: "insensitive" } },
                { tags: { has: query.toLowerCase() } }
              ]
            }
          : {}
      ]
    },
    orderBy: { createdAt: "desc" }
  });

  return NextResponse.json({ books });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (session?.user.role !== "ADMIN" && session?.user.role !== "TEACHER") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const parsed = createBookSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid book payload" }, { status: 400 });
  }

  const book = await prisma.book.create({ data: parsed.data });
  return NextResponse.json({ book }, { status: 201 });
}
