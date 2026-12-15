# Nexus — Discord Canary fork

Nexus is an unofficial fork of [Vencord](https://github.com/Vendicated/Vencord), licensed under GPL-3.0-or-later. The upstream copyright and attribution must remain intact.

## Status

Initial branding is in progress. The project is **not ready to install**. These changes do not yet provide a Nexus-specific, Canary-only installer or fully independent runtime identity.

## Goals

- Target Discord **Canary only** on Windows.
- Keep the existing Vencord installation on Discord Stable untouched.
- Store Nexus settings and themes in a separate `NexusData` directory.
- Show Nexus branding in the mod settings sidebar.
- Add custom plugins, including Sicnorp, later.
- Build a **separate** desktop bot control panel using Discord's documented bot API. Bot tokens must never be injected into Discord's login UI or committed to Git.

## Safety checklist before installation

1. Do not run `pnpm inject` or `pnpm uninject` from this fork yet: the current scripts still call the upstream Vencord installer and are not restricted to Canary.
2. Replace the upstream installer with a Nexus-branded installer that validates the target application is Discord Canary before modifying anything.
3. Verify that both install and uninstall leave Discord Stable and its Vencord instance alone.
4. Confirm all runtime settings, theme storage, and update paths are independent of Vencord before releasing Nexus.
5. Build with `pnpm build --dev` and run `pnpm test` after changes.

## Bot Mode design

Bot Mode should be a separate desktop application or independently sandboxed component, not a login to the official Discord client with a bot token. It can show channels and guilds that the bot is authorized to access and can send messages through the bot API, subject to API permissions and Discord policies.

## Development

Use Node 22+ and the pnpm version pinned in `package.json`. Follow upstream's `AGENTS.md` conventions, and credit upstream contributors.
