/**
 * index.ts
 * 
 * Barrel export for video hero section module.
 * 
 * Provides clean imports while encapsulating internal structure.
 * 
 * Usage:
 * import { HeroVideoSection, VIDEO_URLS } from '@/components/sections/hero-video'
 */

export { HeroVideoSection } from './HeroVideoSection'

export {
  VIDEO_URLS,
  VIDEO_CONFIG,
  VIDEO_HERO_CONTENT,
  DATE_FILTERS,
  CITY_FILTERS,
  VIDEO_HERO_CONFIG,
} from './hero-video.constants'