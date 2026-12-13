# NordBid Style Guide

## Overview

This style guide defines the visual and structural design system used throughout the NordBid auction platform. The goal is to maintain consistency across components, layouts, and responsive behaviour while using Bootstrap alongside custom styling.

---

# Brand Identity

## Brand Personality

- Clean
- Modern
- User-friendly
- Minimalistic
- Marketplace focused
- Accessible

---

## Design Goals

- Easy navigation
- Clear hierarchy
- Consistent spacing
- Strong readability
- Responsive layouts across all devices
- Reusable UI patterns

---

## Color Palette

Primary Brand Color
`#1800A2`

Used for:

- Primary buttons
- Modal borders
- Highlights

---

## Typography

Font family
```html
Playfair Display, serif for H1, H2 and H3
```
```html
Vend Sans, sans-serif for \*
```
---

## Buttons

Primary button

```html
<button class="”btn" btn-nord”>Button</button>
```

Custom style

```css
.btn-nord {
  background-color: #1800a2;
  border: none;
  color: #ffffff;
}

.btn-nord:hover {
  background-color: #147c83;
  border-color: #147c83;
  color: white;
}
```

Secondary button

```html
<button class="”btn" btn-outline-secondary”>Button</button>
```

Used for

- Filters
- Less important actions
- Secondary navigation
