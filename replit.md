# Milestones - React Native Countdown App

## Overview

Milestones is a single-user React Native mobile application built with Expo that allows users to track elapsed time since important life events. The app displays real-time countdowns for each milestone, showing years, months, days, hours, minutes, seconds, and milliseconds that have passed since the milestone date. The application uses local storage for data persistence and requires no authentication or backend services.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Platform**
- React Native 0.81.5 with Expo SDK 54
- TypeScript for type safety
- React 19.1.0 with experimental React Compiler enabled
- New React Native architecture enabled for improved performance

**Navigation Structure**
- Stack-based navigation using React Navigation Native Stack
- Three main screens: Milestone List (home), Add/Edit Milestone (modal), Settings (stack screen)
- No tab navigation - simple linear flow with modal presentations

**State Management**
- React Context API for milestone data management (MilestoneContext)
- Local component state for UI interactions and form handling
- No external state management libraries (Redux, MobX, etc.)

**UI/UX Design Patterns**
- Custom theming system with light/dark mode support
- Reanimated v4 for smooth animations (spring physics, gesture interactions)
- Native gesture handling via react-native-gesture-handler
- Haptic feedback integration for tactile user interactions
- Safe area handling for notched devices and modern screen layouts

**Component Architecture**
- Themed components (ThemedView, ThemedText) for consistent styling
- Screen wrapper components (ScreenScrollView, ScreenKeyboardAwareScrollView, ScreenFlatList) that handle safe areas and keyboard behavior
- Reusable UI primitives: Button, Card, FloatingActionButton
- Custom date/time picker implementation (SimpleDateTimePicker) - no native picker dependencies

**Key Architectural Decisions**

1. **Local-First Data Architecture**
   - Problem: Simple single-user app needs persistent storage
   - Solution: AsyncStorage for local JSON serialization of milestones
   - Rationale: No backend complexity, instant data access, works offline
   - Trade-off: Data exists only on device (acceptable for personal utility app)

2. **Real-Time Countdown Updates**
   - Problem: Display continuously updating elapsed time with millisecond precision
   - Solution: Component-level useEffect intervals that recalculate elapsed time
   - Implementation: Each MilestoneCard manages its own update timer
   - Trade-off: Multiple timers vs. centralized timing (chosen for component isolation)

3. **Custom Date/Time Picker**
   - Problem: Native pickers have inconsistent UX across platforms
   - Solution: Modal-based custom picker with manual input fields
   - Rationale: Consistent experience, full control over styling
   - Alternative: Platform-native pickers (@react-native-community/datetimepicker)

4. **Transparent Header Navigation**
   - Problem: Maximize screen space for milestone cards
   - Solution: Transparent headers with blur effects (iOS) and solid backgrounds (Android/Web)
   - Implementation: Platform-specific styling in screenOptions.ts

5. **Theme System**
   - Problem: Support light/dark modes with consistent colors
   - Solution: Centralized theme constants with useTheme hook
   - Structure: Elevation-based background colors (root, default, secondary, tertiary)
   - Note: Current implementation has theme toggle UI but may need persistence logic

### External Dependencies

**Core React Native Ecosystem**
- `expo` - Framework for React Native development with managed workflow
- `react-native-reanimated` - High-performance animations and gestures
- `react-native-gesture-handler` - Native gesture recognition
- `react-native-screens` - Native navigation primitives
- `react-native-safe-area-context` - Safe area insets for modern devices

**Navigation**
- `@react-navigation/native` - Navigation framework
- `@react-navigation/native-stack` - Native stack navigator
- `@react-navigation/elements` - Shared navigation components
- `@react-navigation/bottom-tabs` - Tab navigation (installed but not used)

**Storage**
- `@react-native-async-storage/async-storage` - Local key-value storage for milestone persistence

**UI Enhancements**
- `@expo/vector-icons` - Icon library (Feather icons used throughout)
- `expo-blur` - Blur effects for iOS header backgrounds
- `expo-glass-effect` - Liquid glass UI effects
- `expo-haptics` - Tactile feedback for interactions
- `expo-symbols` - SF Symbols support

**Keyboard & Input**
- `react-native-keyboard-controller` - Advanced keyboard handling
- Custom SimpleDateTimePicker component (no external picker library)

**Development Tools**
- `babel-plugin-module-resolver` - Path aliasing (`@/` for root imports)
- `eslint` with `eslint-config-expo` - Code linting
- `prettier` - Code formatting
- TypeScript for type checking

**Platform Compatibility**
- Targets iOS, Android, and Web (single SPA output)
- Web fallbacks implemented for native-only features (KeyboardAwareScrollView → ScreenScrollView)

**Data Model**
```typescript
interface Milestone {
  id: string;           // UUID-style string
  title: string;        // User-defined milestone name
  date: Date;          // Milestone timestamp
}
```

**Storage Schema**
- Key: `@milestones`
- Format: JSON array of milestone objects with date strings (parsed to Date objects on load)