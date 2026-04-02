# iTRY — Fonts

This package does not include font files due to licensing restrictions. Below are the recommended sources for obtaining the required fonts.

## Typography Stack

### 1. Helvetica Neue LT Std (Body Copy)
**License**: Commercial (Linotype)  
**Usage**: Core body text, paragraphs, UI elements

**Weights Used**:
- Light (35)
- Regular (45)
- Medium (55)
- Bold (75)
- Black (85)

**Obtain from**:
- [Linotype](https://www.linotype.com/)
- Internal brand assets (contact iTRY team)

**CSS**:
```css
font-family: 'Helvetica Neue LT Std', 'Helvetica Neue', Helvetica, Arial, sans-serif;
```

### 2. Oddval (Display/Brand)
**License**: Custom — Contact iTRY team for access  
**Usage**: Display headlines, brand-forward moments, campaign text

**Obtain from**:
- Internal brand assets (contact iTRY team)

### 3. Playfair Display (Accent Serif)
**License**: Open Font License (OFL)  
**Usage**: Editorial accents, premium moments

**Install via Google Fonts**:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet">
```

**CSS**:
```css
font-family: 'Playfair Display', serif;
```

---

## Typography Hierarchy

### Headlines (Oddval / Display)
| Level | Size | Line-height | Tracking |
|-------|------|-------------|----------|
| H1 | 56px | 64px | -4% |
| H2 | 40px | 48px | -2% |
| H3 | 36px | 42px | 0% |
| H4 | 28px | 36px | 0% |
| Subhead | 24px | 32px | 0% |

### Paragraphs (Helvetica Neue LT Std)
| Size | Size | Line-height | Tracking |
|------|------|-------------|----------|
| Large | 32px | 40px | -3% |
| Medium | 24px | 32px | -2% |
| Regular | 18px | 26px | -2% |
| Small | 16px | 24px | 0% |
| X-Small | 14px | 22px | 1% |
| XX-Small | 12px | 20px | 2% |

---

## Usage Guidelines

- **Helvetica Neue LT Std**: Default for all body copy and functional text
- **Oddval**: Reserve for brand-forward headlines and campaign statements
- **Playfair Display**: Use sparingly for editorial/accent moments

Refer to `guidelines.md` for complete brand guidelines.
