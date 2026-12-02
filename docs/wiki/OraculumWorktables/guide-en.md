---
title: OraculumWorktables Recipe Scripting Guide (EN)
---

# OraculumWorktables Recipe Scripting Guide (CraftTweaker & KubeJS)

This guide covers **mod 0.0.8 on Minecraft 1.20.1 / Forge** and **mod 1.0.2 on Minecraft 1.21.1 / NeoForge**. Both versions support CraftTweaker and KubeJS; choose one system for each recipe. See the [complete examples](./examples-en) or the [Chinese guide](./guide).

## 1. Select the Game Version

| Setting | 1.20.1 / Forge | 1.21.1 / NeoForge |
|---|---|---|
| Mod version | `0.0.8` | `1.0.2` |
| Mod and recipe namespace | `oraculum_worktables` | `oraculumworktables` |
| KubeJS entry point | `event.recipes.oraculum_worktables` | `event.recipes.oraculumworktables` |
| CraftTweaker import prefix | `mods.oraculum_worktables` | `mods.oraculumworktables` |
| Common item tags | `forge:`, such as `forge:ingots/iron` | `c:`, such as `c:ingots/iron` |
| Additional item data | NBT, such as `StoredEnchantments` | Data components, such as `minecraft:stored_enchantments` |

Vanilla tags such as `minecraft:logs` and `minecraft:pickaxes` keep their names. All item, tag, fluid and sound IDs used by a script must exist in the current instance.

## 2. Table Types, Tiers and Fields

There are 15 table types: `tailor`, `carpenter`, `mason`, `blacksmith`, `jeweler`, `basic`, `engineer`, `mage`, `scribe`, `chemist`, `farmer`, `chef`, `designer`, `tanner` and `potter`.

| Tier ID | Tier |
|---|---|
| `0` | `worktable` |
| `1` | `workstation` |
| `2` | `workshop` |

`minimumTier` / `maximumTier` default to `0` / `2`. Grid dimensions, tool count, secondary ingredients and fluid capacity can raise the minimum tier required by a recipe. Setting a lower `minimumTier` does not bypass those requirements.

| Field | Meaning | Default |
|---|---|---|
| `result` | Primary output | Required |
| `pattern` + `key` | Pattern and symbol mapping | Required for shaped recipes |
| `ingredients` | Primary ingredients | Required and nonempty for shapeless recipes |
| `tools` | Tools and durability costs, up to 3 | None |
| `secondaryIngredients` | Secondary ingredients, up to 9 | Optional; may be omitted or `[]` |
| `consumeSecondaryIngredients` | Consume secondary ingredients | `true` |
| `fluidIngredient` | Required fluid | None |
| `extraOutput` | Extra outputs and chances, up to 3 | None |
| `minimumTier` / `maximumTier` | Tier range | `0` / `2` |
| `experienceRequired` / `levelRequired` | XP points / levels required | `0` / `0` |
| `consumeExperience` | Consume XP / levels | `true` |
| `mirrored` | Allow mirrored shaped recipes | `true` |
| `group` | Recipe group | Empty |
| `craftSound` | Registered craft sound ID | Empty |

## 3. KubeJS (JavaScript)

Place `.js` files in the instance's `kubejs/server_scripts/` directory. Register recipes inside `ServerEvents.recipes` and run `/reload` after editing.

### 3.1 Recipe Constructors

Each table type provides `<tableType>_shaped(result, pattern, key)` and `<tableType>_shapeless(result, ingredients)`. The result can be an item ID or `Item.of(...)`.

::: code-group

```js [1.21.1 NeoForge]
ServerEvents.recipes(event => {
  const art = event.recipes.oraculumworktables
  art.engineer_shaped('minecraft:piston', ['IRI', 'IRI'], {
    I: 'minecraft:iron_ingot', R: 'minecraft:redstone'
  })
    .tools([{ item: 'minecraft:iron_pickaxe', damage: 2 }])
    .secondaryIngredients(['minecraft:copper_ingot', 'minecraft:copper_ingot'])
    .id('oraculumworktables:engineer_piston')

  art.basic_shapeless(Item.of('minecraft:oak_planks', 4), ['minecraft:oak_log'])
    .id('oraculumworktables:basic_planks')
})
```

```js [1.20.1 Forge]
ServerEvents.recipes(event => {
  const art = event.recipes.oraculum_worktables
  art.engineer_shaped('minecraft:piston', ['IRI', 'IRI'], {
    I: 'minecraft:iron_ingot', R: 'minecraft:redstone'
  })
    .tools([{ item: 'minecraft:iron_pickaxe', damage: 2 }])
    .secondaryIngredients(['minecraft:copper_ingot', 'minecraft:copper_ingot'])
    .id('oraculum_worktables:engineer_piston')

  art.basic_shapeless(Item.of('minecraft:oak_planks', 4), ['minecraft:oak_log'])
    .id('oraculum_worktables:basic_planks')
})
```

:::

Both versions allow omitting `.secondaryIngredients(...)` or setting `.secondaryIngredients([])`. Do not use `minecraft:air` as a placeholder. Primary ingredients and individual entries in a nonempty secondary list must still be valid.

### 3.2 Chainable Options

| Method | Purpose |
|---|---|
| `.tools([...])` | Tools and durability cost per craft |
| `.secondaryIngredients([...])` | Secondary ingredients |
| `.consumeSecondaryIngredients(false)` | Use secondary ingredients as catalysts |
| `.fluidIngredient({...})` | Fluid and amount in mB |
| `.extraOutput([...])` | Extra output and chance from `0.0` to `1.0` |
| `.minimumTier(n)` / `.maximumTier(n)` | Tier range |
| `.experienceRequired(n)` / `.levelRequired(n)` | XP points / levels required |
| `.consumeExperience(false)` | Treat the XP requirement as a threshold |
| `.mirrored(bool)` | Mirroring, shaped recipes only |
| `.group(string)` | Recipe group |
| `.craftSound(string)` | Craft sound |
| `.id('namespace:path')` | Stable recipe ID for reloading and lookup |

### 3.3 Tools, Fluids and Extra Outputs

The following fragments are chained after a recipe constructor:

::: code-group

```js [1.21.1 NeoForge]
.tools([{ item: 'minecraft:diamond_pickaxe', damage: 10 }])
.fluidIngredient({ id: 'minecraft:water', amount: 1000 })
.extraOutput([{ result: { id: 'minecraft:diamond', count: 1 }, chance: 0.5 }])
```

```js [1.20.1 Forge]
.tools([{ item: 'minecraft:diamond_pickaxe', damage: 10 }])
.fluidIngredient({ fluid: 'minecraft:water', amount: 1000 })
.extraOutput([{ item: 'minecraft:diamond', count: 1, chance: 0.5 }])
```

:::

Mod 1.0.2 on 1.21.1 also accepts the legacy `fluid` field, flat extra outputs, string tool items and top-level tool tags. Use the version's current format for new scripts. Tools must be recognized by a tool handler; vanilla shears, pickaxes and axes work. The tanner example uses shears.

### 3.4 Enchanted Books: NBT and Data Components

::: code-group

```js [1.21.1 NeoForge]
Item.of('minecraft:enchanted_book', {
  'minecraft:stored_enchantments': { levels: { 'minecraft:sharpness': 5 } }
})
```

```js [1.20.1 Forge]
Item.of('minecraft:enchanted_book', '{StoredEnchantments:[{id:"minecraft:sharpness",lvl:5s}]}')
```

:::

Use the expression as the recipe's result. On 1.21.1, specify a count with `Item.of('minecraft:enchanted_book', 1, { ...components... })`. Passing the old `StoredEnchantments` string as the second argument causes `Cannot convert ... to int` and prevents later recipe registrations in the same event callback from running.

On 1.20.1, primary ingredients ignore NBT by default; use `Item.of(...).strongNBT()` or `.weakNBT()` when input NBT must match. These legacy methods are not instructions for matching 1.21.1 data components.

### 3.5 Tool Data Matching (`matchNbt`)

`matchNbt` defaults to `false`. When enabled, 1.20.1 compares tool NBT and 1.21.1 compares data components. Both ignore durability differences. These examples require a pickaxe named `Hammer`; an ordinary unnamed pickaxe does not match.

::: code-group

```js [1.21.1 NeoForge]
.tools([{
  item: { id: 'minecraft:iron_pickaxe', components: { 'minecraft:custom_name': '{"text":"Hammer"}' } },
  damage: 10,
  matchNbt: true
}])
```

```js [1.20.1 Forge]
.tools([{
  item: 'minecraft:iron_pickaxe',
  damage: 10,
  matchNbt: true,
  nbt: '{display:{Name:\'{"text":"Hammer"}\'}}'
}])
```

:::

To create the corresponding tool directly with KubeJS on 1.21.1, use `Item.of('minecraft:iron_pickaxe', { 'minecraft:custom_name': 'Hammer' })`. Native recipe JSON and `Item.of` convert component values differently, so do not interchange their text expressions.

### 3.6 Tags and Recipe Removal

Primary and secondary ingredients accept `'#namespace:path'`. Tool tags use `{ tag: 'namespace:path' }`, without `#`; on 1.21.1, `{ ingredient: { tag: 'namespace:path' } }` is also supported. Outputs require concrete items, and fluids in these examples require concrete fluid IDs.

::: code-group

```js [1.21.1 NeoForge]
ServerEvents.recipes(event => {
  event.recipes.oraculumworktables.blacksmith_shaped('minecraft:anvil', ['II', 'II'], {
    I: '#c:ingots/iron'
  })
    .tools([{ tag: 'minecraft:pickaxes', damage: 1 }])
    .secondaryIngredients(['#c:gems/diamond'])
    .consumeSecondaryIngredients(false)

  event.remove({ type: 'oraculumworktables:chef_shapeless' })
})
```

```js [1.20.1 Forge]
ServerEvents.recipes(event => {
  event.recipes.oraculum_worktables.blacksmith_shaped('minecraft:anvil', ['II', 'II'], {
    I: '#forge:ingots/iron'
  })
    .tools([{ tag: 'minecraft:pickaxes', damage: 1 }])
    .secondaryIngredients(['#forge:gems/diamond'])
    .consumeSecondaryIngredients(false)

  event.remove({ type: 'oraculum_worktables:chef_shapeless' })
})
```

:::

Use `event.remove({ output: 'minecraft:iron_block' })` to remove recipes by output.

## 4. CraftTweaker (ZenScript)

Place `.zs` scripts in the instance's `scripts/` directory. Select imports for the game version:

::: code-group

```zenscript [1.21.1 NeoForge]
import mods.oraculumworktables.Recipe;
import mods.oraculumworktables.Type;
import mods.oraculumworktables.Tier;
```

```zenscript [1.20.1 Forge]
import mods.oraculum_worktables.Recipe;
import mods.oraculum_worktables.Type;
import mods.oraculum_worktables.Tier;
```

:::

After the imports, ordinary item recipes use the same builder syntax:

```zenscript
Recipe.type(Type.CHEF)
    .shapeless([<item:minecraft:wheat>, <item:minecraft:wheat>, <item:minecraft:wheat>])
    .output(<item:minecraft:bread>)
    .register("chef_bread");
```

| Method | Purpose |
|---|---|
| `.shaped(IIngredient[][])` / `.shapeless(IIngredient[])` | Shaped / shapeless ingredients |
| `.output(IItemStack)` | Primary output; required |
| `.tool(ingredient, damage)` | Add a tool, up to 3 |
| `.tool(ingredient, damage, matchNbt)` | Add a tool with data matching |
| `.secondary(ingredients)` / `.secondary(ingredients, consume)` | Secondary ingredients and consumption |
| `.fluid(IFluidStack)` | Fluid, e.g. `<fluid:minecraft:water> * 1000` |
| `.extra(stack, chance)` | Extra output and chance |
| `.restrict(min)` / `.restrict(min, max)` | `Tier.WORKTABLE` / `WORKSTATION` / `WORKSHOP` |
| `.experience(n)` / `.experience(n, consume)` | XP points |
| `.level(n)` / `.level(n, consume)` | XP levels |
| `.mirrored(bool)` | Shaped recipe mirroring |
| `.craftSound(string)` | Craft sound |
| `.register()` / `.register(name)` | Register with an optional name |

`.experience(...)` and `.level(...)` are mutually exclusive: each resets the other to zero. CraftTweaker on 1.20.1 uses `.withTag({...})` for NBT. The examples page retains the complete script for that version; changing imports alone does not migrate its legacy NBT to 1.21.1.

## 5. Craft Sounds

`.craftSound(...)` accepts a registered sound ID. A single craft plays once, and an entire shift-click batch also plays once. Only the crafting player hears it. A vanilla example is `minecraft:entity.player.levelup`.

Built-in sound suffixes are `craft.forge_hammer`, `craft.file`, `craft.saw`, `craft.chainsaw`, `craft.macerator`, `craft.mortar`, `craft.screwdriver`, `craft.wirecutter`, `craft.wrench`, `craft.portal_opening` and `craft_meme`. Prefix them with the version's mod namespace, such as `oraculum_worktables:craft.forge_hammer` or `oraculumworktables:craft.forge_hammer`.

When `craftSound` is omitted, `enableMemeCraftSound` and `memeCraftSoundChance` in the common configuration control the optional meme fallback. Their defaults are `false` and `0.03`. Recipes with an explicit sound are not affected by that fallback switch.

## 6. Troubleshooting and Validation

- **Secondary ingredients cannot be empty:** on 1.21.1, use mod `1.0.2`. Omission and `[]` are supported; do not add air placeholders. This list-validation issue was not reproduced on 1.20.1.
- **An enchanted book causes `Cannot convert ... to int`:** check for old NBT arguments in a 1.21.1 script and use the data component syntax from section 3.4.
- **A tool does not match:** check its item or tag, durability and `matchNbt`. With data matching enabled, the required name and other matching data must agree.
- **Exporting a schema on 1.21.1:** run `/kjs export recipe-schema-json oraculumworktables:basic_shaped` and inspect the console or log. Both shapes of every table type have registered schemas. Do not assume this command exists in the old KubeJS version for 1.20.1.
- **Server and client versions:** mod `1.0.2` on 1.21.1 fixes synchronization of tool matching data; use the same mod version on both sides.

The complete KubeJS script contains 21 recipes covering all 15 table types, tags, named tools and sounds. Development-server validation covers recipe loading, JSON round trips and network serialization. The 1.21.1 examples passed with KubeJS `2101.7.2-build.369` and `build.374`. See the [complete examples](./examples-en).
