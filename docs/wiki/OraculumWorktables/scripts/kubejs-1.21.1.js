ServerEvents.recipes(event => {
  const art = event.recipes.oraculumworktables

  art.tailor_shaped('minecraft:leather_chestplate', ['LLL', 'L L'], { L: 'minecraft:leather' })
    .tools([{ item: 'minecraft:shears', damage: 1 }])
    .id('oraculumworktables:example_tailor')

  art.carpenter_shaped('minecraft:crafting_table', ['PP', 'PP'], { P: 'minecraft:oak_planks' })
    .tools([{ item: 'minecraft:iron_axe', damage: 1 }])
    .mirrored(true)
    .id('oraculumworktables:example_carpenter')

  art.mason_shaped(Item.of('minecraft:stone_bricks', 4), ['SS', 'SS'], { S: 'minecraft:stone' })
    .tools([{ item: 'minecraft:stone_pickaxe', damage: 1 }])
    .minimumTier(1)
    .id('oraculumworktables:example_mason')

  art.blacksmith_shaped('minecraft:iron_block', ['III', 'ISI', ' S '], {
    I: 'minecraft:iron_ingot', S: 'minecraft:stick'
  })
    .tools([{ item: 'minecraft:diamond_pickaxe', damage: 10 }])
    .fluidIngredient({ id: 'minecraft:water', amount: 1000 })
    .extraOutput([{ result: { id: 'minecraft:iron_nugget', count: 1 }, chance: 0.5 }])
    .minimumTier(1)
    .maximumTier(2)
    .levelRequired(3)
    .id('oraculumworktables:example_blacksmith')

  art.jeweler_shaped('minecraft:enchanted_golden_apple', ['DGD'], {
    D: 'minecraft:diamond', G: 'minecraft:gold_ingot'
  })
    .secondaryIngredients(['minecraft:emerald'])
    .consumeSecondaryIngredients(false)
    .extraOutput([{ result: { id: 'minecraft:diamond', count: 1 }, chance: 0.25 }])
    .id('oraculumworktables:example_jeweler')

  art.basic_shapeless(Item.of('minecraft:oak_planks', 4), ['minecraft:oak_log'])
    .id('oraculumworktables:example_basic')

  art.engineer_shaped('minecraft:piston', ['IRI', 'IRI'], {
    I: 'minecraft:iron_ingot', R: 'minecraft:redstone'
  })
    .tools([{ item: 'minecraft:iron_pickaxe', damage: 2 }])
    .secondaryIngredients(['minecraft:copper_ingot', 'minecraft:copper_ingot'])
    .id('oraculumworktables:example_engineer')

  art.mage_shaped(Item.of('minecraft:enchanted_book', {
    'minecraft:stored_enchantments': { levels: { 'minecraft:sharpness': 5 } }
  }), ['LBL', 'LEL'], {
    L: 'minecraft:lapis_lazuli', B: 'minecraft:book', E: 'minecraft:experience_bottle'
  })
    .levelRequired(5)
    .id('oraculumworktables:example_mage')

  art.scribe_shapeless('minecraft:book', [
    'minecraft:paper', 'minecraft:paper', 'minecraft:paper', 'minecraft:leather'
  ])
    .id('oraculumworktables:example_scribe')

  art.chemist_shapeless('minecraft:tnt', ['minecraft:gunpowder', 'minecraft:redstone'])
    .fluidIngredient({ id: 'minecraft:water', amount: 500 })
    .id('oraculumworktables:example_chemist')

  art.farmer_shapeless('minecraft:bread', ['minecraft:wheat', 'minecraft:wheat', 'minecraft:wheat'])
    .extraOutput([{ result: { id: 'minecraft:wheat_seeds', count: 1 }, chance: 0.5 }])
    .id('oraculumworktables:example_farmer')

  art.chef_shapeless(Item.of('minecraft:cooked_beef', 2), [
    'minecraft:cooked_beef', 'minecraft:bread', 'minecraft:carrot'
  ])
    .experienceRequired(10)
    .id('oraculumworktables:example_chef')

  art.designer_shaped(Item.of('minecraft:blue_wool', 2), ['WDW'], {
    W: 'minecraft:white_wool', D: 'minecraft:blue_dye'
  })
    .id('oraculumworktables:example_designer')

  art.tanner_shaped('minecraft:leather', ['HH', 'HH'], { H: 'minecraft:rabbit_hide' })
    .tools([{ item: 'minecraft:shears', damage: 1 }])
    .fluidIngredient({ id: 'minecraft:water', amount: 250 })
    .minimumTier(0)
    .maximumTier(0)
    .id('oraculumworktables:example_tanner')

  art.potter_shaped('minecraft:terracotta', ['CC', 'CC'], { C: 'minecraft:clay_ball' })
    .fluidIngredient({ id: 'minecraft:water', amount: 100 })
    .secondaryIngredients(['minecraft:sand'])
    .extraOutput([{ result: { id: 'minecraft:brick', count: 1 }, chance: 0.3 }])
    .id('oraculumworktables:example_potter')

  art.blacksmith_shaped('minecraft:anvil', ['II', 'II'], { I: '#c:ingots/iron' })
    .tools([{ tag: 'minecraft:pickaxes', damage: 1 }])
    .secondaryIngredients(['#c:gems/diamond'])
    .consumeSecondaryIngredients(false)
    .id('oraculumworktables:example_tags')

  art.basic_shapeless(Item.of('minecraft:stick', 4), ['#minecraft:logs'])
    .id('oraculumworktables:example_logs')

  art.mason_shapeless('minecraft:cobblestone', ['minecraft:stone'])
    .tools([{
      item: { id: 'minecraft:iron_pickaxe', components: { 'minecraft:custom_name': '{"text":"Hammer"}' } },
      damage: 10,
      matchNbt: true
    }])
    .id('oraculumworktables:example_named_tool')

  art.blacksmith_shaped('minecraft:iron_block', ['III', 'III', 'III'], { I: 'minecraft:iron_ingot' })
    .craftSound('oraculumworktables:craft.forge_hammer')
    .id('oraculumworktables:example_forge_sound')

  art.jeweler_shapeless('minecraft:diamond', ['minecraft:diamond_block'])
    .craftSound('minecraft:entity.player.levelup')
    .id('oraculumworktables:example_levelup_sound')

  art.basic_shapeless('minecraft:cookie', ['minecraft:wheat', 'minecraft:cocoa_beans'])
    .craftSound('oraculumworktables:craft_meme')
    .id('oraculumworktables:example_meme_sound')
})
