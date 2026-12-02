---
title: OraculumWorktables Recipe Examples (EN)
---

# OraculumWorktables Recipe Example Scripts

These scripts include a recipe for each profession, followed by examples using tags, named tools and craft sounds. See the [scripting guide](./guide-en) for an explanation of the options. [中文](./examples)

## 1. KubeJS (JavaScript)

Select the tab for your game version. Save the code as `kubejs/server_scripts/oraculumworktables_examples.js` in your modpack, then run `/reload` in the game.

You can keep just the recipes you want. When adapting an example, change the name in `.id(...)` too, so each recipe has its own ID.

::: code-group

<<< ./scripts/kubejs-1.21.1.js [1.21.1 NeoForge]

<<< ./scripts/kubejs-1.20.1.js [1.20.1 Forge]

:::

## 2. CraftTweaker (ZenScript, 1.20.1 / Forge)

This script is for 1.20.1 Forge. Save it as `scripts/oraculumworktables_examples.zs` in your modpack and run `/reload`. Its enchantments and tool names use the NBT format from 1.20.1.

For CraftTweaker imports and a basic recipe on 1.21.1, see the [guide](./guide-en#_7-crafttweaker-zenscript).

<<< ./scripts/crafttweaker-1.20.1.zs{zenscript}
