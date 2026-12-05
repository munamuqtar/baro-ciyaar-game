# Baro & Ciyaar – Somali learning game for children

## About
Educational game app for children aged 3–9, fully in Somali (standard Maxaa tiri spelling). Mascot: Geelo, a friendly baby camel.

## Tech stack
- React Native + Expo + Expo Router, TypeScript
- expo-audio, react-native-reanimated, gesture-handler, react-native-svg, lottie-react-native
- Local storage: expo-sqlite kv-store (`expo-sqlite/kv-store`) — chosen instead of react-native-mmkv because MMKV does not run in Expo Go
- Backend later (phase 2): Django REST + PostgreSQL

## Rules
- Offline-first: all content and audio bundled in the app
- Must run well on cheap Android phones; keep the app small
- Audio-first: every instruction is spoken (kids can't read yet)
- Big touch targets (min 80px), bright colors, no failing, gentle retry ("Isku day mar kale!")
- No ads, no external links, parent gate before settings
- Content lives in /data files, separate from screen code
- Only use libraries that work in Expo Go

## How we work
I run the app and test on my phone with Expo Go. Work phase by phase, explain simply, and wait for me before moving to the next phase.
