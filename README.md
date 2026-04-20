# 💼 JobPortal

A modern, responsive job listing portal built with **React 19**, **Vite**, and **Tailwind CSS v4**. Browse, search, filter, sort, and save job listings — all in a clean, professional UI.

---

## ✨ Features

- **📋 Job Listings** — Fetches and displays 20 job listings from a REST API, mapped to realistic job data (titles, companies, salaries, locations, etc.)
- **🔍 Real-Time Search** — Instantly filter jobs by title or company name as you type
- **🔖 Save Jobs** — Bookmark jobs you're interested in; saved state persists across sessions via `localStorage`
- **📊 Stats Dashboard** — At-a-glance stats showing total jobs, visible results, saved count, and unique companies
- **🔃 Sorting** — Sort listings by salary (high → low) or experience level (low → high)
- **📑 View Modes** — Toggle between "All Jobs" and "Saved Jobs" views
- **🎨 Polished UI** — Card-based layout with color-coded company avatars, badge chips, hover animations, and responsive design
- **⚡ Loading & Empty States** — Graceful handling of loading spinners, error messages, and empty result views

---

## 🛠️ Tech Stack

| Layer       | Technology               |
| ----------- | ------------------------ |
| Framework   | React 19                 |
| Build Tool  | Vite 7                   |
| Styling     | Tailwind CSS 4           |
| Linting     | ESLint 9                 |
| Data Source | JSONPlaceholder REST API |
| Persistence | localStorage             |

---

## 📁 Project Structure

```
react-project/
├── public/                  # Static assets
├── src/
│   ├── assets/              # Images & media
│   ├── components/
│   │   ├── NavBar.jsx       # Sticky top navigation bar
│   │   ├── StatsBar.jsx     # Dashboard stats (total, showing, saved, companies)
│   │   ├── SearchBar.jsx    # Search input + view mode tabs + sort dropdown
│   │   ├── JobGrid.jsx      # Responsive CSS grid of job cards
│   │   ├── JobCard.jsx      # Individual job card with avatar, badges & actions
│   │   ├── Loader.jsx       # Loading spinner
│   │   └── EmptyState.jsx   # Empty results placeholder
│   ├── App.jsx              # Root component (state, data fetching, filtering logic)
│   ├── App.css              # App-specific styles
│   ├── index.css            # Global styles & Tailwind imports
│   └── main.jsx             # React DOM entry point
├── index.html               # HTML shell
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
├── vite.config.js           # Vite configuration
├── eslint.config.js         # ESLint configuration
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd react-project

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

### Linting

```bash
npm run lint
```

---

## 🧩 Component Overview

### `App.jsx`

The root component that manages all application state — fetches job data from the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/posts), maps it to realistic job objects, and handles search, filtering, sorting, and save/unsave logic.

### `NavBar`

A sticky dark navigation bar with the app logo and tagline.

### `StatsBar`

Displays four stat cards in a responsive grid: **Total Jobs**, **Showing** (filtered count), **Saved**, and **Companies**.

### `SearchBar`

Contains three controls:

- **Search input** — filters by job title or company name
- **View mode tabs** — switch between "All Jobs" and "Saved Jobs"
- **Sort dropdown** — sort by salary or experience

### `JobCard`

A card component displaying:

- Color-coded company avatar (initials)
- Job title, company, location, type, and experience badges
- Salary and posting date
- Truncated description
- "View Details" and "Save Job" action buttons

### `JobGrid`

A responsive CSS grid that renders `JobCard` components.

### `Loader`

A simple animated loading spinner shown during data fetching.

### `EmptyState`

Contextual empty state message displayed when no jobs match the current filters.

---

## 📡 Data Source

Job data is fetched from the [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API (`/posts?_limit=20`) and mapped to realistic job attributes using deterministic index-based mapping:

| Field       | Source                                     |
| ----------- | ------------------------------------------ |
| Title       | Rotating list of 10 tech roles             |
| Company     | 10 companies (Google, Amazon, etc.)        |
| Location    | 6 Indian cities + Remote                   |
| Type        | Full-time, Part-time, Internship, Contract |
| Experience  | Fresher to 6+ years                        |
| Salary      | 3-5 LPA to 20+ LPA                         |
| Description | Trimmed from original post body            |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
