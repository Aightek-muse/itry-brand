# iTRY Brand Guidelines (Extracted from `Brand Guidelines.pen`)

This document is a complete, implementation-ready summary of the iTRY brand system currently defined in the design file.

## 1) Source and Scope

- Source file: `Brand Guidelines.pen`
- Canvas structure: 27 top-level frames
- Purpose: Defines brand identity, logo system, typography, color palette, and social content examples
- Main output format in source: Page-style visual boards (`1931/1932 x 1280` artboards)

## 2) Brand Architecture in the File

The guideline is organized as chapter openers plus detailed content sections.

### Chapter Openers

- Brand Identity
- Typography
- Color Guide
- Logo Type
- Graphic Elements
- Social Media
- Token Icons

### Detailed Content Sections

- Typography showcase (Oddval, Helvetica Neue LT Std, Playfair Display)
- Type hierarchy (headline scale + paragraph scale)
- Colour palette
- Logo applications
- Symbol applications
- Social media compositions:
  - Header
  - Main background
  - Graphic elements
  - Twitter post samples
- Token icon pages:
  - iTRY DEX
  - wTRY Icon
  - iTRY CEX

## 3) Core Identity

- Brand handle used repeatedly: `@iTRY`
- Master title in file: `brand guidelines`
- Logo system includes:
  - Full logo (symbol + wordmark)
  - Standalone symbol
  - Black and white variants
  - Light and dark background usage examples

## 4) Logo System

## 4.1 Primary Lockup

The main iTRY logo consists of:

- Symbol (circular/exclude-style mark)
- Custom lowercase `itry` wordmark shape

In the source frame `Content Section: Logo`, two core lockups are shown:

- Black logo on white block
- White logo on dark green block

## 4.2 Standalone Symbol

`Content Section: Symbol` defines symbol-only usage:

- Black symbol on white
- White symbol on dark green

## 4.3 Logo Variants in the Design File

A dedicated `iTRY Logo` component frame contains:

- `Property 1=White` variant
- `Property 1=Black` variant

This confirms intended monochrome logo delivery for flexible placement.

## 4.4 Token/Platform Icon Family

The guideline extends branding into icon variants:

- `iTRY DEX`
- `wTRY Icon`
- `iTRY CEX`

These use a circular badge construction with internal glyphs (T-shape/circle or bracket forms), shown on both light and dark panels.

## 5) Color System

The palette board (`Content Section: Colour Palette`) defines named swatches and code labels.

## 5.1 Primary Palette (as represented)

- Green: `#A5E99B` (RGB label: `165, 233, 155`)
- Dark Green: actual swatch fill in file: `#223D24`
- Nighty: swatch fill appears dark (`#080C04` family) and text label shows HEX `0B0B0B`
- Purple: swatch fill `#C9B1FF`
- White: swatch fill `#FFFFFF`

## 5.2 Supporting Interface Colors Seen Across Boards

- Deep background: `#080C04`
- Dark neutral text/backgrounds: `#101114`, `#000000`
- White overlays: `#FFFFFF`, semi-transparent white (`#FFFFFFCC`)

Note: A few RGB text labels in the design file are inconsistent with swatch fills (for example Nighty/White rows). Production should prioritize approved swatch fills and exported brand assets over handwritten RGB labels when there is conflict.

## 6) Typography System

Three type families are showcased in the guideline pages.

## 6.1 Oddval (Custom Font)

Role in guideline:

- Display/brand-forward editorial typography
- Weights shown: Light/LC and Bold samples

## 6.2 Helvetica Neue LT Std (Custom Font)

Role in guideline:

- Core body/paragraph readability system
- Weights shown: Medium, Semi Bold

## 6.3 Playfair Display (Google Font)

Role in guideline:

- Accent/editorial serif usage
- Weights shown: Medium, Semi Bold

## 6.4 Headline Hierarchy (defined in file text)

- Headline 1 (UNBOUNDED): `56 / 64`, tracking `-4%`
- Headline 2 (UNBOUNDED): `40 / 48`, tracking `-2%`
- Headline 3 (UNBOUNDED): `36 / 42`, tracking `0%`
- Headline 4 (UNBOUNDED): `28 / 36`, tracking `0%`
- Subheadline (UNBOUNDED): `24 / 32`, tracking `0%`

## 6.5 Paragraph Hierarchy (Helvetica Neue LT Std)

- Paragraph Large: `32 / 40`, tracking `-3%`
- Paragraph Medium: `24 / 32`, tracking `-2%`
- Paragraph Regular: `18 / 26`, tracking `-2%`
- Paragraph Small: `16 / 24`, tracking `0%`
- Paragraph X-Small: `14 / 22`, tracking `1%`
- Paragraph XX-Small: `12 / 20`, tracking `2%`

## 7) Social and Content Composition Guidance

The social section provides compositional examples rather than strict written rules.

## 7.1 Structural Modules

Examples are broken into reusable visual modules:

- Content Section: Header
- Content Section: Main BG
- Content Section: Graphic Elements
- Content Section: Twitter Post

## 7.2 Visual Language Observed

- High-contrast dark canvas with lime green accents
- Organic/glow background circles
- Product/token illustration integrations
- Bold uppercase campaign lines (e.g., `CAPS INCREASED`, `LIVE TOMORROW`)
- Financial/token labels included in hero compositions (`Turkish Lira`, `Stablecoin`)

## 7.3 Imagery References in Source

The `.pen` file references local image assets:

- `./Images/mountain 1.png`
- `./Images/mountain 2.png`

Used as background/texture fills in social composition examples.

## 8) Logo Usage Intent (Practical Interpretation)

Based on shown boards, the intended usage is:

- Use black logo/symbol on light backgrounds
- Use white logo/symbol on dark backgrounds
- Use symbol-only mark where space is constrained
- Use token/icon variants for product-specific contexts (`DEX`, `CEX`, `wTRY`)

## 9) Asset Inventory (Present in Local Project)

## 9.1 Fonts

Families available in `Fonts/`:

- Oddval (multiple weights + italics)
- Helvetica Neue LT Std / Helvetica Rounded LT Std (multiple weights/styles)
- Playfair Display (full static set + variable fonts)

## 9.2 Logos

Available in `Logos/`:

- PNG
  - Dark: logo, logotype, symbol
  - Light: logo, logotype, symbol
- SVG
  - Dark: full logo
  - Light: full logo

## 10) Recommended Production Rules

- Keep the dark-green/lime core contrast as the signature look
- Preserve official logo geometry (do not redraw)
- Prefer provided PNG/SVG exports over re-exporting from screenshots
- For typography in product UI:
  - Use Helvetica Neue LT Std for body copy
  - Reserve Oddval/Playfair for brand-forward highlights
- Maintain headline/paragraph scales listed above for consistency across channels

## 11) File Map (Top-Level Boards)

1. Brand Identity
2. Typography Chapter Opener
3. Colors Chapter Opener
4. Logo Chapter Opener
5. Graphic Elements Chapter Opener
6. Social Media Chapter Opener
7. Token Icons Chapter Opener
8. Content Section: Typography (Oddval)
9. Content Section: Type Hierarchy (Headlines)
10. Content Section: Typography (Helvetica)
11. Content Section: Typography (Playfair)
12. Content Section: Type Hierarchy (Paragraphs)
13. Content Section: Colour Palette
14. Content Section: Logo
15. Content Section: Symbol
16. Content Sections for Social Examples (Header/Main BG/Graphic Elements/Twitter Post)
17. Content Section: iTRY DEX
18. Content Section: wTRY Icon
19. Content Section: iTRY CEX

---

Generated from local design source on 2026-03-18.
