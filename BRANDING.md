# Cougar Jobs branding guide

Cougar Jobs is a simple, modern career site for Washington State University students and alumni. The brand is **crimson and gray**, with a clean off-white surface in light mode and a warm anthracite surface in dark mode. Keep it quiet: lots of space, one accent color, minimal decoration.

> Source of truth: tokens live in [`src/app/globals.css`](src/app/globals.css); the logo lives in [`src/components/Logo.tsx`](src/components/Logo.tsx) and [`public/brand/`](public/brand).

## 1. Logo

| Asset | Path | Use |
| --- | --- | --- |
| Full logo (icon + wordmark) | `public/brand/logo.svg` | Light backgrounds. Text is outlined, so no font is needed. |
| Full logo, reversed | `public/brand/logo-reversed.svg` | On crimson / dark crimson backgrounds (white tile, crimson head, white text). |
| Icon | `public/brand/icon.svg` | Avatars, social, anywhere a square mark is needed. |
| Icon, reversed | `public/brand/icon-reversed.svg` | Icon on crimson backgrounds. |
| Favicon | `public/brand/favicon.svg`, `src/app/icon.svg`, `src/app/favicon.ico` | Browser tab. Drops the mouth detail so it stays legible at 16px. |
| App icons | `src/app/apple-icon.png` (180px), `public/icon-192.png`, `public/icon-512.png` | iOS home screen and the PWA manifest. |
| Social card | `src/app/opengraph-image.png` (1200x630) | Link previews. |

**In code** use the components, not the SVG files:

```tsx
import { Logo, LogoMark } from "@/components/Logo";

<Logo size="md" />                 {/* icon + wordmark, adapts to light/dark via tokens */}
<Logo reversed size="md" />        {/* white version, for the crimson footer */}
<Logo variant="icon" />            {/* icon only */}
```

- The wordmark is **Cougar** (weight 800, `crimson-text`) + **Jobs** (weight 400, `ink`). Because it uses tokens, the same `<Logo />` works in both themes (it turns pink + off-white in dark mode).
- The icon tile is always brand crimson `#981E32` with a white cougar head, in both themes. It has enough presence on anthracite, so no dark-specific icon is needed.
- Use `reversed` only on crimson backgrounds (the footer).
- Clear space: at least half the icon height on every side. Minimum size: icon 16px, full logo 120px wide.
- Don't recolor, stretch, rotate, outline, add shadows, or place the standard logo on a crimson background.

## 2. Typography

**Plus Jakarta Sans**, loaded with `next/font` in `src/app/layout.tsx` (weights 400-800) and exposed as `--font-jakarta` -> `--font-family-display` / `--font-family-body`.

| Role | Style |
| --- | --- |
| Hero / H1 | 800, tight tracking (`tracking-[-0.04em]`), `text-balance` |
| Page titles | 700, `tracking-[-0.03em]` |
| Card titles | 700, `tracking-[-0.02em]` |
| Body | 400, 15-17px, relaxed leading, `ink-muted` |
| Eyebrow / labels | 600, 11-12px, uppercase, wide tracking, `ink-faint` |

## 3. Color

Tailwind v4 tokens, defined in `@theme` (light) and overridden under `html.dark` (dark) in `globals.css`. Use them as utilities: `bg-surface`, `text-ink-muted`, `border-border`, `ring-focus/50`, and so on. **Never hard-code hex values in components.**

### Core palette

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `crimson` | `#981E32` | `#A8243A` | Primary fills: buttons, active nav, selected chips. White text on top. |
| `crimson-hover` | `#861A2C` | `#BA2D45` | Hover state of primary fills. |
| `crimson-dark` | `#6D1524` | `#7F1A2B` | Button borders. |
| `crimson-muted` | `#F9E9EC` | `#3B2328` | Tinted icon tiles and badges. |
| `crimson-text` | `#981E32` | `#F2909F` | Crimson used **as text or icon color**. Lightened in dark mode for contrast. |
| `focus` | `#981E32` | `#F2909F` | Focus rings and focused input borders (`ring-focus/50`). |
| `footer` | `#981E32` | `#6D1524` | Footer background (always paired with white text and `<Logo reversed />`). |

### Surfaces and borders

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `page` | `#F4F1F1` | `#1B1D1F` | Page background (anthracite in dark). |
| `surface` | `#FFFFFF` | `#242729` | Cards, inputs, header. |
| `surface-muted` | `#FAF8F8` | `#2C3033` | Hover fills, nav pill, inset areas. |
| `border` | `#E6E1E1` | `#383D41` | Default hairlines. |
| `border-strong` | `#D3CCCC` | `#4E555A` | Input borders, hover borders. |

### Text

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `ink` | `#3B4247` | `#F1EFEF` | Headings and primary text. |
| `ink-muted` | `#5E6A71` | `#BCC3C7` | Body copy, secondary text. |
| `ink-faint` | `#626E75` | `#8F999F` | Eyebrows, placeholders, meta text, decorative icons. |

### Status

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `sample-bg` / `-fg` / `-border` | `#FFFBEB` / `#78350F` / `#FDE68A` | `#33291A` / `#F3D594` / `#5E4A24` | "Sample" and "Demo" badges. |
| `success-bg` / `-fg` / `-border` | `#ECFDF5` / `#065F46` / `#A7F3D0` | `#14302A` / `#8EECC8` / `#24574A` | "Remote" badge. |
| `remote` | `#047857` | `#34D399` | Remote status icon. |

Ambient tokens: `page-glow`, `page-glow-edge`, `page-dot` (the background radial glow and dot grid) and the `shadow-*` set are also re-tuned per theme.

### Contrast (WCAG 2.x)

All text pairs meet **AA (4.5:1)**; large text and UI components need 3:1.

| Pair | Light | Dark |
| --- | --- | --- |
| `ink` on `page` / `surface` | 9.1 / 10.2 | 14.8 / 13.1 |
| `ink-muted` on `page` / `surface` | 5.0 / 5.6 | 9.5 / 8.4 |
| `ink-faint` on `page` / `surface-muted` | 4.7 / 5.0 | 5.8 / 4.6 |
| `crimson-text` on `page` / `surface` | 7.3 / 8.2 | 7.5 / 6.6 |
| `crimson-text` on `crimson-muted` | 7.0 | 6.4 |
| White on `crimson` (buttons) | 8.2 | 7.1 |
| White on `footer` | 8.2 | 11.8 |
| `sample-fg` on `sample-bg` | 8.7 | 10.0 |
| `success-fg` on `success-bg` | 7.3 | 10.1 |

### Relationship to WSU's official palette

The site uses the crimson from the logo spec (`#981E32`) and a slate gray family (`#3B4247`, `#5E6A71`). WSU's current official brand colors at [brand.wsu.edu/visual/colors](https://brand.wsu.edu/visual/colors/) are crimson `#A60F2D`, gray `#4D4D4D`, red `#CA1237`, and a neutral gray scale (`#1F1F1F`, `#4D4D4D`, `#808080`, `#A6A6A6`, `#CCCCCC`, `#EBEBEB`). Dark mode takes its depth from that gray scale (a charcoal close to WSU's "Black 80%", `#1F1F1F`), tinted very slightly toward the site's slate so it sits with the logo gray. To move to official crimson later, change `--color-crimson*` in `globals.css` and the logo files together.

WSU's guidance applies here as well: crimson and gray dominate, accents stay rare, and **don't screen back crimson or fade it into gray with gradients**.

## 4. Theming

Light and dark are one set of CSS variables; components only ever reference tokens.

- **Dark mode is class-based**: `<html class="dark">`. In `globals.css`, `@custom-variant dark (&:where(.dark, .dark *))` enables the `dark:` Tailwind variant, and the `html.dark { ... }` block (inside `@layer base`) overrides the variables. Keep all CSS inside `@layer`; an unlayered reset overrides Tailwind utilities.
- **Default = system preference.** The inline script in [`src/lib/theme.ts`](src/lib/theme.ts) (`themeInitScript`, injected in `<head>` in `layout.tsx`) runs before first paint, reads `localStorage["theme"]`, falls back to `prefers-color-scheme`, and sets the class, so there's no flash of the wrong theme. `<html>` has `suppressHydrationWarning` for this reason.
- **Toggle**: [`src/components/ThemeToggle.tsx`](src/components/ThemeToggle.tsx), a sun/moon button in the header. Click flips the theme, saves `"light"` / `"dark"` to `localStorage`, and updates `<meta name="theme-color">`. Until the user picks, the page follows live OS changes. Icons swap with `dark:` CSS, so server and client HTML match.
- **Browser chrome color**: `themeColors` in `theme.ts` (`#F4F1F1` / `#1B1D1F`). Keep it in sync with `--color-page`.

### Adding or changing a color

1. Add `--color-<name>` to `@theme` in `globals.css` (the light value). Tailwind then generates `bg-<name>`, `text-<name>`, `border-<name>`, and so on.
2. Add the dark value under `html.dark`.
3. Check contrast for every text/background pair it appears in, in both themes (4.5:1 for text), and update the table above.
4. Use the utility in components. If you find yourself writing `dark:bg-[#...]`, add a token instead.

## 5. Do and don't

**Do**
- Use tokens (`bg-surface`, `text-ink-muted`, `text-crimson-text`) so both themes work automatically.
- Use `text-crimson-text` for crimson text and icons; use `bg-crimson` for fills with white text.
- Keep one primary action per view, in crimson. Keep everything else gray.
- Keep surfaces flat: hairline borders and soft shadows only.
- Test every change in light and dark, on desktop and mobile.

**Don't**
- Don't hard-code hex values or Tailwind palette colors (`slate-*`, `red-*`, `white`, `black`) in components. The exceptions are `text-white` on crimson fills and the footer.
- Don't use `text-crimson` for text; it fails contrast on dark surfaces.
- Don't use pure black (`#000`) or pure white backgrounds in dark mode.
- Don't add accent colors beyond the status colors above, or put gradients on crimson.
- Don't modify the logo files or the cougar head path; edit `Logo.tsx` and `public/brand/` together.
