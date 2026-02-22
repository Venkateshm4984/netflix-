# Netflix Movie App

A Netflix-style movie application built with React, Vite, and Tailwind CSS.

## Features

- 🔐 Authentication system (Sign Up/Login) with localStorage persistence
- 🎬 Movie search and browsing using OMDB API
- 🎭 Movie details modal with full information
- 🎨 Netflix-inspired dark theme UI
- 📱 Responsive design
- 🔒 Protected routes

## Tech Stack

- React 18
- Vite
- React Router DOM
- Context API
- Tailwind CSS
- Axios

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

## Usage

1. Sign up with a new account or login with existing credentials
2. Browse movies (default shows "Avengers")
3. Search for movies using the search bar
4. Click on any movie card to view detailed information
5. Logout when done

## Project Structure

```
src/
  components/
    Navbar.jsx
    MovieCard.jsx
    MovieModal.jsx
    ProtectedRoute.jsx
  pages/
    Login.jsx
    Signup.jsx
    Home.jsx
  context/
    AuthContext.jsx
  services/
    api.js
  App.jsx
  main.jsx
  index.css
```

## API

This app uses the OMDB API (http://www.omdbapi.com/) to fetch movie data.
