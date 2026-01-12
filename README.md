# Nightcap Journal

A personal journaling app with a cozy, late-night café aesthetic. Write daily entries in a warm, inviting space featuring soft amber lighting effects and comfortable rounded design elements.

Built with React, TypeScript, Tailwind CSS, Express, PostgreSQL, and Drizzle ORM.

## Features

- **Daily journaling** with a rich text editor supporting bold, italic, headings, lists, quotes, and text alignment
- **Mood tracking** to reflect on how you're feeling each day (great, good, okay, low, or bad)
- **Calendar view** showing your writing history at a glance
- **Writing streak tracker** to build and maintain your journaling habit
- **Dark/light theme** with a cozy dark mode designed for late-night reflection

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up your PostgreSQL database and add the `DATABASE_URL` environment variable
4. Push the database schema: `npm run db:push`
5. Start the development server: `npm run dev`

## Environment Variables

- `DATABASE_URL` - PostgreSQL connection string (required)
- `SESSION_SECRET` - Secret for session management

## License

MIT
