---
title: OraculumWorktables 配方编写指南
---

# OraculumWorktables 配方编写指南

OraculumWorktables 可以用 KubeJS 或 CraftTweaker 添加配方。下面先从最简单的木板配方讲起，再给配方加上工具、流体和副材料。想直接复制完整脚本，可以看[配方示例](./examples)。

本文同时介绍 1.20.1 Forge 和 1.21.1 NeoForge。代码上方有版本标签，按自己玩的版本选择即可。[English](./guide-en)

## 一、写第一条 KubeJS 配方

在整合包的 `kubejs/server_scripts/` 目录里新建 `worktables.js`，填入下面的代码。保存后，在游戏中执行 `/reload`。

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

第一条配方在基础工作台上用一根橡木原木换四块木板。`basic` 是桌型，`shapeless` 表示无序配方，材料怎么摆都可以。第一个参数是产物，第二个参数是材料列表。`Item.of('minecraft:oak_planks', 4)` 中的 `4` 就是产出数量。

第二条是在石匠工作台上合成石砖的有序配方。`['SS', 'SS']` 表示两行两列的摆法，`S: 'minecraft:stone'` 表示每个 `S` 都放一块石头。需要留空的位置用空格，比如 `['S S', ' S ']`。

`.id(...)` 给配方起一个名字，之后可以用这个名字查找或移除它。不同配方要用不同的 ID。

## 二、选择工作台

配方名开头的职业决定它属于哪种工作台。例如，`mason_shaped` 是石匠有序配方，`chef_shapeless` 是厨师无序配方。

| 职业 | 桌型名称 | 职业 | 桌型名称 | 职业 | 桌型名称 |
|---|---|---|---|---|---|
| 裁缝 | `tailor` | 木匠 | `carpenter` | 石匠 | `mason` |
| 铁匠 | `blacksmith` | 珠宝匠 | `jeweler` | 基础 | `basic` |
| 工程师 | `engineer` | 法师 | `mage` | 抄写员 | `scribe` |
| 化学家 | `chemist` | 农夫 | `farmer` | 厨师 | `chef` |
| 设计师 | `designer` | 制革匠 | `tanner` | 陶工 | `potter` |

每种职业都有工作台、工作站和工坊三个等级，对应 `0`、`1`、`2`。要把配方限制在工作站和工坊，接上 `.minimumTier(1).maximumTier(2)`。不写时，范围是 `0` 到 `2`。

配方本身也要放得进工作台：网格大小、工具槽、副材料槽和流体容量都会影响它需要的最低等级。

## 三、给配方加上要求

### 工具与副材料

下面的工程师配方需要一把铁镐和两块铜锭。铁镐放在工具槽，每次合成损耗 2 点耐久；铜锭放在副材料槽，每次消耗两块。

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

副材料默认会消耗。想让它只充当催化物，就再接上 `.consumeSecondaryIngredients(false)`。不需要副材料时，不写 `.secondaryIngredients(...)` 即可。

一条配方最多需要 3 个工具、9 个副材料。原版镐、斧、剪刀等有耐久的工具都可以使用。

### 流体与额外产出

在配方后面接上这两行，就会消耗 1000 mB 水，并有 50% 的概率额外产出一颗钻石：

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

`amount` 的单位是 mB，1000 mB 等于一桶。`chance` 填 `0` 到 `1`，`0.5` 就是 50%；不写则必定产出。一条配方最多可以设置 3 种额外产物。

### 经验、镜像和分组

这些选项也可以直接接在配方后面：

| 写法 | 作用 |
|---|---|
| `.experienceRequired(10)` | 需要 10 点经验 |
| `.levelRequired(5)` | 需要 5 级经验 |
| `.consumeExperience(false)` | 只检查经验是否足够，合成后不扣除 |
| `.mirrored(false)` | 不允许镜像摆放，仅用于有序配方 |
| `.group('my_recipes')` | 设置配方分组 |

经验默认会扣除，有序配方默认允许镜像。

## 四、带附魔或名称的物品

### 输出附魔书

把下面的 `Item.of(...)` 放到配方的第一个参数里，产物就是一本锋利 V 附魔书。1.20.1 使用 NBT，1.21.1 使用数据组件，两版写法分别如下：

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

1.21.1 需要指定数量时，把数量写在第二个参数、组件写在第三个参数，例如 `Item.of('minecraft:enchanted_book', 1, { ... })`。1.20.1 的 `lvl:5s` 中，`s` 表示 short 类型。

### 要求指定名称的工具

工具默认只认物品种类。接上下面的 `.tools(...)` 后，就要求铁镐的名称是 `Hammer`。`matchNbt: true` 表示还要比较工具上的数据：1.20.1 比较 NBT，1.21.1 比较数据组件。耐久不参与比较，所以用旧的镐也能合成。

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

在 1.21.1 中，用脚本创建这把镐可以写 `Item.of('minecraft:iron_pickaxe', { 'minecraft:custom_name': 'Hammer' })`。

## 五、用标签代替具体材料

比如配方接受任意模组的铁锭，就可以用铁锭标签。主材料、副材料写成 `'#标签名'`，工具写成 `{ tag: '标签名' }`。

通用铁锭标签在 1.20.1 是 `forge:ingots/iron`，在 1.21.1 是 `c:ingots/iron`。原版的 `minecraft:logs`、`minecraft:pickaxes` 等标签不变。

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

产物仍然要写具体的物品 ID。

## 六、移除配方

在 `ServerEvents.recipes` 里面调用 `event.remove(...)`。例如，`event.remove({ output: 'minecraft:iron_block' })` 会移除以铁块为产物的配方。

也可以按类型移除。厨师无序配方在 1.21.1 的类型是 `oraculumworktables:chef_shapeless`，在 1.20.1 是 `oraculum_worktables:chef_shapeless`：

```js
event.remove({ type: 'oraculumworktables:chef_shapeless' })
```

## 七、CraftTweaker（ZenScript）

如果用的是 CraftTweaker，在整合包的 `scripts/` 目录新建 `.zs` 文件。先按游戏版本写好导入：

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

然后写配方，最后用 `.register(...)` 注册。下面这条厨师配方用三份小麦合成一个面包：

```zenscript
Recipe.type(Type.CHEF)
    .shapeless([<item:minecraft:wheat>, <item:minecraft:wheat>, <item:minecraft:wheat>])
    .output(<item:minecraft:bread>)
    .register("chef_bread");
```

| 方法 | 含义 |
|---|---|
| `.shaped(IIngredient[][])` / `.shapeless(IIngredient[])` | 有序 / 无序材料 |
| `.output(IItemStack)` | 主输出，必须设置 |
| `.tool(ingredient, damage)` | 添加工具，最多 3 个 |
| `.tool(ingredient, damage, matchNbt)` | 添加工具并指定数据匹配 |
| `.secondary(ingredients)` / `.secondary(ingredients, consume)` | 副材料及消耗规则 |
| `.fluid(IFluidStack)` | 流体，如 `<fluid:minecraft:water> * 1000` |
| `.extra(stack, chance)` | 额外产出及概率 |
| `.restrict(min)` / `.restrict(min, max)` | `Tier.WORKTABLE` / `WORKSTATION` / `WORKSHOP` |
| `.experience(n)` / `.experience(n, consume)` | 经验点数 |
| `.level(n)` / `.level(n, consume)` | 经验等级 |
| `.mirrored(bool)` | 有序配方镜像 |
| `.craftSound(string)` | 合成音效 |
| `.register()` / `.register(name)` | 注册，可指定名称 |

`.experience(...)` 和 `.level(...)` 选择一种即可，后调用的会清除前一种要求。脚本保存后执行 `/reload`。

## 八、合成音效

KubeJS 和 CraftTweaker 都可以在配方后面接 `.craftSound("minecraft:entity.player.levelup")`，合成时就会播放原版的升级音效。音效只对合成的玩家播放，Shift 批量合成也只播放一次。

想用模组自带的锻锤音效，1.21.1 填 `oraculumworktables:craft.forge_hammer`，1.20.1 填 `oraculum_worktables:craft.forge_hammer`。

其他内置音效有 `craft.file`、`craft.saw`、`craft.chainsaw`、`craft.macerator`、`craft.mortar`、`craft.screwdriver`、`craft.wirecutter`、`craft.wrench`、`craft.portal_opening` 和 `craft_meme`，使用时加上对应版本的模组前缀即可。
