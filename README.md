# 🚀 Portfolio Hub

A high-impact, single-page portfolio designed to showcase projects across multiple domains with a focus on immersive visuals and interactive storytelling.

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)

## ✨ Features

- **Vertical Immersive Layout:** Large, high-resolution project cards (1-2 per screen).
- **Expand-in-Place:** Click any card to dive deep into project details and technical challenges without leaving the page.
- **Smart Filtering:** Quickly navigate between `Featured`, `Engineering`, `Career`, and `Creative` milestones.
- **Dual Themes:** Full support for Dark (default) and Light modes with a toggle.
- **AI-Optimized:** Includes a `GEMINI.md` guide for AI-assisted content updates.

## 🛠️ Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Animations:** CSS Transitions & Tailwind variants
- **Language:** TypeScript

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/pheintzelman/me.git
   cd me
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## 📦 Deployment

This project is configured for **GitHub Pages** via **GitHub Actions**.

1. Ensure the `base` field in `vite.config.ts` matches your repository name (currently set to `/me/`).
2. Push your changes to the `main` branch.
3. The deployment will trigger automatically. You can monitor progress in the **Actions** tab of your GitHub repository.

### Manual Configuration on GitHub
- Go to your repository **Settings > Pages**.
- Under **Build and deployment > Source**, select **GitHub Actions**.

## ✍️ Adding New Projects

The project is designed to be easily extensible. To add a new project:

1. Open `src/projects/data.ts`.
2. Add a new project object to the `projects` array.
3. Reference `GEMINI.md` for specific formatting and AI instructions.

## 📜 License

This project is open source and available under the [ISC License](LICENSE).
