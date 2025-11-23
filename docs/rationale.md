# Design Rationale

This project is my redesign of a cross-platform React Native app so it works better on mobile, tablet, and desktop. The goal was to make one app feel like the same brand everywhere, but still follow platform expectations. Before this, the whole app looked like a mobile layout stretched across every screen, which felt weird on desktop and tablet. This update fixes that by changing the layout, spacing, and navigation based on the device size.

## Mobile (iOS/Android)
Mobile users mainly use touch, so this version stays simple and stacked. Buttons stay big, cards are full-width, and the bottom navigation is easy to reach with your thumb. Everything is designed for portrait mode and quick taps.

## Tablet (iPad/Android Tablet)
Tablet screens are bigger, so I added more space and spread things out more. The layout adjusts so it doesn’t feel too empty or too cramped. Buttons don’t need to be as huge as mobile, but still need to be comfortable to tap. The UI can work in portrait or landscape.

## Desktop/Web
Desktop users use a mouse and keyboard, so hover effects, pointer cursors, and tighter spacing make the app feel more natural. The navigation moves to the top, and the wide screen is used with centered content and more breathing room. Cards expand more, and the layout no longer feels like a blown-up phone screen.

## Why These Decisions Make Sense
Each platform expects different interaction patterns. Touch, mouse, and keyboard all feel different, so the UI needs to match that. The redesign keeps the same colors, fonts, and overall style, but the layouts change so the app feels natural on every device. This redesign also makes it easier to maintain because the code is now organized with responsive logic and platform-specific layouts.
