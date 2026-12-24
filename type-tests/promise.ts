import type { icqq } from "../index.d.ts"

// 只用 await 会掩盖嵌套问题，因此同时检查直接赋值和 then 回调的参数类型。
const sent = Bot.sendGroupMsg(null, 123456, "你好")
const receipt: Promise<icqq.MessageRet> = sent
sent.then(result => result.seq.toFixed())

const syncLength = Bot.debounce((text: string) => text.length)
const syncResult: Promise<number> = syncLength("你好")

const asyncLength = Bot.debounce(async (text: string, offset?: number) => text.length + (offset ?? 0), 100)
const asyncResult: Promise<number> = asyncLength("你好")
asyncLength("你好", 1).then(value => value.toFixed())

// @ts-expect-error 防抖后仍须提供原函数的必填参数。
asyncLength()
// @ts-expect-error 可选参数仍须为数字。
asyncLength("你好", "1")
