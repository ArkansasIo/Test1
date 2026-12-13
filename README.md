# Eclipse Realms — Chronicles of the Shattered Crown

An original dark-fantasy browser action-RPG prototype for GitHub Pages. It uses broad genre conventions associated with mobile MMORPGs: character panels, gear progression, dungeons, events, and action combat. It is not MU: Immortal and contains no MU: Immortal source code, branding, characters, maps, or extracted assets.

## Run
No build step is required. Serve the repository root over HTTP or enable GitHub Pages. The application uses native ES modules and browser localStorage.

## Current client components
- Responsive dark-fantasy HUD and quick navigation.
- Four original character archetypes and five quick-skill slots.
- Real-time local click/keyboard combat, critical hits, auto-combat, health and mana.
- Four playable prototype zones, loot drops, level progression and quest contracts.
- Nine equipment slots, inventory and consumable handling.
- Feature panels for party finder, guild hall, dungeon/raid finder, PvP arena, crafting, merchant, achievements, mail, mounts, pets, world boss and realm rankings.
- Local persistence for feature systems and player progression.
- Original SVG scene and character assets.

## Controls
- Space: basic attack.
- 1–5: use quick skills.
- Click the skill bar to cast.
- Use the Chronicle navigation to open game systems.

## Data catalogs
src/content.js contains expandable region, boss, dungeon, profession, item-affix, progression and PvP-mode catalogs for the next implementation phase.

## GitHub Pages
Settings → Pages → Build and deployment → select GitHub Actions. The included workflow publishes the repository root. If Pages is not enabled for the repository, enable it in Settings before rerunning the workflow.

## Prototype limitations
This is a single-browser prototype. Party members, guild roster, arena opponents, realm rankings and world-boss health are simulated locally. A real online MMORPG needs an authoritative server, authentication, database, realtime networking, anti-cheat validation, matchmaking and persistent shared world services. Browser localStorage does not synchronize between players or devices.

## Intellectual property
Eclipse Realms and all included setting, item and character names are original project material. MU and MU: Immortal are third-party intellectual property and trademarks; this project is unofficial and is not affiliated with or endorsed by WEBZEN or its publisher.
