# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Requirements
- **Node.js**: >= 20.10.0
- **npm**: >= 10.0.0

## Commands
- **Install**: `npm install --legacy-peer-deps` (required due to peer dependency conflicts)
- **Build**: `npm run build` or `npm run build:production` (with env vars)
- **Development**: `npm run develop` or `npm run start`
- **Serve built site**: `npm run serve`
- **Clean cache**: `npm run clean`
- **Format code**: `npm run format`
- **Lint**: `npx eslint src/**/*.js`
- **i18n validation**: `npm run i18n:check` (full validation) or `npm run i18n:audit` (key sync check)
- **i18n code generation**: `npm run i18n:generate` (generates TypeScript enums)
- **SEO checks**: `npm run seo:lint` (validates meta tags)
- **Validate sitemap**: `npm run validate:sitemap`
- **Lighthouse**: `npm run lighthouse` (desktop), `npm run lighthouse:mobile` (mobile)
- **Optimize images**: `npm run optimize:images` (compression) or `npm run fix:orientation` (EXIF fixes)

## Code Style Guidelines
- **Formatting**: Prettier config - single quotes, no semicolons, 2-space indentation, trailing commas (ES5)
- **Linting**: Airbnb ESLint config with custom overrides (prop-types disabled, prefer-default-export disabled)
- **Component Structure**: React functional components with named exports
- **Styling**: Emotion (CSS-in-JS) with separate `.styles.js` files
- **Imports**: Group by: React, Gatsby/libraries, components, styles, constants
- **File Organization**: Components in folders with `ComponentName.js` and `ComponentName.styles.js`
- **Naming**: PascalCase for components, camelCase for functions/variables
- **i18n**: react-i18next with JSON locale files, TypeScript enum support
- **Error Handling**: Handle errors explicitly in async operations

## Project Architecture

This is a multilingual (PL/EN) Gatsby static site for an artistic blacksmithing company, featuring:

### Core Technologies
- **Gatsby v5** - Static site generation with React
- **Emotion** - CSS-in-JS styling with theme support
- **react-i18next** - Internationalization with 10 namespaces
- **GraphQL** - Data layer for images and content
- **Web app manifest** - Name, colours and icons for "add to home screen"; no service worker, no offline mode
- **Netlify** - Hosting and form handling

### Key Architectural Patterns

1. **Page Generation**: City and service pages are programmatically created in `gatsby-node.js` using templates. Each city has distance calculations from workshop location.

2. **i18n Strategy**:
   - Default language: Polish (pl)
   - URL structure: Polish pages at root (`/`), English at `/en/*`
   - Namespaces: common, about, gallery, contact, seo, footer, faq, cities, services (10 total)
   - Translation keys can be typed using generated enums from `src/i18n/`
   - Always update both `locales/pl/*.json` and `locales/en/*.json` when adding keys
   - Use enums in components: `import { CommonKeys } from '../i18n'; t(CommonKeys.siteTitle)`
   - `LanguageLink` (header, phone menu, footer) opens the same page in the other language. `ForeignNote` is one English line on top of Polish pages, shown only to visitors with neither Polish in the browser nor the Polish time zone; `src/html.js` decides that before the first frame

3. **SEO Implementation**:
   - Enhanced SEO component with structured data (LocalBusiness, Service, FAQ schemas)
   - `FAQSchema` only for questions that visitors see on the same page, taken from the same texts (Google requires it)
   - City-specific SEO with local business markup
   - Multilingual sitemap with proper hreflang tags. Its `lastmod` dates come from `src/data/pageDates.js`: when the texts, photos or links of a page change, set the date there
   - Dynamic meta tags based on page content

4. **Component Patterns**:
   - Container components handle data/logic
   - Presentational components in separate files
   - Styles isolated in `.styles.js` files using Emotion
   - Heavy use of React.memo for performance

5. **Performance Optimizations**:
   - Gatsby Image for optimized image loading
   - Code splitting at route level
   - No service worker. Keep `gatsby-plugin-remove-serviceworker`: it publishes a `/sw.js` that removes the old worker (left by `gatsby-plugin-offline`) from returning visitors' browsers
   - Lazy loading for gallery images
   - AVIF quality and default image breakpoints are set once in `gatsby-config.js`; photo rows compute their `sizes` in `src/components/common/PhotoRows/rowLayout.js`

6. **Data Management**:
   - City data centralized in `src/data/cities.js`
   - City page texts, FAQ, SEO titles and photo choices (PL/EN) live in `src/data/cityContent/{city}.js`, not in `locales/`; the build fails when a text or photo is missing
   - Service page components are in `src/templates/services/`. Their guides ("Co ustalić, zanim zamówisz bramę") are data in `src/data/serviceGuides/` (PL/EN, the kinds of blocks are described in `index.js`), shown by `components/Services/ServiceGuide`
   - Gallery category pages are divided into groups in `src/data/galleryGroups.js`. Every photo in `gallery/gates`, `balustrades` and `fences` needs a group and a caption in both `gallery.json` files, otherwise the build stops. Photos that are not to be shown go to `src/assets/images/not-shown/`
   - Group and chapter ids are linked from other pages (`/gallery/wrought-iron-gates/#sliding`, `/services/custom-gates/#motor`), so when renaming one, search for the old id
   - Dimensions required by Polish law (gate, wicket, spearheads, fence and railing heights) come from the technical conditions in force since 1 December 2026 (Dz.U. 2026 poz. 1579). They appear in the guides, in `galleryGroups.js`, `cityContent/` and `locales/*/services.json`: when the law changes, update all of them
   - Powder coating is the standard finish. Hot-dip galvanising is done only on request, so no text may present it as standard or call a product galvanised
   - Distance calculations in `src/utils/cityDistanceCalculator.js`
   - The workshop delivers and installs throughout Poland and also delivers abroad. The cities are only examples: texts must not suggest that nobody else is served. No prices on the site, delivery rates included: every order is quoted individually. `/cities/` (menu: "Transport") is the page about delivery
   - Translation files in `locales/[lang]/*.json`
   - Site metadata in `gatsby-config.js`

7. **Visual Design**:
   - Colours, type and shared layout pieces live in `src/components/Cities/styles/` and serve the whole site, not only city pages. Build new pages from `src/components/common/` (`PageHero`, `PageHeader`, `PhotoTopics`, `PhotoRows`, `FactList`, `Steps`, `QuestionList`, `LinkRow`)
   - Page openings (`PageHero`): the photo runs edge to edge and the text stands below it, never on the photo. On computers the photo is a wide strip, so set `focus` (home, services, about) or `heroFocus` in `src/data/cities.js` to the part that must stay visible
   - `ContactBlock` is the dark last section of a page; link rows go above it
   - No cards with shadows, side stripes, gradients, hover lifts or all-caps labels. Orange means "clickable" or "being drawn right now"
   - One animation per page: lines are drawn hot and cool to steel (`common/animations/hotMetal.js`, `utils/hooks/useDrawing.js`), and it always explains something, e.g. a distance, a dimension or how a gate opens
   - Fonts come from `src/html.js`; `common/fallbackFonts.js` holds system stand-ins measured to match them, so change both together
   - Polish non-breaking spaces are added during the build (`src/utils/polishTypography.js`), do not type them into texts

### Critical Build & Deploy Notes

1. **Environment Variables**:
   - `GATSBY_ENV=production` required for production builds
   - `NODE_ENV=production` also required for optimization
   - Both must be set: `GATSBY_ENV=production NODE_ENV=production npm run build`

2. **City Page Generation**:
   - City pages created programmatically in `gatsby-node.js` using `createPages` API
   - Each city requires: id, slug (pl/en), name (pl/en), nameIn (pl/en, e.g. "Białymstoku"), coordinates, region (pl/en)
   - Distance from workshop location calculated using Haversine formula
   - Workshop location: Hryniewicze 31 (53.0805839, 23.1371503), not Białystok city center

3. **URL Structure**:
   - Polish (default): `/cities/{slug}/` (no `/pl/` prefix)
   - English: `/en/cities/{slug}/`
   - Service pages follow same pattern: `/services/custom-gates/` and `/en/services/custom-gates/`
   - All city slugs use English format for consistency

4. **i18n Workflow**:
   - Translation files must stay in sync between languages
   - Pre-commit hook validates translations before allowing commit
   - Run `npm run i18n:check` before committing translation changes
   - Run `npm run i18n:generate` after adding new keys to generate TypeScript enums

5. **Common Issues**:
   - Cache issues: Run `npm run clean` before rebuilding, always after `npm run develop`, which leaves the image cache incomplete
   - Translation sync: Both language files must have identical keys
   - City validation: All required fields must be present or build fails
   - Image paths: Images must exist in `src/assets/images/`
   - `gatsby-ssr.js` has no effect: its JSX makes webpack treat it as an ES module, so the `exports.*` hooks are lost. Tags needed on every page (e.g. Google Fonts) go in `src/html.js`

6. **Performance Targets** (enforced by Lighthouse CI):
   - Performance Score: > 80 (desktop & mobile)
   - SEO/Accessibility/Best Practices: > 90
   - LCP: < 2.0s (desktop), < 3.0s (mobile)
   - CLS: < 0.1
   - Build fails if scores drop below 90

7. **Build Hooks**:
   - Postbuild automatically runs `scripts/seo/check-images-alt.js` to validate image alt text
   - Pre-commit hook validates translation files via lint-staged
