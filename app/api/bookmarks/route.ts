import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const bookmarkSchema = z.object({
  bookId: z.string(),
  page: z.number().int().positive().default(1),
  note: z.string().optional()
});

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const bookmarks = await prisma.bookmark.findMany({
    where: { userId: session.user.id },
    include: { book: true },
    orderBy: { createdAt: "desc" }
  });

  return NextResponse.json({ bookmarks });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = bookmarkSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid bookmark payload" }, { status: 400 });
  }

  const bookmark = await prisma.bookmark.upsert({
    where: {
      userId_bookId_page: {
        userId: session.user.id,
        bookId: parsed.data.bookId,
        page: parsed.data.page
      }
    },
    create: {
      userId: session.user.id,
      ...parsed.data
    },
    update: {
      note: parsed.data.note
    }
  });

  await prisma.activity.create({
    data: {
      userId: session.user.id,
      type: "BOOKMARK",
      label: "Сохранена закладка книги",
      metadata: { bookId: parsed.data.bookId, page: parsed.data.page }
    }
  });

  return NextResponse.json({ bookmark }, { status: 201 });
}
