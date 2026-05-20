import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const eventSchema = z.object({
  title: z.string().min(2),
  type: z.string().min(2),
  description: z.string().min(10),
  startsAt: z.string().datetime(),
  location: z.string().min(2),
  capacity: z.number().int().positive().default(30)
});

export async function GET() {
  const events = await prisma.event.findMany({
    include: { registrations: true },
    orderBy: { startsAt: "asc" }
  });

  return NextResponse.json({ events });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (session?.user.role !== "ADMIN" && session?.user.role !== "TEACHER") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const parsed = eventSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid event payload" }, { status: 400 });
  }

  const event = await prisma.event.create({
    data: {
      ...parsed.data,
      startsAt: new Date(parsed.data.startsAt)
    }
  });

  return NextResponse.json({ event }, { status: 201 });
}
