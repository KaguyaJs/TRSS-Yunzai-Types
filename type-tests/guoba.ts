import type { guoba } from "../index.d.ts"

interface Account {
  name: string
  rules: { limit: number }[]
}

interface Config {
  enabled: boolean
  server: { host: string; port: number }
  extra?: { note: string }
  tags: readonly string[]
  accounts: Account[]
}

declare const pluginInfo: guoba.PluginInfo
declare const config: Config

// 保留旧的字段名泛型、接口继承、可选字段、单数 rule 和插件自定义参数。
interface LegacyItem extends guoba.Schema<"server.host"> {
  custom: boolean
}
const legacy: LegacyItem = {
  custom: true,
  field: "server.host",
  component: "Input",
  label: "主机",
  componentProps: { placeholder: "localhost", customInput: true },
  rule: [{ required: true }]
}
const port: guoba.Schema<"server.port", "InputNumber"> = {
  field: "server.port", component: "InputNumber", label: "端口", componentProps: { min: 1 }
}
const tagProps: guoba.ComponentProps<"GTags"> = {
  allowAdd: true, allowDel: true, showPrompt: true,
  promptProps: { title: "添加", required: true },
  valueFormatter: value => value.trim()
}

const schemas: guoba.Schemas<Config> = [
  { component: "SOFT_GROUP_BEGIN", label: "服务" },
  {
    label: "高级配置",
    component: "GCollapse",
    componentProps: {
      defaultExpand: false,
      schemas: [{ field: "server.port", component: "InputNumber", label: "端口", componentProps: { min: 1 } }]
    }
  },
  { component: "Divider", label: "服务", componentProps: { orientation: "left" } },
  legacy, port,
  { field: "enabled", label: "启用", component: "Switch", componentProps: { checkedChildren: "开" } },
  { field: "tags", label: "标签", component: "GTags", componentProps: tagProps },
  { field: "extra.note", label: "备注", component: "InputTextArea", componentProps: { autoSize: { minRows: 2 } } },
  {
    field: "server.port",
    label: "端口",
    component: "InputNumber",
    componentProps: ({ schema, formModel, formActionType }) => {
      const type: "InputNumber" = schema.component
      // @ts-expect-error 已知的配置值不能退化成 any
      formModel.enabled.toFixed()
      return {
        disabled: !formModel.enabled,
        min: formActionType.getFieldsValue()["server.port"],
        max: 65535, precision: 0, custom: type
      }
    },
    ifShow: ({ values }) => values.enabled,
    rules: [{ type: "number", trigger: "change" }]
  },
  {
    field: "accounts",
    component: "GSubForm",
    label: "账号",
    componentProps: {
      multiple: true,
      listModalProps: { width: 640 },
      schemas: [
        {
          component: "GCollapse", label: "账号信息",
          componentProps: ({ formModel }) => ({
            defaultExpand: !formModel.name,
            schemas: [{ field: "name", component: "Input", label: "名称" }]
          })
        },
        {
          field: "rules", component: "GSubForm", label: "规则",
          componentProps: { schemas: [{ field: "limit", component: "InputNumber", label: "上限" }] }
        }
      ]
    }
  },
  {
    field: "server", component: "GSubForm", label: "服务",
    componentProps: { schemas: [{ field: "host", component: "Input", label: "主机" }] }
  },
  {
    component: "GButtons", label: "操作",
    componentProps: { buttons: [{ action: "check", args: ["#{server.host}"], confirm: { content: "检查连接？" } }] }
  }
]

const support: guoba.SupportGuobaFnc<Config> = async () => ({
  pluginInfo,
  configInfo: {
    schemas,
    getConfigData: () => config,
    setConfigData(data, { Result }) {
      data["server.host"].trim()
      data["server.port"].toFixed()
      data["extra.note"]?.trim()
      data.accounts[0].name.trim()
      data.tags.map(tag => tag.trim())
      // @ts-expect-error 点分路径保留原始字段类型
      data["server.port"].trim()
      // @ts-expect-error 数组保留元素类型
      data.accounts[0].missing
      // @ts-expect-error 整个对象作为子表单提交时仍保留成员类型
      data.server?.port.trim()
      // @ts-expect-error 只读数组不可修改
      data.tags.push("tag")
      return Result.ok(data.enabled)
    }
  }
})

const defaults: guoba.Schemas = [
  { field: "any.path", label: "任务", component: "EasyCron", componentProps: { hideYear: true, multiple: true } },
  { label: "选择群", component: "GSelectGroup", componentProps: { maxSelectCount: 2, showSelected: true } },
  { label: "选择好友", component: "GSelectFriend", componentProps: { rowKey: "user_id" } },
  { label: "颜色", component: "GColorPicker", componentProps: { value: "#fff" } },
  { label: "选项", component: "Select", componentProps: { mode: "tags", options: [{ value: 1, label: "一" }] } },
  { label: "远程", component: "ApiSelect", componentProps: { api: async () => [], labelField: "name" } },
  { label: "自定义", component: "Render", render: ({ field }) => field }
]

// 表单组件注册表与独立参数类型同步。新增组件时也应在此添加一个示例。
const props = {
  SOFT_GROUP_BEGIN: {},
  GSubForm: { alwaysArray: true, modalProps: { title: "账号" } },
  GCollapse: { defaultExpand: false, canExpand: true, schemas: [{ field: "any.path", component: "InputNumber", label: "端口" }] },
  GColorPicker: { value: "#abc" },
  EasyCron: { hideSecond: true, remote: (cron, now, done) => done(cron + now) },
  GTags: tagProps,
  GButtons: { spaceSize: 8, buttons: [{ action: "save", label: "保存" }] },
  GSelectFriend: { isRadioSelection: true },
  GSelectGroup: { labelKey: "group_name" },
  Input: { trimValue: false, allowClear: true },
  InputGroup: { compact: true },
  InputPassword: { visibilityToggle: true },
  InputSearch: { enterButton: "搜索" },
  InputTextArea: { rows: 2 },
  InputNumber: { formatter: (value, info) => info.userTyping ? info.input : String(value) },
  InputCountDown: { count: 30, sendCodeApi: async () => true },
  Select: { filterOption: (text, option) => option.title === text },
  ApiSelect: { alwaysLoad: true },
  TreeSelect: { treeCheckable: true },
  ApiTree: { checkStrictly: true },
  ApiTreeSelect: { treeDefaultExpandAll: true },
  ApiRadioGroup: { isBtn: true },
  RadioButtonGroup: { options: ["开", "关"] },
  RadioGroup: { buttonStyle: "solid" },
  Checkbox: { indeterminate: true },
  CheckboxGroup: { options: [{ label: "开", value: true }] },
  AutoComplete: { backfill: true },
  ApiCascader: { asyncFetchParamKey: "parentId" },
  Cascader: { expandTrigger: "hover" },
  DatePicker: { showTime: true },
  MonthPicker: { valueFormat: "YYYY-MM" },
  RangePicker: { disabled: [false, true], placeholder: ["开始", "结束"] },
  WeekPicker: { picker: "week" },
  TimePicker: { minuteStep: 15 },
  Switch: { checkedValue: 1, unCheckedValue: 0 },
  StrengthMeter: { showInput: true },
  Upload: { accept: [".jpg"], api: async ({ file }) => ({ data: file }) },
  IconPicker: { mode: "svg" },
  Render: {},
  Slider: { range: { draggableTrack: true } },
  Rate: { allowHalf: true },
  Divider: { dashed: true },
  ApiTransfer: { targetKeys: ["1"] }
} satisfies guoba.ComponentPropsMap

const inline = {
  field: "server.port",
  component: "InputNumber",
  label: "端口",
  componentProps: props.InputNumber
} satisfies guoba.FormSchema<Config>

const fromFormSchema: guoba.Schemas<Config> = [inline]
const fromSchemas: guoba.Schema[] = schemas

for (const item of schemas) {
  if (item.component === "InputNumber" && typeof item.componentProps !== "function") {
    item.componentProps?.precision?.toFixed()
    // @ts-expect-error 根据 component 判断后，精度仍然是数字
    item.componentProps?.precision?.trim()
  }
}

const invalid: guoba.Schemas<Config> = [
  // @ts-expect-error 字段路径拼写错误
  { field: "server.missing", label: "错误路径", component: "Input" },
  // @ts-expect-error 数组不会展开为 length 或方法
  { field: "tags.length", label: "错误路径", component: "Input" },
  // @ts-expect-error 数值精度不能是字符串
  { label: "精度", component: "InputNumber", componentProps: { precision: "2" } },
  // @ts-expect-error 动态参数的返回值也要校验
  { label: "精度", component: "InputNumber", componentProps: () => ({ precision: false }) },
  // @ts-expect-error 子表单字段相对于数组元素
  { field: "accounts", label: "账号", component: "GSubForm", componentProps: { schemas: [{ field: "enabled", component: "Switch", label: "启用" }] } },
  // @ts-expect-error 折叠组内的字段仍须匹配当前配置的路径
  { label: "高级配置", component: "GCollapse", componentProps: { schemas: [{ field: "server.missing", component: "Input", label: "错误路径" }] } },
  // @ts-expect-error 折叠组的展开状态必须是布尔值
  { label: "高级配置", component: "GCollapse", componentProps: () => ({ defaultExpand: "false" }) },
  // @ts-expect-error 不允许未知的选择模式
  { label: "选项", component: "Select", componentProps: { mode: "many" } },
  // @ts-expect-error 最大选择数量必须是数字
  { label: "群", component: "GSelectGroup", componentProps: { maxSelectCount: "2" } }
]
