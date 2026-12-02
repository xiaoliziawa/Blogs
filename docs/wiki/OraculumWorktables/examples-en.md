---
title: OraculumWorktables Recipe Examples (EN)
---

# OraculumWorktables Recipe Example Scripts

Select the game version before copying a script. The KubeJS examples contain 21 recipes covering all 15 table types, tags, named tools and sounds. Read the [scripting guide](./guide-en) or the [Chinese examples](./examples).

| Game and loader | Mod version | KubeJS namespace | Item data |
|---|---|---|---|
| Minecraft 1.20.1 / Forge | `0.0.8` | `oraculum_worktables` | NBT |
| Minecraft 1.21.1 / NeoForge | `1.0.2` | `oraculumworktables` | Data components |

## 1. KubeJS (JavaScript)

Save the appropriate complete script as `kubejs/server_scripts/oraculumworktables_examples.js` in the instance and run `/reload`. Each script targets its own version; do not install both in the same instance.

Every example has a stable recipe ID, such as `oraculumworktables:example_engineer` or `oraculum_worktables:example_engineer`. Secondary ingredients may be omitted or set to `[]`; air placeholders are unnecessary. The tanner recipe uses shears, a supported durability tool.

::: code-group

<<< ./scripts/kubejs-1.21.1.js [1.21.1 NeoForge]

<<< ./scripts/kubejs-1.20.1.js [1.20.1 Forge]

:::

### Version Differences

- Enchanted books on 1.21.1 use the `minecraft:stored_enchantments` data component. The old `StoredEnchantments` string only applies to 1.20.1; using that argument on 1.21.1 interrupts later recipe registrations.
- Fluids on 1.21.1 use `{ id, amount }`, and extra outputs use `{ result: { id, count }, chance }`. Mod `1.0.2` also accepts the old `{ fluid, amount }` and flat extra-output forms.
- Named tools use a nested `item` with `components` on 1.21.1, and `nbt` on 1.20.1. Both versions ignore durability differences when `matchNbt` is enabled.
- Common tags use `forge:` on 1.20.1 and `c:` on 1.21.1. Vanilla `minecraft:` tags keep their names.

### Validation Scope

The 21 examples on 1.20.1 passed 42 loading and network-serialization round-trip checks. On 1.21.1, they passed 63 loading, JSON and network-serialization checks with both KubeJS `2101.7.2-build.369` and `build.374`. Checks include tool types and names, enchantment levels, secondary ingredients, fluids and extra outputs.

## 2. CraftTweaker (ZenScript, 1.20.1 / Forge)

Save this script as `scripts/oraculumworktables_examples.zs` in the instance and run `/reload`. This complete example targets 1.20.1: imports use `mods.oraculum_worktables`, and NBT uses `.withTag(...)`. See the [guide](./guide-en#_4-crafttweaker-zenscript) for 1.21.1 imports and data-component differences. Changing namespaces alone does not migrate old NBT scripts.

<<< ./scripts/crafttweaker-1.20.1.zs{zenscript}
