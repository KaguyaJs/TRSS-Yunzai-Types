import type {
  segment as BaseSegment,
  AtElem,
  ImageElem,
  PttElem,
  VideoElem,
  FileElem,
  segment
} from "./icqq.d.ts"
import type { MergeOpt } from "./internal/index.d.ts"
import type { Readable } from "node:stream"

/** 云崽扩展的消息段构造方法 */
interface segment {
  /**
   * 自定义消息段
   * @param type 消息类型
   * @param data 消息内容
   * @returns 合并后的消息段
   */
  custom<T extends string, D>(type: T, data: D): {
    /** 消息段类型标识 */
    type: T
  } & D
  /**
   * 构造原始消息段
   * @param data raw内容
   */
  raw<D>(data: D): {
    /** 消息段类型标识 */
    type: "raw",
    /** 原始消息段内容 */
    data: D
  }
  /**
   * 构造按钮消息段
   * @param data 按钮消息内容
   */
  button<D>(...data: D[]): {
    /** 消息段类型标识 */
    type: "button",
    /** 按钮配置数据 */
    data: D
  }
  /**
   * 构造 Markdown 消息段
   * @param data Markdown消息内容
   */
  markdown<D extends string = string>(data: D): {
    /** 消息段类型标识 */
    type: "markdown",
    /** 要发送的 Markdown 文本 */
    data: D
  }
  /**
   * 图片消息
   * @param file 图片文件
   * @param name 图片名称
   */
  image<F extends string | Readable | Buffer, N extends string>(file: F, name?: N): MergeOpt<ImageElem, {
    /** 消息段类型标识 */
    type: "image",
    /** 消息段关联的文件或数据 */
    file: F,
    /** 文件显示名称 */
    name?: N
  }>
  /**
   * 艾特用户
   * @param qq 用户id，`"all"`为全体
   * @param name 用户名称
   */
  at<Q extends number | string, N extends string>(qq: Q, name?: N): MergeOpt<AtElem, {
    /** 消息段类型标识 */
    type: "at",
    /** 被提及的用户账号，传入 all 表示全体成员 */
    qq: Q,
    /** 提及时显示的名称 */
    name?: N
  }>
  /**
   * 语音
   * @param file 语音文件
   * @param name 语音名称
   */
  record<F extends string | Buffer, N extends string>(file: F, name?: N): MergeOpt<PttElem, {
    /** 消息段类型标识 */
    type: "record",
    /** 消息段关联的文件或数据 */
    file: F,
    /** 文件显示名称 */
    name?: N
  }>
  /**
   * 视频消息
   * @param file 视频文件
   * @param name 视频名称
   */
  video<F extends string | Buffer, N extends string>(file: F, name?: N): MergeOpt<VideoElem, {
    /** 消息段类型标识 */
    type: "video",
    /** 消息段关联的文件或数据 */
    file: F,
    /** 文件显示名称 */
    name?: N
  }>
  /**
   * 文件消息
   * @param file 文件
   * @param name 文件名称
   */
  file<F, N extends string>(file: F, name?: N): MergeOpt<FileElem, {
    /** 消息段类型标识 */
    type: "file",
    /** 消息段关联的文件或数据 */
    file: F,
    /** 文件显示名称 */
    name?: N
  }>
  /**
   * 回复消息
   * @param id 消息id
   * @param text 文本
   * @param qq 用户id
   * @param time 消息时间戳
   * @param seq 消息序号
   */
  reply<I extends string, T extends string, Q extends number | string, TI extends number, S extends number>(id: I, text?: T, qq?: Q, time?: TI, seq?: S): {
    /** 消息段类型标识 */
    type: "reply",
    /** 被引用消息的标识 */
    id: I
    /** 被引用的消息文本 */
    text?: T,
    /** 原消息发送者账号 */
    qq?: Q,
    /** 原消息发送时间 */
    time?: TI,
    /** 原消息序号 */
    seq?: S
  }
}

/** 全局 segment 工具，可构造文本、图片、提及、引用等消息段。 */
export type Segment = MergeOpt<typeof BaseSegment, segment>
