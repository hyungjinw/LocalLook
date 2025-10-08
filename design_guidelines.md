# Design Guidelines: 현지인 옷차림 확인 (Local Clothing Check Service)

## Design Approach
**Reference-Based Design** drawing inspiration from Instagram's visual-first social feed, Airbnb's destination browsing, and Pinterest's discovery patterns, adapted for Korean Gen Z sensibility (20대 감성).

**Key Principles:**
- Visual storytelling through authentic user-generated content
- Clean, trendy Korean web aesthetic with playful energy
- Mobile-first, Instagram-like experience
- Instant gratification with real-time updates

---

## Color Palette

**Light Mode:**
- Primary: 280 65% 60% (Vibrant purple-pink for Gen Z appeal)
- Background: 0 0% 100% (Pure white)
- Surface: 240 20% 98% (Subtle cool gray)
- Text Primary: 220 15% 20% (Deep charcoal)
- Text Secondary: 220 10% 55% (Medium gray)
- Accent: 340 75% 55% (Like/interaction pink)
- Success: 160 65% 50% (Useful feedback green)

**Dark Mode:**
- Primary: 280 60% 65% (Lighter purple-pink)
- Background: 220 15% 10% (Rich dark navy)
- Surface: 220 15% 15% (Elevated surfaces)
- Text Primary: 0 0% 95% (Near white)
- Text Secondary: 220 10% 65% (Light gray)
- Accent: 340 70% 60% (Brighter pink)
- Success: 160 60% 55% (Adjusted green)

---

## Typography

**Font Families:**
- Primary: 'Pretendard Variable', -apple-system, sans-serif (Modern Korean web font)
- Accent: 'Archivo', sans-serif (For headings, English text)

**Type Scale:**
- Hero: 3.5rem/1.1 (56px), bold
- H1: 2.5rem/1.2 (40px), bold
- H2: 2rem/1.3 (32px), semibold
- H3: 1.5rem/1.4 (24px), semibold
- Body: 1rem/1.6 (16px), regular
- Small: 0.875rem/1.5 (14px), regular
- Caption: 0.75rem/1.4 (12px), medium

---

## Layout System

**Spacing Scale:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20 for consistent rhythm
- Component padding: p-4, p-6, p-8
- Section spacing: py-12, py-16, py-20
- Card gaps: gap-4, gap-6, gap-8

**Container Widths:**
- Landing hero: Full width (w-full)
- Content sections: max-w-7xl mx-auto px-4
- Photo gallery: max-w-6xl mx-auto
- Admin dashboard: max-w-screen-xl

**Grid Systems:**
- Photo Gallery: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4
- Country Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Admin Table: Full width responsive table with proper overflow

---

## Component Library

### Navigation
- Sticky top navigation with blur backdrop (backdrop-blur-xl bg-white/80)
- Logo left, primary CTA right
- Mobile: Hamburger menu with slide-in drawer
- Height: h-16, shadow on scroll

### Hero Section
- Full viewport hero with gradient overlay on background image
- Large bold Korean + English headline
- Subheading explaining service value
- Primary CTA button (large, rounded-full)
- Country quick-select chips below fold
- Min height: min-h-[85vh]

### Photo Cards (Instagram-style)
- Aspect ratio: aspect-[3/4] for clothing photos
- Rounded corners: rounded-2xl
- Hover: Scale transform (scale-105) with smooth transition
- Like button: Floating bottom-right with backdrop blur
- Temperature badge: Top-left with icon and temp
- Skeleton loading states for async content

### Country Selection
- Large card-based selection with flag emoji/icon
- City name in Korean + English
- Current temperature display with weather icon
- Hover: Subtle lift effect (shadow-lg)
- Active state: Border with primary color

### Social Interactions
- Like button: Heart icon with count, animated fill on click
- Comments: Drawer/modal with smooth slide-up animation
- Comment input: Sticky bottom with send button
- User avatars: Circular, 32px default, 40px in comments

### Evaluation Form
- Clean card-based form with sections
- Toggle buttons for "유용해요" / "유용하지 않아요"
- Textarea for requirements with character counter
- Submit button: Full width, prominent, disabled until valid
- Success toast notification on submission

### Admin Dashboard
- Login card: Centered, max-w-md, with subtle shadow
- Data table: Striped rows, sticky header, responsive scroll
- Filters: Top bar with search and date range
- Stats cards: Grid of KPIs at top
- Dark theme optimized for long reading sessions

### Temperature Display
- Icon + value format: "🌡️ 23°C"
- Contextual colors: Cold (blue), Mild (green), Hot (orange-red)
- Placement: Badge on country cards and photo cards
- Real-time update indicator (pulse animation)

---

## Images

**Hero Section:**
- Large hero image: Vibrant collage/mosaic of people in different cultural clothing from various countries
- Style: Energetic, colorful, authentic street fashion photography
- Overlay: Gradient from transparent to semi-dark (bottom) for text readability
- Placement: Full width background, with content overlay

**Photo Gallery:**
- User-uploaded photos of local clothing in different countries
- Mixed orientations (portrait primarily for clothing)
- Authentic, candid street style shots
- Categories by country with flag icons

**Country Selection Cards:**
- Thumbnail images: Iconic landmarks or street scenes from each country
- Subtle overlay with country name and temperature
- Aspect ratio: aspect-video for wide cards

**Placeholder Strategy:**
- Use blurhash or skeleton screens while images load
- Lazy load images below fold
- Progressive image loading (low-res → high-res)

---

## Animations (Minimal & Purposeful)

**Micro-interactions Only:**
- Button hover: Subtle scale (scale-105) and brightness
- Like heart: Pop animation on click (scale-110 → scale-100)
- Card hover: Gentle lift with shadow increase
- Form submission: Success checkmark animation
- Page transitions: Subtle fade (200ms)

**Performance:**
- Use transform and opacity only
- Duration: 150ms-300ms max
- Easing: ease-out for natural feel
- Disable on prefers-reduced-motion

---

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px (single column, touch-optimized)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (multi-column, full features)

**Mobile Optimizations:**
- Bottom navigation for key actions
- Full-screen photo viewer on tap
- Swipe gestures for gallery navigation
- Larger touch targets (min 44px)

---

## Dark Mode Implementation

- System preference detection: `class="dark"` on root
- All form inputs: Dark backgrounds with lighter borders
- Ensure AAA contrast ratios
- Adjusted photo card overlays for dark theme
- Toggle in navigation for manual override

---

## Accessibility

- ARIA labels for all interactive elements
- Keyboard navigation for photo gallery (arrow keys)
- Focus indicators: 2px primary color ring with offset
- Screen reader announcements for like/comment actions
- Form error messages: Clear, visible, and announced
- High contrast mode support

---

## Korean Design Sensibility (20대 감성)

- Playful emoji usage in UI (🌍 🌡️ ❤️ 💬)
- Mixed Korean/English typography for modern feel
- Generous white space with bold color accents
- Rounded, friendly shapes (buttons, cards)
- Trendy gradient overlays on images
- Social-first interaction patterns
- Mobile-optimized vertical scrolling experience