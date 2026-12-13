# Eclipse Realms — Chronicles of the Shattered Crown

An original dark-fantasy action-RPG browser prototype for GitHub Pages. The interface takes broad inspiration from readable character panels, equipment progression, world events and action combat found in classic mobile MMORPGs. It does not use MU: Immortal code, branding, maps, characters or extracted game assets.

## Play
After GitHub Pages is enabled, open the repository's Pages URL. This is a static browser app and requires no build step.

## Included systems
- Responsive MMORPG-style HUD, realm header, navigation, encounter panel and character sidebar.
- Four original classes: Dusk Vanguard, Astral Arcanist, Wildsinger and Runeblade.
- Click/keyboard combat, five skills, mana costs, critical hits and optional auto-combat.
- Four explorable zones with level bands, enemy themes and loot tables.
- XP, levels, gold, character power, HP/MP and local save/load.
- Nine equipment slots, inventory, item rarity, consumable use, quest contracts and bestiary.
- Arcanum panel for forging, gem socketing, tempering and wing ascension.
- Original SVG scene, character, enemy and emblem art in assets/.

## Controls
- Space: basic attack
- 1–5: cast quick skill
- Click skill icons to cast.
- Use the left navigation to open character, inventory, skills, quests, codex and settings.
- Begin Hunt attacks the current enemy. Auto repeats basic attacks.

## GitHub Pages
1. Open Settings → Pages in the repository.
2. Under Build and deployment, select Deploy from a branch.
3. Select main and / (root), then Save.
4. Wait for the Pages deployment action to finish.

A workflow is included at .github/workflows/pages.yml to publish the static site with GitHub Actions if you choose that deployment source instead.

## Scope and next engineering phase
This repository currently provides a playable single-browser prototype, not a production online MMORPG. Persistent multiplayer, account authentication, authoritative combat, matchmaking, guilds, trading and cross-server siege require a secure backend, database, realtime transport and operational hosting. Local progress is stored in browser localStorage and is not synchronized between devices.

## License and asset note
Original source and SVG assets in this repository are project-created. MU and MU: Immortal are third-party trademarks and intellectual property; this project is unofficial and is not affiliated with or endorsed by WEBZEN or the MU: Immortal publisher.
