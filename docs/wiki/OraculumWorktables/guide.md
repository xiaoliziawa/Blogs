---
title: OraculumWorktables 配方编写指南
---

# OraculumWorktables 配方编写指南（CraftTweaker & KubeJS）

本指南适用于 **Minecraft 1.20.1 / Forge 的模组 0.0.8** 和 **Minecraft 1.21.1 / NeoForge 的模组 1.0.2**。两版均支持 CraftTweaker 和 KubeJS，编写同一条配方时选择其中一种即可。完整脚本见[配方示例](./examples)，English version: [Recipe Scripting Guide](./guide-en)。

## 一、先确认游戏版本

| 项目 | 1.20.1 / Forge | 1.21.1 / NeoForge |
|---|---|---|
| 模组版本 | `0.0.8` | `1.0.2` |
| 模组及配方命名空间 | `oraculum_worktables` | `oraculumworktables` |
| KubeJS 入口 | `event.recipes.oraculum_worktables` | `event.recipes.oraculumworktables` |
| CraftTweaker 导入前缀 | `mods.oraculum_worktables` | `mods.oraculumworktables` |
| 通用物品标签 | `forge:`，如 `forge:ingots/iron` | `c:`，如 `c:ingots/iron` |
| 物品附加数据 | NBT，如 `StoredEnchantments` | 数据组件，如 `minecraft:stored_enchantments` |

`minecraft:logs`、`minecraft:pickaxes` 等原版标签保持原名。脚本中的物品、标签、流体和音效 ID 必须在当前实例中存在。

## 二、桌型、等级与配方字段

共 15 种桌型：`tailor`（裁缝）、`carpenter`（木匠）、`mason`（石匠）、`blacksmith`（铁匠）、`jeweler`（珠宝匠）、`basic`（基础）、`engineer`（工程师）、`mage`（法师）、`scribe`（抄写员）、`chemist`（化学家）、`farmer`（农夫）、`chef`（厨师）、`designer`（设计师）、`tanner`（制革匠）、`potter`（陶工）。

| 等级 ID | 等级 |
|---|---|
| `0` | 工作台 `worktable` |
| `1` | 工作站 `workstation` |
| `2` | 工坊 `workshop` |

`minimumTier` / `maximumTier` 的默认值为 `0` / `2`。配方所需的网格、工具数量、副材料和流体容量也会决定最低可用等级；设置较低的 `minimumTier` 不会绕过这些要求。

| 字段 | 含义 | 默认值 |
|---|---|---|
| `result` | 主输出 | 必填 |
| `pattern` + `key` | 有序配方的图案与符号映射 | 有序配方必填 |
| `ingredients` | 无序配方主材料 | 无序配方必填，不能为空 |
| `tools` | 工具及耐久消耗，最多 3 个 | 无 |
| `secondaryIngredients` | 副材料，最多 9 个 | 无，可省略或传 `[]` |
| `consumeSecondaryIngredients` | 是否消耗副材料 | `true` |
| `fluidIngredient` | 所需流体 | 无 |
| `extraOutput` | 额外产出及概率，最多 3 个 | 无 |
| `minimumTier` / `maximumTier` | 等级范围 | `0` / `2` |
| `experienceRequired` / `levelRequired` | 所需经验点数 / 等级 | `0` / `0` |
| `consumeExperience` | 是否消耗经验 / 等级 | `true` |
| `mirrored` | 有序配方是否允许镜像 | `true` |
| `group` | 配方分组 | 空 |
| `craftSound` | 已注册的合成音效 ID | 空 |

## 三、KubeJS（JavaScript）

脚本放入实例的 `kubejs/server_scripts/`，扩展名为 `.js`，在 `ServerEvents.recipes` 中注册配方。修改后执行 `/reload`。

### 3.1 构造配方

每种桌型都有 `<桌型>_shaped(result, pattern, key)` 和 `<桌型>_shapeless(result, ingredients)`。`result` 可以是物品 ID 或 `Item.of(...)`。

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

两版均允许省略 `.secondaryIngredients(...)` 或设置 `.secondaryIngredients([])`。不需要放入 `minecraft:air` 作为占位；主材料和非空副材料中的每个材料仍需有效。

### 3.2 链式选项

| 方法 | 说明 |
|---|---|
| `.tools([...])` | 工具及单次耐久消耗 |
| `.secondaryIngredients([...])` | 副材料 |
| `.consumeSecondaryIngredients(false)` | 副材料只作催化，不消耗 |
| `.fluidIngredient({...})` | 流体及数量，单位 mB |
| `.extraOutput([...])` | 额外产出及 `0.0`～`1.0` 概率 |
| `.minimumTier(n)` / `.maximumTier(n)` | 等级范围 |
| `.experienceRequired(n)` / `.levelRequired(n)` | 经验点数 / 等级要求 |
| `.consumeExperience(false)` | 经验要求只作门槛 |
| `.mirrored(bool)` | 是否允许镜像，仅有序配方 |
| `.group(string)` | 配方分组 |
| `.craftSound(string)` | 合成音效 |
| `.id('namespace:path')` | 固定配方 ID，便于重载和查找 |

### 3.3 工具、流体与额外产出

以下是可接在配方构造后面的链式选项片段：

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

1.21.1 的 1.0.2 也兼容旧示例中的 `fluid` 字段、扁平 `extraOutput`，以及工具的字符串 `item` 和顶层 `tag`。建议新脚本采用上面的本版本格式。工具必须能被工具处理器识别；剪刀、镐、斧等原版耐久工具可以使用，裁皮示例使用剪刀。

### 3.4 附魔书：NBT 与数据组件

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

上面的表达式可直接用作配方的 `result` 参数。1.21.1 需要指定数量时使用 `Item.of('minecraft:enchanted_book', 1, { ...组件... })`；不要把 1.20.1 的 `StoredEnchantments` 字符串当作第二个参数。旧写法会触发 `Cannot convert ... to int`，使同一事件回调内后续配方不再执行。

1.20.1 的主材料默认忽略 NBT；需要匹配输入 NBT 时，可用 `Item.of(...).strongNBT()` 或 `.weakNBT()`。这些旧版方法不能直接作为 1.21.1 数据组件教程使用。

### 3.5 工具数据匹配（`matchNbt`）

`matchNbt` 默认为 `false`。启用后，1.20.1 比较工具 NBT，1.21.1 比较数据组件，两版均忽略耐久差异。下面的工具必须命名为 `Hammer`，普通未命名铁镐不满足要求。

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

1.21.1 中若用 KubeJS 直接创建对应工具，使用 `Item.of('minecraft:iron_pickaxe', { 'minecraft:custom_name': 'Hammer' })`。工具配方的原生 JSON 和 `Item.of` 的组件值转换方式不同，不能直接混用文本表达式。

### 3.6 标签与移除配方

主材料、副材料支持 `'#namespace:path'`。工具标签写作 `{ tag: 'namespace:path' }`，不加 `#`；1.21.1 也可写成 `{ ingredient: { tag: 'namespace:path' } }`。输出必须是具体物品，本文示例中的流体必须是具体流体 ID。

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

也可用 `event.remove({ output: 'minecraft:iron_block' })` 按输出移除配方。

## 四、CraftTweaker（ZenScript）

脚本放入实例的 `scripts/`，扩展名为 `.zs`。导入名称按游戏版本选择：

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

添加导入后，普通物品配方可使用相同的构建方式：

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

`.experience(...)` 与 `.level(...)` 互斥，调用其中一个会清零另一个。1.20.1 的 CraftTweaker NBT 写法是 `.withTag({...})`；示例页保留了这一版的完整脚本，不能只改导入名称就把其中的旧 NBT 用法移植到 1.21.1。

## 五、合成音效

`.craftSound(...)` 接受已注册的音效 ID。单次合成播放一次，Shift 批量合成整次也只播放一次，并只对执行合成的玩家播放。原版音效例如 `minecraft:entity.player.levelup`。

模组内置音效后缀包括 `craft.forge_hammer`、`craft.file`、`craft.saw`、`craft.chainsaw`、`craft.macerator`、`craft.mortar`、`craft.screwdriver`、`craft.wirecutter`、`craft.wrench`、`craft.portal_opening` 和 `craft_meme`，前面加对应版本的模组命名空间，如 `oraculum_worktables:craft.forge_hammer` 或 `oraculumworktables:craft.forge_hammer`。

未设置 `craftSound` 时，可由公共配置中的 `enableMemeCraftSound` 和 `memeCraftSoundChance` 控制彩蛋音效；默认分别为 `false` 和 `0.03`。显式设置了音效的配方不受这一回退开关影响。

## 六、常见问题与验证

- **副材料报不能为空**：1.21.1 请使用模组 `1.0.2`；副材料允许省略和 `[]`，不要填空气占位。1.20.1 没有复现这一列表校验问题。
- **附魔书报 `Cannot convert ... to int`**：检查是否把旧版 NBT 参数写进了 1.21.1 脚本，改用第 3.4 节的数据组件写法。
- **工具不匹配**：核对物品或标签、耐久和 `matchNbt`；启用数据匹配时还需核对名称等全部匹配数据。
- **1.21.1 导出 schema**：执行 `/kjs export recipe-schema-json oraculumworktables:basic_shaped`，结果在控制台和日志中。每种桌型的有序与无序配方均已注册 schema；该命令不要套用到 1.20.1 的旧版 KubeJS。
- **服务端与客户端**：1.21.1 的 `1.0.2` 包含工具匹配数据的同步修复，双方应使用同一版本模组。

完整 KubeJS 示例覆盖 15 种桌型及标签、命名工具和音效，共 21 条配方。开发服务器验证包含配方加载、JSON 往返和网络序列化；1.21.1 在 KubeJS `2101.7.2-build.369` 与 `build.374` 均通过。详见[配方示例](./examples)。
