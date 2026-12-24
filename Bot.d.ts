import type { EventEmitter } from "events"
import type express from "express"
import type { Server } from "node:http"
import type { WebSocketServer } from "ws"
import type {
  Client as BaseClient,
  User,
  Group,
  Friend,
  Member,
  EventMap,
  FriendInfo,
  MemberInfo,
  GroupInfo,
  Sendable,
  MessageRet,
  ForwardElem,
  Forwardable
} from "./icqq.d.ts"

export type {
  Group,
  Friend,
  Member,
  User
}

/** Bot.uin 数组 */
export interface BotUin extends Array<string | number> {
  /** 当前使用的机器人账号 */
  now?: string | number
  /** 兼容：返回随机一个bot的uin */
  toJSON(): string | number
  /**
   * 随机返回一个uin并转化为string
   * @param raw 是否使用原生数组的 toString
   */
  toString(raw?: boolean, ...args: any[]): string
  /** 检查账号是否在机器人列表中。 */
  includes(value: any): boolean
}

/** 适配器 */
export class Adapter {
  /** 平台标识符 */
  id: string
  /** 适配器名称 */
  name: string
  /** 适配器版本号 */
  version?: string
  [k: string]: any
}

/**
 * 单个 bot 实例
 */
export class Client extends BaseClient {
  /** bot账号 */
  uin: number | string

  /** 
   * 适配器
   * @private
   */
  adapter: Adapter

  /** 版本 */
  version: {
    /** 版本号 */
    id: string
    /** 版本名 */
    name: string
    /** 版本全称 */
    version?: string
    [k: string]: string | undefined
  }
}

/** 管理机器人实例、事件和网络服务的云崽主对象。 */
export declare class Yunzai extends (EventEmitter as { new(): EventEmitter }) {
  /** 监听机器人事件，根据事件名推断回调参数。 */
  // @ts-ignore 云崽使用客户端的监听方法，返回类型与 EventEmitter 不同。
  on: Client["on"];

  /** 运行状态 */
  stat: {
    /** 启动时间 */
    start_time: number;
    /**
     * 启动状态
     * ```
     * 0 - 未启动
     * 1 - 启动中
     * 2 - 已启动
     * ```
     */
    online: 0 | 1 | 2
  }

  /** 指向当前云崽主对象 */
  bot: this

  /** 按机器人账号索引的客户端实例 */
  bots: Record<string, Client>

  /**
   * 机器人uin数组，向下兼容
   * @example
   * ```
   * Bot.uin.toJSON()        // 12345 or "tg_1234"
   * Bot.uin.toString()      // "12345" or "tg_1234"
   * Bot.uin.toString(true)  // "12345,tg_1234"
   * Array.from(Bot.uin)     // [ 12345, "tg_1234" ]
   * ```
   */
  uin: BotUin

  /** 适配器列表 */
  adapter: Adapter[]

  /** 内置的 Express 应用及其路由设置 */
  express: express.Application & {
    /** 跳过身份验证的路径列表 */
    skip_auth: string[];
    /** 减少请求日志输出的路径列表 */
    quiet: string[]
  }

  /** HTTP 服务器实例 */
  server: Server
  /** 启用 HTTPS 后创建的服务器实例 */
  httpsServer?: Server
  /** WebSocket 服务器实例 */
  wss: WebSocketServer
  /** 按路径保存的 WebSocket 连接处理函数列表 */
  wsf: Record<string, Array<(...args: any[]) => void>>
  /** 临时文件缓存，按文件标识索引 */
  fs: Record<string, any>

  /** 服务对外使用的基础地址 */
  url?: string
  /** 服务开始监听的时间 */
  server_listen_time?: number

  constructor()

  // --- HTTP / WS 处理相关 ---
  /** 检查传入请求的身份验证信息。 */
  serverAuth(req: any): any
  /** 处理服务状态请求。 */
  serverStatus(req: any): void
  /** 处理传入的 HTTP 请求。 */
  serverHandle(req: any): void
  /** 处理服务退出请求。 */
  serverExit(req: any): Promise<void> | void
  /** 处理新的 WebSocket 连接。 */
  wsConnect(req: any, socket: any, head: any): void

  /** 处理监听端口已被占用的错误。 */
  serverEADDRINUSE(err: Error, https?: boolean): Promise<void>
  /** 启动 HTTP 服务，传入 true 时使用 HTTPS。 */
  serverLoad(https?: boolean): Promise<void>
  /** 加载 HTTPS 服务。 */
  httpsLoad(): Promise<void>

  /**
   * 启动流程  
   * Yunzai，启动！
   */
  run(): Promise<void>

  /**
   * 把文件映射为可通过 URL 访问
   * @param file 文件路径或Buffer
   * @param opts 参数
   */
  fileToUrll(
    file: string | Buffer | {
      /** 要对外提供的文件内容 */
      buffer: Buffer | any
      /** 文件名 */
      name?: string
      /** 文件可访问次数 */
      times?: number
    },
    opts?: {
      /** 文件名 */
      name?: string
      /** 文件保存时间 */
      time?: number
      /** 文件访问次数 */
      times?: number
    }): Promise<string>


  /** 响应文件下载请求。 */
  fileSend(req: any): void

  // 事件处理
  /** 为收到的事件补充处理所需的数据。 */
  prepareEvent(data: any): void
  /** 分发指定名称的机器人事件。 */
  em(name?: string, data?: any): void

  /**
   * 获取好友列表数组
   */
  getFriendArray(): Array<FriendInfo & {
    /** 该记录所属的机器人账号 */
    bot_id: string | number
  }>
  /** 获取好友列表 (id) */
  getFriendList(): Array<number | string>
  /** 获取好友列表Map */
  getFriendMap(): Map<number | string, FriendInfo & {
    /** 对应的机器人账号 */
    bot_id: string | number
  }>
  /** 
   * 好友列表
   */
  readonly fl: ReturnType<this["getFriendMap"]>

  /** 获取群列表数组 */
  getGroupArray(): Array<GroupInfo & {
    /** 该记录所属的机器人账号 */
    bot_id: string | number
  }>
  /** 获取群列表 (id) */
  getGroupList(): Array<number | string>
  /** 获取群列表Map */
  getGroupMap(): Map<number | string, GroupInfo & {
    /** 该记录所属的机器人账号 */
    bot_id: string | number
  }>
  /** 群列表 */
  readonly gl: ReturnType<this['getGroupMap']>

  /** 群成员列表Map */
  get gml(): Map<string | number, Map<string | number, MemberInfo> & {
    /** 该记录所属的机器人账号 */
    bot_id: string | number
  }>

  /** 
   * 获得一个好友对象 
   * @param user_id 好友账号
   * @param strict 严格模式
  */
  pickFriend(user_id: string | number): Friend
  /** 按账号获取好友。严格模式下未找到时返回 false。 */
  pickFriend(user_id: string | number, strict?: false): Friend
  /** 按账号获取好友。严格模式下未找到时返回 false。 */
  pickFriend(user_id: string | number, strict: true): Friend | false
  /** 按账号获取好友。严格模式下未找到时返回 false。 */
  pickFriend(user_id: string | number, strict?: boolean): Friend | false

  /** 
   * 获得一个用户对象 
   * @deprecated 已弃用，请使用 {@link pickFriend}
   */
  readonly pickUser: this["pickFriend"]

  /**
   * 获得一个群对象
   * @param group_id 群号
   * @param strict 严格模式
   */
  pickGroup(group_id: string | number): Group
  /** 按群号获取群对象。严格模式下未找到时返回 false。 */
  pickGroup(group_id: string | number, strict?: false): Group
  /** 按群号获取群对象。严格模式下未找到时返回 false。 */
  pickGroup(group_id: string | number, strict: true): Group | false
  /** 按群号获取群对象。严格模式下未找到时返回 false。 */
  pickGroup(group_id: string | number, strict?: boolean): Group | false

  /**
   * 获得一个群成员对象
   * @param group_id 群号
   * @param user_id 群员id
   */
  pickMember(group_id: string | number, user_id: string | number): Member

  /**
   * 发送一条好友消息 (如果机器人不在线则会等待上线)
   * @param bot_id 机器人账号
   * @param user_id 用户id
   * @param args 消息内容及其他参数（传递给sendMsg)
   */
  sendFriendMsg(bot_id: string | number | undefined | null, user_id: string | number, ...args: any[]): ReturnType<Friend["sendMsg"]>

  /**
   * 发送一条群消息。如果机器人不在线，会等待其上线。
   * @param bot_id 机器人账号
   * @param group_id 群号
   * @param args 传给群对象 `sendMsg` 的消息内容及其他参数
   * @returns 发送成功后解析为消息回执的 Promise，回执包含消息 ID、序号、随机数和时间戳。
   */
  sendGroupMsg(bot_id: string | number | undefined | null, group_id: string | number, ...args: any[]): ReturnType<Group["sendMsg"]>

  /**
   * 监听文本消息
   * @param fnc 自定义过滤逻辑
   */
  getTextMsg(fnc?: ((data: EventMap["message"]) => boolean) | {
    /** 接收消息的机器人账号 */
    self_id: string | number;
    /** 要等待的消息发送者账号 */
    user_id: string | number
  }): Promise<string>

  /** 捕获主人发送的下一条消息 */
  getMasterMsg(): Promise<string>

  /**
   * 发送全部主人消息
   * @param msg 消息内容
   * @param bot_array 迭代的bot或列表
   * @param sleep 发送间隔
   */
  sendMasterMsg(msg: Sendable, bot_array?: (string | number) | (string | number)[], sleep?: number): Promise<{
    /** 按机器人账号索引各位主人的消息发送结果 */
    [bot_uin: string]: {
      /** 消息返回 */
      [user_id: string]: MessageRet
    }
  } | {}>

  /**
   * 构造转发消息段
   * @param msg 消息内容
   */
  makeForwardMsg(msg: Forwardable[]): ForwardElem

  /**
   * 制作转发消息
   * @param msg 消息内容
   * @param node 转发节点内容
   */
  makeForwardArray(msg?: Sendable | Sendable[], node?: Partial<Omit<Forwardable, 'message'>>): ForwardElem

  /**
   * 发送转发消息
   * @param send 发送消息函数
   * @param msg 消息内容
   */
  sendForwardMsg(send: (msg: any) => Promise<any> | any, msg: any): Promise<any[]>

  /** 保存Redis数据并关闭 */
  redisExit(): Promise<boolean>
  /** 
   * 退出进程
   * @param code 状态码
   */
  exit(code?: number): Promise<void> | void
  /** 重启 */
  restart(): Promise<void>
}
