import { type ChalkInstance } from "chalk"
import log4js from "log4js"

/** 日志工具 */
export interface Logger extends ChalkInstance {
  /** Logger原始方法 */
  logger: {
    /** 默认日志记录器 */
    defaultLogger: log4js.Logger
    /** 记录命令执行信息的日志记录器 */
    commandLogger: log4js.Logger
    /** 错误日志记录器 */
    errorLogger: log4js.Logger
    /** 打印 TRACE 日志 */
    trace: (...args: any[]) => void
    /** 打印 DEBUG 日志 */
    debug: (...args: any[]) => void
    /** 打印 INFO 日志 */
    info: (...args: any[]) => void
    /** 打印 WARN 日志 */
    warn: (...args: any[]) => void
    /** 打印 ERROR 日志 */
    error: (...args: any[]) => void
    /** 打印 FATAL 日志 */
    fatal: (...args: any[]) => void
    /** 打印 MARK 日志 */
    mark: (...args: any[]) => void
  }
  /** 输出详细的跟踪日志。 */
  trace: this["logger"]["trace"]
  /** 输出调试日志。 */
  debug: this["logger"]["debug"]
  /** 输出常规信息。 */
  info: this["logger"]['info']
  /** 输出警告日志。 */
  warn: this["logger"]["warn"]
  /** 输出错误日志。 */
  error: this["logger"]["error"]
  /** 输出严重错误日志。 */
  fatal: this["logger"]['fatal']
  /** 输出需要特别标记的日志。 */
  mark: this["logger"]["mark"]
}
