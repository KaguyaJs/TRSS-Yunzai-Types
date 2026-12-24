import type { Redis } from "./redis.d.ts"
import type { Yunzai, Client } from "./Bot.d.ts"
import type { Logger } from "./logger.d.ts"
import type { Utils } from "./util.d.ts"
import type { Segment } from "./segment.d.ts"


declare global {
  /** 云崽主对象，可访问机器人实例、消息接口和通用工具。 */
  var Bot: Yunzai & Utils & Record<string, Client | undefined>
  /** 已连接的 Redis 客户端，用于读写缓存。 */
  var redis: Redis
  /** 构造消息段 */
  var segment: Segment
  /** 日志工具 */
  var logger: Logger
}

export type { Bot }
export type * from "./Bot.d.ts"
export type * from "./logger.d.ts"
export type * from "./plugin.d.ts"
export type * from "./util.d.ts"
export type * from "./segment.d.ts"
export type * from "./redis.d.ts"
/** ICQQ 协议的消息、联系人和事件类型 */
export type * as icqq from "./icqq.d.ts"
/** 锅巴插件信息、配置表单和组件参数类型 */
export type * as guoba from "./guoba.d.ts"
