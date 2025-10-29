# Paid Attention Platform - Design Guidelines

## Design Approach

**Reference-Based Approach** inspired by modern fintech and reward platforms (Cash App, Stripe, Coinbase, Honey). The design prioritizes trust, clarity, and ease of use while maintaining a contemporary, professional aesthetic that reassures users handling monetary transactions.

**Core Principles:**
- Financial clarity: Earnings and transactions always prominently displayed
- Scan-first design: QR functionality must be instantly accessible
- Data transparency: Clear analytics without overwhelming users
- Trust signals: Professional polish throughout

---

## Typography System

**Font Stack:** Inter (primary) via Google Fonts + SF Mono (monetary values)

**Hierarchy:**
- **Hero/Landing Headlines:** text-5xl to text-6xl, font-bold, tracking-tight
- **Dashboard Headers:** text-3xl, font-semibold
- **Section Titles:** text-xl to text-2xl, font-semibold
- **Card Titles:** text-lg, font-medium
- **Body Text:** text-base, font-normal, leading-relaxed
- **Monetary Values:** text-2xl to text-4xl, font-mono, font-bold (tabular-nums for alignment)
- **Captions/Labels:** text-sm, font-medium
- **Microcopy:** text-xs, tracking-wide, uppercase for status badges

---

## Layout System

**Spacing Primitives:** Tailwind units of 1, 2, 4, 6, 8, 12, 16, 20 for consistent rhythm

**Container Strategy:**
- Dashboard content: max-w-7xl mx-auto
- Forms/narrow content: max-w-2xl mx-auto
- Full-bleed sections: w-full with inner max-w-6xl
- Card padding: p-6 to p-8
- Section spacing: py-12 to py-20
- Component gaps: gap-4 to gap-8

**Grid Patterns:**
- Stats/metrics: 2-4 column grids (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Campaign cards: 3 columns desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Transaction lists: Single column with alternating row treatment

---

## Component Library

### Navigation
**Main Navigation:** Sticky top header with logo left, primary actions center, user wallet/profile right. Height h-16, backdrop-blur effect (backdrop-blur-sm), subtle border-b

**User Dashboard Nav:** Side navigation on desktop (w-64, fixed), collapsible hamburger on mobile. Icon + label pattern for scan history, earnings, profile sections

**Advertiser Dashboard Nav:** Top tabs for Campaigns / Analytics / Billing with active state indicator (border-b-2)

### Core UI Elements

**Wallet Display (Hero Component):**
- Large monetary value centered (text-5xl, font-mono)
- "Total Earnings" label above (text-sm, uppercase, tracking-wide)
- Secondary stats below in 3-column grid (scans today, pending, withdrawn)
- Prominent CTA: "Scan New Ad" button (large, rounded-xl, h-14)

**QR Scanner Interface:**
- Full-screen camera viewfinder with centered scanning reticle
- Floating header with close button (top-4, right-4)
- Bottom sheet with instructions (rounded-t-3xl, p-8)
- Success animation overlay when scan verified

**Campaign Cards:**
- Rounded-2xl containers with subtle shadow (shadow-sm hover:shadow-md transition)
- Campaign image/thumbnail top (aspect-video, object-cover)
- Title + status badge in header row
- Metrics row: scans, spend, active dates (3-column grid, text-sm)
- Action buttons footer (Edit / View Analytics / Pause)

**Transaction List Items:**
- Alternating row backgrounds for scannability
- Left: timestamp (text-sm) + transaction type
- Center: campaign/ad name with small icon
- Right: amount (text-lg, font-mono, tabular-nums)
- Divider lines between items (border-b)

**Analytics Charts:**
- Recharts integration with minimalist styling
- 2-column layout: primary metric chart (span-2), secondary stats (grid)
- Chart heights: h-64 to h-80
- Tooltips with rounded-lg, shadow-xl, p-4

### Forms

**Input Fields:**
- Consistent height h-12, rounded-lg borders
- Labels: text-sm, font-medium, mb-2
- Focus states: ring-2 treatment
- Error states: border treatment + text-sm message below
- Helper text: text-xs, mt-1

**Campaign Creation Wizard:**
- Multi-step form with progress indicator (dots or numbered steps)
- Each step in max-w-2xl container
- Upload areas: dashed borders, h-48, drag-and-drop zones
- QR code preview: square container (aspect-square), centered with download button

**Authentication Forms:**
- Centered on viewport (min-h-screen flex items-center)
- Card container: max-w-md, rounded-2xl, p-8, shadow-xl
- Social proof text below form (text-sm)

### Data Displays

**Admin Dashboard Overview:**
- 4-column metrics grid at top (total users, active campaigns, scans today, revenue)
- Each metric card: p-6, rounded-xl, icon top-left, value large, change percentage (with up/down indicator)
- Tables below with sorting headers, pagination controls

**Scan Verification Success:**
- Full-screen overlay with checkmark animation
- Amount earned prominent (text-6xl, font-mono)
- "Added to wallet" confirmation text
- Auto-dismiss after 3s or manual close

### Buttons & CTAs

**Primary CTA:** Large rounded buttons (h-12 to h-14, px-8, rounded-xl, font-semibold)
**Secondary:** Outlined variant (border-2, bg-transparent)
**Tertiary:** Text-only with subtle hover underline
**Icon Buttons:** Square (h-10 w-10), rounded-lg, centered icon
**Floating Action:** Scan button always accessible (fixed bottom-6 right-6, rounded-full, h-16 w-16, shadow-2xl) on user dashboard

### Status Indicators

**Campaign Status Badges:** Pill-shaped (rounded-full, px-3, py-1, text-xs, font-medium, uppercase)
**Scan Status:** Checkmark or X icon + label inline
**Loading States:** Skeleton screens matching component layouts

---

## Page-Specific Layouts

### Landing Page
- Hero: Full-viewport (min-h-screen), 2-column split desktop (image right showing app interface screenshot, content left)
- Hero image: Phone mockup showing QR scanner with earnings display
- How It Works: 3-column icon + title + description cards
- For Advertisers section: Stats showcase with large numbers, testimonial cards
- CTA sections: Centered with dual CTAs (Sign Up as User / For Advertisers)

### User Dashboard
- Wallet card prominence at top (full-width, gradient background treatment)
- Recent scans below in timeline format
- Quick actions grid (Scan Ad, Withdraw, Invite Friends)

### Advertiser Dashboard
- Campaign overview table with sortable columns
- Create Campaign FAB (floating action button) always visible
- Analytics section with date range picker, filterable metrics

### Admin Dashboard
- Multi-tab interface (Users / Advertisers / Campaigns / Transactions)
- Real-time activity feed in sidebar
- Bulk action controls for moderation

---

## Responsive Behavior

**Breakpoints:**
- Mobile: Stack all columns, full-width cards
- Tablet (md:): 2-column grids, side-by-side forms
- Desktop (lg:): Full multi-column layouts, persistent navigation

**Mobile-First Priorities:**
- QR scanner must be single-tap accessible (bottom nav or FAB)
- Wallet balance always visible in header
- Swipe gestures for navigation between dashboard sections

---

## Animations

**Minimal, Purposeful Motion:**
- Scan success: Scale + fade checkmark animation (500ms)
- Card hovers: Subtle lift (transform translate-y-0.5, shadow increase)
- Page transitions: Fade only (no slide animations)
- Loading: Pulse on skeleton screens
- Earnings counter: Count-up animation when amount changes

---

## Images

**Hero Section:** Phone mockup showing the Paid Attention app interface with QR scanner active and visible earnings ($47.50) in wallet. Clean, modern device frame with subtle shadow, positioned right side on desktop, full-width on mobile.

**How It Works Icons:** Custom illustrations for scan/earn/withdraw flow - simple, line-style icons with subtle accent treatments.

**Campaign Cards:** Advertiser-uploaded images (aspect-video ratio), fallback to gradient placeholders if no image provided.