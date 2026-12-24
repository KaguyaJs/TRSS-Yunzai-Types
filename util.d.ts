import type { Stats, StatOptions, MakeDirectoryOptions, RmOptions, GlobOptions } from "node:fs"
import type { ChildProcess, ExecOptions as BaseExecOptions, SpawnOptions } from "child_process"
import type { Level } from "level"
import type { InspectOptions } from "node:util"

/** 外部命令的执行结果，包含文本和原始字节。 */
export interface ExecResult {
  /** 命令执行异常，正常完成时为 null */
  error: Error | null
  /** 命令的标准输出文本 */
  stdout: string
  /** 命令的标准错误文本 */
  stderr: string
  /** 未解码的原始输出 */
  raw: {
    /** 标准输出的原始字节 */
    stdout: Buffer;
    /** 标准错误的原始字节 */
    stderr: Buffer
  }
}

/** 文件下载或写入完成后的来源、路径和内容。 */
export interface DownloadResult {
  /** 来源地址 */
  url: string
  /** 文件保存路径 */
  file: string
  /** 下载的文件内容 */
  buffer: Buffer | string
}

/** 文件识别结果，包含识别到的格式和文件摘要。 */
export interface FileTypeResult {
  /** 原文件地址 */
  url?: string
  /** 文件名称 */
  name: string
  /** 文件的原始字节 */
  buffer?: Buffer | string
  /** 识别到的扩展名和媒体类型 */
  type?: {
    /** 文件扩展名 */
    ext?: string;
    /** 文件的 MIME 媒体类型 */
    mime?: string
  }
  /** 文件内容的 MD5 摘要 */
  md5?: string
}

/** 数据转为 Buffer 时允许的来源和大小限制 */
export type BufferOptions = {
  /** 是否允许读取网络地址 */
  http?: boolean;
  /** 是否允许读取本地文件 */
  file?: boolean;
  /** 允许读取的数据大小上限 */
  size?: number;
  [k: string]: any
}

/** 执行外部命令时使用的选项，包括工作目录、环境变量和日志设置。 */
export interface ExecOptions extends BaseExecOptions {
  /** 
   * 安静输出 
   * 
   * 开启后将以debug输出日志信息，否则mark
   */
  quiet?: boolean
}

/** 启动子进程时使用的选项，包括工作目录、环境变量和日志设置。 */
export interface CmdStartOptions extends SpawnOptions {
  /** 
 * 安静输出 
 * 
 * 开启后将以debug输出日志信息，否则mark
 */
  quiet?: boolean
}

/** 云崽提供的日志、文件、命令和异步工具方法。 */
export declare class Utils {
  /** 用于 sleep 的 symbol */
  sleepTimeout: symbol
  /** 用于 debounce 的 symbol */
  debounceTime: symbol

  /** 
   * 格式化日志 ID
   * @param id 日志标识符 不填则使用配置内ID
   * @returns 格式化之后的字符串
   */
  makeLogID(id?: any): string

  /**
   * 打印日志
   * @param level 日志等级（如 "error","mark","debug","trace" 等）
   * @param msg 字符串或任意对象/数组（将被格式化）
   * @param id 若为 false 则不打印 id；否则可传 id 或使用默认对齐
   * @param force 强制使用传入的 id（不格式化）
   */
  makeLog(level: string, msg: any | any[], id?: string | number | false, force?: any): void

  /** 
   * 构造 Error
   * @param msg 错误信息
   * @param obj 其他信息
   */
  makeError(msg: string, ...obj: any[]): Error

  /** 
   * 获取文件/目录状态，出错返回 false 
   * @param path 文件路径
   * @param opts 可选参数
   */
  fsStat(path: string, opts?: StatOptions): Promise<Stats | false>

  /** 
   * 创建目录（递归），返回是否成功 
   * @param dir 路径
   * @param opts 可选参数
   */
  mkdir(dir: string, opts?: MakeDirectoryOptions): Promise<boolean>

  /** 
   * 删除文件/目录
   * @param file 文件或目录路径
   * @param opts 可选参数
  */
  rm(file: string, opts?: RmOptions): Promise<boolean>

  /** 
   * glob 匹配（如果 node:fs/promises 中无 glob 则返回 []）
   * @param path 路径
   * @param opts 可选参数
   * */
  glob(path: string, opts?: GlobOptions): Promise<string[]>

  /**
  * 下载（或把 buffer 写入文件）
  * 返回 { url, file, buffer }
  * @param url 要下载的 URL 或要写入文件的 Buffer
  * @param file 写入文件的路径（可选，如果提供了 url 是 Buffer，则必须提供）
  * @param opts 选项（可选）
  */
  download(url: string | Buffer, file?: string, opts?: BufferOptions): Promise<DownloadResult>

  /**
   * 将 Map 包装成带自动持久化的 Map（会把 set/delete 覆写为异步）
   * parent_map: 一般为从 getMap 返回的 map
   * @param parent_map 一般为从 getMap 返回的 map，Map 上会附加 db 属性
   * @param parent_key 在 parent_map 中用于存储当前 map 的键
   * @param map 要包装的 Map
   */
  makeMap(parent_map: Map<any, any> & {
    /** 保存此映射数据的 Level 数据库实例 */
    db?: any
  }, parent_key: string, map: Map<any, any>): Map<any, any>

  /** 
   * 将值写入 map（支持 value 为 Map），并持久化到 map.db
   * @param map 要操作的 Map（必须包含 db 属性）
   * @param set Map 默认的 set 方法（传入 set 是为了支持 makeMap 包装的 Map）
   * @param key 要设置的键
   * @param value 要设置的值
   */
  setMap(map: Map<any, any> & {
    /** 保存此映射数据的 Level 数据库实例 */
    db?: any
  }, set: (k: any, v: any) => any, key: any, value: any): Promise<Map<any, any>>

  /** 
   * 从 map 中删除并同时删除 db 中的键
   * @param map 要操作的 Map（必须包含 db 属性）
   * @param del Map 默认的 delete 方法（传入 del 是为了支持 makeMap 包装的 Map）
   * @param key 要删除的键
   * @returns 删除是否成功
   */
  delMap(map: Map<any, any> & {
    /** 保存此映射数据的 Level 数据库实例 */
    db?: any
  }, del: (k: any) => boolean, key: any): Promise<boolean>

  /** 
   * 从目录导入数据到 Map（用于初始化），并删除源文件
   * @param dir 包含要导入数据的目录路径
   * @param map 导入数据的目标 Map
   * @returns 导入数据后的 Map
   */
  importMap(dir: string, map: Map<any, any>): Promise<Map<any, any>>

  /**
   * 打开或创建 leveldb 并返回 Map（Map 上会附加 db 属性）
   * 返回值类型为 Map 并附带 db: Level
   * @param dir leveldb 存储的目录路径
   * @returns  包含 db 属性的 Map
   */
  getMap(dir: string): Promise<Map<any, any> & {
    /** 保存此映射数据的 Level 数据库实例 */
    db: Level
  }>

  /** 
   * 把任意值转换为字符串，特殊处理 Buffer/Error 等 
   * @param data 任意类型的值
   * @returns 转换后的字符串
   */
  StringOrNull(data: any): string

  /** 
   * 将 buffer 转为安全显示的字符串或返回原 buffer（根据是否包含不可显示字符）
   * @param data 任意类型的值
   * @param base64 如果 buffer 包含不可显示字符，是否转为 base64 字符串（默认为 false）
   * @returns 转换后的字符串或原 Buffer
   */
  StringOrBuffer(data: any, base64?: boolean): string | Buffer

  /** 
   * 用于 JSON.stringify 的循环引用替换器 
   * @returns  循环引用替换函数
   */
  getCircularReplacer(): (this: any, key: string, value: any) => any

  /** 
   * 将数据转为字符串（可选传入 JSON.stringify 选项）
   * @param data 任意类型的值
   * @param opts 在返回值的 JSON 文本中添加缩进、空格和换行符，使其更易于阅读。
   * @returns  转换后的字符串
   */
  String(data: any, opts?: string | number): string

  /** 
   * 格式化并截断日志对象（util.inspect）
   * @param data 要格式化和检查的对象
   * @param opts util.inspect 的选项
   * @returns 格式化后的字符串
   */
  Loging(data: any, opts?: InspectOptions): string

  /**
   * 将传入 data 解析为 Buffer（支持 base64://、http(s) URL、file://、Buffer）
   * 若 opts.http 为真返回 URL 字符串，若 opts.file 为真返回 file:// 路径
   * @param data 数据内容
   * @param opts 选项
   * @returns 解析后的 Buffer、URL 字符串或 file:// 路径
   */
  Buffer(data: any, opts?: BufferOptions): Promise<Buffer | string>

  /**
   * 检测文件类型并返回对象 { name, url?, buffer?, type?, md5? }
   * 参数 data 形如 { file: Buffer|string, name?: string }
   * @param data 包含文件内容（Buffer 或路径/URL 字符串）和可选名称的对象
   * @param opts 选项（可选）
   * @returns 文件类型检测结果对象
   */
  fileType(data: {
    /** 要识别的文件路径、内容或字节数据 */
    file: Buffer | string;
    /** 供文件类型识别使用的文件名 */
    name?: string
  }, opts?: BufferOptions): Promise<FileTypeResult>

  /**
   * 执行外部命令（支持字符串或数组）
   * 返回 { error, stdout, stderr, raw }
   * @param cmd 要执行的命令（字符串或包含命令及参数的数组）
   * @param opts 选项（可选）
   * @returns 命令执行结果对象
   */
  exec(cmd: string | string[], opts?: ExecOptions): Promise<ExecResult>

  /** 查找命令路径（where/command -v），失败返回 false
   * @param cmd 要查找的命令名
   * @param opts 选项（可选）
   * @returns 命令的绝对路径或 false
   */
  cmdPath(cmd: string, opts?: ExecOptions): Promise<string | false>

  /** 以独立进程启动命令（windows 会用 cmd /c start）
   * @param cmd 要启动的命令
   * @param args 命令参数数组（可选）
   * @param opts Node.js child_process.spawn 的选项（可选）
   * @returns 启动的子进程对象
   */
  cmdStart(cmd: string, args?: string[], opts?: CmdStartOptions): ChildProcess

  /** 按时间差格式化时间差（返回中文格式如 '1天2时3分'）
   * @param time1 第一个时间戳（可选，默认为当前时间）
   * @param time2 第二个时间戳（可选，如果只传入 time1，则计算 time1 与当前时间的差）
   * @returns 格式化后的时间差字符串
   */
  getTimeDiff(time1?: number, time2?: number): string

  /**
   * 将一次性事件包装为 Promise（使用 event.once）
   * event: 任意 EventEmitter-like 对象，resolve/reject 为事件名
   * @param event 任意 EventEmitter-like 对象
   * @param resolve 触发 resolve 的事件名（字符串或 Symbol）
   * @param reject 触发 reject 的事件名（字符串或 Symbol，可选）
   * @param timeout 超时时间（毫秒，可选）
   * @returns 事件触发时 resolve 的 Promise
   */
  promiseEvent(event: any, resolve: string | symbol, reject?: string | symbol, timeout?: number): Promise<any>

  /**
   * 睡眠指定时间。
   *
   * 如果传入一个 Promise，则两个 Promise 会使用 `Promise.race()` 竞争，
   * 先完成的结果将作为返回值（包括 resolve 或 reject）。
   *
   * @param time - 睡眠时间（毫秒）。
   * @param promise - 可选，与睡眠竞争的 Promise。
   *
   * @example
   * // 只睡眠
   * await sleep(1000)
   * console.log('1 秒后执行')
   *
   * // 与其它 Promise 竞争
   * const p = new Promise(resolve => setTimeout(() => resolve(42), 500))
   * const result = await sleep(1000, p)
   * console.log(result) // 42
   *
   * // 竞争中 promise 失败
   * const p = new Promise((_, reject) => setTimeout(() => reject(new Error('出错')), 300))
   * try {
   *   await sleep(1000, p)
   * } catch (err) {
   *   console.error('捕获到错误:', err.message)
   * }
   */
  sleep(time: number): Promise<void>
  /** 等待指定毫秒数，传入 Promise 时由最先完成的一方决定返回结果。 */
  sleep<T>(time: number, promise: Promise<T>): Promise<T>
  /** 等待指定毫秒数，传入 Promise 时由最先完成的一方决定返回结果。 */
  sleep<T>(time: number, promise?: Promise<T>): Promise<T | void>

  /**
   * 为同步或异步函数添加防抖处理，保留原函数的参数类型。
   * @param func 要进行防抖处理的函数
   * @param time 防抖的等待时间（毫秒，默认为 300ms）
   * @returns 防抖后的函数。每次调用都返回一个 Promise，成功时得到原函数的最终结果。
   */
  debounce<T extends (...args: any[]) => any>(func: T, time?: number): (...args: Parameters<T>) => Promise<Awaited<ReturnType<T>>>
}
