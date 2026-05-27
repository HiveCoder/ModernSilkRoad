import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const readReceiptSchema = z.object({
  messageId: z.string().min(1),
  readerId: z.string().min(1)
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = readReceiptSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  try {
    const receipt = await prisma.messageReadReceipt.upsert({
      where: {
        messageId_readerId: {
          messageId: parsed.data.messageId,
          readerId: parsed.data.readerId
        }
      },
      update: {
        readAt: new Date()
      },
      create: {
        messageId: parsed.data.messageId,
        readerId: parsed.data.readerId
      }
    });

    return NextResponse.json({
      data: {
        messageId: receipt.messageId,
        readerId: receipt.readerId,
        readAt: receipt.readAt.toISOString()
      }
    });
  } catch {
    return NextResponse.json(
      {
        data: {
          messageId: parsed.data.messageId,
          readerId: parsed.data.readerId,
          readAt: new Date().toISOString()
        },
        fallback: true
      },
      { status: 201 }
    );
  }
}