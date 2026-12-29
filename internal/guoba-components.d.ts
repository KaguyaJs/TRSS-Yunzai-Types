import type { RenderCallbackParams, Rule, Schemas } from "../guoba.d.ts"
import type { Recordable } from "./index.d.ts"
import type {
  AntComponentProps, CascaderOption, Choice, Content, Key, Placement, SelectOption,
  Size, TreeNode, TreeProps, ValueProps
} from "./guoba-antd.d.ts"

/** 子表单的编辑弹窗和列表弹窗共用的选项 */
interface ModalProps extends Recordable {
  /** 弹窗标题 */
  title?: string
  /** 弹窗宽度，可用像素数值或带单位的字符串 */
  width?: number | string
  /** 弹窗内容区域的高度 */
  height?: number
  /** 内容区域的最小高度 */
  minHeight?: number
  /** 是否在屏幕中间显示弹窗 */
  centered?: boolean
  /** 是否允许拖动弹窗 */
  draggable?: boolean
  /** 是否显示遮罩层 */
  mask?: boolean
  /** 遮罩层使用的内联样式 */
  maskStyle?: object
  /** 弹窗内容区域的内联样式 */
  bodyStyle?: object
  /** 弹窗外层容器的样式类名 */
  wrapClassName?: string
  /** 弹窗的堆叠顺序 */
  zIndex?: number
  /** 弹窗是否可见 */
  visible?: boolean
  /** 关闭按钮的图标 */
  closeIcon?: Content
  /** 弹窗关闭完成后执行的回调 */
  afterClose?: () => void
  /** 弹窗关闭前执行的异步操作 */
  closeFunc?: () => Promise<unknown>
  /** 选择承载弹窗的容器 */
  getContainer?: (instance: Recordable) => object
  /** 打开弹窗时是否滚动到顶部 */
  scrollTop?: boolean
  /** 是否使用内容区域的滚动容器 */
  useWrapper?: boolean
  /** 内容区域的滚动容器配置 */
  wrapperProps?: Recordable
  /** 计算可用内容高度时额外预留的底部空间 */
  wrapperFooterOffset?: number
  /** 是否显示加载状态 */
  loading?: boolean
  /** 加载状态下显示的说明 */
  loadingTip?: string
  /** 是否显示右上角关闭按钮 */
  closable?: boolean
  /** 是否允许点击遮罩关闭 */
  maskClosable?: boolean
  /** 是否在关闭时销毁内部组件 */
  destroyOnClose?: boolean
  /** 是否允许切换到全屏 */
  canFullscreen?: boolean
  /** 是否默认全屏打开 */
  defaultFullscreen?: boolean
  /** 标题旁的帮助提示，数组中的每一项单独显示 */
  helpMessage?: string | string[]
  /** 是否显示确认按钮 */
  showOkBtn?: boolean
  /** 是否显示取消按钮 */
  showCancelBtn?: boolean
  /** 底部操作区内容，传 null 可隐藏默认操作区 */
  footer?: Content
  /** 确认按钮是否处于加载状态 */
  confirmLoading?: boolean
  /** 确认按钮的外观 */
  okType?: "primary" | "danger" | "dashed" | "ghost" | "default"
  /** 传给确认按钮的附加属性 */
  okButtonProps?: Recordable
  /** 传给取消按钮的附加属性 */
  cancelButtonProps?: Recordable
  /** 确认按钮的文字 */
  okText?: string
  /** 取消按钮的文字 */
  cancelText?: string
}

/** 操作确认框或标签输入框的提示内容和图标 */
interface ConfirmProps extends ModalProps {
  /** 提示正文 */
  content?: Content
  /** 提示图标的类型 */
  iconType?: "warning" | "success" | "error" | "info"
}

/** 调用锅巴插件动作的单个按钮 */
interface Button extends Recordable {
  /** 按钮显示的文字 */
  label?: string
  /** 由插件处理的动作名 */
  action: string
  /** 字符串内的 #{字段名} 会被当前表单值替换 */
  args?: readonly unknown[]
  /** 按钮文字前的图标名 */
  icon?: string
  /** 按钮尺寸 */
  size?: Size
  /** 按钮样式，例如 primary 表示主按钮，link 表示链接 */
  type?: "default" | "primary" | "dashed" | "link" | "text" | "ghost" | "danger"
  /** 按钮形状，可选圆形、圆角或默认形状 */
  shape?: "circle" | "round" | "default"
  /** 是否撑满父容器 */
  block?: boolean
  /** 是否以危险操作的颜色显示 */
  danger?: boolean
  /** 是否使用透明背景 */
  ghost?: boolean
  /** 是否禁用按钮 */
  disabled?: boolean
  /** 鼠标悬停在按钮上时显示的提示 */
  tooltip?: {
    /** 悬停提示的内容 */
    title?: string;
    /** 提示框相对于按钮的位置 */
    placement?: Placement
  }
  /** 执行动作前显示的确认框，用户确认后才会调用插件 */
  confirm?: ConfirmProps
}

/** 标签编辑器参数。每个标签对应数组中的一个值。 */
interface TagProps {
  /** 已有的标签列表 */
  value?: readonly string[]
  /** 是否允许添加标签 */
  allowAdd?: boolean
  /** 是否允许删除标签 */
  allowDel?: boolean
  /** 新增标签时是否弹出输入框 */
  showPrompt?: boolean
  /** 新增标签弹窗的标题、占位文字和校验规则 */
  promptProps?: ConfirmProps & {
    /** 新标签是否必填 */
    required?: boolean
    /** 新增标签时的校验规则 */
    rules?: Rule[]
    /** 根据输入框的表单状态生成校验规则 */
    dynamicRules?: (params: RenderCallbackParams) => Rule[]
    /** 输入框为空时显示的提示文字 */
    placeholder?: string
    /** 输入框的初始值 */
    defaultValue?: string
    /** 输入框下方的补充说明 */
    bottomHelpMessage?: string
  }
  /** 添加标签时调用的格式化函数，也可传入前端可解析的函数字符串 */
  valueFormatter?: string | ((value: string) => unknown)
  /** 增删标签后接收完整的标签列表 */
  onChange?: (tags: string[]) => void
}

/** 子表单参数。Row 表示编辑器中一条记录的类型。 */
interface SubFormProps<Row extends Recordable> {
  /** 一条记录或多条记录组成的数组 */
  value?: Row | readonly Row[]
  /** 子表单字段相对于单条记录，数组字段会自动取元素类型 */
  schemas?: Schemas<Row>
  /** 是否允许编辑多条记录。开启后返回数组。 */
  multiple?: boolean
  /** 即使只编辑一条记录也返回数组 */
  alwaysArray?: boolean
  /** 新增或编辑单条记录时的弹窗配置 */
  modalProps?: ModalProps
  /** 多条记录的列表管理弹窗配置 */
  listModalProps?: ModalProps
  /** 保存子表单时接收记录，启用 multiple 或 alwaysArray 时接收数组 */
  onChange?: (value: Row | Row[]) => void
}

/** 可折叠配置区域的参数。子 schema 仍使用外层表单的字段路径。 */
interface CollapseProps<Row extends Recordable> {
  /** 折叠区域中的配置项 */
  schemas?: Schemas<Row>
  /** 是否默认展开，默认收起 */
  defaultExpand?: boolean
  /** 是否允许点击标题切换，默认为 true。设为 false 时始终展开 */
  canExpand?: boolean
  /** 标题右侧的帮助提示 */
  helpMessage?: string | string[]
}

/** 定时任务表达式编辑器参数 */
interface CronProps extends ValueProps<string | readonly string[]> {
  /** 未填写时显示的 Cron 表达式示例或提示文字 */
  placeholder?: string
  /** 是否允许设置多个表达式 */
  multiple?: boolean
  /** 是否隐藏秒设置 */
  hideSecond?: boolean
  /** 是否隐藏年份设置 */
  hideYear?: boolean
  /** 预览执行时间时使用的起始时间 */
  exeStartTime?: number | string | object
  /** 计算执行预览的函数，接收表达式、当前时间戳和用于返回预览文本的回调 */
  remote?: (expression: string, time: number, done: (preview: string) => void) => void
  /** 表达式变化时触发，多条模式下接收字符串数组 */
  onChange?: (value: string | string[]) => void
}

/** 好友和群选择器共用的下拉框及选择弹窗参数 */
interface ContactProps extends Omit<AntComponentProps["Select"], "value" | "onChange" | "maxTagCount"> {
  /** 已选中的好友或群的标识列表 */
  value?: readonly Key[]
  /** 好友默认为 user_id，群默认为 group_id */
  rowKey?: string
  /** 好友默认为 nickname，群默认为 group_name */
  labelKey?: string
  /** 获取好友或群列表时附加的查询参数 */
  params?: Recordable
  /** 传给下拉框的 mode，默认 multiple */
  multiple?: string
  /** 下拉框最多显示的选中标签数 */
  maxTagCount?: number
  /** 是否在选择弹窗中使用单选 */
  isRadioSelection?: boolean
  /** 是否显示下拉框右侧的选择按钮 */
  showButton?: boolean
  /** 是否在弹窗右侧列出已选项 */
  showSelected?: boolean
  /** 最多可选择的条数，0 表示不限制 */
  maxSelectCount?: number
  /** 选择好友或群时的弹窗标题 */
  modalTitle?: string
  /** 选择变化时接收最新的标识列表 */
  onChange?: (values: Key[]) => void
  /** 选项更新后接收完整的选项列表 */
  onOptionsChange?: (options: SelectOption[]) => void
}

/** 从接口加载选项时共用的请求参数和回调 */
interface ApiProps<Item, Params = Recordable> {
  /** 加载选项的异步函数。可返回数组，也可返回由 resultField 定位列表的对象。 */
  api?: (params?: Params) => Promise<Item[] | Recordable>
  /** 调用加载函数时传入的查询参数 */
  params?: Params
  /** 是否在组件初始化时立即加载选项 */
  immediate?: boolean
  /** 接口返回对象中存放列表的路径，如 data.list */
  resultField?: string
  /** 选项更新后接收完整的选项列表 */
  onOptionsChange?: (options: Item[]) => void
}

/** 将接口返回的字段映射为选项文字和值 */
interface OptionFields {
  /** 是否将选项中的数字值转换为字符串 */
  numberToString?: boolean
  /** 接口数据中用作显示文字的字段名，默认为 label */
  labelField?: string
  /** 接口数据中用作选项值的字段名，默认为 value */
  valueField?: string
}

/** 穿梭框中可在左右两列之间移动的一条记录 */
interface TransferItem extends Recordable {
  /** 记录的唯一标识 */
  key?: string
  /** 记录的显示标题 */
  title?: string
  /** 记录的补充说明 */
  description?: string
  /** 是否禁止移动此项 */
  disabled?: boolean
}

/** 接口穿梭框的选项、选中状态及搜索设置 */
interface TransferProps extends ApiProps<TransferItem> {
  /** 已移到目标列表的记录标识 */
  value?: readonly string[]
  /** 穿梭框两侧可用的完整数据列表 */
  dataSource?: readonly TransferItem[]
  /** 是否跳过初始化时的自动加载 */
  alwaysLoad?: boolean
  /** 收到接口数据后进行转换的函数 */
  afterFetch?: (data: Recordable) => Recordable
  /** 显示标题对应的字段名，默认为 title */
  labelField?: string
  /** 记录标识对应的字段名，默认为 key */
  valueField?: string
  /** 是否显示搜索框 */
  showSearch?: boolean
  /** 是否显示全选按钮 */
  showSelectAll?: boolean
  /** 根据搜索文字和当前记录判断是否显示该项 */
  filterOption?: (input: string, item: TransferItem) => boolean
  /** 两侧当前勾选的记录标识 */
  selectedKeys?: readonly string[]
  /** 目标列表中的记录标识 */
  targetKeys?: readonly string[]
  /** 移动记录后接收最新的目标列表标识 */
  onChange?: (keys: string[]) => void
}

/** 文件上传弹窗、文件限制和预览设置 */
interface UploadProps extends ValueProps<readonly string[]> {
  /** 上传区域的说明文字 */
  helpText?: string
  /** 文件大小上限，单位为 MB */
  maxSize?: number
  /** 最多允许上传的文件数 */
  maxNumber?: number
  /** 允许上传的文件类型或后缀列表 */
  accept?: readonly string[]
  /** 是否允许一次选择多个文件 */
  multiple?: boolean
  /** 每次上传时附加的请求数据 */
  uploadParams?: Recordable
  /** 上传单个文件的异步函数，第二个参数用于报告上传进度 */
  api?: (
    params: {
      /** 随文件提交的附加数据 */
      data: Recordable
      /** 当前正在上传的文件 */
      file: Recordable
      /** 上传请求中的文件字段名，默认为 file */
      name: string;
      /** 提交给服务器的文件名 */
      filename?: string
    },
    onProgress: (event: {
      /** 已上传的字节数 */
      loaded: number;
      /** 文件的总字节数 */
      total: number
    }) => void
  ) => Promise<{
    /** 上传接口返回的文件数据 */
    data: unknown
  }>
  /** 上传请求中的文件字段名，默认为 file */
  name?: string
  /** 提交给服务器的文件名 */
  filename?: string
  /** 是否显示预览文件的数量 */
  showPreviewNumber?: boolean
  /** 没有文件时是否隐藏预览按钮 */
  emptyHidePreview?: boolean
  /** 文件列表变化后接收最新的地址数组 */
  onChange?: (urls: string[]) => void
  /** 删除上传记录时接收被删除的记录 */
  onDelete?: (record: Recordable) => void
  /** 从预览中删除文件时接收文件地址 */
  onPreviewDelete?: (url: string) => void
}

/**
 * 锅巴表单组件名与参数定义。Row 表示子表单的一条记录。
 * @see https://github.com/guoba-yunzai/guoba-plugin-web/blob/master/src/components/Form/src/componentMap.ts
 * @see https://github.com/guoba-yunzai/guoba-plugin-web/blob/master/src/components/Guoba/register.ts
 */
interface Components<Row extends Recordable> extends AntComponentProps {
  /** 分组标记，名称取自 schema.label */
  SOFT_GROUP_BEGIN: {}
  /** 可编辑对象或对象数组的子表单 */
  GSubForm: SubFormProps<Row>
  /** 可点击展开或收起的配置区域 */
  GCollapse: CollapseProps<Row>
  /** 颜色选择器，根据传入的颜色字符串识别格式 */
  GColorPicker: {
    /** 当前颜色，支持 RGB、RGBA、十六进制颜色字符串 */
    value?: string;
    /** 颜色变化后接收新的颜色字符串 */
    onChange?: (color: string) => void
  }
  /** Cron 表达式输入框和执行时间预览 */
  EasyCron: CronProps
  /** 以标签列表编辑多个值 */
  GTags: TagProps
  /** 由插件动作驱动的按钮组 */
  GButtons: {
    /** 按钮间距，默认 8 像素 */
    spaceSize?: number;
    /** 按显示顺序排列的按钮及其动作参数 */
    buttons?: readonly Button[]
  }
  /** 从好友列表中选择账号 */
  GSelectFriend: ContactProps
  /** 从群列表中选择群号 */
  GSelectGroup: ContactProps
  /** 带发送按钮和倒计时的输入框 */
  InputCountDown: AntComponentProps["Input"] & {
    /** 倒计时秒数，默认 60 秒 */
    count?: number
    /** 发送验证码的异步函数，返回 true 后开始倒计时 */
    sendCodeApi?: () => Promise<boolean>
  }
  /** 从接口加载选项的下拉选择器 */
  ApiSelect: AntComponentProps["Select"] & ApiProps<SelectOption> & OptionFields & {
    /** 是否在每次展开下拉框时重新加载 */
    alwaysLoad?: boolean
  }
  /** 从接口加载节点的树形控件 */
  ApiTree: TreeProps & ApiProps<TreeNode> & {
    /** 收到接口数据后进行转换的函数 */
    afterFetch?: (data: Recordable) => Recordable
  }
  /** 从接口加载节点的树形选择器 */
  ApiTreeSelect: AntComponentProps["TreeSelect"] & ApiProps<TreeNode>
  /** 从接口加载选项的单选组 */
  ApiRadioGroup: Omit<AntComponentProps["RadioGroup"], "onChange"> &
    ApiProps<{
      /** 选项的显示文字 */
      label: string;
      /** 选中该项时提交的值 */
      value: Choice;
      /** 是否禁用该选项 */
      disabled?: boolean
    }, Recordable | string> &
    OptionFields & {
      /** 是否以按钮形式显示选项 */
      isBtn?: boolean;
      /** 单选项变化时接收新的值 */
      onChange?: (value: Choice) => void
    }
  /** 以按钮形式显示的单选组 */
  RadioButtonGroup: Omit<AntComponentProps["RadioGroup"], "onChange"> & {
    /** 选中其他按钮时接收新的值 */
    onChange?: (value: Choice) => void
  }
  /** 支持按层加载子选项的级联选择器 */
  ApiCascader: AntComponentProps["Cascader"] & Omit<ApiProps<CascaderOption>, "params" | "onOptionsChange"> &
    OptionFields & {
      /** 子选项数组所在的字段名，默认为 children */
      childrenField?: string
      /** 请求下一级选项时传递父级值的参数名，默认为 parentCode */
      asyncFetchParamKey?: string
      /** 首次加载根选项的请求参数 */
      initFetchParams?: Recordable
      /** 判断选项是否为没有下级的叶节点 */
      isLeaf?: (item: Recordable) => boolean
      /** 初始化时用于回显选择路径的各级文字 */
      displayRenderArray?: readonly string[]
    }
  /** 显示密码强度的输入框 */
  StrengthMeter: Omit<AntComponentProps["InputPassword"], "onChange"> & {
    /** 是否同时显示密码输入框 */
    showInput?: boolean
    /** 强度变化时接收评分，未输入或禁用时为 -1 */
    onScoreChange?: (score: number) => void
    /** 密码变化时接收当前输入值 */
    onChange?: (value: string) => void
  }
  /** 带数量限制和预览功能的文件上传组件 */
  Upload: UploadProps
  /** 图标选择器 */
  IconPicker: ValueProps<string> & {
    /** 图标输入框的宽度，默认为 100% */
    width?: string
    /** 每页展示的图标个数，默认 140 */
    pageSize?: number
    /** 是否在选中图标时复制其名称 */
    copy?: boolean
    /** 图标来源，svg 表示本地图标，iconify 表示 Iconify 图标 */
    mode?: "svg" | "iconify"
    /** 选中图标时接收图标名 */
    onChange?: (value: string) => void
  }
  /** 通过 schema.render 自定义渲染 */
  Render: {}
  /** 从接口或本地数据加载记录的穿梭框 */
  ApiTransfer: TransferProps
}

/** 锅巴表单支持的组件名 */
export type ComponentType = keyof Components<Recordable>

/** 组件名与参数的对应关系，Row 为子表单的单条记录类型或折叠组所在的表单类型 */
export type ComponentPropsMap<Row extends Recordable = Recordable> = {
  [C in keyof Components<Row>]: Components<Row>[C] & {
    /** 控件的元素 ID */
    id?: string
    /** 提交前是否去除字符串两端的空白。需要保留空白时设为 false。 */
    trimValue?: boolean
    /** 组件样式类名的前缀 */
    prefixCls?: string
    /** 传给组件的样式类 */
    class?: string | object
    /** 传给组件的内联样式 */
    style?: string | object
    /** 是否禁用控件。范围选择器可分别设置开始端和结束端。 */
    disabled?: C extends "RangePicker" ? boolean | readonly [boolean, boolean] : boolean
  }
}

/** 单独声明参数时使用，例如 ComponentProps<"InputNumber"> */
export type ComponentProps<C extends ComponentType = ComponentType, Row extends Recordable = Recordable> = ComponentPropsMap<Row>[C]
