# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-03-27

### Added

- **MCP Server** with 3 tools: `scan_page`, `enchant`, `browse_patterns`
- **Page Scanner** — Puppeteer-based DOM extraction and screenshot capture
- **Component Detector** — classifies UI sections (hero, nav, card, CTA, footer, etc.) using semantic HTML, class name heuristics, and positional analysis
- **Opportunity Mapper** — context-aware scoring matrix that matches components to their best-fit animation patterns
- **Pattern Registry** — searchable, filterable pattern library with 16 curated animations

#### Scroll Patterns (3)
- Viewport Reveal — fade + slide on scroll into viewport
- Parallax Layers — multi-speed depth scrolling
- Scroll Progress — reading progress bar

#### Text Patterns (5)
- Character Reveal — cinematic letter-by-letter animation
- Blur Fade — text materializes from blur
- Gradient Text — animated shifting gradient (CSS-only)
- Typewriter — classic typing effect with cursor
- Morphing Text — word cycling with smooth transitions

#### Hover Patterns (3)
- 3D Card Tilt — perspective tilt toward cursor with glare
- Magnetic Cursor — element pulls toward cursor
- Spotlight Glow — radial glow follows cursor

#### Background Patterns (4)
- Aurora — flowing northern lights gradient
- Floating Particles — ambient canvas particle field
- Animated Gradient — slowly shifting background (CSS-only)
- Meteors — diagonal shooting star streaks

#### Micro-Interaction Patterns (3)
- Button Press — spring scale on tap
- Staggered List — cascading child reveal
- Number Ticker — count-up animation for stats
