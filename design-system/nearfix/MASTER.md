# Design System Master File — Nearfix

> **LOGIC:** When building a specific page, first check `design-system/nearfix/pages/[page-name].md`.
> If that file exists, its rules override this Master file.
> If not, follow this Master file and `docs/UI-SPEC.md` strictly.

---

**Project:** Nearfix (Managed local home services & repair booking platform — Bangladesh)
**Base Research:** Generated via `ui-ux-pro-max` (`local home services repair booking editorial minimal trust`) + calibrated with `frontend-design` anti-cliché discipline.

---

## Global Rules

### Pattern & Visual Direction
- **Pattern:** Trust & Authority + Conversion
- **Style:** Premium Editorial Minimalism & Swiss Grid (flat structural surfaces, crisp hairlines, typography-led hierarchy, restrained architectural cobalt accents)
- **Avoid:** Purple-blue SaaS gradients, neon glows, decorative blobs, gratuitous glassmorphism, emoji UI icons, all-caps eyebrow clutter, fabricated stats/reviews/certifications.

### Color Palette (Semantic Tokens)

#### Light Mode (Warm Alabaster Paper + Deep Ink + Architectural Cobalt)
| Role | Hex | CSS Variable |
|---|---|---|
| Canvas | `#FAF8F5` | `--bg-canvas` |
| Surface | `#FFFFFF` | `--bg-surface` |
| Subtle Surface | `#F2EFEA` | `--bg-subtle` |
| Muted Surface | `#E7E2DA` | `--bg-muted` |
| Primary Ink | `#141A21` | `--fg-primary` |
| Secondary Ink | `#475261` | `--fg-secondary` |
| Muted Ink | `#626E7E` | `--fg-muted` |
| Primary Brand | `#1B4F9C` | `--brand-primary` |
| On Primary | `#FFFFFF` | `--fg-on-brand` |
| Brand Hover | `#153E7C` | `--brand-hover` |
| Brand Subtle | `#EAF0FA` | `--brand-subtle` |
| Brand Ink | `#164080` | `--brand-ink` |
| Secondary Accent | `#2B5B6C` | `--accent-secondary` |
| Border Subtle / Default / Strong | `#E6E0D7` / `#CFC7BB` / `#999084` | `--border-subtle` / `--border-default` / `--border-strong` |

#### Dark Mode (Independently Authored Deep Warm Slate)
| Role | Hex | CSS Variable |
|---|---|---|
| Canvas | `#0D1117` | `--bg-canvas` |
| Surface | `#141A22` | `--bg-surface` |
| Subtle Surface | `#1B232E` | `--bg-subtle` |
| Muted Surface | `#242E3C` | `--bg-muted` |
| Primary Ink | `#F0F3F7` | `--fg-primary` |
| Secondary Ink | `#B4C0CE` | `--fg-secondary` |
| Muted Ink | `#8B98A9` | `--fg-muted` |
| Primary Brand | `#4F8FF7` | `--brand-primary` |
| On Primary | `#09111E` | `--fg-on-brand` |
| Brand Hover | `#6BA2F9` | `--brand-hover` |
| Brand Subtle | `#13233D` | `--brand-subtle` |
| Brand Ink | `#8AB8FF` | `--brand-ink` |
| Secondary Accent | `#5FA8BE` | `--accent-secondary` |
| Border Subtle / Default / Strong | `#222B38` / `#313E50` / `#4C5D74` | `--border-subtle` / `--border-default` / `--border-strong` |

### Typography
- **Display (English):** `Newsreader` (400, 500, 600)
- **UI & Body (English):** `Figtree` (400, 500, 600, 700)
- **Bangla Companion:** `Hind Siliguri` (400, 500, 600, 700; fallback `Noto Sans Bengali`)
- **Tabular / Technical:** `JetBrains Mono` (400, 500)

### Motion & Accessibility Standards
- Transitions: 150–200ms subtle color/opacity/border shifts; zero layout-shifting press animations.
- `prefers-reduced-motion`: respected globally.
- Contrast: `≥4.5:1` for normal primary/secondary/muted text in both Light and Dark modes; `≥3:1` for UI boundaries and meaningful icons.
- Focus: `2px solid var(--focus-ring)` with `2px` offset; `scroll-padding-top: 5rem` prevents sticky-header focus obscuration.
- Icons: `@phosphor-icons/react` (vector-only, `aria-hidden="true"` when decorative beside text).
