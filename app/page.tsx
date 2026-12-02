"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, MapPin, ArrowUpDown } from "lucide-react";
import { getEnrichedPhones } from "@/lib/mock-data";
import { PhoneCard } from "@/components/phone-card";
import { AISidebar } from "@/components/ai-sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const BRANDS = ["Все", "Apple", "Samsung", "Xiaomi", "Google", "POCO", "Nothing"];
const STORAGES = [0, 128, 256, 512];

export default function HomePage() {
  const allPhones = useMemo(() => getEnrichedPhones(), []);

  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("Все");
  const [maxPrice, setMaxPrice] = useState<number>(800000);
  const [storage, setStorage] = useState<number>(0);
  const [sortBy, setSortBy] = useState<"benefit" | "price_asc" | "price_desc">(
    "benefit"
  );
  const [aiHighlightedIds, setAiHighlightedIds] = useState<string[]>([]);

  const filteredPhones = useMemo(() => {
    return allPhones
      .filter((p) => {
        if (search && !p.model.toLowerCase().includes(search.toLowerCase())) {
          return false;
        }
        if (brand !== "Все" && p.brand !== brand) return false;
        if (p.bestPrice > maxPrice) return false;
        if (storage !== 0 && p.storage !== storage) return false;
        return true;
      })
      .sort((a, b) => {
        const aAi = aiHighlightedIds.includes(a.id) ? 1 : 0;
        const bAi = aiHighlightedIds.includes(b.id) ? 1 : 0;
        if (aAi !== bAi) return bAi - aAi;

        if (sortBy === "benefit") return b.savingsPercent - a.savingsPercent;
        if (sortBy === "price_asc") return a.bestPrice - b.bestPrice;
        return b.bestPrice - a.bestPrice;
      });
  }, [allPhones, search, brand, maxPrice, storage, sortBy, aiHighlightedIds]);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 border-b bg-white/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-primary text-white font-bold flex items-center justify-center">
              Q
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight">
                QazPrice<span className="text-primary">.ai</span>
              </span>
              <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <MapPin className="w-3 h-3 text-primary" />
                Алматы • Kaspi, Technodom, Mechta
              </div>
            </div>
          </div>

          <div className="relative w-full max-w-md hidden sm:block">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск модели (например, iPhone 15, S24, Pixel)..."
              className="pl-9"
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 py-6 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-5">
            <div className="relative sm:hidden">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Поиск модели..."
                className="pl-9"
              />
            </div>

            <div className="bg-white p-4 rounded-xl border shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-sm font-medium">
                  <SlidersHorizontal className="w-4 h-4 text-primary" />
                  Фильтры
                </div>

                <div className="flex items-center gap-1.5">
                  <ArrowUpDown className="w-3.5 h-3.5 text-muted-foreground" />
                  <select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(
                        e.target.value as "benefit" | "price_asc" | "price_desc"
                      )
                    }
                    className="text-xs border rounded-md px-2.5 py-1.5 bg-background"
                  >
                    <option value="benefit">По выгоде (% экономии)</option>
                    <option value="price_asc">Сначала дешевле</option>
                    <option value="price_desc">Сначала дороже</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {BRANDS.map((b) => (
                  <Button
                    key={b}
                    size="sm"
                    variant={brand === b ? "default" : "outline"}
                    onClick={() => setBrand(b)}
                  >
                    {b}
                  </Button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-muted-foreground">Макс. цена:</span>
                    <span className="font-semibold">
                      до{" "}
                      {maxPrice
                        .toString()
                        .replace(/\B(?=(\d{3})+(?!\d))/g, " ")}{" "}
                      ₸
                    </span>
                  </div>
                  <input
                    type="range"
                    min={100000}
                    max={800000}
                    step={20000}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                </div>

                <div>
                  <div className="text-xs text-muted-foreground mb-1.5">
                    Встроенная память:
                  </div>
                  <div className="flex gap-1.5">
                    {STORAGES.map((st) => (
                      <Button
                        key={st}
                        size="sm"
                        variant={storage === st ? "default" : "outline"}
                        onClick={() => setStorage(st)}
                        className="flex-1"
                      >
                        {st === 0 ? "Любая" : `${st} ГБ`}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Найдено моделей: {filteredPhones.length}</span>
              {aiHighlightedIds.length > 0 && (
                <button
                  onClick={() => setAiHighlightedIds([])}
                  className="text-primary hover:underline"
                >
                  Сбросить подборку ИИ ({aiHighlightedIds.length})
                </button>
              )}
            </div>

            {filteredPhones.length === 0 ? (
              <div className="bg-white rounded-xl border p-10 text-center text-sm text-muted-foreground">
                По выбранным фильтрам смартфонов не найдено. Попробуйте
                увеличить бюджет или сбросить фильтры.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredPhones.map((phone) => (
                  <PhoneCard
                    key={phone.id}
                    phone={phone}
                    highlighted={aiHighlightedIds.includes(phone.id)}
                  />
                ))}
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <AISidebar
              phones={allPhones}
              onHighlightIds={(ids) => setAiHighlightedIds(ids)}
            />
          </aside>
        </div>
      </main>
    </div>
  );
}
