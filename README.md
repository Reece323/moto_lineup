# 🏍️ Motorcycle Lineup — 2025/2026 Showcase

A curated motorcycle showcase featuring cruisers, bobbers, and faired machines from **Indian**, **Harley-Davidson**, **Triumph**, **Honda**, and **Kawasaki**.

🔗 **Live Site:** [https://reece323.github.io/moto_lineup](https://reece323.github.io/moto_lineup)

![Motorcycle Lineup Screenshot](assets/images/preview.png)

---

## Features

- **25+ motorcycles** across 5 major brands
- **Two views:** Showcase (visual cards) and Stats & Compare (sortable data table)
- **Brand-themed backgrounds** — each brand gets its own atmospheric backdrop when filtered
- **Full spec database** — HP, torque, weight, seat height, fuel capacity, transmission, cooling, ABS, ride modes, cruise control, traction control, fairing, display type
- **Search & filter** by brand, style, or keyword
- **Click-to-expand** full spec sheets on the Stats page
- **Responsive** — works on desktop, tablet, and mobile
- **Zero dependencies** — pure HTML, CSS, and vanilla JavaScript

## Brands & Models

| Brand | Models |
|-------|--------|
| **Indian** | Scout Bobber, Chief Bobber Dark Horse, Scout Sixty Bobber, Sport Scout RT, Super Scout |
| **Harley-Davidson** | Street Bob, Low Rider ST, Low Rider S, Fat Boy, Breakout, Sportster S, Heritage Classic, Nightster |
| **Triumph** | Bonneville Bobber, Bonneville Speedmaster, Rocket 3 Storm R, Rocket 3 Storm GT, Speed Twin 1200 |
| **Honda** | Rebel 1100, Rebel 1100T, Rebel 500, Rebel 300 E-Clutch |
| **Kawasaki** | Vulcan S, Vulcan S ABS, Eliminator |

## Quick Start

1. Clone the repo:
   ```bash
   git clone https://github.com/Reece323/moto_lineup.git
   ```
2. Open `index.html` in your browser — that's it!

Or visit the live site at [https://reece323.github.io/moto_lineup](https://reece323.github.io/moto_lineup)

## Project Structure

```
moto_lineup/
├── index.html          # Main site (everything in one file)
├── src-react.jsx       # React version (for future development)
├── README.md
├── LICENSE
├── .gitignore
├── .nojekyll           # Tells GitHub Pages to skip Jekyll processing
└── assets/
    └── images/
        └── preview.png # Screenshot for README (add your own)
```

## Deployment (GitHub Pages)

This site is configured for GitHub Pages deployment from the `main` branch root:

1. Go to your repo **Settings** → **Pages**
2. Under **Source**, select **Deploy from a branch**
3. Set branch to `main` and folder to `/ (root)`
4. Click **Save**
5. Your site will be live at `https://reece323.github.io/moto_lineup` within a minute

## Future Ideas

- [ ] Add more brands (Ducati, BMW, Yamaha, Royal Enfield)
- [ ] Real manufacturer product images (requires hosting/proxy)
- [ ] Side-by-side comparison tool (pick 2-3 bikes)
- [ ] Price range slider filter
- [ ] Dark/light theme toggle
- [ ] Favorites/wishlist with localStorage

## Tech Stack

- **HTML5** / **CSS3** / **Vanilla JavaScript**
- **Google Fonts** — Bebas Neue + Outfit
- **Unsplash** — motorcycle photography (free, no API key needed)
- **No build tools, no frameworks, no npm** — just open and go

## Data Sources

All specifications and pricing sourced from official manufacturer websites:
- [indianmotorcycle.com](https://www.indianmotorcycle.com)
- [harley-davidson.com](https://www.harley-davidson.com)
- [triumphmotorcycles.com](https://www.triumphmotorcycles.com)
- [powersports.honda.com](https://powersports.honda.com)
- [kawasaki.com](https://www.kawasaki.com)

> MSRP excludes destination charges, taxes, title, license, and dealer fees. Specs subject to change.

## License

MIT License — see [LICENSE](LICENSE) for details.

---

Built by [@Reece323](https://github.com/Reece323)
