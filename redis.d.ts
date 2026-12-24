import type { RedisClientType } from "redis"
import type { ChildProcess } from "node:child_process"

/** 云崽使用的 Redis 客户端，附带可选的实例和子进程信息。 */
export type Redis = (RedisClientType & {
  /** 框架附加的 Redis 类信息 */
  class?: any, // TODO 完善
  /** 框架启动的 Redis 子进程 */
  process?: ChildProcess & {
    /** 进程是否已退出的标记 */
    exit?: boolean
  }
})

