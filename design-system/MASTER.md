# NexusLearn Design System (UI UX Pro Max)

**Product:** AI-Powered E-Learning Platform  
**Pattern:** Hero-Centric + Interactive Demo + Bento Feature Grid  
**Style:** Aurora UI + Motion-Driven + AI-Native UI  
**Stack:** React + Tailwind v4 + Framer Motion

## Colors
| Role | Hex | Usage |
|------|-----|-------|
| Background | `#06080F` | Page base |
| Surface | `#0E1220` | Cards, panels |
| Surface Elevated | `#141A2E` | Hover, modals |
| Primary | `#22D3EE` | CTAs, links, AI accent (cyan) |
| Secondary | `#8B5CF6` | Gradients only (sparingly) |
| Gold | `#FBBF24` | XP, streaks, achievements |
| Text | `#F1F5F9` | Headings, body |
| Muted | `#94A3B8` | Secondary text |

**Avoid:** Generic purple-pink AI gradients, emoji icons, harsh bounce animations.

## Typography
- **Display:** Syne (700, 800) — headlines, hero
- **Body:** DM Sans (400, 500, 600) — UI, paragraphs
- **Mono:** JetBrains Mono — stats, codes

## Motion
- Transitions: 200–400ms ease-out
- Stagger children: 0.05–0.1s delay
- Hover: scale 1.02, glow increase
- Respect `prefers-reduced-motion`

## Components
- Border radius: 16px cards, 12px buttons, full pills for tags
- Glass: `backdrop-blur-xl` + 1px border `rgba(255,255,255,0.08)`
- Shadows: colored glow on primary elements

## Checklist
- [x] SVG icons only (Lucide)
- [x] cursor-pointer on clickables
- [x] 4.5:1 text contrast
- [x] Focus rings visible
- [x] Responsive 375 / 768 / 1024 / 1440
