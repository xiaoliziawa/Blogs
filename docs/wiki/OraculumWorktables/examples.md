---
title: OraculumWorktables 配方示例脚本
---

# OraculumWorktables 配方示例脚本

下面是可以直接复制的配方脚本。每种职业都有一个例子，后面还有标签、命名工具和合成音效的写法。各个参数的意思见[配方编写指南](./guide)。[English](./examples-en)

## 一、KubeJS（JavaScript）

按游戏版本选择下面的标签，把代码保存到整合包的 `kubejs/server_scripts/oraculumworktables_examples.js`，然后在游戏中执行 `/reload`。

可以只留下需要的配方。改写示例时，记得同时修改末尾 `.id(...)` 里的名字，避免两条配方使用同一个 ID。

::: code-group

<<< ./scripts/kubejs-1.21.1.js [1.21.1 NeoForge]

<<< ./scripts/kubejs-1.20.1.js [1.20.1 Forge]

:::

## 二、CraftTweaker（ZenScript，1.20.1 / Forge）

下面这份脚本用于 1.20.1 Forge，保存到整合包的 `scripts/oraculumworktables_examples.zs`，再执行 `/reload`。其中的附魔和工具名称使用 1.20.1 的 NBT 写法。

1.21.1 的 CraftTweaker 导入和基本配方写法见[指南](./guide#七、crafttweaker-zenscript)。

<<< ./scripts/crafttweaker-1.20.1.zs{zenscript}
