# Universe of Legends TCG — Project Context & Handoff (`GEMINI.md`)

**Creator / Studio:** Vincent Wideman — UrbanTCG Entertainment LLC  
**Project:** *Universe of Legends TCG* (`Digital Origins` Web App, Official Multi-Page Website & itch.io HTML5 Build)  
**Last Updated:** December 21, 2026

> Drop this file into the root of your local VS Code workspace (`GEMINI.md`). Most VS Code AI assistants (Gemini CLI, Gemini Code Assist, Cline, Roo Code, Continue, etc.) read `GEMINI.md` automatically or can be pointed directly to it.

---

## 1. Google Drive & Live Resource Links

### Primary Drive Folders
- **Main Game & Builds Folder (`UofL game`):** https://drive.google.com/drive/folders/1mNcsVt4O5QvL6npRBOEAgoc3jyH2ycm7
- **Archive Folder (`[Archive - Old Files]`):** https://drive.google.com/drive/folders/1WdyOG6gX8Ee1rufFpDGvTPY3ANtQi2lb
- **Master IP Hub (Lore, Characters & Assets):** https://drive.google.com/drive/folders/134i5a1A4s1rfMlSWOaxQ04NY4R3kO6vv?usp=drive_link

### Latest Verified Build Packages (in `UofL game`)
- **Full Website & Game App (`Universe_of_Legends_v5.zip`, 125 files):** https://drive.google.com/file/d/1j8LFe02tzzCh1bpRvmdjOyXlCAw8rZBJ/view?usp=drivesdk
- **itch.io HTML5 Build (`Universe_of_Legends_itchio.zip`, 105 files):** https://drive.google.com/file/d/1U5QVjvPYvARNVcWk__lPIYHNChwB1ity/view?usp=drivesdk

### Live Web, Backend & Community Links
- **Live Netlify Demo:** https://universeoflegendsdemo.netlify.app/ (Game App: `https://universeoflegendsdemo.netlify.app/UofL_v5.html`)
- **Admin Card Manager (Restricted):** https://universeoflegendsdemo.netlify.app/admin_cards.html
- **Official Wix Site:** https://www.universe-of-legends-tcg.com
- **Card Database Google Sheet (`Universe of Legends - Fractures in Time Card List`):** https://docs.google.com/spreadsheets/d/1yIp6ArxaQ-gGDVdY6EiR1RDuKzx_Np4i422sX0emmr0/edit
- **Saved Decks Google Sheet:** https://docs.google.com/spreadsheets/d/1Z7mxql5ZswCbE927ZOIWmEbnadCA4fzIjLPyX3bqXFU/edit
- **Google Apps Script Web App Endpoint:** `https://script.google.com/macros/s/AKfycbxJilLHZjXHjECq9elCefay6n7ZLOY7D50LDE-kLRI/exec`
- **Supabase Project URL:** `https://qksoyhkdbnoretreblyc.supabase.co`
- **Discord Server ID:** `1042663958114480158`
  - Live Presence JSON: `https://discord.com/api/guilds/1042663958114480158/widget.json`
  - Dark Widget Iframe: `https://discord.com/widget?id=1042663958114480158&theme=dark`
- **YouTube Animatic:** https://youtu.be/-nsSai2rYNY?is=fDCl9y4LNltJkZ1c
- **Instagram:** https://www.instagram.com/universe_of_legends?bqrl=eGhzODIwbmozOG1y

---

## 2. Repository & File Map

### Multi-Page Official Website (Netlify Root)
| File | Purpose |
| :--- | :--- |
| `index.html` | Main landing page with unified header, hero, and Join Discord CTA |
| `discover.html` | World lore, Three Realms (*Tech*, *Magic*, *Fantasy*), and 9 Legend Spotlights (*Bass, Ramses, Jackson, G0st, Raya, Marie, Zulu, Alice, Atlas*) |
| `cards.html` | Public Card Database with color-highlighted borders, `FIT-XXX` badges, live search, and **✨ Alt Art Only** filter pill |
| `packs.html` | Standalone 7-card Booster Pack Simulator (click-to-flip, Reveal All, Alt Rare 7th slot with glow + Web Audio chime, Session Rare Pull History & Discord copy) |
| `products.html` | Product showcase limited to 3 lines: *Fractures in Time Starter Sets*, *Booster Packs (Coming Soon)*, and *Official TCG Playmats (3 Designs)* |
| `news.html` | Announcements & *Upcoming Set 2 (Title TBA)* teaser (new archetypes, brand-new card type, expanded story lore) |
| `admin_cards.html` | Admin-only standalone Card Editor & Creator (passcode-gated, syncs to Google Sheet, exports `card_catalog.json`, converts & pushes `Card_Images/*.webp` to GitHub) |
| `site_styles.css` | Shared site styles, card border colors (`.db-card-red`/`.db-card-blue`/`.db-card-green`/`.db-card-yellow`/`.db-card-purple`/`.db-card-white`/`.db-card-neutral`), `.db-card-code` badge |
| `site_shared.js` | Shared header/nav config, `DISCORD_CONFIG`, `LEGEND_SPOTLIGHTS`, card catalog loader, and `handleWebCardImgError` (with `FIT-XXX` → `legacyId` fallback chain) |

### Game App, Backend & Utilities
| File | Purpose |
| :--- | :--- |
| `UofL_v5.html` | Main single-file game web app: Start Menu, Deck Builder, Solo Playtest, AI Duel, Online PvP (PeerJS WebRTC), Multiverse Explorer, Card Editor, and in-app Discord Widget |
| `itchio_build/index.html` | itch.io HTML5 version of `UofL_v5.html` (packaged as root `index.html` inside `Universe_of_Legends_itchio.zip`) |
| `card_catalog.json` | Verified 149-card JSON catalog (`id`, `legacyId`, `url`, `isAlt`, stats, rules text) |
| `fractures_in_time_cards.csv` | Exported 149-card CSV matching the Google Sheet |
| `GoogleAppsScript_SavedDecks.js` | Google Apps Script backend for Saved Decks & Card Editor sheet updates (writes `Card Code` to Col A) |
| `rename_to_fit_codes.py` | Local Python utility (`python rename_to_fit_codes.py --dir Card_Images [--dry-run]`) to rename legacy card art files to `FIT-XXX` / `FIT-XXX-01` (case-insensitive, all 149 cards mapped) |
| `test_builder_phase2_suite.py` | Automated regression test suite for Deck Builder & app logic |
| `Assets/` | Support assets, logos, realm emblems, tokens, character art, and card backs (`Regular_Card_Back.webp`/`.png`, `Barrier_Card_Back.webp`/`.png`) |

---

## 3. Card Database & Image Rules

### Set 1 (*Fractures in Time*) Numbering — 149 Cards Total
Sorted by category in this exact order, alphabetically within each category:
- **Minions:** `FIT-001` – `FIT-026`
- **Legends:** `FIT-027` – `FIT-069` *(includes `FIT-037-01` for `Bass, Protector of the Frontier (Alt)`)*
- **Items:** `FIT-070` – `FIT-086`
- **Anchors:** `FIT-087` – `FIT-094`
- **Actions:** `FIT-095` – `FIT-120` *(note: `FIT-097` = `Arrow Barrage`, legacy `Re_Action_026`)*
- **Re-Actions:** `FIT-121` – `FIT-133` *(note: `FIT-129` = `Raya's Watch`, legacy `Re_Action_026_2`)*
- **Barriers:** `FIT-134` – `FIT-148`

### Image Folder & Fallback Chain
- `Card_Images/` is **not** stored inside the Drive ZIPs due to size; keep it locally and copy it into your Netlify deploy folder and `Universe_of_Legends_itchio.zip` before uploading.
- Run `python rename_to_fit_codes.py --dir Card_Images --dry-run` first to preview renames, then without `--dry-run`.
- Both `handleCardImageError` (`UofL_v5.html`) and `handleWebCardImgError` (`site_shared.js`) automatically fall back in order:
  1. `Card_Images/<FIT-XXX>.webp` → `.png`
  2. `Card_Images/<legacyId>.webp` → `.png`
  3. Stripped `_2` suffix variant if applicable (`.webp` → `.png`)
  4. Styled SVG / card back fallback only if all image paths 404.
- **Pack Simulator Rare Slot (`packs.html` & `UofL_v5.html`):** The 7th card pulls exclusively from Alt cards (`isAlt: true`, `-01`/`-02` sub-codes, or `x` in Sheet Column Q).

---

## 4. Game App Architecture (`UofL_v5.html`)

### Board Layout (Playtest & Mirrored PvP)
- **Player Half:**
  - **Top-Left:** Horizontal `Barrier Zone` (`#zone-top-left`)
  - **Center Row:** 4 `Play Zones` (`#mid-zone-1` through `#mid-zone-4`), no outer dashed border, each with a horizontal **rotation-clearance wing** for rested cards and **2 shaded stack-slot guides** underneath (`26px` vertical offset per card; max 3 cards stacked).
  - **Top-Right:** Circular `Activation Zone` (`#zone-activation`, stays circular in both Playtest and PvP)
  - **Bottom-Left:** `Re/Action Deck` (`#zone-mid-left`)
  - **Bottom-Center:** `Energy Zone (Max 10)` (`#bottom-fan-zone`)
  - **Bottom-Right:** `Universe (Deck)` on the inner/left slot (`#zone-bot-right-2` / `#draw-deck-btn`) and `Unknown (Graveyard)` on the far right (`#zone-bot-right-1` / `#unknown-deck-btn`).
- **PvP Opponent Half (`#pvp-opponent-half`):** Mirrors the player layout vertically—Top backrow (`Unknown` → `Universe Deck` → `Opponent Energy Zone` → `Re/Action Deck`) and bottom front row (`Circular Activation Zone` → `4 Opponent Play Zones` with rotation wings & 2 stack slots → `Horizontal Barrier Zone`).

### Key Implemented Features
- **Deck Context Menu & Top-Deck Management:** Right-click the Universe Deck for *Reveal Top 1/3/5*, *Search Deck*, *Shuffle*, **Manage Top X Cards (Reorder)** modal, **Draw X**, **Toggle Top Card Visibility** (with live badge on deck), and **Give Top Card Hidden**.
- **Hand & Combat UX:** Drag-to-reorder hand, stationary glowing dice roller (no tumbling animation), Turn Clock (`T1 • 00:00`) + Turn Transition Banner, collapsible turn-grouped color-coded Action Log, Side-Rift swap modal (up to 10 cards between games), and Stream/Spectator HUD toggle (`🎥 HUD`).
- **Cosmetic & Tabletop Polish:** Floating on-board callouts (`spawnBoardCallout` / `#uofl-board-toast`), `.hand-card-playable` & `.unit-ready-glow` visual highlights, mobile-friendly Tap-to-Act hand bar (`#hand-quick-action-bar`), compact mirrored 5-pip duel status strip (`#compact-duel-status-strip`), contextual phase/targeting hint bar (`#playmat-context-hint`), docked Pass Turn pill (`#docked-pass-turn-btn`), and optional 2.5D tabletop tilt (`#settings-tilt-select`, stored in `uofl_settings.tabletopTilt`, default `false`).
- **Online PvP (PeerJS WebRTC):**
  - `#pvp-lobby-modal` tabs: *1. Host a Match*, *2. Join a Match*, *3. 💬 Discord Online* (with live Server Widget + *Copy Match Challenge* button).
  - Grouped *Your Saved Decks* vs. *Preconstructed Decks* with stacked visual card previews.
  - **Force Sync (`🔄 Sync`)** sends explicit absolute values (`barriers`, `energy`, `handCount`, `deckCount`, `unknownCount`, `turnNumber`) to prevent counter drift.
  - Match state snapshot cached in `sessionStorage` (`uofl_active_match_snapshot`) with reconnect/restore banner.
- **Themed Dialogs & SPA Back-Button Guard:**
  - `#uofl-app-dialog-modal` overrides `window.alert` and provides `showAppConfirm(...)` in the app's dark cyan/gold Magitek theme.
  - `history.pushState` / `popstate` tracks in-app screens (`start`, `builder`, `playtest`, `explorer`, `editor`). Clicking browser Back (or refreshing) while inside a gameplay area prompts a themed confirmation modal before leaving.

---

## 5. Supabase Cloud Sync & RLS Notes

- `UofL_v5.html` refreshes the Supabase session (`client.auth.refreshSession()`) and checks for a live `access_token` before writing to `public.universes`.
- If a signed-in user ever sees `new row violates row-level security policy for table "universes"`, verify these policies exist in the Supabase **SQL Editor**:

```sql
CREATE POLICY "Users can insert own universes" ON public.universes
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own universes" ON public.universes
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
```

---

## 6. itch.io Build Differences (`itchio_build/index.html`)

Whenever `UofL_v5.html` is updated, regenerate `itchio_build/index.html` and `Universe_of_Legends_itchio.zip` preserving these 4 itch.io-specific overrides:
1. Root HTML file inside `Universe_of_Legends_itchio.zip` must be named `index.html`.
2. **Play as Guest (Quick Play)** button (`enterAsGuest()`) on the start gate so itch.io players can jump straight in without creating an account.
3. Top header nav links (`Home`, `Discover`, `Card Database`, `Pack Simulator`, `Products`, `News`) and utility links (`Website`, `Pack Simulator`) point to `https://universeoflegendsdemo.netlify.app/...` with `target="_blank" rel="noopener noreferrer"` so they don't break inside the itch.io iframe.
4. `getAppBaseUrl()` skips `itch.zone` origins and falls back to `https://universeoflegendsdemo.netlify.app/UofL_v5.html` for shareable PvP direct links.

---

## 7. Brand, Lore & Workflow Guardrails

- **Set 2 Embargo:** Do **not** publicly publish Set 2's unreleased title on any website page or public copy. Keep it labeled as **Upcoming Set 2 (Title TBA)** mentioning new archetypes, a brand-new card type, and expanded story lore until Vincent approves revealing it.
- **Verification Before Release:**
  1. Run `python3 test_builder_phase2_suite.py` (must pass 100%).
  2. Validate inline JS syntax across `UofL_v5.html`, `itchio_build/index.html`, `site_shared.js`, `cards.html`, and `packs.html` with Node `vm.Script`.
  3. Archive superseded ZIPs to `[Archive - Old Files]` before uploading new builds to `UofL game`.
