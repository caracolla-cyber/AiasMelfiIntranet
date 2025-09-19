# Design Guidelines: AiasMelfi Corporate Intranet

## Design Approach
**System-Based Approach**: Using enterprise-focused design principles for a professional corporate intranet. Drawing inspiration from Microsoft Fluent Design for clean, productivity-focused interface suitable for internal company use.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Corporate Blue: 210 85% 25% (professional, trustworthy)
- Neutral Gray: 220 10% 95% (backgrounds, subtle elements)
- Text Primary: 220 20% 15% (main content)
- Text Secondary: 220 15% 45% (supporting text)

**Accent Colors:**
- Success Green: 142 70% 45% (confirmations, positive actions)
- Warning Orange: 35 85% 55% (alerts, notifications)

### B. Typography
- **Primary Font**: Inter (via Google Fonts CDN)
- **Headings**: 600 weight, clean hierarchy
- **Body Text**: 400 weight, optimized for readability
- **Interface Elements**: 500 weight for buttons and navigation

### C. Layout System
**Tailwind Spacing Units**: Consistent use of 4, 6, 8, 12, 16, 24
- Small gaps: space-y-4, p-4
- Medium spacing: space-y-6, p-6
- Large sections: space-y-12, p-12
- Container margins: mx-8, my-16

### D. Component Library

**Navigation Cards**:
- Large, clickable card components for the two main links
- Subtle shadow and hover states
- Icon integration with proper spacing
- Clean typography hierarchy

**Header**:
- Company logo prominently displayed
- Clean, minimal design with subtle background
- Responsive layout considerations

**Layout**:
- Centered content with maximum width constraints
- Grid-based layout for navigation cards
- Generous whitespace for professional appearance

### E. Visual Treatment

**Card Design**:
- Subtle border radius (rounded-lg)
- Light shadow for depth (shadow-sm)
- Hover states with gentle elevation increase
- Clean internal padding and spacing

**Professional Aesthetic**:
- Minimal use of animations (subtle hover transitions only)
- Clean lines and geometric shapes
- Emphasis on readability and accessibility
- Corporate-appropriate color usage

## Images

**Company Logo**: 
- Positioned in header area, left-aligned or centered
- Appropriate sizing for corporate branding
- High contrast against background

**Protocol Icon**: 
- Document/hand icon provided by user
- Integrated into the "Protocollo" navigation card
- Sized appropriately for card layout (likely 48x48 or 64x64px)

**HR Icon**: 
- Generic user/people icon for "Dipendente/Collaboratore" link
- Consistent sizing with Protocol icon
- Professional, simple design

**Hero Image**: No large hero image - this is a utility-focused intranet page prioritizing functionality over visual impact.

## Key Principles
- **Functionality First**: Clear, accessible navigation
- **Professional Appearance**: Corporate-appropriate styling
- **Italian Language Support**: Proper typography for Italian text
- **Responsive Design**: Works across desktop and mobile devices
- **Minimal Complexity**: Clean, uncluttered interface suitable for daily business use