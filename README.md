# Digital Library for Students

React + Vite single-page application that showcases a modern digital library for students.  
Everything runs in the browser—no backend, no databases.

## Tech Stack

- React 19 with React Router for page navigation
- Tailwind CSS + Framer Motion for styling and animations
- Local JSON for resource data and `localStorage` for study group persistence

## Project Structure

- `src/pages`: Home, Resources, StudyGroups, About
- `src/components`: Navbar, ResourceCard, ResourceModal
- `src/data/resources.json`: Source of truth for all resources
- `public/resources`: Downloadable dummy PDFs (generated with FPDF)

## Getting Started

```bash
npm install
npm run dev   # start development server
npm run build # optional production build
```

## Features

- Filterable/searchable resource catalog with download + read-online modal
- Placeholder PDFs ready under `public/resources`
- Study group discussion board with posts, replies, and likes persisted in `localStorage`
- Responsive, accessible layout with motion-enhanced UI

Replace the dummy PDFs or extend the JSON file when you are ready to hook the UI to a real backend. Everything else is already wired up.***
