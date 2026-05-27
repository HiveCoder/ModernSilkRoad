"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { messages, users } from "@/lib/data";
import { formatRelativeTime } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ChatMessage } from "@/types";
import { getSocket } from "@/lib/socket";

type ReadReceipt = {
  messageId: string;
  readerId: string;
  readAt: string;
};

export function ChatWindow() {
  const alice = users[0];
  const bob = users[1];
  const tradeId = "o1";

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(messages);
  const [draft, setDraft] = useState("");
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const [readReceipts, setReadReceipts] = useState<ReadReceipt[]>([]);

  const typingLabel = useMemo(() => {
    if (typingUsers.length === 0) return "";
    if (typingUsers.includes(bob.id)) return `${bob.name} is typing...`;
    return "Someone is typing...";
  }, [bob.id, bob.name, typingUsers]);

  useEffect(() => {
    let mounted = true;

    void (async () => {
      try {
        const response = await fetch(`/api/chat?tradeId=${encodeURIComponent(tradeId)}&limit=100`);
        if (!response.ok) return;

        const payload = (await response.json()) as { data?: ChatMessage[] };
        if (mounted && payload.data) {
          setChatMessages(payload.data);
        }
      } catch {
        // Keep initial sample messages when API is unreachable.
      }
    })();

    const socket = getSocket();
    if (!socket.connected) {
      socket.connect();
    }

    socket.emit("join_trade_room", { tradeId, userId: alice.id });

    const onChatMessage = (message: ChatMessage) => {
      if (message.tradeId !== tradeId) return;
      setChatMessages((previous) => [...previous, message]);

      if (message.senderId !== alice.id) {
        socket.emit("message_read", {
          tradeId,
          messageId: message.id,
          readerId: alice.id
        });
      }
    };

    const onTypingStart = (payload: { userId: string }) => {
      setTypingUsers((previous) => (previous.includes(payload.userId) ? previous : [...previous, payload.userId]));
    };

    const onTypingStop = (payload: { userId: string }) => {
      setTypingUsers((previous) => previous.filter((userId) => userId !== payload.userId));
    };

    const onMessageRead = (payload: ReadReceipt) => {
      setReadReceipts((previous) => {
        const exists = previous.some(
          (receipt) => receipt.messageId === payload.messageId && receipt.readerId === payload.readerId
        );
        if (exists) return previous;
        return [...previous, payload];
      });
    };

    socket.on("chat_message", onChatMessage);
    socket.on("typing_start", onTypingStart);
    socket.on("typing_stop", onTypingStop);
    socket.on("message_read", onMessageRead);

    return () => {
      mounted = false;
      socket.emit("leave_trade_room", { tradeId, userId: alice.id });
      socket.off("chat_message", onChatMessage);
      socket.off("typing_start", onTypingStart);
      socket.off("typing_stop", onTypingStop);
      socket.off("message_read", onMessageRead);
    };
  }, [alice.id, tradeId]);

  async function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = draft.trim();
    if (!body) return;

    const socket = getSocket();
    socket.emit("chat_message", {
      tradeId,
      senderId: alice.id,
      body
    });
    socket.emit("typing_stop", { tradeId, userId: alice.id });
    setDraft("");
  }

  function handleTyping(nextValue: string) {
    setDraft(nextValue);
    const socket = getSocket();

    if (nextValue.trim().length > 0) {
      socket.emit("typing_start", { tradeId, userId: alice.id });
    } else {
      socket.emit("typing_stop", { tradeId, userId: alice.id });
    }
  }

  function getReadStatus(message: ChatMessage) {
    if (message.senderId !== alice.id) return "";

    const receipt = readReceipts.find((entry) => entry.messageId === message.id && entry.readerId === bob.id);
    return receipt ? "Read" : "Sent";
  }

  return (
    <section className="grid min-h-[680px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[320px_1fr]">
      <aside className="border-b border-slate-200 bg-slate-50/80 p-4 lg:border-b-0 lg:border-r">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Chats</p>
            <h3 className="mt-1 text-lg font-bold text-slate-900">Messages</h3>
          </div>
          <Link href="/marketplace" className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm">
            New
          </Link>
        </div>

        <div className="space-y-2">
          <button className="flex w-full items-center gap-3 rounded-2xl border border-brand-100 bg-white p-3 text-left shadow-sm">
            <Image src={alice.avatar} alt={alice.name} width={44} height={44} className="rounded-full" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-semibold text-slate-900">Alice Nguyen</p>
                <span className="text-[10px] text-slate-500">2m</span>
              </div>
              <p className="truncate text-xs text-slate-500">Hey Bob, I can include extra skates and grip tape.</p>
            </div>
          </button>

          <button className="flex w-full items-center gap-3 rounded-2xl p-3 text-left transition hover:bg-white">
            <Image src={users[2].avatar} alt={users[2].name} width={44} height={44} className="rounded-full" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-semibold text-slate-900">Maya Stone</p>
                <span className="text-[10px] text-slate-500">1d</span>
              </div>
              <p className="truncate text-xs text-slate-500">Can you meet at the coffee shop?</p>
            </div>
          </button>
        </div>
      </aside>

      <div className="flex flex-col">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Image src={bob.avatar} alt={bob.name} width={40} height={40} className="rounded-full" />
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">{bob.name}</p>
              <p className="text-xs text-slate-500">Active now • last seen 2h ago</p>
            </div>
          </div>
          <Link href="/trade?target=l2">
            <Button variant="secondary" size="sm">
              Open Trade Details
            </Button>
          </Link>
        </header>

        <div className="flex-1 space-y-4 bg-[linear-gradient(180deg,#f8fbff_0%,#f5f7fb_100%)] p-4">
          {chatMessages.map((message) => {
            const isMine = message.senderId === alice.id;
            const sender = isMine ? alice : bob;
            return (
              <div key={message.id} className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
                <div className={`flex max-w-[80%] items-end gap-2 ${isMine ? "flex-row-reverse" : "flex-row"}`}>
                  {!isMine ? (
                    <Image src={sender.avatar} alt={sender.name} width={30} height={30} className="rounded-full" />
                  ) : null}
                  <div
                    className={`rounded-[22px] px-4 py-3 text-sm shadow-sm ${
                      isMine ? "bg-[#0084ff] text-white" : "border border-slate-200 bg-white text-slate-800"
                    }`}
                  >
                    <p className="leading-relaxed">{message.body}</p>
                    <p className={`mt-1 text-[10px] ${isMine ? "text-blue-100" : "text-slate-400"}`}>
                      {formatRelativeTime(message.sentAt)}
                    </p>
                    {isMine ? <p className="text-[10px] text-blue-100/90">{getReadStatus(message)}</p> : null}
                  </div>
                </div>
              </div>
            );
          })}
          {typingLabel ? <p className="text-xs text-slate-500">{typingLabel}</p> : null}
        </div>

        <form className="border-t border-slate-200 bg-white p-3" onSubmit={handleSend}>
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-2">
            <Input
              placeholder="Type a message"
              value={draft}
              onChange={(event) => handleTyping(event.target.value)}
              className="border-0 bg-transparent focus-visible:ring-0"
            />
            <Button size="md" type="submit" className="rounded-full px-5">
              Send
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}