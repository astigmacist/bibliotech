import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const projectSchema = z.object({
  title: z.string().min(2),
  language: z.string().default("typescript"),
  code: z.string().min(1),
  aiNotes: z.string().optional()
});

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const projects = await prisma.codingProject.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" }
  });

  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = projectSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid project payload" }, { status: 400 });
  }

  const project = await prisma.codingProject.create({
    data: {
      userId: session.user.id,
      ...parsed.data
    }
  });

  await prisma.activity.create({
    data: {
      userId: session.user.id,
      type: "PROJECT",
      label: `Сохранен кодинг-проект: ${project.title}`,
      metadata: { projectId: project.id }
    }
  });

  return NextResponse.json({ project }, { status: 201 });
}
