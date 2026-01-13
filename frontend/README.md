# Movie Database Frontend (React + Vite)

React frontend application for the movie database.

## Features

- React 18 with TypeScript
- Vite for fast development and building
- React Router for navigation
- Zustand for state management
- Axios for API calls
- Tailwind CSS for styling
- Responsive design matching Figma specifications

## Installation

```bash
cd frontend
npm install
```

## Running the app

```bash
# development
npm run dev

# build for production
npm run build

# preview production build
npm run preview
```

The frontend will run on `http://localhost:5173` by default.

## Environment Variables

Create a `.env` file in the frontend directory (optional):

```env
VITE_API_URL=http://localhost:3001
```

If not set, it defaults to `http://localhost:3001`.

## Project Structure

```
src/
├── components/       # Reusable components
├── pages/           # Page components
├── store/           # Zustand stores
├── types/           # TypeScript types
├── utils/           # Utility functions and API client
├── App.tsx          # Main app component
├── main.tsx         # Entry point
└── index.css        # Global styles
```

## Features

- Login/Logout functionality
- View movies in a grid layout
- Create new movies with image upload
- Edit existing movies
- Pagination support
- Drag-and-drop image upload
- Form validation
- Responsive design

## Default Login Credentials

- Email: `demo@example.com`
- Password: `password123`

