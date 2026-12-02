import re
from flask import Flask, render_template_string, request

app = Flask(__name__)

RAW_PHONES = [
    {
        "id": "1",
        "model": "iPhone 15 Pro",
        "brand": "Apple",
        "storage": 256,
        "tags": ["camera", "compact", "flagship"],
        "specs": '6.1" OLED 120Hz • A17 Pro • Камера 48 МП',
        "offers": [
            {"store": "Kaspi.kz", "price": 549990},
            {"store": "Technodom", "price": 619990},
            {"store": "Mechta", "price": 609990},
        ],
    },
    {
        "id": "2",
        "model": "Samsung Galaxy S24 Ultra",
        "brand": "Samsung",
        "storage": 256,
        "tags": ["camera", "gaming", "flagship"],
        "specs": '6.8" AMOLED • Snapdragon 8 Gen 3 • S-Pen',
        "offers": [
            {"store": "Kaspi.kz", "price": 519990},
            {"store": "Technodom", "price": 599990},
            {"store": "Mechta", "price": 589990},
        ],
    },
    {
        "id": "3",
        "model": "Xiaomi 14T",
        "brand": "Xiaomi",
        "storage": 256,
        "tags": ["camera", "gaming"],
        "specs": '6.67" 144Hz • Leica оптика • Dimensity 8300U',
        "offers": [
            {"store": "Kaspi.kz", "price": 249990},
            {"store": "Technodom", "price": 289990},
            {"store": "Mechta", "price": 284990},
        ],
    },
    {
        "id": "4",
        "model": "Google Pixel 8a",
        "brand": "Google",
        "storage": 128,
        "tags": ["camera", "compact"],
        "specs": '6.1" OLED 120Hz • Tensor G3 • Лучшая камера до 250к',
        "offers": [
            {"store": "Kaspi.kz", "price": 215000},
            {"store": "Technodom", "price": 259990},
            {"store": "Mechta", "price": 249990},
        ],
    },
    {
        "id": "5",
        "model": "POCO F6 Pro",
        "brand": "POCO",
        "storage": 512,
        "tags": ["gaming", "battery"],
        "specs": '6.67" WQHD+ • Snapdragon 8 Gen 2 • 120W зарядка',
        "offers": [
            {"store": "Kaspi.kz", "price": 239990},
            {"store": "Technodom", "price": 279990},
            {"store": "Mechta", "price": 269990},
        ],
    },
    {
        "id": "6",
        "model": "iPhone 13",
        "brand": "Apple",
        "storage": 128,
        "tags": ["camera", "compact"],
        "specs": '6.1" Super Retina • A15 Bionic • Классика',
        "offers": [
            {"store": "Kaspi.kz", "price": 279990},
            {"store": "Technodom", "price": 299990},
            {"store": "Mechta", "price": 294990},
        ],
    },
    {
        "id": "7",
        "model": "Samsung Galaxy A55",
        "brand": "Samsung",
        "storage": 256,
        "tags": ["battery", "camera"],
        "specs": '6.6" Super AMOLED • IP67 • Металлическая рамка',
        "offers": [
            {"store": "Kaspi.kz", "price": 179990},
            {"store": "Technodom", "price": 219990},
            {"store": "Mechta", "price": 214990},
        ],
    },
    {
        "id": "8",
        "model": "Nothing Phone (2a)",
        "brand": "Nothing",
        "storage": 256,
        "tags": ["battery", "compact"],
        "specs": '6.7" AMOLED • Glyph подсветка • 5000 мАч',
        "offers": [
            {"store": "Kaspi.kz", "price": 164990},
            {"store": "Technodom", "price": 189990},
            {"store": "Mechta", "price": 184990},
        ],
    },
    {
        "id": "9",
        "model": "iPhone 16 Pro Max",
        "brand": "Apple",
        "storage": 256,
        "tags": ["camera", "battery", "flagship"],
        "specs": '6.9" OLED • A18 Pro • Camera Control',
        "offers": [
            {"store": "Kaspi.kz", "price": 689990},
            {"store": "Technodom", "price": 749990},
            {"store": "Mechta", "price": 749990},
        ],
    },
    {
        "id": "10",
        "model": "Xiaomi Redmi Note 13 Pro+",
        "brand": "Xiaomi",
        "storage": 512,
        "tags": ["camera", "battery"],
        "specs": '6.67" 1.5K • Камера 200 МП • IP68 • 120W',
        "offers": [
            {"store": "Kaspi.kz", "price": 184990},
            {"store": "Technodom", "price": 219990},
            {"store": "Mechta", "price": 209990},
        ],
    },
    {
        "id": "11",
        "model": "Google Pixel 9",
        "brand": "Google",
        "storage": 128,
        "tags": ["camera", "compact", "flagship"],
        "specs": '6.3" Actua OLED • Tensor G4 • Gemini AI',
        "offers": [
            {"store": "Kaspi.kz", "price": 379990},
            {"store": "Technodom", "price": 429990},
            {"store": "Mechta", "price": 419990},
        ],
    },
    {
        "id": "12",
        "model": "Samsung Galaxy S23",
        "brand": "Samsung",
        "storage": 256,
        "tags": ["compact", "camera", "gaming"],
        "specs": '6.1" Dynamic AMOLED • Snapdragon 8 Gen 2',
        "offers": [
            {"store": "Kaspi.kz", "price": 289990},
            {"store": "Technodom", "price": 339990},
            {"store": "Mechta", "price": 329990},
        ],
    },
    {
        "id": "13",
        "model": "POCO X6 Pro",
        "brand": "POCO",
        "storage": 512,
        "tags": ["gaming"],
        "specs": '6.67" 120Hz • Dimensity 8300 Ultra • Топ за свои деньги',
        "offers": [
            {"store": "Kaspi.kz", "price": 159990},
            {"store": "Technodom", "price": 189990},
            {"store": "Mechta", "price": 184990},
        ],
    },
    {
        "id": "14",
        "model": "iPhone 15",
        "brand": "Apple",
        "storage": 128,
        "tags": ["camera", "compact"],
        "specs": '6.1" Dynamic Island • A16 Bionic • USB-C',
        "offers": [
            {"store": "Kaspi.kz", "price": 374990},
            {"store": "Technodom", "price": 419990},
            {"store": "Mechta", "price": 409990},
        ],
    },
    {
        "id": "15",
        "model": "Xiaomi 14",
        "brand": "Xiaomi",
        "storage": 512,
        "tags": ["compact", "camera", "flagship"],
        "specs": '6.36" LTPO OLED • Leica Summilux • 8 Gen 3',
        "offers": [
            {"store": "Kaspi.kz", "price": 369990},
            {"store": "Technodom", "price": 429990},
            {"store": "Mechta", "price": 419990},
        ],
    },
    {
        "id": "16",
        "model": "Samsung Galaxy S24 FE",
        "brand": "Samsung",
        "storage": 256,
        "tags": ["camera", "battery"],
        "specs": '6.7" AMOLED • Exynos 2400e • Galaxy AI',
        "offers": [
            {"store": "Kaspi.kz", "price": 299990},
            {"store": "Technodom", "price": 319990},
            {"store": "Mechta", "price": 314990},
        ],
    },
    {
        "id": "17",
        "model": "Nothing Phone (2)",
        "brand": "Nothing",
        "storage": 256,
        "tags": ["flagship", "gaming"],
        "specs": '6.7" LTPO OLED • Snapdragon 8+ Gen 1',
        "offers": [
            {"store": "Kaspi.kz", "price": 269990},
            {"store": "Technodom", "price": 299990},
            {"store": "Mechta", "price": 289990},
        ],
    },
    {
        "id": "18",
        "model": "iPhone 14",
        "brand": "Apple",
        "storage": 128,
        "tags": ["compact"],
        "specs": '6.1" OLED • A15 Bionic (5-core GPU)',
        "offers": [
            {"store": "Technodom", "price": 349990},
            {"store": "Mechta", "price": 344990},
            {"store": "Kaspi.kz", "price": 339990},
        ],
    },
    {
        "id": "19",
        "model": "Samsung Galaxy A35",
        "brand": "Samsung",
        "storage": 128,
        "tags": ["battery"],
        "specs": '6.6" 120Hz • 5000 мАч • Стеклянный корпус',
        "offers": [
            {"store": "Kaspi.kz", "price": 134990},
            {"store": "Technodom", "price": 159990},
            {"store": "Mechta", "price": 154990},
        ],
    },
    {
        "id": "20",
        "model": "Xiaomi Poco M6 Pro",
        "brand": "POCO",
        "storage": 256,
        "tags": ["battery"],
        "specs": '6.67" AMOLED 120Hz • OIS камера • 67W',
        "offers": [
            {"store": "Mechta", "price": 109990},
            {"store": "Technodom", "price": 112990},
            {"store": "Kaspi.kz", "price": 108990},
        ],
    },
]


def format_kzt(price):
    return f"{int(round(price)):,}".replace(",", " ") + " ₸"


def get_enriched_phones():
    result = []
    for p in RAW_PHONES:
        sorted_offers = sorted(p["offers"], key=lambda x: x["price"])
        best = sorted_offers[0]
        avg_price = sum(o["price"] for o in p["offers"]) / len(p["offers"])
        savings = round(((avg_price - best["price"]) / avg_price) * 100)
        if savings >= 8:
            verdict = {"label": f"Выгодно (−{savings}% от рынка)", "type": "good"}
        elif savings >= 4:
            verdict = {"label": f"Норм цена (−{savings}% от рынка)", "type": "neutral"}
        else:
            verdict = {"label": f"Переплата (разница {savings}%)", "type": "bad"}
        item = dict(p)
        item["best_price"] = best["price"]
        item["best_price_fmt"] = format_kzt(best["price"])
        item["best_store"] = best["store"]
        item["avg_price_fmt"] = format_kzt(avg_price)
        item["savings"] = savings
        item["verdict"] = verdict
        item["offers_fmt"] = [
            {
                "store": o["store"],
                "price_fmt": format_kzt(o["price"]),
                "is_best": o["store"] == best["store"],
            }
            for o in p["offers"]
        ]
        result.append(item)
    return result


def ask_phone_ai(query, phones):
    q = query.lower().strip()
    if not q:
        return (
            "Привет! Я ИИ-аналитик цен по Алматы (Kaspi, Technodom, Mechta). Напишите бюджет и задачу — например: «телефон до 300к для камеры».",
            [],
        )
    max_budget = None
    k_match = re.search(r"(\d{2,3})\s*(к|k|тыс)", q)
    full_match = re.search(r"(\d{3}\s?\d{3})", q)
    if k_match:
        max_budget = int(k_match.group(1)) * 1000
    elif full_match:
        max_budget = int(full_match.group(1).replace(" ", ""))
    want_camera = bool(re.search(r"(камер|фото|сним|видео|селфи)", q))
    want_gaming = bool(re.search(r"(игр|мощн|fps|pubg|genshin|процессор)", q))
    want_battery = bool(re.search(r"(батар|автоном|заряд|долго держ)", q))
    want_compact = bool(re.search(r"(компакт|маленьк|удобн)", q))
    brand_map = {
        "apple": "Apple",
        "айфон": "Apple",
        "iphone": "Apple",
        "samsung": "Samsung",
        "самсунг": "Samsung",
        "xiaomi": "Xiaomi",
        "сяоми": "Xiaomi",
        "pixel": "Google",
        "пиксель": "Google",
        "poco": "POCO",
        "поко": "POCO",
        "nothing": "Nothing",
    }
    target_brand = next((val for key, val in brand_map.items() if key in q), None)
    filtered = list(phones)
    if max_budget:
        filtered = [p for p in filtered if p["best_price"] <= max_budget]
    if target_brand:
        filtered = [p for p in filtered if p["brand"] == target_brand]
    if want_camera:
        cam = [p for p in filtered if "camera" in p["tags"]]
        if cam:
            filtered = cam
    if want_gaming:
        gam = [p for p in filtered if "gaming" in p["tags"]]
        if gam:
            filtered = gam
    if want_battery:
        bat = [p for p in filtered if "battery" in p["tags"]]
        if bat:
            filtered = bat
    if want_compact:
        cmp = [p for p in filtered if "compact" in p["tags"]]
        if cmp:
            filtered = cmp
    filtered.sort(key=lambda x: x["savings"], reverse=True)
    top = filtered[:3]
    if not top:
        b_txt = f" в бюджете до {format_kzt(max_budget)}" if max_budget else ""
        return (
            f"По запросу в Алматы ничего не нашлось{b_txt}. Попробуйте увеличить бюджет или убрать жесткие ограничения.",
            [],
        )
    reasons = []
    if max_budget:
        reasons.append(f"до {format_kzt(max_budget)}")
    if want_camera:
        reasons.append("с упором на камеру")
    if want_gaming:
        reasons.append("для игр и мощности")
    if want_battery:
        reasons.append("с хорошей автономностью")
    if want_compact:
        reasons.append("компактного формата")
    if target_brand:
        reasons.append(f"бренда {target_brand}")
    header = (
        f"Подобрал топ-{len(top)} в Алматы ({', '.join(reasons)}):"
        if reasons
        else f"Вот {len(top)} самых выгодных предложений по рынку Алматы:"
    )
    lines = [
        f"{i+1}. {p['model']} ({p['storage']} ГБ) — {p['best_price_fmt']} в {p['best_store']} (экономия {p['savings']}%)"
        for i, p in enumerate(top)
    ]
    return header + "\n\n" + "\n".join(lines), [p["id"] for p in top]


HTML_TEMPLATE = """<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>QazPrice AI — Выгодные цены на смартфоны в Алматы</title>
  <style>
    :root { --bg: #f8fafc; --card: #ffffff; --text: #0f172a; --muted: #64748b; --border: #e2e8f0; --primary: #2563eb; --primary-light: #eff6ff; --good-bg: #ecfdf5; --good-text: #047857; --warn-bg: #fffbeb; --warn-text: #b45309; --bad-bg: #fff1f2; --bad-text: #be123c; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: var(--bg); color: var(--text); line-height: 1.45; }
    header { background: #fff; border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 10; }
    .container { max-width: 1280px; margin: 0 auto; padding: 0 16px; }
    .header-inner { height: 64px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
    .logo { display: flex; align-items: center; gap: 10px; text-decoration: none; color: inherit; }
    .logo-badge { width: 36px; height: 36px; border-radius: 10px; background: var(--primary); color: #fff; font-weight: 800; display: flex; align-items: center; justify-content: center; font-size: 18px; }
    .logo-title { font-weight: 800; font-size: 18px; }
    .logo-title span { color: var(--primary); }
    .logo-sub { font-size: 11px; color: var(--muted); }
    .layout { display: grid; grid-template-columns: 1fr 360px; gap: 24px; padding: 24px 16px; max-width: 1280px; margin: 0 auto; }
    @media (max-width: 960px) { .layout { grid-template-columns: 1fr; } }
    .filters-box { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 16px; margin-bottom: 20px; }
    .filter-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 12px; }
    .filter-row:last-child { margin-bottom: 0; }
    input[type="text"], input[type="number"], select { padding: 8px 12px; border: 1px solid var(--border); border-radius: 8px; font-size: 14px; background: #fff; }
    input[type="text"] { flex: 1; min-width: 200px; }
    .btn { padding: 8px 14px; border-radius: 8px; border: 1px solid var(--border); background: #fff; font-size: 13px; font-weight: 600; cursor: pointer; text-decoration: none; color: var(--text); display: inline-block; }
    .btn:hover { background: #f1f5f9; }
    .btn-primary { background: var(--primary); color: #fff; border-color: var(--primary); }
    .btn-primary:hover { background: #1d4ed8; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 16px; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 16px; display: flex; flex-direction: column; justify-content: space-between; }
    .card.highlighted { border: 2px solid var(--primary); background: #f8faff; }
    .card-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 12px; }
    .badge { font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 6px; }
    .badge-brand { background: #f1f5f9; color: #334155; }
    .badge-good { background: var(--good-bg); color: var(--good-text); }
    .badge-neutral { background: var(--warn-bg); color: var(--warn-text); }
    .badge-bad { background: var(--bad-bg); color: var(--bad-text); }
    .placeholder-img { height: 120px; background: #f1f5f9; border-radius: 10px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: var(--muted); font-size: 12px; font-weight: 600; margin-bottom: 12px; position: relative; }
    .ai-tag { position: absolute; top: 8px; left: 8px; background: var(--primary); color: #fff; font-size: 10px; padding: 2px 6px; border-radius: 4px; }
    .model-title { font-size: 16px; font-weight: 700; margin-bottom: 4px; }
    .model-specs { font-size: 12px; color: var(--muted); margin-bottom: 14px; }
    .price-block { border-top: 1px solid var(--border); padding-top: 12px; }
    .price-main { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
    .best-price { font-size: 20px; font-weight: 800; }
    .avg-price { font-size: 12px; color: var(--muted); text-decoration: line-through; }
    .store-box { background: #f8fafc; padding: 6px 10px; border-radius: 8px; font-size: 12px; font-weight: 600; display: flex; justify-content: space-between; margin-bottom: 8px; }
    .offers-list { display: flex; flex-wrap: wrap; gap: 6px; }
    .offer-pill { font-size: 11px; padding: 2px 6px; border-radius: 5px; color: var(--muted); }
    .offer-pill.best { background: var(--primary-light); color: var(--primary); font-weight: 700; }
    .sidebar { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 16px; height: fit-content; position: sticky; top: 84px; }
    .ai-header { border-bottom: 1px solid var(--border); padding-bottom: 10px; margin-bottom: 12px; }
    .ai-header h2 { font-size: 15px; font-weight: 700; }
    .ai-header p { font-size: 11px; color: var(--muted); }
    .ai-msg { background: #f1f5f9; padding: 12px; border-radius: 10px; font-size: 13px; white-space: pre-line; margin-bottom: 12px; }
    .ai-user-msg { background: var(--primary); color: #fff; padding: 8px 12px; border-radius: 10px; font-size: 13px; margin-bottom: 8px; }
    .presets { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
    .preset-link { font-size: 11px; background: #f1f5f9; padding: 4px 8px; border-radius: 6px; text-decoration: none; color: var(--text); }
    .preset-link:hover { background: #e2e8f0; }
    .ai-form { display: flex; gap: 6px; }
  </style>
</head>
<body>
<header>
  <div class="container header-inner">
    <a href="/" class="logo">
      <div class="logo-badge">Q</div>
      <div>
        <div class="logo-title">QazPrice<span>.ai</span></div>
        <div class="logo-sub">Алматы • Kaspi.kz, Technodom, Mechta (Pure Python + HTML)</div>
      </div>
    </a>
    <a href="/" class="btn">Сбросить всё</a>
  </div>
</header>
<div class="layout">
  <main>
    <form method="GET" action="/" class="filters-box">
      <input type="hidden" name="ai_q" value="{{ ai_q }}" />
      <div class="filter-row">
        <input type="text" name="q" value="{{ q }}" placeholder="Поиск модели (iPhone 15, S24, Pixel)..." />
        <select name="brand">
          <option value="Все" {% if brand == 'Все' %}selected{% endif %}>Все бренды</option>
          {% for b in brands %}
            <option value="{{ b }}" {% if brand == b %}selected{% endif %}>{{ b }}</option>
          {% endfor %}
        </select>
        <select name="storage">
          <option value="0" {% if storage == 0 %}selected{% endif %}>Любая память</option>
          <option value="128" {% if storage == 128 %}selected{% endif %}>128 ГБ</option>
          <option value="256" {% if storage == 256 %}selected{% endif %}>256 ГБ</option>
          <option value="512" {% if storage == 512 %}selected{% endif %}>512 ГБ</option>
        </select>
      </div>
      <div class="filter-row">
        <label style="font-size:13px; color:var(--muted);">Макс. цена (₸):</label>
        <input type="number" name="max_price" value="{{ max_price }}" step="10000" min="50000" max="1000000" style="width:130px;" />
        <select name="sort">
          <option value="benefit" {% if sort == 'benefit' %}selected{% endif %}>Сначала выгодные (% экономии)</option>
          <option value="price_asc" {% if sort == 'price_asc' %}selected{% endif %}>Сначала дешевле</option>
          <option value="price_desc" {% if sort == 'price_desc' %}selected{% endif %}>Сначала дороже</option>
        </select>
        <button type="submit" class="btn btn-primary">Применить фильтры</button>
      </div>
    </form>
    <div style="font-size:13px; color:var(--muted); margin-bottom:12px;">
      Найдено моделей в Алматы: <strong>{{ phones|length }}</strong>
    </div>
    {% if not phones %}
      <div class="filters-box" style="text-align:center; padding:40px; color:var(--muted);">
        Ничего не найдено. Попробуйте увеличить максимальную цену или сбросить фильтры.
      </div>
    {% else %}
      <div class="grid">
        {% for p in phones %}
          <div class="card {% if p.id in ai_ids %}highlighted{% endif %}">
            <div>
              <div class="card-top">
                <span class="badge badge-brand">{{ p.brand }}</span>
                <span class="badge badge-{{ p.verdict.type }}">{{ p.verdict.label }}</span>
              </div>
              <div class="placeholder-img">
                {% if p.id in ai_ids %}<span class="ai-tag">Выбор ИИ</span>{% endif %}
                <span>📱 {{ p.model }}</span>
                <span style="font-weight:400; margin-top:4px;">{{ p.storage }} ГБ</span>
              </div>
              <div class="model-title">{{ p.model }} <span style="font-weight:400; color:var(--muted); font-size:14px;">{{ p.storage }} ГБ</span></div>
              <div class="model-specs">{{ p.specs }}</div>
            </div>
            <div class="price-block">
              <div class="price-main">
                <div>
                  <div style="font-size:11px; color:var(--muted);">Лучшая цена</div>
                  <div class="best-price">{{ p.best_price_fmt }}</div>
                </div>
                <div style="text-align:right;">
                  <div style="font-size:12px; font-weight:700; color:var(--good-text);">−{{ p.savings }}%</div>
                  <div class="avg-price">{{ p.avg_price_fmt }}</div>
                </div>
              </div>
              <div class="store-box">
                <span style="color:var(--primary);">🏪 {{ p.best_store }}</span>
                <span style="color:var(--muted); font-weight:400;">Алматы • В наличии</span>
              </div>
              <div class="offers-list">
                {% for o in p.offers_fmt %}
                  <span class="offer-pill {% if o.is_best %}best{% endif %}">{{ o.store }}: {{ o.price_fmt }}</span>
                {% endfor %}
              </div>
            </div>
          </div>
        {% endfor %}
      </div>
    {% endif %}
  </main>
  <aside class="sidebar">
    <div class="ai-header">
      <h2>🤖 ИИ-помощник по ценам</h2>
      <p>Анализ рынка Алматы на Python</p>
    </div>
    {% if ai_q %}<div class="ai-user-msg">{{ ai_q }}</div>{% endif %}
    <div class="ai-msg">{{ ai_reply }}</div>
    <div class="presets">
      <a class="preset-link" href="/?ai_q=Телефон+до+300к+для+камеры">Телефон до 300к для камеры</a>
      <a class="preset-link" href="/?ai_q=Игровой+смартфон+до+250к">Игровой до 250к</a>
      <a class="preset-link" href="/?ai_q=Выгодный+iPhone">Выгодный iPhone</a>
    </div>
    <form method="GET" action="/" class="ai-form">
      <input type="hidden" name="q" value="{{ q }}" />
      <input type="hidden" name="brand" value="{{ brand }}" />
      <input type="hidden" name="storage" value="{{ storage }}" />
      <input type="hidden" name="max_price" value="{{ max_price }}" />
      <input type="hidden" name="sort" value="{{ sort }}" />
      <input type="text" name="ai_q" value="{{ ai_q }}" placeholder="Например: до 300к для камеры..." style="min-width:0;" />
      <button type="submit" class="btn btn-primary">→</button>
    </form>
  </aside>
</div>
</body>
</html>
"""


@app.route("/")
def index():
    all_phones = get_enriched_phones()
    q = request.args.get("q", "").strip()
    brand = request.args.get("brand", "Все")
    storage = int(request.args.get("storage", 0) or 0)
    max_price = int(request.args.get("max_price", 800000) or 800000)
    sort = request.args.get("sort", "benefit")
    ai_q = request.args.get("ai_q", "").strip()
    ai_reply, ai_ids = ask_phone_ai(ai_q, all_phones)
    filtered = []
    for p in all_phones:
        if q and q.lower() not in p["model"].lower():
            continue
        if brand != "Все" and p["brand"] != brand:
            continue
        if storage != 0 and p["storage"] != storage:
            continue
        if p["best_price"] > max_price:
            continue
        filtered.append(p)
    if sort == "price_asc":
        filtered.sort(key=lambda x: (x["id"] not in ai_ids, x["best_price"]))
    elif sort == "price_desc":
        filtered.sort(key=lambda x: (x["id"] not in ai_ids, -x["best_price"]))
    else:
        filtered.sort(key=lambda x: (x["id"] not in ai_ids, -x["savings"]))
    return render_template_string(
        HTML_TEMPLATE,
        phones=filtered,
        brands=["Apple", "Samsung", "Xiaomi", "Google", "POCO", "Nothing"],
        q=q,
        brand=brand,
        storage=storage,
        max_price=max_price,
        sort=sort,
        ai_q=ai_q,
        ai_reply=ai_reply,
        ai_ids=ai_ids,
    )


if __name__ == "__main__":
    app.run(debug=True, port=5000)
