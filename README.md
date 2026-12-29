# TRSS-Yunzai-Types

[![pkg.pr.new](https://pkg.pr.new/badge/KaguyaJs/TRSS-Yunzai-Types)](https://pkg.pr.new/~/KaguyaJs/TRSS-Yunzai-Types)
[![npm version](https://img.shields.io/npm/v/%40kaguyajs%2Ftrss-yunzai-types.svg)](https://www.npmjs.com/package/@kaguyajs/trss-yunzai-types)
[![npm downloads](https://img.shields.io/npm/dm/%40kaguyajs%2Ftrss-yunzai-types.svg)](https://www.npmjs.com/package/@kaguyajs/trss-yunzai-types)
[![license](https://img.shields.io/github/license/KaguyaJs/TRSS-Yunzai-Types)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-supported-blue)](https://www.typescriptlang.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](../../pulls)

为 [TRSS-Yunzai](https://github.com/TimeRainStarSky/Yunzai) 提供全局对象、插件基类、协议事件与锅巴（Guoba）配置表单的 TypeScript 类型定义与中文悬停文档，让 TypeScript 与 JavaScript 插件项目都能获得准确的智能提示与类型检查。

> 💡 如需在框架本体中也获得完整模块类型支持，插件开发推荐使用内置类型的 [TRSS-Yunzai Fork 版](https://github.com/KaguyaJs/TRSS-Yunzai)。

[在线类型文档](https://trss.type.kaguya.fan) | [插件开发参考文档](https://yunzai-bot.com/dev/) | [TS 插件示例模板](https://github.com/KaguyaJs/Yunzai-Plugin-Example-TS) | [TS 插件实例参考](https://github.com/KaguyaJs/Yunzai-DF-Plugin)

---

## 类型覆盖范围

> [!IMPORTANT]
> 本项目的大部分事件与消息类型基于 ICQQ 协议，对于其他协议端或适配器，部分字段与方法可能存在差异。

### 全局注入对象

| 全局名称 | 状态 | 说明 |
| :--- | :---: | :--- |
| `Bot` | ✅ | 云崽主对象与工具集（`Yunzai & Utils`）：Bot 实例管理、事件监听、消息收发、群/好友查询、`sleep` / `debounce` / `exec` / `download` 等 |
| `plugin` | ✅ | 插件基类（同时导出 `Plugin` 别名）：支持事件泛型 `plugin<T>`、`*` 通配符、`rule` / `task` / `handler` 配置、上下文管理与 `renderImg` |
| `segment` | ✅ | 消息段构造工具：包含 ICQQ 基础消息段及云崽扩展的 `custom`、`raw`、`button`、`markdown` |
| `redis` | ✅ | 基于 `node-redis` 的客户端类型，附带框架扩展字段 |
| `logger` | ✅ | 基于 `chalk` 与 `log4js` 的日志工具，支持 `trace` / `debug` / `info` / `warn` / `error` / `fatal` / `mark` |
| `Renderer` | ⬜ | 暂未提供类型定义 |

### 导出类型与命名空间

除了上述全局声明，包入口还导出了以下模块类型供按需引入：

- **根导出**：`Bot`、`Yunzai`、`Client`、`Adapter`、`BotUin`、`Plugin`、`PluginOptions`、`PluginRule`、`PluginTask`、`HandlerConfig`、`MessageEvent`、`GroupMessageEvent`、`PrivateMessageEvent`、`CustomEvent`、`Event`、`EventKeys`、`Logger`、`Segment`、`Redis`、`Utils` 等。
- **`guoba` 命名空间**：`SupportGuoba`、`SupportGuobaFnc`、`PluginInfo`、`ConfigInfo`、`FormSchema`、`Schemas`、`Schema`、`ComponentProps`、`ComponentPropsMap`、`Result` 等，覆盖 43 个锅巴表单组件参数类型，支持点分路径与 `GSubForm` 子表单泛型推断。
- **`icqq` 命名空间**：ICQQ 协议的事件字典 `EventMap`、消息段、联系人、好友、群及群成员等完整协议类型。

---

## 安装与配置

本包基于 TypeScript 语言服务（`tsserver`），在支持 TS/JS 语义分析的编辑器（如 VS Code、WebStorm 等）中均可使用。

### 方式一：安装为 `@types/trss-yunzai` 别名（推荐）

利用 TypeScript 自动加载 `node_modules/@types/*` 的机制，无需额外修改配置文件即可全局生效：

```bash
pnpm add -D @types/trss-yunzai@npm:@kaguyajs/trss-yunzai-types
# 或使用 npm
npm install -D @types/trss-yunzai@npm:@kaguyajs/trss-yunzai-types
```

> [!NOTE]
> 使用别名安装后，如需显式 `import` 命名空间或类型（如 `guoba`、`icqq`），请从 `"trss-yunzai"` 导入：
> ```ts
> import type { guoba, icqq } from "trss-yunzai"
> ```

### 方式二：直接安装 `@kaguyajs/trss-yunzai-types`

1. 安装依赖：

```bash
pnpm add -D @kaguyajs/trss-yunzai-types
# 或使用 npm
npm install -D @kaguyajs/trss-yunzai-types
```

2. 激活全局类型（任选其一）：

- **在 `tsconfig.json` / `jsconfig.json` 中配置 `types` 白名单：**

  ```json
  {
    "compilerOptions": {
      "types": ["@kaguyajs/trss-yunzai-types"]
    }
  }
  ```

  > [!WARNING]
  > 显式配置 `compilerOptions.types` 后，TypeScript **只会**自动加载白名单内的全局类型包，其他 `@types/*`（如 `@types/node`）不会再自动全局注入。如项目使用到其他全局类型，请一并加入数组（例如 `["node", "@kaguyajs/trss-yunzai-types"]`）。

- **或通过导入类型自动激活：** 在任意模块中使用 `import type { ... } from "@kaguyajs/trss-yunzai-types"` 时，全局声明会自动生效，无需修改 `types` 白名单。
- **或使用三斜线引用指令：** 在全局声明文件（如 `env.d.ts`）顶部添加：

  ```ts
  /// <reference types="@kaguyajs/trss-yunzai-types" />
  ```

### JavaScript 项目提示

纯 JavaScript 项目只需在根目录存在 `jsconfig.json`（推荐按需开启 `"checkJs": true`），即可在编辑器中通过 JSDoc 与类型推断获得和 TypeScript 接近的补全和中文悬停说明。

---

## 使用指南

### 1. 插件事件与类型收窄

#### TypeScript：使用事件泛型

为 `plugin<T>` 传入具体事件名（或通配符事件名），`super({ event })` 会自动约束与泛型一致，`this.e` 也会推断为对应的精确事件类型：

```ts
export class Example extends plugin<"message.group"> {
  constructor() {
    super({
      name: "示例插件",
      dsc: "插件功能示例",
      event: "message.group",
      priority: 5000,
      rule: [
        { reg: "^#你好$", fnc: "sayHello" },
        { reg: "^#测试$", fnc: "test" },
        { reg: "^#问候$", fnc: "hello" }
      ]
    })
  }

  // 方式 A：为参数赋予默认值 this.e，自动推断参数类型
  async sayHello(e = this.e) {
    await e.reply(`你好，群 ${e.group_id} 的成员 ${e.user_id}`)
    return true
  }

  // 方式 B：仅标注类型，不设置默认值
  async test(e: typeof this.e) {
    if (!e.isMaster) return false
    await e.reply("仅主人可见")
    return true
  }

  // 方式 C：直接使用 this.e
  async hello() {
    await this.e.reply(this.e.isMaster ? "Hello Master!" : `Hello ${this.e.user_id}!`)
    return true
  }
}
```

事件泛型也支持 `*` 通配符（如 `"notice.group.*"`）：

```ts
export class GroupNoticeExample extends plugin<"notice.group.*"> {
  constructor() {
    super({
      name: "群通知示例",
      event: "notice.group.*"
    })
  }

  async accept(e = this.e) {
    logger.info(`群 ${e.group_id} 触发通知：${e.sub_type}`)
  }
}
```

#### 默认泛型的事件收窄（`isGroup` / `isPrivate`）

若继承 `plugin` 时未指定事件泛型（或指定为 `"message"`），`this.e` 默认为群聊与私聊消息的联合类型 `MessageEvent`，直接访问群/私聊特有属性会报错或缺失提示。此时可通过 `e.isGroup` 与 `e.isPrivate` 进行类型收窄：

```ts
export class MessageExample extends plugin {
  async handle(e: typeof this.e) {
    if (e.isGroup) {
      e.group_id // ✅ number | string
      await e.group.muteMember(12345, 600) // ✅ Group 方法提示
    }
    if (e.isPrivate) {
      e.friend.nickname // ✅ Friend 属性提示
      await e.friend.getAvatarUrl() // ✅ Friend 方法提示
    }
  }
}
```

> [!NOTE]
> `isGroup` 与 `isPrivate` 类型守卫仅用于消息事件，不适用于通知（`notice.*`）或请求（`request.*`）事件；处理通知或请求事件请直接使用 `plugin<"notice.group.*">` 等事件泛型。

#### JavaScript：通过 JSDoc 标注事件类型

```js
/**
 * @augments {plugin<'message.group'>}
 */
export class Example extends plugin {
  constructor() {
    super({
      name: "示例插件",
      dsc: "插件功能示例",
      event: "message.group",
      priority: 5000,
      rule: [{ reg: "^#测试$", fnc: "test" }]
    })
  }

  /**
   * 使用 JSDoc 标注参数类型
   * @param {typeof this.e} e
   */
  async test(e) {
    await e.reply(`当前群号：${e.group_id}`)
    return true
  }

  // 或直接以 this.e 作为默认参数，无需手写 @param
  async hello(e = this.e) {
    await e.reply(`发送者：${e.user_id}`)
    return true
  }
}
```

### 2. 全局对象常用示例

```ts
// 监听具体事件，回调参数会根据事件名自动推断
Bot.on("message.group", e => {
  logger.info(`[${e.group_id}] ${e.user_id}: ${e.raw_message}`)
})

// 发送消息与构造消息段
await Bot.sendGroupMsg(null, 123456, [segment.at(10001), " 你好"])

// 使用 Bot 工具方法与 Redis
await Bot.sleep(1000)
const cached = await redis.get("example:key")
logger.mark(cached)
```

### 3. 锅巴（Guoba）配置表单

将插件的配置类型 `Config` 传给 `guoba.ConfigInfo<Config>` 与 `guoba.FormSchema<Config>[]` 后：

- `field` 会自动补全并校验嵌套点分路径（如 `"server.port"`）；
- 先填写 `component` 后，`componentProps`（含静态对象与回调函数写法）会按组件自动提示 43 种表单组件对应的参数及中文说明；
- `GSubForm` 子表单内部的 `schemas` 会自动推断为数组元素或子对象的字段类型；
- `GCollapse` 用 `label` 作为标题，将需要折叠的配置项放入 `componentProps.schemas`，字段路径沿用当前表单。默认收起，点击标题可展开，设置 `defaultExpand: true` 可默认展开；
- `setConfigData(data, { Result })` 中的 `data` 会按点分路径精确保留原始字段类型。

#### TypeScript 示例

```ts
import type { guoba } from "@kaguyajs/trss-yunzai-types"

interface Config {
  server: { port: number }
  accounts: { name: string }[]
}

const schemas = [
  {
    label: "高级配置",
    component: "GCollapse",
    componentProps: {
      schemas: [{
        field: "server.port",
        label: "端口",
        component: "InputNumber",
        componentProps: { min: 1, max: 65535, precision: 0 }
      }]
    }
  },
  {
    field: "accounts",
    label: "账号",
    component: "GSubForm",
    componentProps: {
      multiple: true,
      schemas: [{ field: "name", label: "名称", component: "Input" }]
    }
  }
] satisfies guoba.FormSchema<Config>[]

const configInfo: guoba.ConfigInfo<Config> = {
  schemas,
  getConfigData: () => ({ server: { port: 8080 }, accounts: [] }),
  setConfigData(data, { Result }) {
    const port = data["server.port"] // number
    const accounts = data.accounts // { name: string }[]
    // 在此将 port 和 accounts 保存到插件配置
    return Result.ok(null)
  }
}
```

- 单独声明或复用某个组件的参数时，可使用 `guoba.ComponentProps<"InputNumber">`。
- 原有的 `guoba.Schema<"server.port">` 与 `guoba.Schemas<Config>` 保持兼容；单项也可传入第二个泛型指定组件，例如 `guoba.Schema<"server.port", "InputNumber">`。
- 若通过 `@types/trss-yunzai` 别名安装，请从 `"trss-yunzai"` 导入类型。

#### JavaScript（JSDoc）示例

```js
/** @typedef {{ server: { port: number } }} Config */
/** @type {import("@kaguyajs/trss-yunzai-types").guoba.FormSchema<Config>[]} */
const schemas = [
  {
    field: "server.port",
    label: "端口",
    component: "InputNumber",
    componentProps: { min: 1, max: 65535, precision: 0 }
  }
]
```

---

## 许可证

[GNU General Public License v3.0](./LICENSE)

## 免责声明

本项目仅供学习使用，禁止用于任何违法用途。

## 相关链接

- [TRSS-Yunzai](https://github.com/TimeRainStarSky/Yunzai)
- [TRSS-Yunzai (KaguyaJs Fork)](https://github.com/KaguyaJs/TRSS-Yunzai)
- [Miao-Yunzai](https://github.com/yoimiya-kokomi/Miao-Yunzai)
- [guoba-plugin-web](https://github.com/guoba-yunzai/guoba-plugin-web)
- [icqq](https://github.com/icqqjs/icqq)
- [oicq](https://github.com/takayama-lily/oicq)
- [node-redis](https://github.com/redis/node-redis)
