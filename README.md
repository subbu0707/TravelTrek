# Globe Trotter Haven Hub - TravelTrek

A beautiful travel destination discovery platform built with React, TypeScript, and Tailwind CSS.

## Features

- 🌍 Browse destinations from around the world
- 🔍 Search for travel destinations
- 🗺️ Interactive map view
- 📝 Travel blog and itinerary planner
- ⭐ Wishlist and reviews
- 🔐 User authentication

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Tanstack Query** - Data fetching
- **Supabase** - Backend & Auth
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:8080](http://localhost:8080)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/           # Page components
├── hooks/           # Custom React hooks
├── lib/             # Utilities and configurations
├── types/           # TypeScript type definitions
└── App.tsx          # Main app component
```

## License

MIT
