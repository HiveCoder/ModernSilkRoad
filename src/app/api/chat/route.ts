import { NextResponse } from "next/server";
import { z } from "zod";
import { messages } from "@/lib/data";
import { prisma } from "@/lib/prisma";

const createMessageSchema = z.object({
  tradeId: z.string().min(1),
  senderId: z.string().min(1),
  body: z.string().min(1).max(1000),
  imageUrl: z.string().url().optional()
});

export async function GET(request: Request) {
  const url = new URL(request.url);
  const tradeId = url.searchParams.get("tradeId");
  const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit") ?? "50")));

  if (!tradeId) {
    return NextResponse.json({ error: "tradeId query param is required" }, { status: 400 });
  }

  try {
    const dbMessages = await prisma.chatMessage.findMany({
      where: { tradeId },
      orderBy: { createdAt: "asc" },
      take: limit,
      select: {
        id: true,
        tradeId: true,
        senderId: true,
        body: true,
        imageUrl: true,
        createdAt: true
      }
    });

    return NextResponse.json({
      data: dbMessages.map((message) => ({
        id: message.id,
        tradeId: message.tradeId,
        senderId: message.senderId,
        body: message.body,
        imageUrl: message.imageUrl ?? undefined,
        sentAt: message.createdAt.toISOString()
      }))
    });
  } catch {
    // Fall back to sample data if DB is not provisioned yet.
  }

  return NextResponse.json({
    data: messages.filter((message) => message.tradeId === tradeId)
  });
}

export async function POST(request: Request) {
  const payload = await request.json();
  const parsed = createMessageSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  try {
    const created = await prisma.chatMessage.create({
      data: {
        tradeId: parsed.data.tradeId,
        senderId: parsed.data.senderId,
        body: parsed.data.body,
        imageUrl: parsed.data.imageUrl
      }
    });

    return NextResponse.json(
      {
        data: {
          id: created.id,
          tradeId: created.tradeId,
          senderId: created.senderId,
          body: created.body,
          imageUrl: created.imageUrl ?? undefined,
          sentAt: created.createdAt.toISOString()
        }
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        data: {
          id: `m${Date.now()}`,
          sentAt: new Date().toISOString(),
          ...parsed.data
        },
        fallback: true
      },
      { status: 201 }
    );
  }
}