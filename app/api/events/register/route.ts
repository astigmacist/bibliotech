import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const registrationSchema = z.object({
  eventId: z.string()
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = registrationSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid event registration" }, { status: 400 });
  }

  const registration = await prisma.eventRegistration.upsert({
    where: {
      userId_eventId: {
        userId: session.user.id,
        eventId: parsed.data.eventId
      }
    },
    update: {},
    create: {
      userId: session.user.id,
      eventId: parsed.data.eventId
    }
  });

  await prisma.activity.create({
    data: {
      userId: session.user.id,
      type: "EVENT",
      label: "Регистрация на событие",
      metadata: { eventId: parsed.data.eventId }
    }
  });

  return NextResponse.json({ registration }, { status: 201 });
}
