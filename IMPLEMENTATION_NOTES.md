# Implementation Notes

## Form Placement Details

This document describes where the mini forms and full form are located throughout the site.

### Mini Forms (Name, Email, Message)

#### 1. Hero Carousel Form (Homepage & All Pages with Hero)
- **Location**: Inside each slide of the hero carousel
- **Pages**: Homepage (3 slides)
- **Position**:
  - Desktop: Right side of hero, glass effect overlay
  - Mobile: Bottom section below hero content
- **Component**: `MiniForm` with `variant="hero"`
- **Features**:
  - Glass morphism background
  - Full form fields visible
  - Integrated into carousel slide design

#### 2. Footer Form (All Pages)
- **Location**: Footer "Stay Connected" section
- **Pages**: Every page (global footer)
- **Position**: Right column of footer grid
- **Component**: `MiniForm` with `variant="footer"`
- **Features**:
  - Compact styling
  - Smaller inputs
  - Dark theme to match footer

### Full Contact Form

#### 3. Contact Page Form
- **Location**: Contact page main content area
- **Pages**: `/contact`
- **Component**: `ContactFormFull`
- **Fields**:
  - Name (required)
  - Email (required)
  - Message (required, textarea)
  - MES Assessment checkbox (optional)
- **Features**:
  - Large, prominent design
  - Success screen with checkmark
  - 3-second success state before reset
  - More detailed styling

## Form Behavior

### Validation
- All forms use HTML5 validation (required attribute)
- Email field validates email format
- No backend validation (prototype)

### Submission
- Mock submission with 1-second delay
- Success toast notification
- Form fields clear after success
- Full form shows success screen for 3 seconds

### States
- Default state
- Submitting state (disabled, loading text)
- Success state (toast + optional success screen)
- No error state (using HTML5 validation)

## Hero Carousel Implementation

The hero carousel appears on the homepage with:
- 3 slides with different content
- Auto-advance every 7 seconds
- Manual navigation buttons (left/right arrows)
- Dot indicators at bottom
- Form overlay on each slide (desktop) or below (mobile)

### Slide Content Structure
Each slide contains:
1. Background image (from Pexels)
2. Dark gradient overlay
3. Title (H1)
4. Subtitle (paragraph)
5. CTA button
6. Mini form (desktop) or form below (mobile)

## Image Sources

All images use Pexels stock photography:
- Hero images: Construction and architecture photos
- Project cards: Building and infrastructure photos
- Team profiles: Professional headshots
- Blog posts: Industry-relevant imagery

## Page-Specific Notes

### Homepage
- Full hero carousel with 3 slides
- Statistics section (500+ projects, 15 years, 25 countries)
- 4 service cards
- 3 featured projects
- 3 testimonials (on dark navy background)
- Final CTA section with crest watermark

### About
- Single hero (no carousel, abstract background)
- Company story + values grid
- Timeline with 4 milestones
- 3 team member cards

### Services
- Single hero
- 6 detailed service cards
- Each card shows key deliverables
- Final CTA section

### Projects
- Single hero
- 6 project cards in grid
- Each project has sector tag

### Blog
- Single hero
- 6 blog cards in grid
- Dynamic blog post pages (6 static paths)

### Contact
- Shorter hero
- 2-column layout (form + info)
- Global offices listing
- Map placeholder

## Theme Colors Usage

- **Royal Navy** (`#0B132B`): Primary text, CTA backgrounds, dark sections
- **Royal Gold** (`#D4AF37`): Accents, buttons, links, highlights, icons
- **Ivory** (`#FAF6F0`): Body background, light section backgrounds
- **Muted Rose** (`#8B6B5E`): Secondary text, descriptions

## Typography Scale

- H1: 5xl (mobile) to 7xl (desktop) - ~72px
- H2: 3xl to 4xl - ~36-48px
- H3: 2xl to 3xl - ~24-30px
- Body: base - 16px
- Small: sm - 14px

## Responsive Breakpoints

- Mobile: < 640px (sm)
- Tablet: 640px - 1024px (md-lg)
- Desktop: > 1024px (lg+)

## Animation Strategy

- Hero transitions: Opacity fade, 700ms
- Card reveals: whileInView with stagger
- Hover effects: Scale to 1.05, lift with shadow
- Button interactions: Scale + opacity
- Form submission: Loading state + success animation

## Accessibility Features

- All images have alt text or aria-labels
- Buttons have descriptive labels
- Form inputs have associated labels
- Keyboard navigation works throughout
- Focus indicators on interactive elements
- Color contrast meets WCAG AA
- Semantic HTML structure

## Performance Optimizations

- Next.js Image component for optimization
- Static generation for all pages
- Code splitting by route
- Lazy loading for images
- Minimal JavaScript for static content

## Browser Support

- Modern browsers (last 2 versions)
- Chrome, Firefox, Safari, Edge
- Mobile Safari, Chrome Mobile
- No IE support required

---

This website is ready for:
- Content updates (replace placeholder text)
- Image swaps (add real photos)
- Backend integration (connect forms to API)
- Analytics setup
- SEO optimization
- Deployment to hosting platform
