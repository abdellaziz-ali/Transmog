Business Requirements Document (BRD)
Project: Destiny 2 — Transmog Temple

Version: 1.0
Prepared by: Abdullaziz Said (Azizo)
Date: October 2025

1. Project Overview

Transmog Temple is a Destiny 2 fashion and style hub built for Guardians who love customization and individuality.
The platform allows users to build, showcase, and rate Guardian outfits, explore shader combinations, and participate in weekly fashion events.

It integrates with the Bungie API for armor and shader data while using custom rendering and community-driven features to create a stylish, interactive experience.

2. Objectives

Provide players with a visual outfit builder using Destiny 2 armor and shader data.

Create a community hub where users can share outfits and vote on “Drip Ratings.”

Allow API-based integration to pull player loadouts and shaders.

Encourage creativity through weekly fashion challenges and curated themes.

Build a scalable and visually rich web experience optimized for both desktop and mobile.

3. Target Users
User Type	Description	Goals
Casual Player	Wants to try different looks for fun	Build and share creative outfits
Fashion Enthusiast	Focused on aesthetic and armor matching	Get community recognition and feedback
Streamer/Influencer	Creates Destiny fashion content	Showcase outfits and engage followers
Collector	Owns large armor collections	Track shaders and ornaments visually
4. Core Features
4.1 Guardian Outfit Builder

Purpose: Build and preview custom Guardian looks.
Details:

Select class (Titan, Hunter, Warlock)

Choose armor pieces (Helmet, Gauntlets, Chest, Legs, Class Item)

Apply shaders to individual pieces

Preview in 2D or 3D view

Save and export outfit (image or link)

Optional: Import user’s real loadout via Bungie OAuth

API Use:

Destiny2/Manifest (to fetch armor/shader definitions)

Destiny2/{membershipType}/Profile/{membershipId}/Character/{characterId} (for equipped gear, if logged in)

4.2 “Drip Rating” System

Purpose: Community-driven rating system for submitted outfits.
Details:

Registered users can submit outfits (image + shader combo list)

Other users can upvote or downvote (Drip/Slip)

Display “Top 10 Drips of the Week”

Prevent duplicate votes per account

Backend Needs:

Database (e.g., MongoDB, PostgreSQL)

Authentication (email, Bungie, or social login)

Voting logic + moderation tools

4.3 Shader & Armor Search Engine

Purpose: Let users discover shaders and armor by appearance.
Details:

Search armor pieces by name, source, or visual tag (e.g., “metallic,” “glow”)

Filter shaders by color palette (RGB-based)

Option to preview how shaders look on specific armor types

API Use:

DestinyInventoryItemDefinition

Shader metadata parsed for color info

4.4 Weekly Fashion Themes

Purpose: Keep engagement high via rotating style contests.
Details:

Admins set a weekly theme (e.g., “Dark Future,” “Solar Royalty”)

Users submit themed outfits

Voting and leaderboard active for 7 days

Winners featured on homepage

Backend Logic:

Weekly cron job to rotate active theme

Themed submissions tagging and filtering

4.5 User Profiles

Purpose: Allow personalization and history tracking.
Details:

Basic user profile (username, bio, avatar)

Showcase of their submitted outfits

Drip Rating average

Link to Bungie profile if connected

4.6 Admin Dashboard

Purpose: Content moderation and theme management.
Details:

Manage themes and winners

Moderate inappropriate submissions

View analytics (submissions, votes, users)

5. Non-Functional Requirements
Category	Description
Performance	Fast load times (<2s for home page), optimized caching of item data.
Scalability	Architecture supports thousands of concurrent users.
Security	Bungie OAuth2 for authentication, HTTPS enforced, XSS protection.
Responsiveness	Fully mobile-optimized (Tailwind or similar).
Localization	English first, Arabic optional in v2.
Accessibility	WCAG 2.1 compliant color contrasts and keyboard navigation.
6. Technical Architecture
Frontend:

Framework: Next.js (React) or Vue.js

Styling: TailwindCSS

3D Visualization: WebGL / Three.js (optional for 3D Guardian)

State Management: Zustand / Redux

Backend:

Server: Node.js (Express.js or NestJS)

Database: MongoDB / PostgreSQL

Auth: Bungie OAuth2 + JWT

Storage: AWS S3 or Firebase for images

Scheduler: Cron (for weekly theme rotation)

API Integrations:

Bungie.net REST API for Manifest and Player data

Firebase / Supabase for real-time voting updates

7. Data Flow Example

User builds outfit → Saves → Backend stores JSON + image → Other users vote → Leaderboard updates weekly.
If user logs in with Bungie:

User authorizes Bungie OAuth

Backend fetches their loadout

System auto-fills armor pieces for faster building

8. UI/UX Design Guidelines

Modern sci-fi interface (matching Destiny 2 aesthetic)

Glowing hover states, black/dark-blue background with gold highlights

Armor cards with hover previews

“Drip Meter” visual (animated rating bar)

Seamless 2D → 3D toggle

9. Milestone Plan (for Curser AI / Dev Team)
Sprint	Duration	Deliverables
Sprint 1	Week 1–2	Setup project structure, Bungie API connection, Manifest caching
Sprint 2	Week 3–4	Outfit Builder UI + armor/shader selection
Sprint 3	Week 5–6	Drip Rating system (frontend + backend)
Sprint 4	Week 7–8	Weekly themes module + user submissions
Sprint 5	Week 9–10	Authentication, profile pages, admin dashboard
Sprint 6	Week 11–12	3D rendering (optional) + testing + deployment
10. Success Metrics

5,000+ registered users in first 3 months

1,000+ outfit uploads weekly

Average session duration > 5 minutes

<1% server error rate

Positive community engagement (Drip voting participation rate > 50%)

11. Future Enhancements (v2 Ideas)

AI Shader Matchmaker: Suggest shaders based on uploaded armor image

Clan fashion competitions

Integration with D2 Armor Picker and DIM builds

Mobile app companion (React Native)

AR preview using phone camera overlay