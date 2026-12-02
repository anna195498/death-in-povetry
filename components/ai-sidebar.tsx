"use client";

import { useState } from "react";
import { Bot, Send, Sparkles, RotateCcw } from "lucide-react";
import { EnrichedPhone } from "@/lib/mock-data";
import { askPhoneAI } from "@/lib/ai";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

interface Message {
  role: "user" | "ai";
  text: string;
}

interface AISidebarProps {
  phones: EnrichedPhone[];
  onHighlightIds: (ids: string[]) => void;
}

const PRESETS = [
  "Телефон до 300к для камеры",
  "Игровой смартфон до 250к",
  "Выгодный iPhone в Алматы",
];

export function AISidebar({ phones, onHighlightIds }: AISidebarProps) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: "Привет! Я ИИ-аналитик цен по Алматы (Kaspi, Technodom, Mechta). Напишите бюджет и задачу — например: «телефон до 300к для камеры».",
    },
  ]);

  const handleSend = (customQuery?: string) => {
    const query = (customQuery ?? input).trim();
    if (!query) return;

    const reply = askPhoneAI(query, phones);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: query },
      { role: "ai", text: reply.text },
    ]);
    onHighlightIds(reply.recommendedIds);
    if (!customQuery) setInput("");
  };

  const handleReset = () => {
    onHighlightIds([]);
    setMessages([
      {
        role: "ai",
        text: "Подсветка сброшена. Какой смартфон подберем дальше?",
      },
    ]);
  };

  return (
    <Card className="flex flex-col h-[calc(100vh-6.5rem)] sticky top-20 p-4">
      <div className="flex items-center justify-between pb-3 border-b">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold flex items-center gap-1">
              ИИ-помощник <Sparkles className="w-3.5 h-3.5 text-primary" />
            </h2>
            <p className="text-[11px] text-muted-foreground">
              Анализ выгоды в реальном времени
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleReset}
          title="Сбросить рекомендации ИИ"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto py-3 space-y-3 pr-1">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`text-xs leading-relaxed rounded-lg p-3 whitespace-pre-line ${
              m.role === "user"
                ? "bg-primary text-primary-foreground ml-6"
                : "bg-slate-100 text-slate-800 mr-4"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      <div className="pb-2 flex flex-wrap gap-1.5">
        {PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => handleSend(preset)}
            className="text-[11px] bg-slate-100 hover:bg-slate-200 text-slate-700 px-2 py-1 rounded-md transition-colors text-left"
          >
            {preset}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex gap-2 pt-2 border-t"
      >
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Телефон до 300к для камеры..."
          className="text-xs"
        />
        <Button type="submit" size="icon">
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </Card>
  );
}
