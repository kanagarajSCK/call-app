# SpeakWorld

SpeakWorld is a premium English-speaking practice platform where real learners connect through live voice calls, AI-guided topics, progress feedback, rooms, chat, and safety tooling.

This repository is a production-oriented starter monorepo for:

- Expo React Native mobile app
- NestJS API
- PostgreSQL Prisma schema
- Next.js admin dashboard
- Product, UX, security, scalability, and roadmap documentation

## Apps

- `apps/mobile` - Expo Router mobile application
- `apps/api` - NestJS backend architecture and feature modules
- `apps/admin` - Next.js moderation and operations dashboard
- `packages/database` - Prisma schema for PostgreSQL
- `docs` - PRD, user flows, design system, roadmap, and architecture

## Quick Start

```bash
npm install
npm run mobile
npm run api
npm run admin
```

## Required Services

Configure these before production launch:

- Clerk for authentication
- Stream Audio SDK for voice calls
- RevenueCat and Razorpay for payments
- Firebase Cloud Messaging and Analytics
- Cloudinary for media storage
- PostgreSQL for core data

Use `.env.example` as the checklist for required environment variables.

