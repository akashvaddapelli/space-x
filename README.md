# CYMATECH

A modern, high-performance web platform for **CYMATECH** — specializing in deep-tech hardware, robotics, satellite electronics, and embedded AI platforms.

Built with **Next.js 14**, **React 18**, **TypeScript**, **Three.js**, **Framer Motion**, and **Tailwind CSS**.

---

## Features

- **Interactive 3D Graphics**: Hardware wireframes, orbiting satellites, and particle systems rendered with WebGL via `@react-three/fiber` and `@react-three/drei`.
- **Smooth Inertia Scrolling**: Powered by `lenis` for smooth scroll acceleration.
- **Dynamic Background Shaders & Effects**: Starfields, circuit grid overlays, and dynamic nebula backgrounds built with HTML5 Canvas.
- **Micro-Interactions**: Framer Motion scroll animations, page transitions, and magnetic cursor buttons.
- **Fully Responsive**: Tailored layout for all screen sizes from mobile to wide desktop displays.

---

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **UI Library**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **3D Engine**: [Three.js](https://threejs.org/) / [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) / [@react-three/drei](https://github.com/pmndrs/drei)
- **Animation**: [Framer Motion](https://www.framer.com/motion/) + [GSAP](https://gsap.com/)
- **Smooth Scroll**: [@studio-freight/lenis](https://github.com/darkroom.engineering/lenis)

---

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm or yarn / pnpm / bun

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/cymatech.git
   cd cymatech
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

- `npm run dev` — Starts the Next.js development server.
- `npm run build` — Builds the production application.
- `npm run start` — Starts the production build server locally.

---

## Project Structure

```
spaceX/
├── public/
│   └── assets/             # Images, graphics, and static assets
├── src/
│   ├── app/
│   │   ├── globals.css     # Global styles & keyframes
│   │   ├── layout.tsx      # Root layout & font setup
│   │   └── page.tsx        # Main application entry point
│   ├── components/         # Feature section components
│   │   └── effects/        # Background & canvas visual effects
│   └── lib/                # Utility helpers
├── tailwind.config.ts      # Theme & styling configuration
└── tsconfig.json           # TypeScript configuration
```

---

## License

Private / Proprietary. All rights reserved by CYMATECH.
