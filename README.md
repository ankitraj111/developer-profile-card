# Ankit Raj — Developer Profile Card

A responsive personal developer profile & portfolio webpage built with **HTML5**, **CSS3**, and **Vanilla JavaScript** in a single `index.html` file — featuring a cohesive **Minimal Light Mode** and **Modern Dark Gradient Mode**, dual-theme transparent cutout portraits, interactive skill category filters, one-click email copying, and direct resume download.

## Links

- **Live Demo:** [https://ankitraj111.github.io/developer-profile-card/](https://ankitraj111.github.io/developer-profile-card/)
- **Repository:** [https://github.com/ankitraj111/developer-profile-card](https://github.com/ankitraj111/developer-profile-card)
- **Figma Design (Light & Dark + Coolors Palette):** [Open in Figma](https://www.figma.com/design/owpdyGf8rwNqjggwmW3hXM)
- **LinkedIn:** [linkedin.com/in/ankit-raj-9ba726259](https://www.linkedin.com/in/ankit-raj-9ba726259/)

## Key Features

- **Minimal Editorial Hero:** Split layout with clean typography, diagonal rounded accent stripes, `Download Resume` & `View GitHub` actions, and sticky top navigation.
- **Dual-Theme Design with `localStorage` Persistence:**
  - **Minimal Light Mode:** Clean editorial `#FFFFFF` / `#F3F6FA` aesthetic with `#2563EB` accent and studio **Black & White** transparent portrait cutout.
  - **Modern Dark Gradient Mode:** Deep navy `#0B1020` with blue (`#172554`) and violet (`#7C3AED`) gradients, `#60A5FA` accents, and seamless crossfade to the **original full-color** transparent portrait cutout.
- **Professional About Me Section:** Summary, key impact metrics (`0.48 ms`, `40%`, `Top 800`), education/CGPA snapshot, and vertical experience timeline (**Madhav Immigration Pvt. Ltd.**, **DRDO – ISSA**, **Global Factory 365**).
- **Interactive Technical Skills:**
  - 3 featured core skill cards (**Java**, **Spring Boot**, **React.js**) with level pills and mastery bars.
  - 6 categorized stack cards (**Languages**, **Backend**, **Databases**, **AI / ML**, **Cloud & DevOps**, **Core CS**) with interactive category filter tabs and skill count badges.
- **Executive Contact Section:** Direct clickable Email, Phone, and Location links, plus a Quick Actions card with a functional **Copy Email** button (Clipboard API + fallback + toast notification), **Download Resume** (`Ankit_Raj_Resume.pdf`), **GitHub**, and **LinkedIn**.
- **Fully Responsive & Accessible:** Works cleanly across desktop, tablet, and mobile viewports with semantic HTML5, keyboard focus states, and zero horizontal overflow.

## Project Structure

```text
developer-profile-card/
├── index.html              # Single-file HTML5, CSS3 & Vanilla JS webpage
├── ankit-cutout-bw.png     # 1400×1400 transparent B&W portrait cutout (Light Mode)
├── ankit-cutout-color.png  # 1400×1400 transparent color portrait cutout (Dark Mode)
├── Ankit_Raj_Resume.pdf    # Downloadable resume PDF
├── .nojekyll               # Direct static hosting on GitHub Pages
└── README.md               # Project documentation
```

## Design & Color Palette (Coolors)

| Token | Light Mode | Dark Mode |
| --- | --- | --- |
| Background | `#F3F6FA` / `#FFFFFF` | `#0B1020` |
| Surface / Card | `#FFFFFF` / `#F3F4F6` | `#111930` |
| Text | `#1F242D` | `#F8FAFC` |
| Accent | `#2563EB` | `#60A5FA` / `#7C3AED` |
| Status | `#10B981` | `#34D399` |

## Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/ankitraj111/developer-profile-card.git
   cd developer-profile-card
   ```
2. Open `index.html` directly in your browser — or run a local server:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000/index.html`.

## Tools & Inspiration

- **Figma** — Light & Dark UI mockups and Coolors color system board
- **Coolors** — Cohesive Light & Dark palette tokens
- **Uiverse** — Compact sliding Sun/Moon theme switch styling
- **Haikei** — Layered SVG wave footer backdrop
- **Google Fonts** — `Plus Jakarta Sans` & `Inter`
- **Inline SVG Icons** — Crisp, lightweight Lucide-style vector icons

## Contact

- **Email:** [ankitraj727706@gmail.com](mailto:ankitraj727706@gmail.com)
- **GitHub:** [github.com/ankitraj111](https://github.com/ankitraj111)
- **LinkedIn:** [linkedin.com/in/ankit-raj-9ba726259](https://www.linkedin.com/in/ankit-raj-9ba726259/)
