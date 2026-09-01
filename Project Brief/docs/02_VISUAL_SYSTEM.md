# 02 — Visual System

## Color

Background: `#0A0A0A`

Monochrome scale:
- Background: `#0A0A0A`
- Surface / Deep: `#121212`
- Line / Rule: `#1C1C1C`
- Dim / Metadata: `#4E4E4E`
- Mid / Secondary: `#8E8E8E`
- Text / Body: `#D6D6D6`
- Bright / Display: `#F2F2F2`

Accent ink:
- Terracotta Calibration Ink: `#C8553D` (strictly restrained for datum lines & active coordinates)

Exactly one accent color is permitted.

No gradient text. No purple/blue gradient atmosphere.

## Typography

Primary/display:
`Instrument Sans` / `General Sans` (Weight 600/500, Tracking -0.035em)

Body:
`Instrument Sans` (Weight 400, Line-height 1.6)

Technical/metadata:
`JetBrains Mono` / `Geist Mono` (Weight 400/300, Tracking +0.08em, Uppercase/Tabular)

Avoid Inter, Poppins, and generic startup typography.

## Type scale

- Display: `clamp(44px, 6vw, 80px)`
- Heading: `clamp(22px, 2.5vw, 32px)`
- Body: `clamp(15px, 1.1vw, 17px)`
- Small: `14px`
- Mono: `12px`
- Mono-sm: `10px`

## Grid

12-column architectural grid with hairline editorial framing rules and marginal datum axes. Max width 1440px.

## Spacing

Strict 4px geometric scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px.

## Rules and borders

1px solid `#1C1C1C` (monochrome) and `#C8553D` (accent datum). No border-radius (>2px).

## Radius

Use restrained radii. Avoid rounded-card language.

## Surface language

Prefer:
- solid surfaces
- thin rules
- negative space
- typography
- linework
- tonal contrast

Avoid:
- glass
- backdrop blur
- floating translucent cards
- decorative shadows
- gradient-heavy surfaces
