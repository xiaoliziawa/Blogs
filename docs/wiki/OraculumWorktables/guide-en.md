---
title: OraculumWorktables Recipe Scripting Guide (EN)
---

# OraculumWorktables Recipe Scripting Guide

You can add worktable recipes with KubeJS or CraftTweaker. This guide starts with a simple plank recipe, then shows how to add tools, fluids and secondary ingredients. For ready-to-copy scripts, see the [recipe examples](./examples-en).

The code tabs cover 1.20.1 Forge and 1.21.1 NeoForge. Select the tab for your game version. [中文](./guide)

## 1. Your First KubeJS Recipe

Create `worktables.js` in your modpack's `kubejs/server_scripts/` directory and paste in the code below. Save the file, then run `/reload` in the game.

::: code-group

```js [1.21.1 NeoForge]
ServerEvents.recipes(event => {
  const recipes = event.recipes.oraculumworktables

  recipes.basic_shapeless(Item.of('minecraft:oak_planks', 4), ['minecraft:oak_log'])
    .id('oraculumworktables:basic_planks')

  recipes.mason_shaped(Item.of('minecraft:stone_bricks', 4), ['SS', 'SS'], {
    S: 'minecraft:stone'
  })
    .id('oraculumworktables:stone_bricks')
})
```

```js [1.20.1 Forge]
ServerEvents.recipes(event => {
  const recipes = event.recipes.oraculum_worktables

  recipes.basic_shapeless(Item.of('minecraft:oak_planks', 4), ['minecraft:oak_log'])
    .id('oraculum_worktables:basic_planks')

  recipes.mason_shaped(Item.of('minecraft:stone_bricks', 4), ['SS', 'SS'], {
    S: 'minecraft:stone'
  })
    .id('oraculum_worktables:stone_bricks')
})
```

:::

The first recipe turns one oak log into four planks at a basic worktable. `basic` selects the table type, and `shapeless` means the ingredients can go anywhere in the grid. The first argument is the output; the second is the ingredient list. The `4` in `Item.of('minecraft:oak_planks', 4)` sets the output count.

The second recipe makes stone bricks at a mason worktable. It is shaped: `['SS', 'SS']` describes a two-by-two square, and `S: 'minecraft:stone'` assigns stone to each `S`. Use spaces for empty slots, as in `['S S', ' S ']`.

`.id(...)` gives the recipe a name you can use to find or remove it later. Give each recipe a different ID.

## 2. Choosing a Worktable

The first part of a recipe function names its profession. For example, `mason_shaped` adds a shaped mason recipe, while `chef_shapeless` adds a shapeless chef recipe.

The available professions are `tailor`, `carpenter`, `mason`, `blacksmith`, `jeweler`, `basic`, `engineer`, `mage`, `scribe`, `chemist`, `farmer`, `chef`, `designer`, `tanner` and `potter`.

Each profession has three tiers: worktable, workstation and workshop, numbered `0`, `1` and `2`. Add `.minimumTier(1).maximumTier(2)` to allow a recipe at workstations and workshops. The default range is `0` to `2`.

The recipe also has to fit the table. Its grid size, tool slots, secondary ingredient slots and fluid capacity can raise the minimum tier it needs.

## 3. Adding Recipe Requirements

### Tools and Secondary Ingredients

This engineer recipe needs an iron pickaxe and two copper ingots. The pickaxe goes in a tool slot and loses 2 durability per craft. The copper goes in the secondary slots, and each craft consumes two ingots.

::: code-group

```js [1.21.1 NeoForge]
ServerEvents.recipes(event => {
  event.recipes.oraculumworktables.engineer_shaped('minecraft:piston', ['IRI', 'IRI'], {
    I: 'minecraft:iron_ingot', R: 'minecraft:redstone'
  })
    .tools([{ item: 'minecraft:iron_pickaxe', damage: 2 }])
    .secondaryIngredients(['minecraft:copper_ingot', 'minecraft:copper_ingot'])
})
```

```js [1.20.1 Forge]
ServerEvents.recipes(event => {
  event.recipes.oraculum_worktables.engineer_shaped('minecraft:piston', ['IRI', 'IRI'], {
    I: 'minecraft:iron_ingot', R: 'minecraft:redstone'
  })
    .tools([{ item: 'minecraft:iron_pickaxe', damage: 2 }])
    .secondaryIngredients(['minecraft:copper_ingot', 'minecraft:copper_ingot'])
})
```

:::

Secondary ingredients are consumed by default. Add `.consumeSecondaryIngredients(false)` to keep them as catalysts. If a recipe has no secondary ingredients, leave out `.secondaryIngredients(...)`.

A recipe can require up to 3 tools and 9 secondary ingredients. Vanilla tools with durability, such as pickaxes, axes and shears, can be used.

### Fluids and Extra Outputs

Add these two lines after a recipe to consume 1000 mB of water and give a 50% chance of an extra diamond:

::: code-group

```js [1.21.1 NeoForge]
.fluidIngredient({ id: 'minecraft:water', amount: 1000 })
.extraOutput([{ result: { id: 'minecraft:diamond', count: 1 }, chance: 0.5 }])
```

```js [1.20.1 Forge]
.fluidIngredient({ fluid: 'minecraft:water', amount: 1000 })
.extraOutput([{ item: 'minecraft:diamond', count: 1, chance: 0.5 }])
```

:::

`amount` is measured in mB; 1000 mB is one bucket. `chance` ranges from `0` to `1`, so `0.5` means 50%. Leaving it out makes the output guaranteed. A recipe can have up to 3 extra outputs.

### Experience, Mirroring and Groups

These options can also be added after a recipe:

| Example | Effect |
|---|---|
| `.experienceRequired(10)` | Require 10 XP points |
| `.levelRequired(5)` | Require 5 levels |
| `.consumeExperience(false)` | Check that the player has enough XP without spending it |
| `.mirrored(false)` | Disable mirrored placement for a shaped recipe |
| `.group('my_recipes')` | Set the recipe group |

Experience is spent by default, and shaped recipes allow mirroring by default.

## 4. Enchanted and Named Items

### Making an Enchanted Book

Use this `Item.of(...)` expression as the recipe's first argument to produce a Sharpness V book. Version 1.20.1 uses NBT; version 1.21.1 uses data components:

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

On 1.21.1, put the count second and the components third when you need both: `Item.of('minecraft:enchanted_book', 1, { ... })`. On 1.20.1, the `s` in `lvl:5s` marks the value as a short.

### Requiring a Named Tool

Tools normally match by item type. The following `.tools(...)` entry also requires the pickaxe to be named `Hammer`. `matchNbt: true` compares NBT on 1.20.1 and data components on 1.21.1. It ignores durability, so a worn pickaxe still works.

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

To create that pickaxe in a 1.21.1 KubeJS script, use `Item.of('minecraft:iron_pickaxe', { 'minecraft:custom_name': 'Hammer' })`.

## 5. Using Tags as Ingredients

Use a tag when a recipe should accept a group of items, such as iron ingots from any mod. Primary and secondary ingredients use `'#tag_name'`; tools use `{ tag: 'tag_name' }`.

The common iron ingot tag is `forge:ingots/iron` on 1.20.1 and `c:ingots/iron` on 1.21.1. Vanilla tags such as `minecraft:logs` and `minecraft:pickaxes` keep their names.

::: code-group

```js [1.21.1 NeoForge]
ServerEvents.recipes(event => {
  event.recipes.oraculumworktables.blacksmith_shaped('minecraft:anvil', ['II', 'II'], {
    I: '#c:ingots/iron'
  })
    .tools([{ tag: 'minecraft:pickaxes', damage: 1 }])
    .secondaryIngredients(['#c:gems/diamond'])
    .consumeSecondaryIngredients(false)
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
})
```

:::

Outputs still need a specific item ID.

## 6. Removing Recipes

Call `event.remove(...)` inside `ServerEvents.recipes`. For example, `event.remove({ output: 'minecraft:iron_block' })` removes recipes that produce an iron block.

You can also remove recipes by type. Shapeless chef recipes use `oraculumworktables:chef_shapeless` on 1.21.1 and `oraculum_worktables:chef_shapeless` on 1.20.1:

```js
event.remove({ type: 'oraculumworktables:chef_shapeless' })
```

## 7. CraftTweaker (ZenScript)

For CraftTweaker, create a `.zs` file in your modpack's `scripts/` directory. Start with the imports for your game version:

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

Then write the recipe and finish with `.register(...)`. This chef recipe turns three wheat into one bread:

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

Choose either `.experience(...)` or `.level(...)`; setting one clears the other requirement. Save the script and run `/reload`.

## 8. Craft Sounds

In either KubeJS or CraftTweaker, add `.craftSound("minecraft:entity.player.levelup")` to play the vanilla level-up sound when crafting. Only the player crafting hears it. Shift-clicking a batch plays it once for the whole batch.

For the mod's hammer sound, use `oraculumworktables:craft.forge_hammer` on 1.21.1 or `oraculum_worktables:craft.forge_hammer` on 1.20.1.

Other built-in sounds are `craft.file`, `craft.saw`, `craft.chainsaw`, `craft.macerator`, `craft.mortar`, `craft.screwdriver`, `craft.wirecutter`, `craft.wrench`, `craft.portal_opening` and `craft_meme`. Add the mod prefix for your game version when using them.
