# Wanderly — Hotel & Tourism Booking Platform

A polished, fully responsive hotel booking platform built as a frontend
portfolio project. Search destinations, filter results, browse hotel details,
and complete a full mock booking flow from search to confirmation — all
powered by a local mock dataset, no backend required.

## Features

- **Home page** with a hero search bar (destination, check-in/check-out
  dates, guest stepper) that hands off to the results page via query params.
- **Search results** with client-side filtering by destination text, price
  range, minimum rating, and amenities, plus loading and "no results" states.
- **Hotel detail page** with an interactive image gallery, description,
  amenities, room types, and a guest reviews section.
- **Booking flow** with an editable stay summary, guest details form with
  validation, and a live price breakdown (nights × rate + taxes).
- **Confirmation page** with a generated confirmation code and booking
  summary; safely redirects to home if visited without an active booking.
- Fully responsive layout with a warm, travel-inspired color palette and
  card-based UI throughout.

## Tech Stack

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [React Router v6](https://reactrouter.com/)
- [Tailwind CSS v4](https://tailwindcss.com/) via the official `@tailwindcss/vite` plugin
- Local mock JSON dataset (`src/data/hotels.json`)
- Placeholder imagery via [Picsum Photos](https://picsum.photos/)

## Live Demo

> _Add your deployed link here (e.g. Vercel/Netlify) once published._

[Live Demo](#) — coming soon

## Screenshots

> _Add screenshots or a short screen recording of the app here._

| Home | Search Results | Hotel Detail |
| ---- | --------------- | ------------- |
| _screenshot_ | _screenshot_ | _screenshot_ |

## Run Locally

Clone the project and enter the project directory, then:

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

To create a production build:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/   Reusable UI building blocks (Navbar, HotelCard, filters, etc.)
  data/         Mock hotel dataset (hotels.json)
  pages/        Route-level pages (Home, SearchResults, HotelDetail, Booking, Confirmation)
  utils/        Formatting, image URL, and booking helpers
```

## Author

**Sirojiddin Bahrom o'g'li** — sirojiddinpanjiyev65@gmail.com
