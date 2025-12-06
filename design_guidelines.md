# Billies Baby-Safe Biltong - Design Guidelines

## Design Approach
Reference-based approach inspired by modern DTC baby brands (Little Spoon, Yumi, Baby Brezza) combined with friendly South African authenticity. Focus on trust-building through clarity, warmth, and comprehensive safety information.

## Brand Identity
- **Name:** Billies
- **Tagline Options:** "Baby-safe biltong for tiny teeth" / "Tiny teeth, big tradition" / "A safer way to gnaw"
- **Positioning:** Teething aid, not a snack - emphasize safety and paediatric principles

## Color Palette
- **Primary:** Soft pastel (choose one: soft mint, baby blue, or blush pink)
- **Background:** Warm neutral (off-white, cream #FAFAF8)
- **Text/Accent:** Darker charcoal or deep navy for contrast
- **Supporting:** Light pastel variations for badges and highlights

## Typography
- **Primary Font:** Friendly, rounded sans-serif (e.g., Nunito, DM Sans, or Inter Round via Google Fonts)
- **Hierarchy:**
  - H1: Hero headline, 48-64px desktop, 32-40px mobile
  - H2: Section titles, 36-48px desktop, 28-32px mobile
  - H3: Subsections, 24-28px desktop, 20-24px mobile
  - Body: 16-18px, 1.6 line-height for readability
  - Microcopy: 14px for reassuring callouts

## Layout System
- **Spacing:** Tailwind units of 4, 6, 8, 12, 16, 20, 24 (p-4, mb-8, py-16, etc.)
- **Containers:** max-w-7xl for full sections, max-w-4xl for text-heavy content
- **Section Padding:** py-16 to py-24 desktop, py-12 mobile
- **Grid:** 12-column grid system, responsive breakpoints (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)

## Page Structure (11 Sections)

### 1. Hero Section
- Full-width, 80vh minimum
- Product placeholder image (baby holding biltong stick or pack shot)
- Centered content with generous spacing
- Dual CTA layout: Primary "Shop Billies" (solid button), Secondary "Why it's safe" (outline button)
- Reassurance line below CTAs in smaller, lighter text
- Rounded corners on buttons (rounded-full or rounded-xl)

### 2. Trust & Benefits Strip
- Horizontal scrollable on mobile, 5-column grid on desktop
- Icon + label pairs, minimal design
- Icons: simple line icons (Heroicons recommended)
- Background: subtle contrast to hero (light tint)
- py-8 section

### 3. About Billies
- 2-column layout desktop (60/40 split: text/image placeholder)
- Single column mobile
- Warm, conversational copy
- Emphasized text box: "This is a teething chew, not a snack"

### 4. Safety & Recipe Principles
- 2-column grid on desktop (icon + detailed text blocks)
- Each principle gets: icon, bold heading, 2-3 sentence explanation
- Preserve ALL exact numbers from recipe (awaiting user's detailed content)
- Card-based layout with subtle shadows

### 5. How It's Made Process
- 5-step horizontal timeline on desktop
- Vertical stepped layout on mobile
- Each step: number badge, heading, short description
- Visual connectors between steps (dotted lines or arrows)

### 6. Butcher Script Section
- Highlighted card/box with border accent
- Monospace or quote-style font for the script
- "Copy to clipboard" button (icon)
- Background: subtle tint different from page background

### 7. Product/Shop Section
- 3-column grid desktop, 1-column mobile
- Product cards with:
  - Placeholder product image (rounded corners)
  - Product name (bold)
  - Short description (2-3 lines)
  - Price (large, prominent)
  - "Add to Cart" button (primary color)
- "Coming soon" microcopy for checkout

### 8. FAQ Section
- Accordion interface (JavaScript-powered)
- Question headers: bold, with expand/collapse icon
- Answer copy: generous padding, easy to scan
- Safety reminders in bulleted list above FAQ
- Icon callouts for key safety points

### 9. Brand Story
- Single column, max-w-3xl centered
- Personal, warm narrative
- Include founder/parent perspective
- Optional: placeholder for family photo or South African imagery

### 10. Email Capture
- Centered design, max-w-2xl
- Single input field + button inline on desktop
- Stacked on mobile
- Microcopy below about tips, recipes, updates
- Subtle background treatment (soft gradient or tint)

### 11. Footer
- 3-column layout desktop: Links / Social / Legal
- Stacked on mobile
- Minimal padding
- Paediatrician disclaimer in small text
- Social icons: Instagram placeholder

## Component Library

### Buttons
- Primary: Solid background (primary color), white text, rounded-full, px-8 py-3
- Secondary: Outline style (2px border), transparent background, primary color text
- Hover: Slight scale (1.05) and shadow increase
- All buttons: Blurred backgrounds when over images

### Cards
- Rounded corners (rounded-xl or rounded-2xl)
- Subtle shadow (shadow-sm to shadow-md)
- White or off-white background
- Padding: p-6 to p-8

### Icons
- Use Heroicons (outline style) via CDN
- Icon size: w-8 h-8 for feature icons, w-6 h-6 for inline
- Consistent stroke width

### Form Inputs
- Rounded borders (rounded-lg)
- Clear focus states (ring accent)
- Padding: px-4 py-3
- Border: 1-2px solid neutral color

## Images Strategy
- **Hero:** Large product hero image - baby-safe biltong pack or baby interacting with product (use high-quality placeholder)
- **About Section:** Lifestyle image of baby/parent moment
- **Product Cards:** Clean product photography on white background
- **Brand Story:** Authentic, warm family/SA imagery placeholder
- All images: rounded corners (rounded-lg), optimized for responsive loading

## Interactions & Animations
- Smooth scroll between sections (JavaScript)
- FAQ accordion expand/collapse
- Mobile hamburger menu (slide-in navigation)
- Subtle hover states on cards and buttons (transform, shadow)
- NO distracting animations - keep focus on content and trust

## Accessibility
- Semantic HTML5 (header, nav, main, section, footer)
- Proper heading hierarchy (single h1, logical h2-h6)
- Alt text placeholders for all images
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast minimum WCAG AA (4.5:1 text, 3:1 UI)
- Focus indicators on all interactive elements

## Mobile-First Responsive Strategy
- Base styles for mobile (320px+)
- Breakpoint enhancements at md: and lg:
- Touch-friendly tap targets (minimum 44x44px)
- Readable text without zoom (16px minimum)
- Horizontal scrolling only where intentional (trust badges)

## Tone & Microcopy
- Warm, reassuring, expert but approachable
- Always emphasize "teething aid" vs. snack
- Safety-first language throughout
- Conversational without being cutesy
- Clear calls-to-action ("See how we keep it safe", "Shop Billies")