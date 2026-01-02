# Personal Journal App Design Guidelines
**Late-Night Café Aesthetic**

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Notion's clean content hierarchy and Apple Notes' comfortable writing experience, filtered through the lens of intimate café ambiance. Think cozy, inviting, personal sanctuary for thoughts.

## Core Design Principles
1. **Warmth & Intimacy**: Every element should feel like settling into a favorite corner booth
2. **Soft Focus**: Gentle visual hierarchy that guides without demanding
3. **Tactile Comfort**: UI elements that invite interaction through rounded, approachable forms
4. **Breathing Space**: Generous padding that creates calm, unhurried feeling

## Typography System
**Primary Font**: Inter or SF Pro Display for UI elements
**Content Font**: Merriweather or Georgia for journal entries (serif for reading comfort)

**Scale**:
- Page titles: text-3xl font-medium
- Section headers: text-xl font-medium
- Body text (journal): text-base leading-relaxed
- UI labels: text-sm
- Metadata/timestamps: text-xs opacity-70

## Layout System
**Spacing Primitives**: Tailwind units of 3, 4, 6, 8, 12
- Component padding: p-6 to p-8
- Section spacing: space-y-6 to space-y-8
- Container max-width: max-w-4xl for writing area, max-w-7xl for dashboard

**Grid Structure**:
- Sidebar: w-64 (calendar/navigation)
- Main content: flex-1 with comfortable margins
- Right panel (mood tracker): w-80 on desktop, hidden on mobile

## Component Library

### Navigation
- Fixed sidebar with rounded-2xl container
- Soft shadow elevation (shadow-lg with blur)
- Icons from Heroicons (outline style)
- Active states with subtle background fills

### Calendar View
- Monthly grid with rounded-xl date cells
- Writing streak indicators as small dots beneath dates
- Hover states with gentle scale transform (scale-105)
- Current day with distinct subtle ring

### Mood Tracker
- Emoji-based mood selection (5-7 options)
- Circular buttons with generous touch targets (min w-12 h-12)
- Mood history as small inline timeline
- Soft glow effect on selected mood

### Rich Text Editor
- Clean toolbar with rounded-full button groups
- Formatting options: Bold, Italic, Headings, Lists, Quotes
- Distraction-free writing mode toggle
- Character/word count in corner with low opacity

### Daily Streak Widget
- Card-style component with rounded-2xl
- Large number display for current streak
- Mini calendar heatmap showing activity
- Encouraging micro-copy

### Entry Cards (Journal List)
- Rounded-2xl cards with soft shadows
- Entry preview (2-3 lines) with fade
- Timestamp and mood indicator
- Subtle hover lift effect

## Layout Compositions

### Dashboard View
Three-column layout:
- Left: Calendar sidebar with streak widget below
- Center: Recent entries list or active editor
- Right: Mood tracker and quick stats

### Writing View
Focused two-column:
- Left: Minimal navigation + date/mood selector
- Center: Full-width editor (max-w-3xl) with breathing room
- Collapsible formatting toolbar

### Archive/Search View
Single column with filters:
- Top: Search bar with rounded-full input
- Filters: Mood, date range, tags (chip-style)
- Grid of entry cards below

## Interaction Patterns
- Gentle fade-in animations for page transitions (150-200ms)
- Smooth height animations for expanding cards
- Subtle hover states (opacity-80, slight scale)
- No jarring animations - everything feels organic
- Auto-save with quiet confirmation toast

## Spacing & Rhythm
**Consistent padding**:
- Cards: p-6
- Sections: py-8
- Page containers: px-6 md:px-12

**Border radius**:
- Buttons/inputs: rounded-xl
- Cards: rounded-2xl
- Modals: rounded-3xl

## Visual Hierarchy
1. **Primary actions**: Larger, more prominent (New Entry button)
2. **Content**: Maximum reading comfort with generous line-height
3. **Metadata**: Smaller, lower opacity for context without distraction
4. **Ambient elements**: Soft backgrounds, subtle borders

## Accessibility
- Minimum touch targets: 44x44px
- Focus rings on all interactive elements (ring-2 ring-offset-2)
- Keyboard navigation throughout
- Clear contrast for text readability despite warm ambiance

## Images
**Background ambient texture**: Subtle noise/grain overlay across main canvas for tactile café feeling (very low opacity)
**Empty states**: Warm illustrations of coffee cups, journals, soft lighting - use as decorative elements in empty calendar days or when no entries exist

This design creates an intimate, personal space that encourages daily reflection while feeling as comfortable as your favorite late-night writing spot.