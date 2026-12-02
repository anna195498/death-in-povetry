import { EnrichedPhone } from "./mock-data";
import { formatKZT } from "./utils";

export interface AIResponse {
  text: string;
  recommendedIds: string[];
}

export function askPhoneAI(
  query: string,
  phones: EnrichedPhone[]
): AIResponse {
  const q = query.toLowerCase().trim();

  let maxBudget: number | null = null;
  const kMatch = q.match(/(\d{2,3})\s*(к|k|тыс)/i);
  const fullMatch = q.match(/(\d{3}\s?\d{3})/);

  if (kMatch) {
    maxBudget = parseInt(kMatch[1], 10) * 1000;
  } else if (fullMatch) {
    maxBudget = parseInt(fullMatch[1].replace(/\s/g, ""), 10);
  }

  const wantCamera = /(камер|фото|сним|видео|селфи)/i.test(q);
  const wantGaming = /(игр|мощн|fps|pubg|genshin|процессор)/i.test(q);
  const wantBattery = /(батар|автоном|заряд|долго держ)/i.test(q);
  const wantCompact = /(компакт|маленьк|удобн)/i.test(q);

  const brandMap: Record<string, EnrichedPhone["brand"]> = {
    apple: "Apple",
    айфон: "Apple",
    iphone: "Apple",
    samsung: "Samsung",
    самсунг: "Samsung",
    xiaomi: "Xiaomi",
    сяоми: "Xiaomi",
    pixel: "Google",
    пиксель: "Google",
    poco: "POCO",
    поко: "POCO",
    nothing: "Nothing",
  };

  let targetBrand: EnrichedPhone["brand"] | null = null;
  for (const [key, val] of Object.entries(brandMap)) {
    if (q.includes(key)) {
      targetBrand = val;
      break;
    }
  }

  let filtered = [...phones];

  if (maxBudget) {
    filtered = filtered.filter((p) => p.bestPrice <= maxBudget!);
  }
  if (targetBrand) {
    filtered = filtered.filter((p) => p.brand === targetBrand);
  }
  if (wantCamera) {
    const cam = filtered.filter((p) => p.tags.includes("camera"));
    if (cam.length > 0) filtered = cam;
  }
  if (wantGaming) {
    const gam = filtered.filter((p) => p.tags.includes("gaming"));
    if (gam.length > 0) filtered = gam;
  }
  if (wantBattery) {
    const bat = filtered.filter((p) => p.tags.includes("battery"));
    if (bat.length > 0) filtered = bat;
  }
  if (wantCompact) {
    const cmp = filtered.filter((p) => p.tags.includes("compact"));
    if (cmp.length > 0) filtered = cmp;
  }

  filtered.sort((a, b) => b.savingsPercent - a.savingsPercent);
  const top = filtered.slice(0, 3);

  if (top.length === 0) {
    return {
      text: `По запросу в Алматы ничего не нашлось${
        maxBudget ? ` в бюджете до ${formatKZT(maxBudget)}` : ""
      }. Попробуйте увеличить бюджет или убрать жесткие ограничения по бренду.`,
      recommendedIds: [],
    };
  }

  const reasons: string[] = [];
  if (maxBudget) reasons.push(`до ${formatKZT(maxBudget)}`);
  if (wantCamera) reasons.push("с упором на камеру");
  if (wantGaming) reasons.push("для игр и мощности");
  if (wantBattery) reasons.push("с хорошей автономностью");
  if (wantCompact) reasons.push("компактного формата");
  if (targetBrand) reasons.push(`бренда ${targetBrand}`);

  const summary =
    reasons.length > 0
      ? `Подобрал топ-${top.length} в Алматы (${reasons.join(", ")}):`
      : `Вот ${top.length} самых выгодных предложений по рынку Алматы прямо сейчас:`;

  const lines = top.map(
    (p, idx) =>
      `${idx + 1}. **${p.model} (${p.storage} ГБ)** — ${formatKZT(
        p.bestPrice
      )} в ${p.bestStore} (экономия ${p.savingsPercent}% от средней цены).`
  );

  return {
    text: `${summary}\n\n${lines.join("\n")}`,
    recommendedIds: top.map((p) => p.id),
  };
}
