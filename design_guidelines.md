# Design Guidelines: Countdown Milestone Application

## Authentication & User Profile
**No authentication required** - This is a single-user utility app with local data storage.

**Settings/Profile Screen:**
- User customizable avatar (1 preset: minimal clock icon avatar)
- Display name field (default: "Time Keeper")
- App preferences:
  - Theme toggle (Light/Dark mode)
  - Notification preferences for milestone alerts
  - Time format preferences (12h/24h)

## Navigation Architecture

**Stack-Only Navigation:**
- Main Screen: Milestone List (home)
- Add/Edit Milestone: Modal presentation
- Settings: Stack screen (accessed via header gear icon)

**Main Screen Header:**
- Transparent background
- Right button: Settings gear icon
- Right button (secondary): Add milestone "+" icon
- Title: "Milestones"

## Screen Specifications

### 1. Milestone List Screen
**Purpose:** Display all active countdowns with real-time elapsed time updates

**Layout:**
- Custom transparent header with right-aligned Settings and Add buttons
- Scrollable list of milestone cards
- Empty state when no milestones exist (centered illustration + "Add your first milestone" text)
- Safe area insets: top = headerHeight + 24px, bottom = insets.bottom + 24px

**Components:**
- **Milestone Cards:** Each card displays:
  - Milestone title (bold, 18px)
  - Large countdown display in monospace font (Y:M:D:H:M:S:Ms format)
  - Labels beneath each time unit
  - Milestone date/time in smaller text
  - Swipe-to-delete gesture with red background reveal
  - Tap to edit functionality
  - Card elevation: subtle shadow (shadowOffset: {width: 0, height: 1}, shadowOpacity: 0.08, shadowRadius: 2)
- **Floating Action Button (FAB):** Position: bottom-right corner, 16px from edges
  - Primary color (#1976D2)
  - "+" icon in white
  - Elevation: shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2
  - Safe area: bottom = insets.bottom + 80px

### 2. Add/Edit Milestone Modal
**Purpose:** Create or modify milestone with date/time picker

**Layout:**
- Modal presentation (slides up from bottom)
- Header with "Cancel" (left) and "Save" (right) buttons
- Form content (scrollable if keyboard is visible)
- Safe area insets: top = 24px, bottom = insets.bottom + 24px

**Components:**
- Title input field (placeholder: "Milestone name")
- Date picker (native iOS/Android style)
- Time picker (native iOS/Android style)
- Form fields use material design outlined style
- Submit/cancel buttons in header (not below form)

### 3. Settings Screen
**Purpose:** User preferences and app configuration

**Layout:**
- Standard navigation header with back button
- Scrollable grouped list
- Safe area insets: top = 24px, bottom = insets.bottom + 24px

**Components:**
- Profile section: Avatar + Name field
- Preferences toggle switches
- Nested navigation to "About" screen

## Design System

### Color Palette (User-Specified)
- **Primary:** #1976D2 (Material Blue) - FAB, active elements, links
- **Secondary:** #424242 (Dark Grey) - Secondary text, icons
- **Background:** #FAFAFA (Light Grey) - Screen background
- **Card Background:** #FFFFFF (White)
- **Text:** #212121 (Near Black) - Primary text
- **Accent:** #FF5722 (Deep Orange) - Delete actions, alerts
- **Success:** #4CAF50 (Green) - Confirmations

### Dark Mode Palette
- **Background:** #121212
- **Card Background:** #1E1E1E
- **Text:** #FFFFFF
- **Secondary Text:** #B0B0B0

### Typography
- **Time Display:** SF Mono (iOS) / Roboto Mono (Android)
  - Countdown numbers: 48px bold
  - Time unit labels: 12px regular, uppercase
- **Titles:** System default
  - Milestone titles: 18px semibold
  - Screen headers: 20px bold
- **Body:** System default 16px regular
- **Caption:** System default 14px regular

### Spacing Scale
- xs: 4px
- sm: 8px
- md: 12px
- lg: 16px (standard padding, user-specified)
- xl: 24px
- xxl: 32px

### Component Specifications

**Milestone Card:**
- Padding: 16px (user-specified)
- Border radius: 12px
- Margin between cards: 12px
- Background: Card Background color
- Countdown display: Monospace font, centered alignment
- Time format: "05:02:15:08:30:45:234" with labels "Y  M  D  H  M  S  Ms" beneath

**Touchable Feedback:**
- All buttons: Scale down to 0.95 on press
- Cards: Opacity 0.7 on press
- FAB: Scale to 0.95 + opacity 0.9 on press

**Icons:**
- Use Feather icons from @expo/vector-icons
- Settings: "settings" icon
- Add: "plus" icon
- Delete: "trash-2" icon
- Edit: "edit-2" icon

### Critical Assets
1. **Empty State Illustration:** Minimalist clock icon with dashed circle (generate as SVG component)
2. **Profile Avatar Preset:** Simple stopwatch/timer icon in circular frame (generate 1 option)

### Accessibility
- All interactive elements minimum 44x44pt touch target
- High contrast ratios (4.5:1 minimum for text)
- VoiceOver/TalkBack support for countdown updates
- Haptic feedback on swipe-to-delete and FAB press
- Dynamic type support for all text elements

### Animation & Interaction
- Countdown updates: Smooth 100ms animation on number changes
- Card deletion: Swipe gesture with spring animation
- Modal presentation: Standard iOS/Android slide-up with 300ms duration
- FAB: Rotate 45° when pressed ('+' becomes 'x' visually)