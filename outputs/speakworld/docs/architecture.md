# SpeakWorld Architecture

## Folder Structure

```text
speakworld/
  apps/
    mobile/
      app/
      src/components/
      src/features/
      src/lib/
    api/
      src/modules/
    admin/
      app/
  packages/
    database/
      prisma/schema.prisma
  docs/
```

## API Architecture

The API is a modular NestJS service. Clerk handles identity, while the API stores application profiles, matching state, calls, safety events, payments, analytics events, and AI feedback.

### Modules

- `auth` validates Clerk sessions and syncs users.
- `matching` ranks online candidates by level, goals, interests, country, age, gender, and connection quality.
- `calls` creates Stream call tokens, tracks call lifecycle, and stores call summaries.
- `ai` generates topics and post-call feedback.
- `safety` records reports, blocks, moderation signals, and admin decisions.
- `payments` receives RevenueCat and Razorpay events.
- `rooms` manages public speaking rooms and speaker queues.
- `chat` stores message metadata and media references.
- `notifications` sends FCM push notifications.

## Matching Algorithm

Score each candidate with weighted criteria:

- Same English level: 30
- Similar goals: 20
- Shared interests: 20
- Online and recently active: 15
- Country preference: 10
- Connection quality: 15
- New-user boost: 5
- Safety penalty: negative 100 for blocks or active restrictions

Premium users receive priority queue placement. Premium Plus users receive AI topic personalization and deeper feedback.

## Backend Architecture

- API: NestJS REST endpoints with future WebSocket gateway for live presence
- Database: PostgreSQL via Prisma
- Voice: Stream Audio SDK for low-latency calls
- Auth: Clerk JWT verification
- Storage: Cloudinary signed uploads
- Notifications: Firebase Cloud Messaging
- Analytics: Firebase client events and server-side event stream
- Payments: RevenueCat subscription state plus Razorpay payment records

## Security Architecture

- Clerk handles authentication, MFA-ready identity, social auth, and recovery.
- API requires verified Clerk session tokens on private routes.
- Users cannot call themselves, blocked users, banned users, or users outside safety eligibility.
- Reports create immutable moderation records.
- Admin actions are audited.
- PII fields are minimized and encrypted at rest where supported.
- Cloudinary uploads use signed presets and content-type validation.
- Payment webhooks validate provider signatures.
- Rate limits protect login-adjacent API routes, matching, reports, and chat sends.
- Abuse detection hooks inspect reports, spam behavior, fake-account signals, and repeated call drops.

## Scalability Plan

- Keep matching state in Redis for low-latency online queues.
- Store source-of-truth entities in PostgreSQL.
- Split analytics events into a warehouse pipeline once volume grows.
- Use background workers for AI feedback, notifications, payments, and moderation scoring.
- Cache profile summaries for matching.
- Partition high-volume messages and call events by month at scale.
- Use regional Stream infrastructure for call quality.
- Add feature flags for marketplace, rooms, and AI coach experiments.

## Development Roadmap

1. Product foundation: auth, profile, theme, navigation, schema.
2. Matching MVP: filters, queue, candidate scoring, match acceptance.
3. Calling MVP: Stream token service, call screen, call lifecycle events.
4. Safety MVP: report, block, moderation queue, admin actions.
5. AI MVP: topic generation and feedback summary.
6. Monetization: RevenueCat entitlements, Razorpay records, paywall.
7. Social layer: friends, favorites, chat, voice messages.
8. Rooms: public rooms, speaker roles, raise-hand flow.
9. Learning: lessons, challenges, XP, streaks, badges.
10. Launch readiness: observability, QA, App Store and Play Store assets.

