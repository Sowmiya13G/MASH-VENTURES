# MASH VENTURES — Engineering Handoff & Current State

**Updated:** 2026-12-06  
**Workspace:** `c:\Users\saruh\Videos\John\John\Mesh`  
**Base Commit (`HEAD`):** `60c718f` (`origin/main`) with **uncommitted working-tree changes** described below.

---

## 1. Current Architecture & Page Composition

### Landing Page (`src/app/page.tsx`)
1. **Hero (`src/components/sections/Hero.tsx` + `src/components/sections/HeroVisualStage.tsx`)**
   - Redesigned using **Hallmark** and **Unslop** guidelines paired with live-event robotics research (`2.4 m` height, `30-minute` session rhythm, `Pan-India` dispatch from Kanchipuram).
   - Edge-to-edge blended `#0a0a0c` showcase featuring `/unit-bumblebee-hero.jpg` in default `Render` mode, plus a `Render | 3D 360°` mode switcher that mounts `HeroBumblebeeCanvas` (`public/models/bumblebee.glb` with auto-spin & reset controls).
   - Removed uppercase tracked `.eyebrow` labels, decorative green pulsing dots, middle-dot-joined copy chains, and trailing display headline periods.
   - Z-index layering: stage wrapper (`z-10`), hero copy (`z-20`), bottom 3-column venue spec strip (`z-30`), stage switcher pill (`z-30`, `lg:bottom-24`).

2. **Section 2 — Flagship Showcase (`src/components/sections/UnitShowcase.tsx`, `#unit`)**
   - Architectural 2-column sticky layout (`0.9fr` editorial/specs left, `1.1fr` stage viewport right) engineered to fit cleanly inside `1280×800` laptops as well as `1440×900` desktops.
   - **Left rail**: Sentence-case specs (`Height`, `Set rhythm`, `Entry access`, `Booked for`), paired action buttons (`Book Unit 001` -> `/contact?character=striker#book`, `Unit 001 details` -> `/characters/striker`), and **`HairlineStageRig` (`src/components/three/HairlineStageRig.tsx`)** — an interactive isometric SVG stage footprint schematic (Hairline 10-rule craft: opaque `#0b0c0e` solids, outer silhouette + interior crease, rest-pose pointer hit-testing, delta-damped lift, `IntersectionObserver` + `document.hidden` + `prefers-reduced-motion` suspension).
   - **Right stage**: Dual-mode switcher (**`3D 360°` | `Live floor`**):
     - `3D 360°`: `UnitStage` (`src/components/three/UnitStage.tsx`) rendering `BumblebeeDetailedModel` driven smoothly by GSAP `ScrollTrigger` (`assemblyRef`, `yawRef`) with top-right `Auto spin` toggle and bottom-left `Drag to rotate` hint (clear of the fixed bottom-right WhatsApp button).
     - `Live floor`: Real mall atrium crowd photo (`public/event-mall.jpg`) grounding the 3D rig in venue scale.

3. **Subsequent Sections & Walking Mascot**
   - `ServicesSection.tsx`, `ProcessSection.tsx` (includes `/event-mall.jpg`), `CharactersSection.tsx` (4 Fleet cards with dark studio illustrations: `unit-bumblebee-hero.jpg`, `unit-titan.jpg`, `unit-colossus.jpg`, `unit-next.jpg`), `FaqSection.tsx`, `BookingSection.tsx`.
   - **Walking Bumblebee Mascot**: `RobotWhatsAppGuide.tsx`, `BumblebeeWalkerCanvas.tsx`, `BumblebeeWalkerModel.tsx`, and `WhatsAppButton.tsx` restored over the streamlined layout.
   - `/characters/[slug]` (`src/components/three/Characters/RobotCharacterMesh.tsx`): renders `BumblebeeDetailedModel` (`bumblebee.glb`). Note: internal slug `"striker"` and API field `"phone"` (`WhatsApp Number *`) remain intact for route & `/api/contact` / `/api/enquiry` compatibility.

---

## 2. Git Working Tree Status (`git status -s` vs `60c718f`)

### Modified Tracked Files (23)
- Config/docs: `AGENTS.md`
- Assets: `public/hero-robot.jpg` (`658,708` bytes)
- App & styles: `src/app/about/page.tsx`, `src/app/characters/[slug]/page.tsx`, `src/app/contact/page.tsx`, `src/app/experiences/[slug]/page.tsx`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`
- Components & sections: `src/components/BookingForm.tsx`, `src/components/Footer.tsx`, `src/components/Navbar.tsx`, `src/components/sections/BookingSection.tsx`, `src/components/sections/CharactersSection.tsx`, `src/components/sections/FaqSection.tsx`, `src/components/sections/Hero.tsx`, `src/components/ui/styles.ts`
- 3D & Data: `src/components/three/BumblebeeDetailedModel.tsx`, `src/components/three/Characters/RobotCharacterMesh.tsx`, `src/data/characters.ts`, `src/data/experiences.ts`, `src/data/faqs.ts`, `src/lib/site.ts`

### Deleted Tracked Files (Legacy unused assets/hero wrappers)
- `public/characters/*` (`bumblebee.*`, `colossus.*`, `titan.*`, `striker.*`, `muscle-car-transformer-ref.jpg`, `striker-transformation-reference.*`)
- `public/transformation-moment.jpg`, `striker.jpg`, `striker.png`
- `src/components/three/TransformationHero/HeroTransformationWrapper.tsx`, `TransformationCanvas.tsx`

### New Untracked Files (14)
- **Images (`public/`)**: `unit-bumblebee-hero.jpg`, `unit-titan.jpg`, `unit-colossus.jpg`, `unit-next.jpg`, `event-mall.jpg`
- **Sections (`src/components/sections/`)**: `HeroVisualStage.tsx`, `UnitShowcase.tsx`, `ServicesSection.tsx`, `ProcessSection.tsx`
- **3D & Diagrams (`src/components/three/`)**: `HeroBumblebeeCanvas.tsx`, `UnitStage.tsx`, `HairlineStageRig.tsx`
- **UI & Docs**: `src/components/ui/BrandIcons.tsx`, `HANDOFF.md`

---

## 3. Global Design Skills Installed on Machine
Installed globally under `C:\Users\saruh\.gemini\config\skills\` (cloned source repos in `C:\Users\saruh\.gemini\config\skills_repos\`):
- `astryx` + global `@astryxdesign/cli@0.7.19` (`astryx --version` -> `0.7.19`)
- `hallmark` (includes `references/themes/` & `scripts/sloplint.mjs`)
- `hairline-create` & `hairline-adopt`
- `21st-ui` (note: live HTTP MCP `https://21st.dev/api/mcp` still requires adding user's free `API_KEY_21ST` from `https://21st.dev/mcp` to `C:\Users\saruh\.gemini\config\mcp_config.json`)
- `unslop` (updated via `git pull --ff-only` `620163e..8091f22`)

Note: Also observed earlier in Windows PowerShell that `agent-reach.exe` is blocked by local Windows Application Control policy (`ApplicationFailedException`).

---

## 4. Verification Status (Latest Pass)
- `npm run typecheck` (`tsc --noEmit`): **Passed** (`exit 0`)
- `npm run lint` (`eslint .`): **Passed** (`exit 0`)
- `npm run build` (`next build`, Next.js `16.4.6` Turbopack): **Passed** (`20/20` static/SSG routes built cleanly)
- **Standalone Production Server & Playwright QA** (`node .next/standalone/server.js` on `http://127.0.0.1:3012/`, temporary daemon stopped after test):
  - `laptop` (`1280×800`), `tablet` (`768×1024`), `mobile` (`375×812`): `scrollWidth === innerWidth`, `0` broken images, `0` console/page errors.
  - `desktop` (`1440×900`): `scrollWidth === 1440`, `0` console/page errors; verified Hero `Render` + `3D 360°`, Section 2 `3D 360°` + `Live floor` switch, and Hairline `Corridor` highlight. (One below-the-fold lazy Footer logo `mash-logo-transparent.png` finished loading on `1280×800`/`768×1024`/`375×812` while still pending in the fast `1440×900` scroll sweep.)

---

## 5. Pending / Next Tasks for Claude
1. **Fresh Image Generation (`Hero` Stage Scene & `Section 2` Macro Hardware Close-Up)**:
   - Previous `generate_image` attempts on `gemini-3.1-flash-image` returned server-side HTTP `503 UNAVAILABLE` (capacity error). If desired, generate a widescreen (`16:9`) dark concert-stage robot photograph (`public/hero-stage-scene.jpg` with calm left `#0a0a0c` negative space) and a macro mechanical actuator closeup (`public/unit-001-closeup.jpg`) once capacity recovers.
2. **Optional Cross-Section Polish (`/characters/striker`, Services/Process/Fleet)**:
   - Only Hero and Section 2 (`UnitShowcase`) have received the full Hallmark/Unslop pass so far. Lower sections (`ProcessSection`, `CharactersSection`, `ServicesSection`, `FaqSection`, `BookingSection`) still use the older `.eyebrow` / `.link-arrow` styling from `globals.css`. Audit/harmonize them if full-site visual consistency is requested.
3. **Standalone Preview Asset Copy Reminder**:
   - Because `next.config.ts` uses `output: "standalone"`, when testing locally with `node .next/standalone/server.js`, ensure `public/` and `.next/static/` are copied into `.next/standalone/` (or use `npm run dev` / `npm run preview` for OpenNext).
4. **Git Hygiene Before Commit/Deploy**:
   - Decide whether to keep `HANDOFF.md` (or add it to `.gitignore`) and review the 23 modified / 14 untracked / deleted legacy asset paths before creating the next commit on `main`.
   - Remember `.env.local` / Cloudflare secrets still need `RESEND_API_KEY` and `CONTACT_TO_EMAIL` for `POST /api/contact` and `POST /api/enquiry` to return `200` instead of `503`.
