---
title: OraculumWorktables 配方示例脚本
---

# OraculumWorktables 配方示例脚本

先选择游戏版本，再复制对应脚本。KubeJS 示例覆盖全部 15 种桌型，另含标签、命名工具和音效，共 21 条配方。配合[配方编写指南](./guide)阅读，或查看 [English examples](./examples-en)。

| 游戏与加载器 | 模组版本 | KubeJS 命名空间 | 物品数据 |
|---|---|---|---|
| Minecraft 1.20.1 / Forge | `0.0.8` | `oraculum_worktables` | NBT |
| Minecraft 1.21.1 / NeoForge | `1.0.2` | `oraculumworktables` | 数据组件 |

## 一、KubeJS（JavaScript）

将下面任一完整脚本保存到实例的 `kubejs/server_scripts/oraculumworktables_examples.js`，执行 `/reload`。两份脚本分别适用于各自版本，不要同时放入同一实例。

每条示例使用固定 ID，如 `oraculumworktables:example_engineer` 或 `oraculum_worktables:example_engineer`。副材料可以省略或设置为 `[]`；无需用空气占位。制革配方使用可处理耐久的剪刀。

::: code-group

<<< ./scripts/kubejs-1.21.1.js [1.21.1 NeoForge]

<<< ./scripts/kubejs-1.20.1.js [1.20.1 Forge]

:::

### 版本差异

- 1.21.1 的附魔书使用 `minecraft:stored_enchantments` 数据组件；旧 `StoredEnchantments` 字符串只适用于 1.20.1。直接照搬旧参数会中断后续配方注册。
- 1.21.1 的流体使用 `{ id, amount }`，额外产出使用 `{ result: { id, count }, chance }`；模组 `1.0.2` 也兼容旧示例的 `{ fluid, amount }` 和扁平额外产出。
- 命名工具在 1.21.1 使用嵌套 `item` 和 `components`，在 1.20.1 使用 `nbt`。两版的 `matchNbt` 都忽略耐久差异。
- 通用标签在 1.20.1 使用 `forge:`，在 1.21.1 使用 `c:`；原版 `minecraft:` 标签保持原名。

### 已验证范围

1.20.1 的 21 条示例通过加载与网络序列化往返共 42 项检查；1.21.1 通过加载、JSON 往返与网络序列化共 63 项检查，分别验证了 KubeJS `2101.7.2-build.369` 和 `build.374`。检查包含工具类型、命名限制、附魔书等级、副材料、流体与额外产出。

## 二、CraftTweaker（ZenScript，1.20.1 / Forge）

将此脚本保存到实例的 `scripts/oraculumworktables_examples.zs`，执行 `/reload`。以下保留 1.20.1 的完整示例，导入前缀是 `mods.oraculum_worktables`，NBT 使用 `.withTag(...)`。1.21.1 的导入前缀及数据组件差异见[指南](./guide#四、crafttweaker-zenscript)，不要只替换命名空间后直接使用旧 NBT 脚本。

<<< ./scripts/crafttweaker-1.20.1.zs{zenscript}
