ServerEvents.recipes(event => {
  const art = event.recipes.oraculum_worktables

  art.tailor_shaped('minecraft:leather_chestplate', ['LLL', 'L L'], { L: 'minecraft:leather' })
    .tools([{ item: 'minecraft:shears', damage: 1 }])
    .id('oraculum_worktables:example_tailor')

  art.carpenter_shaped('minecraft:crafting_table', ['PP', 'PP'], { P: 'minecraft:oak_planks' })
    .tools([{ item: 'minecraft:iron_axe', damage: 1 }])
    .mirrored(true)
    .id('oraculum_worktables:example_carpenter')

  art.mason_shaped(Item.of('minecraft:stone_bricks', 4), ['SS', 'SS'], { S: 'minecraft:stone' })
    .tools([{ item: 'minecraft:stone_pickaxe', damage: 1 }])
    .minimumTier(1)
    .id('oraculum_worktables:example_mason')

  art.blacksmith_shaped('minecraft:iron_block', ['III', 'ISI', ' S '], {
    I: 'minecraft:iron_ingot', S: 'minecraft:stick'
  })
    .tools([{ item: 'minecraft:diamond_pickaxe', damage: 10 }])
    .fluidIngredient({ fluid: 'minecraft:water', amount: 1000 })
    .extraOutput([{ item: 'minecraft:iron_nugget', count: 1, chance: 0.5 }])
    .minimumTier(1)
    .maximumTier(2)
    .levelRequired(3)
    .id('oraculum_worktables:example_blacksmith')

  art.jeweler_shaped('minecraft:enchanted_golden_apple', ['DGD'], {
    D: 'minecraft:diamond', G: 'minecraft:gold_ingot'
  })
    .secondaryIngredients(['minecraft:emerald'])
    .consumeSecondaryIngredients(false)
    .extraOutput([{ item: 'minecraft:diamond', count: 1, chance: 0.25 }])
    .id('oraculum_worktables:example_jeweler')

  art.basic_shapeless(Item.of('minecraft:oak_planks', 4), ['minecraft:oak_log'])
    .id('oraculum_worktables:example_basic')

  art.engineer_shaped('minecraft:piston', ['IRI', 'IRI'], {
    I: 'minecraft:iron_ingot', R: 'minecraft:redstone'
  })
    .tools([{ item: 'minecraft:iron_pickaxe', damage: 2 }])
    .secondaryIngredients(['minecraft:copper_ingot', 'minecraft:copper_ingot'])
    .id('oraculum_worktables:example_engineer')

  art.mage_shaped(Item.of('minecraft:enchanted_book', '{StoredEnchantments:[{id:"minecraft:sharpness",lvl:5s}]}'),
    ['LBL', 'LEL'], {
      L: 'minecraft:lapis_lazuli', B: 'minecraft:book', E: 'minecraft:experience_bottle'
    })
    .levelRequired(5)
    .id('oraculum_worktables:example_mage')

  art.scribe_shapeless('minecraft:book', [
    'minecraft:paper', 'minecraft:paper', 'minecraft:paper', 'minecraft:leather'
  ])
    .id('oraculum_worktables:example_scribe')

  art.chemist_shapeless('minecraft:tnt', ['minecraft:gunpowder', 'minecraft:redstone'])
    .fluidIngredient({ fluid: 'minecraft:water', amount: 500 })
    .id('oraculum_worktables:example_chemist')

  art.farmer_shapeless('minecraft:bread', ['minecraft:wheat', 'minecraft:wheat', 'minecraft:wheat'])
    .extraOutput([{ item: 'minecraft:wheat_seeds', count: 1, chance: 0.5 }])
    .id('oraculum_worktables:example_farmer')

  art.chef_shapeless(Item.of('minecraft:cooked_beef', 2), [
    'minecraft:cooked_beef', 'minecraft:bread', 'minecraft:carrot'
  ])
    .experienceRequired(10)
    .id('oraculum_worktables:example_chef')

  art.designer_shaped(Item.of('minecraft:blue_wool', 2), ['WDW'], {
    W: 'minecraft:white_wool', D: 'minecraft:blue_dye'
  })
    .id('oraculum_worktables:example_designer')

  art.tanner_shaped('minecraft:leather', ['HH', 'HH'], { H: 'minecraft:rabbit_hide' })
    .tools([{ item: 'minecraft:shears', damage: 1 }])
    .fluidIngredient({ fluid: 'minecraft:water', amount: 250 })
    .minimumTier(0)
    .maximumTier(0)
    .id('oraculum_worktables:example_tanner')

  art.potter_shaped('minecraft:terracotta', ['CC', 'CC'], { C: 'minecraft:clay_ball' })
    .fluidIngredient({ fluid: 'minecraft:water', amount: 100 })
    .secondaryIngredients(['minecraft:sand'])
    .extraOutput([{ item: 'minecraft:brick', count: 1, chance: 0.3 }])
    .id('oraculum_worktables:example_potter')

  art.blacksmith_shaped('minecraft:anvil', ['II', 'II'], { I: '#forge:ingots/iron' })
    .tools([{ tag: 'minecraft:pickaxes', damage: 1 }])
    .secondaryIngredients(['#forge:gems/diamond'])
    .consumeSecondaryIngredients(false)
    .id('oraculum_worktables:example_tags')

  art.basic_shapeless(Item.of('minecraft:stick', 4), ['#minecraft:logs'])
    .id('oraculum_worktables:example_logs')

  art.mason_shapeless('minecraft:cobblestone', ['minecraft:stone'])
    .tools([{
      item: 'minecraft:iron_pickaxe',
      damage: 10,
      matchNbt: true,
      nbt: '{display:{Name:\'{"text":"Hammer"}\'}}'
    }])
    .id('oraculum_worktables:example_named_tool')

  art.blacksmith_shaped('minecraft:iron_block', ['III', 'III', 'III'], { I: 'minecraft:iron_ingot' })
    .craftSound('oraculum_worktables:craft.forge_hammer')
    .id('oraculum_worktables:example_forge_sound')

  art.jeweler_shapeless('minecraft:diamond', ['minecraft:diamond_block'])
    .craftSound('minecraft:entity.player.levelup')
    .id('oraculum_worktables:example_levelup_sound')

  art.basic_shapeless('minecraft:cookie', ['minecraft:wheat', 'minecraft:cocoa_beans'])
    .craftSound('oraculum_worktables:craft_meme')
    .id('oraculum_worktables:example_meme_sound')
})
