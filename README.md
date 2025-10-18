# Transmog Temple - Destiny 2 Fashion Hub

A comprehensive Destiny 2 fashion and style platform built for Guardians who love customization and individuality. Create, showcase, and rate Guardian outfits while participating in weekly themed fashion contests.

## Features

### 🎨 Outfit Builder
- Visual Guardian outfit builder with armor and shader selection
- Support for all three Guardian classes (Titan, Hunter, Warlock)
- Real-time preview with 2D and 3D views
- Integration with Bungie API for authentic armor data

### ⭐ Drip Rating System
- Community-driven rating system for submitted outfits
- Upvote/downvote functionality with "Drip" and "Slip" ratings
- Real-time leaderboards and trending outfits
- User voting history and statistics

### 🏆 Weekly Fashion Themes
- Rotating weekly themed fashion contests
- Prize system for winners and participants
- Theme-specific requirements and guidelines
- Community voting and leaderboards

### 👤 User Profiles
- Personal profile pages with outfit galleries
- Drip rating statistics and achievements
- Social links and customization options
- Bungie account integration

### 🔍 Search & Discovery
- Advanced search for armor pieces and shaders
- Filter by class, rarity, source, and visual tags
- Color-based shader filtering
- Tag-based outfit discovery

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Three.js** - 3D visualization (planned)

### Backend
- **Node.js** - Runtime environment
- **MongoDB** - Database with Mongoose ODM
- **NextAuth.js** - Authentication
- **Bungie API** - Destiny 2 data integration

### Styling
- **Destiny 2 inspired design** - Dark sci-fi aesthetic
- **Responsive design** - Mobile-first approach
- **Custom animations** - Glow effects and transitions
- **Accessibility** - WCAG 2.1 compliant

## Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB database
- Bungie API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/transmog-temple.git
   cd transmog-temple
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Fill in your environment variables:
   ```env
   BUNGIE_API_KEY=your_bungie_api_key
   MONGODB_URI=mongodb://localhost:27017/transmog-temple
   NEXTAUTH_SECRET=your_nextauth_secret
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Set up Bungie API**
   - Visit [Bungie Developer Portal](https://www.bungie.net/en/Application)
   - Create a new application
   - Copy your API key to `.env.local`

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
transmog-temple/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Landing section
│   ├── OutfitBuilder.tsx  # Outfit creation tool
│   ├── DripRating.tsx     # Rating system
│   ├── WeeklyThemes.tsx   # Theme contests
│   └── Footer.tsx         # Site footer
├── lib/                   # Utility libraries
│   ├── bungie-api.ts      # Bungie API client
│   ├── mongodb.ts         # Database connection
│   └── models/            # Database models
│       ├── User.ts        # User schema
│       ├── Outfit.ts      # Outfit schema
│       ├── WeeklyTheme.ts # Theme schema
│       └── Vote.ts        # Vote schema
├── public/                # Static assets
└── README.md             # This file
```

## API Endpoints

### Outfits
- `GET /api/outfits` - List outfits with filtering
- `POST /api/outfits` - Create new outfit
- `POST /api/outfits/[id]/vote` - Vote on outfit
- `GET /api/outfits/[id]/vote` - Get outfit votes

### Themes
- `GET /api/themes` - List weekly themes
- `POST /api/themes` - Create new theme (admin)

### Users
- `GET /api/users/[id]` - Get user profile
- `PUT /api/users/[id]` - Update user profile

## Database Schema

### User
- Basic profile information
- Bungie account integration
- Preferences and settings
- Statistics and achievements

### Outfit
- Armor pieces and shaders
- Metadata and tags
- Vote counts and ratings
- Author and timestamps

### WeeklyTheme
- Theme information and requirements
- Prizes and rules
- Submission tracking
- Winner management

### Vote
- User-outfit voting relationships
- Vote type (up/down)
- Timestamps

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Development Roadmap

### Phase 1 (Current)
- [x] Project setup and basic structure
- [x] Core components and UI
- [x] Database models and API routes
- [x] Bungie API integration

### Phase 2 (Next)
- [ ] User authentication system
- [ ] File upload for outfit images
- [ ] Advanced search functionality
- [ ] Real-time voting updates

### Phase 3 (Future)
- [ ] 3D Guardian preview
- [ ] Mobile app companion
- [ ] AI shader recommendations
- [ ] Clan fashion competitions

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- **Bungie** for the amazing Destiny 2 universe and API
- **Destiny 2 community** for inspiration and feedback
- **Open source contributors** for the amazing tools and libraries

## Support

- **Discord**: [Join our community](https://discord.gg/transmog-temple)
- **Twitter**: [@transmog_temple](https://twitter.com/transmog_temple)
- **Email**: contact@transmogtemple.com

---

*Built with ❤️ for Guardians by Guardians*
