# Cobble Gearlight: Journeys & Horizons

Private Cobblemon + tech modpack (NeoForge 1.21.1, Cobblemon 1.8.4) for our server, kept up to date with [packwiz](https://packwiz.infra.link/).

## Players: one-time setup

1. Install `CobbleGearlight-<version>.mrpack` in the Modrinth App (ask Pedro for the file).
2. Instance settings → **Launch hooks** → paste into **Pre-launch**:

   ```
   "$INST_JAVA" -jar packwiz-installer-bootstrap.jar https://raw.githubusercontent.com/piedro404/cobblegearlight-pack/main/pack.toml
   ```
3. Click Play. Every launch downloads only what changed.

Your worlds, schematics, screenshots and keybinds (`options.txt`) are never touched.

## Server

Run before starting the server (skips client-only mods):

```
java -jar packwiz-installer-bootstrap.jar -g -s server https://raw.githubusercontent.com/piedro404/cobblegearlight-pack/main/pack.toml
```

## Layout

| Path | What it is |
|---|---|
| `pack.toml`, `index.toml` | packwiz pack definition and file index |
| `mods/*.pw.toml`, `resourcepacks/`, `shaderpacks/` | download links (Modrinth CDN) with hashes and client/server side |
| `files/mods/` | jars not hosted on Modrinth (CurseForge mods and two patched jars) |
| `config/`, `kubejs/` | pack configs, quests and scripts |

### Patched jars

- `effortlessbuilding-4.2+1.21.1.jar`: integer overflow fix (inventory + AE2 network count) that crashed the client when holding a block stored in an ME infinity cell.
- `fancymenu_neoforge_3.9.1_MC_1.21.1.jar`: chat listeners no longer serialize components to JSON, which crashed on `OPEN_FILE` click events (JEI settings button, screenshots).
