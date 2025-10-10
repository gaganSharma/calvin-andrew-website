# Regal MES Consultancy Website

A production-ready, modern corporate website for Regal MES Consultancy - a B2B consultancy specializing in MES (Manufacturing Execution Systems) for architecture and civil engineering.

## 🎨 Design Features

- **Modern Royal Theme**: Corporate royal navy and gold color palette
- **Typography**: Playfair Display for headings, Inter for body text
- **Responsive Design**: Mobile-first approach with breakpoints for all devices
- **Animations**: Smooth Framer Motion animations throughout
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation

## 🏗️ Tech Stack

- **Framework**: Next.js 13 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom royal theme
- **Animations**: Framer Motion
- **UI Components**: Shadcn/ui
- **Icons**: Lucide React
- **Notifications**: Sonner (toast notifications)
- **Fonts**: Google Fonts (Playfair Display, Inter)

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout with navbar & footer
│   ├── page.tsx                # Homepage
│   ├── about/page.tsx          # About page
│   ├── services/page.tsx       # Services page
│   ├── projects/page.tsx       # Projects portfolio
│   ├── blog/
│   │   ├── page.tsx            # Blog listing
│   │   └── [slug]/             # Dynamic blog post pages
│   ├── contact/page.tsx        # Contact page with full form
│   ├── privacy/page.tsx        # Privacy policy
│   ├── terms/page.tsx          # Terms of service
│   └── not-found.tsx           # 404 page
├── components/
│   ├── Navbar.tsx              # Navigation with mobile menu
│   ├── Footer.tsx              # Footer with mini form
│   ├── HeroCarousel.tsx        # 3-slide hero with form overlay
│   ├── MiniForm.tsx            # Small contact form (hero & footer)
│   ├── ContactFormFull.tsx     # Large contact form (contact page)
│   ├── ServiceCard.tsx         # Service display component
│   ├── ProjectCard.tsx         # Project display component
│   ├── BlogCard.tsx            # Blog post card
│   ├── Testimonial.tsx         # Client testimonial component
│   └── ProfileCard.tsx         # Team member card
└── public/
    └── assets/
        ├── crest.svg           # Company crest/logo
        └── *.jpg               # Hero images (placeholders)
```

## 🎯 Key Features

### Forms
1. **Mini Forms** (Name, Email, Message):
   - Hero carousel overlay on every slide (homepage)
   - Footer contact form (all pages)

2. **Full Contact Form** (Contact page):
   - Name, Email, Message fields
   - Optional "MES Assessment" checkbox
   - Client-side validation
   - Success/error states with toast notifications
   - Mock submission (1s delay)

### Pages

#### Homepage
- 3-slide hero carousel with mini form overlay
- Company introduction with statistics
- 4 service cards
- 3 featured projects
- 3 client testimonials
- CTA section with crest watermark

#### About
- Hero section with abstract background
- Company story and values
- Timeline with milestones (2010-2024)
- Team profiles (3 members)

#### Services
- Hero section
- 6 detailed service cards with deliverables
- CTA section

#### Projects
- Hero section
- 6 project case studies
- Sector tags and outcomes

#### Blog
- Hero section
- 6 blog post cards
- Tags, author, date
- Individual blog post pages with related posts

#### Contact
- Hero section
- Full contact form
- Contact information cards
- Global offices list
- Map placeholder

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Production

```bash
npm run start
```

## 🎨 Color Palette

- **Royal Navy**: `#0B132B` - Primary dark color
- **Royal Gold**: `#D4AF37` - Accent/CTA color
- **Ivory**: `#FAF6F0` - Background color
- **Muted Rose**: `#8B6B5E` - Text accent
- **Glass**: `rgba(255,255,255,0.06)` - Overlay effects

## 📝 Content

All content is placeholder data showcasing a B2B MES consultancy. Includes:

- 500+ projects, 15 years, 25 countries (statistics)
- 6 service offerings
- 6 project case studies
- 6 blog posts
- 3 team member profiles
- 3 client testimonials

## 🔧 Form Functionality

Forms include:
- Client-side validation (required fields)
- Loading states during submission
- Success toast notifications
- Mock submission with 1-second delay
- Form reset after successful submission

**Note**: Forms do not connect to a backend - they simulate submission for demonstration purposes.

## 📱 Responsive Design

- Mobile: Stacked layout, hamburger menu
- Tablet: 2-column grids
- Desktop: Full multi-column layouts
- Hero forms: Overlay on desktop, bottom section on mobile

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels for icons and buttons
- Keyboard navigation support
- Focus states on interactive elements
- Alt text for images
- Color contrast ratios meet WCAG AA standards

## 🎭 Animations

Framer Motion animations include:
- Hero slide transitions
- Scroll-triggered reveals (whileInView)
- Hover effects (scale, lift)
- Page transitions
- Form submission states

## 📦 Assets

The project uses:
- Custom SVG crest logo
- Pexels stock photography for hero images and cards
- Placeholder images for projects and team members

## 🌐 Deployment

This project is configured for static export and can be deployed to:
- Vercel (recommended)
- Netlify
- Any static hosting service

## 📄 License

This is a prototype template for demonstration purposes.

---

**Regal MES Consultancy** - Where Precision Meets Progress
