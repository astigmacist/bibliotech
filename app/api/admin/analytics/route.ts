import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (session?.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const [users, books, projects, events, activities] = await Promise.all([
    prisma.user.count(),
    prisma.book.count(),
    prisma.codingProject.count(),
    prisma.event.count(),
    prisma.activity.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
      include: { user: { select: { name: true, email: true } } }
    })
  ]);

  return NextResponse.json({
    totals: { users, books, projects, events },
    activities
  });
}
