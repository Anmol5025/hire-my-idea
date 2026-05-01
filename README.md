# Olive App Landing Page UI Clone

This repository contains a **pixel-perfect, static UI implementation** of the Olive App landing page. It was built strictly according to visual reference screenshots provided, prioritizing precise layout, exact typography, and rich interactive components.

## Key Features

*   **Pixel-Perfect Accuracy**: Implemented the exact visual specifications required, including typography scaling, specific color palettes (e.g., `#1e2311`, `#a4c64b`), and intricate border radiuses.
*   **Static Canvas Scaling Engine**: The entire application runs as a strict `100vh`, single-screen static canvas with absolutely no scrolling. A custom React scaling hook dynamically zooms and shrinks the entire layout proportionally, ensuring the UI fits flawlessly into *any* browser viewport without clipping or breaking the layout.
*   **Interactive Navbar Dropdowns**: Features custom, hover-activated, multi-column dropdown menus for `Solutions`, `Blog`, and `Food`. These mimic the original site's complex layouts using precise CSS grids, hover states, featured images, and micro-interactions.
*   **Detailed Phone Mockup**: A pure CSS/React implementation of a mobile device frame, showcasing an internal application UI complete with a dynamic SVG gauge chart for the "Avoid" score, and an "Oliver Says" interactive card.
*   **Custom Vector Assets**: Includes a hand-crafted SVG implementation of the Olive brand character logo (the smiling olive with a leaf).

## Technology Stack

*   **Framework**: React 19 via Vite
*   **Styling**: Tailwind CSS v4 (using the modern `@theme` directive)
*   **Icons**: Lucide React
*   **Animations**: Framer Motion (for smooth component mounting transitions)

## Project Structure

*   `src/App.jsx`: The main application wrapper containing the dynamic viewport scaling logic to enforce the unscrollable canvas.
*   `src/components/Navbar.jsx`: The intricate navigation bar containing the brand logo and stateful, hover-triggered dropdown grids.
*   `src/components/Hero.jsx`: The main landing section featuring the trust badge avatars, primary headlines, and call-to-action buttons.
*   `src/components/PhoneMockup.jsx`: The CSS-based mobile frame simulating the internal app interface and score breakdowns.
*   `src/index.css`: Tailwind configuration and custom utility classes (like scrollbar hiding logic).

## Getting Started

To run the project locally:

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Start the development server:**
    ```bash
    npm run dev
    ```

3.  **View the application:**
    Open the local server URL (usually `http://localhost:5173`) in your browser. Try resizing the window vertically to watch the layout seamlessly scale itself!

## Deployment

This repository includes a `vercel.json` configuration file to handle SPA routing rules, making it ready for instant, zero-config deployment on the Vercel platform.

```bash
npx vercel
```
