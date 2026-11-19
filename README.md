# PrintForge

A 3D model discovery platform built with Next.js, featuring category-based browsing, model search, and individual model pages. It includes a customized UI, light/dark themes, and a data structure designed for easy migration to a database.

## Live Demo

[Visit PrintForge](https://print-forge-flame.vercel.app/)

## Features

- **Explore 3D Models:** Browse a collection of 3D models.
- **Category-Based Browsing:** Discover models across different categories.
- **Search:** Find models by name, category, or description.
- **Model Details:** View individual model pages with descriptions, categories, likes, and dates added.
- **Theme Switching:** Switch between light and dark themes.
- **Responsive Design:** Enjoy a consistent experience across different screen sizes.
- **Interactive UI:** Smooth animations and interactions enhance the browsing experience.

## Tech Stack

- **Framework:** Next.js
- **Library:** React
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Animations:** Framer Motion
- **Icons:** Lucide React, React Icons
- **Theme Management:** next-themes

## Data Management

The project currently uses locally stored model data rather than a connected database. The data is organized in a structured format, making it straightforward to migrate to a database in the future as the platform grows.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/thisisniloykhan/printForge.git
   ```

2. Navigate to the project directory:

   ```bash
   cd printForge
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Background

PrintForge was developed as part of a web development course project. I customized the original interface, incorporated shadcn/ui components, and added light and dark theme support to create a more polished browsing experience.

## License

This project is available for educational and portfolio purposes.
