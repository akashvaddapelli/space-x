/**
 * Central asset registry – single source of truth for all project images.
 *
 * All images live under /public/assets/ and are served as static files.
 * Import from this file instead of hard-coding paths in components so that:
 *   • Renaming / moving an asset only requires one change here.
 *   • TypeScript gives auto-complete and catches broken references at build time.
 *   • The duplicate /public/assets/images/* folder has been removed;
 *     these canonical names replace those aliases:
 *
 *  OLD alias (assets/images/)   →  Canonical file (assets/)
 *  ----------------------------------------------------------
 *  about-bg.jpeg                →  cy-chip-pcb.jpeg
 *  cymatech-hero.png            →  (unique – not a duplicate)
 *  drone-flight.jpeg            →  cy-wave-dark.jpeg
 *  embedded-ai.jpeg             →  cy-cubesat-orbit.jpeg
 *  engineering-bg.jpeg          →  cy-fixedwing-uav.jpeg
 *  future-vision.jpeg           →  cy-logo-wordmark.jpeg
 *  hero-main.jpeg               →  cy-hero-poster.jpeg
 *  industries-collage.jpeg      →  cy-quadcopter.jpeg
 *  pcb-manufacturing.jpeg       →  cy-rover-sunset.jpeg
 *  robotics-arm.jpeg            →  cy-drone-avionics.jpeg
 *  satellite-hero.jpeg          →  cy-diamond-frame.jpeg
 *  vision-left.jpeg             →  cy-cubesat-milkyway.jpeg
 *  vision-right.jpeg            →  cy-rover-terrain.jpeg
 */

const BASE = '/assets' as const;

// ---------------------------------------------------------------------------
// Core brand / UI assets
// ---------------------------------------------------------------------------
export const LOGO_WORDMARK    = `${BASE}/cy-logo-wordmark.jpeg`;
export const HERO_POSTER      = `${BASE}/cy-hero-poster.png`;
export const WAVE_DARK        = `${BASE}/cy-wave-dark.png`;
export const CHIP_PCB         = `${BASE}/cy-chip-pcb.png`;

// ---------------------------------------------------------------------------
// Technology / product images
// ---------------------------------------------------------------------------
export const CUBESAT_MILKYWAY = `${BASE}/cy-cubesat-milkyway.png`;
export const CUBESAT_ORBIT    = `${BASE}/cy-cubesat-orbit.png`;
export const DIAMOND_FRAME    = `${BASE}/cy-diamond-frame.png`;
export const DRONE_AVIONICS   = `${BASE}/cy-drone-avionics.png`;
export const FIXED_WING_UAV   = `${BASE}/cy-drone-avionics.png`;
export const QUADCOPTER       = `${BASE}/cy-rover-sunset.png`;
export const ROVER_SUNSET     = `${BASE}/cy-rover-sunset.png`;
export const ROVER_TERRAIN    = `${BASE}/cy-rover-terrain.png`;

// ---------------------------------------------------------------------------
// Videos
// ---------------------------------------------------------------------------
export const VIDEO_HERO         = '/assets/videos/hero-section.mp4';
export const VIDEO_SOLAR_SYSTEM = '/assets/videos/solor-system-chymatech.mp4';
export const VIDEO_DRONE        = '/assets/videos/drone-chymatech.mp4';
export const VIDEO_PLANE        = '/assets/videos/plane-chymatech.mp4';
export const VIDEO_VEHICLE      = '/assets/videos/vehicle-chymatech.mp4';

// ---------------------------------------------------------------------------
// Convenience collections (for dynamic rendering / carousels / galleries)
// ---------------------------------------------------------------------------

/** All technology showcase images with descriptive labels */
export const TECH_IMAGES = [
  { src: FIXED_WING_UAV,    label: 'EMBEDDED AI' },
  { src: CUBESAT_ORBIT,     label: 'SATELLITE SYSTEMS' },
  { src: ROVER_TERRAIN,     label: 'ROBOTICS' },
  { src: DRONE_AVIONICS,    label: 'DRONE AVIONICS' },
  { src: QUADCOPTER,        label: 'QUADCOPTER' },
  { src: DIAMOND_FRAME,     label: 'DIAMOND FRAME UAV' },
  { src: CUBESAT_MILKYWAY,  label: 'DEEP SPACE SYSTEMS' },
  { src: ROVER_SUNSET,      label: 'PLANETARY ROVERS' },
] as const;

/** Industry cards images (matches previous Industries.tsx data) */
export const INDUSTRY_IMAGES = [
  { image: CUBESAT_ORBIT,    label: 'Satellite Systems' },
  { image: CUBESAT_MILKYWAY, label: 'Deep Space' },
  { image: DRONE_AVIONICS,   label: 'Drone Avionics' },
  { image: ROVER_TERRAIN,    label: 'Robotics' },
  { image: DIAMOND_FRAME,    label: 'UAV Frames' },
  { image: FIXED_WING_UAV,   label: 'Fixed-Wing UAV' },
] as const;
