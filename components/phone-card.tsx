import { Smartphone, Store, Sparkles, TrendingDown } from "lucide-react";
import { EnrichedPhone } from "@/lib/mock-data";
import { formatKZT, cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PhoneCardProps {
  phone: EnrichedPhone;
  highlighted?: boolean;
}

export function PhoneCard({ phone, highlighted }: PhoneCardProps) {
  const verdictVariant =
    phone.verdict.type === "good"
      ? "success"
      : phone.verdict.type === "neutral"
      ? "warning"
      : "danger";

  return (
    <Card
      className={cn(
        "flex flex-col justify-between p-4 transition-all hover:shadow-md",
        highlighted && "ring-2 ring-primary bg-primary/[0.02]"
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <Badge variant="secondary">{phone.brand}</Badge>
          <Badge variant={verdictVariant} className="gap-1">
            <Sparkles className="w-3 h-3" />
            {phone.verdict.label}
          </Badge>
        </div>

        <div className="relative h-36 w-full rounded-lg bg-slate-100 border border-slate-200/70 flex flex-col items-center justify-center mb-3 text-slate-400">
          <Smartphone className="w-12 h-12 stroke-[1.5] mb-1 text-slate-400" />
          <span className="text-[11px] font-medium text-slate-500">
            {phone.model} • {phone.storage} ГБ
          </span>
          {highlighted && (
            <span className="absolute top-2 left-2 rounded bg-primary px-1.5 py-0.5 text-[10px] font-medium text-white">
              Выбор ИИ
            </span>
          )}
        </div>

        <h3 className="font-semibold text-base leading-snug">
          {phone.model}{" "}
          <span className="text-muted-foreground font-normal text-sm">
            {phone.storage} ГБ
          </span>
        </h3>
        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
          {phone.specs}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t space-y-2">
        <div className="flex items-baseline justify-between">
          <div>
            <div className="text-xs text-muted-foreground">Лучшая цена</div>
            <div className="text-xl font-bold tracking-tight text-slate-900">
              {formatKZT(phone.bestPrice)}
            </div>
          </div>
          <div className="text-right">
            <div className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
              <TrendingDown className="w-3 h-3" />−{phone.savingsPercent}%
            </div>
            <div className="text-[11px] text-muted-foreground line-through mt-0.5">
              {formatKZT(phone.avgPrice)}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs bg-slate-50 rounded-md px-2.5 py-1.5">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <Store className="w-3.5 h-3.5 text-primary" />
            {phone.bestStore}
          </span>
          <span className="text-muted-foreground">Алматы • В наличии</span>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {phone.offers.map((offer) => (
            <span
              key={offer.store}
              className={cn(
                "text-[11px] px-1.5 py-0.5 rounded border",
                offer.store === phone.bestStore
                  ? "border-primary/30 bg-primary/5 font-medium text-primary"
                  : "border-transparent text-muted-foreground"
              )}
            >
              {offer.store}: {formatKZT(offer.price)}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}
