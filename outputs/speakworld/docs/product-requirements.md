# SpeakWorld Product Requirements Document

## Vision

SpeakWorld helps learners become confident English speakers by connecting them with real people for safe, structured, AI-supported voice practice.

## Target Users

- Students preparing for classes and exams
- IELTS and TOEFL learners
- Job seekers practicing interviews
- Professionals improving workplace communication
- Freelancers speaking with international clients

## Positioning

SpeakWorld should feel more premium, focused, and trustworthy than social language apps. The product promise is simple: open the app, find the right speaking partner fast, speak safely, and leave with useful feedback.

## Core Jobs

- Find a speaking partner quickly
- Practice with relevant conversation topics
- Stay safe during live calls
- Track fluency progress over time
- Build consistency through streaks and XP
- Upgrade for better matching and coaching

## MVP Scope

- Clerk authentication with email, Google, Apple, OTP, and password recovery
- Profile setup with country, gender, language, level, goals, bio, and interests
- Smart random matching with gender, level, country, online, and interest filters
- Stream-powered audio calls with mute, speaker, timer, reconnect, report, block, and end
- AI topic generation before calls
- AI feedback summary after calls
- XP, streaks, badges, and level progression
- Friends, favorites, requests, chat basics, and message status
- Public rooms for IELTS, TOEFL, interviews, technology, and travel
- Safety reports, blocks, abuse detection hooks, and moderation queue
- Free, Premium, and Premium Plus subscription tiers
- Admin dashboard for users, reports, rooms, subscriptions, and analytics

## Success Metrics

- Activation: profile completion rate above 70 percent
- Matching: median time to matched call below 20 seconds
- Quality: completed calls above 65 percent of accepted matches
- Retention: D7 retention above 25 percent for MVP
- Monetization: trial-to-paid conversion above 5 percent
- Safety: report response SLA below 12 hours

## User Flow

1. User opens app and sees premium onboarding.
2. User signs in with Clerk.
3. User completes profile and chooses goals.
4. User lands on matching home.
5. User selects filters and topic.
6. User starts searching.
7. System finds a compatible online user.
8. Both users accept the call.
9. Call starts with AI topic card and safety controls.
10. User can mute, switch speaker, report, block, reconnect, or end.
11. After call, AI feedback and XP rewards appear.
12. User can add partner as friend, chat, or start another call.
13. Admin reviews safety reports and platform analytics.

## UI/UX Design System

### Brand Feel

- Premium, calm, global, trustworthy
- Dark-first interface with glass panels and soft highlights
- Voice-first, human-first interactions
- Motion should feel smooth and helpful, not decorative

### Colors

- Primary: `#7C3AED`
- Secondary: `#9333EA`
- Background: `#0F172A`
- Surface: `#1E293B`
- Success: `#22C55E`
- Danger: `#EF4444`
- Text: `#F8FAFC`
- Muted text: `#94A3B8`
- Border: `rgba(148, 163, 184, 0.18)`

### Components

- Glass cards for topic, profile, safety, and stats modules
- Segmented controls for gender and filter selection
- Bottom tab navigation for Home, History, Topics, Messages, and Profile
- Circular avatar call states with animated rings
- Large destructive end-call button
- Compact chips for interests, levels, and goals

## Complete Figma Screen List

- Splash
- Onboarding
- Email sign up
- Email login
- Google and Apple auth handoff
- OTP login
- Forgot password
- Account recovery
- Profile setup step 1: identity
- Profile setup step 2: languages and level
- Profile setup step 3: interests and goals
- Home matching
- Filter drawer
- Searching partner
- Match found
- Incoming call
- Active call
- Reconnecting call
- Report user
- Block confirmation
- Post-call AI feedback
- XP reward
- Friend profile
- Friend requests
- Friend list
- Chat list
- Chat detail
- Voice message recorder
- Public rooms list
- Room detail
- Raise hand queue
- Lessons home
- Lesson detail
- Dashboard stats
- Subscription paywall
- Payment success
- Notifications
- Settings
- Safety center
- Admin login
- Admin overview
- Admin users
- Admin reports
- Admin rooms
- Admin subscriptions
- Admin analytics

## Revenue Model

- Free: 10 calls per day, basic matching, ads
- Premium: unlimited calls, gender filters, advanced matching, no ads, priority queue
- Premium Plus: AI coach, detailed analytics, unlimited history, VIP badge
- Add-ons: IELTS practice packs, interview prep packs, corporate learner seats

## Roadmap

### MVP

- Ship core auth, matching, calls, AI topics, basic feedback, safety, subscriptions, and admin moderation.

### Version 2

- Group rooms with speaker roles, richer chat, advanced AI feedback, detailed analytics, friend discovery, referral rewards, and content moderation automation.

### Version 3

- AI role-play partners, live transcript coaching, teacher marketplace, corporate dashboards, regional communities, gamified leagues, and adaptive lesson plans.

