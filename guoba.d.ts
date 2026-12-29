import type { RuleObject, ObjectPaths, PathValue, Recordable, PathRecord, VNodeLike } from "./internal/index.d.ts"
import type { ComponentType, ComponentProps } from "./internal/guoba-components.d.ts"

export type { ComponentType, ComponentProps, ComponentPropsMap } from "./internal/guoba-components.d.ts"

/** 锅巴适配入口函数。传入插件配置类型后，可同步或异步返回插件信息和配置表单。 */
export type SupportGuobaFnc<T extends Record<string, any> = Record<string, any>> = () => SupportGuoba<T> | Promise<SupportGuoba<T>>

/** 锅巴适配入口的返回值。泛型 T 是插件读取时的完整配置。 */
export interface SupportGuoba<T extends Record<string, any> = Record<string, any>> {
  /** 插件信息 */
  pluginInfo: PluginInfo;
  /** 配置项信息 */
  configInfo?: ConfigInfo<T>;
}


/**
 * 插件信息
 */
export interface PluginInfo {
  /** 插件名称，唯一标识符 */
  name: string;
  /** 插件标题，显示名称 */
  title: string;
  /** 插件描述 */
  description: string;
  /** 插件主页链接 */
  link: string;
  /** 是否支持v3 */
  isV3: boolean;
  /** 是否支持v2 */
  isV2: boolean;
  /** 插件作者名称，一个或多个 */
  author: string | string[];
  /** 插件作者主页链接，与作者名称对应 */
  authorLink: string | string[];
  /** 
   * 图标 
   * 
   * https://icon-sets.iconify.design
   */
  icon?: string;
  /** 图标颜色 */
  iconColor?: string;
  /** 本地图标路径，一个图片的绝对路径 */
  iconPath?: string;
  /** 
   * 是否显示在左侧菜单栏 
   * 
   * 设为 auto 时，如果配置项大于等于 3 个，则显示在左侧菜单
   */
  showInMenu?: boolean | "auto";
}

/** 插件配置定义。字段路径和提交数据由配置类型 T 推断。 */
export interface ConfigInfo<T extends Record<string, any> = Record<string, any>> {
  /** 配置项 */
  schemas?: Schemas<T>;
  /** 
   * 获取配置数据方法 
   * 
   * 用于前端填充显示数据
   */
  getConfigData?: () => T | Promise<T>;
  /**
   * 保存配置数据方法（用于前端提交保存）
   * @param data 以字段路径为键的表单数据，例如 data["server.port"]
   * @param param 锅巴提供的保存工具
   * @param param.Result 用于创建成功或失败响应的结果类
   * @returns 返回给锅巴的保存结果，支持异步返回
  */
  setConfigData?: (data: FormValues<T>, param: {
    /** 返回结果 */
    Result: typeof Result
  }) => Result | Promise<Result>
}

/** 子表单可直接绑定整个对象。只有实际绑定了该路径时才会提交这个对象。 */
type SubFormValues<T> = {
  [P in Exclude<ObjectPaths<T, true>, ObjectPaths<T>>]?: PathValue<T, P>
}

/** 表单使用点分路径保存值。保留插件附加字段，已知字段按配置类型推断。 */
export type FormValues<T extends Recordable = Recordable> = PathRecord<T> & SubFormValues<T> & Recordable

/** 从单条配置或配置数组中提取一条记录。 */
type SubFormRow<V> = V extends readonly (infer Row)[] ? Row : V
/** 根据父表单字段路径推断子表单的记录类型。 */
type RowOf<T, Field extends string> =
  [Field] extends [never] ? Recordable :
  SubFormRow<NonNullable<PathValue<T, Field>>> extends infer Row
    ? Row extends Recordable ? Row : Recordable
    : Recordable

/**
 * 允许插件透传额外参数，也接受没有索引签名的参数接口。
 * 函数自带 Symbol.hasInstance，让它只匹配参数工厂，确保返回值也参与检查。
 */
type WithAttrs<Props> = Props & Recordable & {
  /** 排除函数，避免动态参数绕过返回值检查 */
  [Symbol.hasInstance]?: never
}
/** 根据组件名和字段路径选择组件参数。 */
type SchemaProps<Field extends string, C extends ComponentType, T extends Recordable> =
  WithAttrs<ComponentProps<C, C extends "GSubForm" ? RowOf<T, Field> : C extends "GCollapse" ? T : Recordable>>

/** 只有子表单需要按字段区分记录类型，普通组件共享同一组字段路径。 */
type SubFormSchema<T extends Recordable> = Schema<never, "GSubForm", T> | {
  [Field in ObjectPaths<T, true>]: Schema<Field, "GSubForm", T>
}[ObjectPaths<T, true>]

/**
 * 兼容只标注 Schema<字段名> 的旧变量。此分支不接受带具体参数值的对象字面量，
 * 使新写的配置仍按 component 检查参数，并能在判断组件名后收窄类型。
 */
type UnspecifiedSchema<T extends Recordable> = SchemaBase<ObjectPaths<T>, T> & {
  /** 渲染组件 */
  component: ComponentType
  /** 静态参数，或按当前表单状态生成参数 */
  componentProps?: Record<string, undefined>
}

/** 单个配置项。根据组件名匹配参数，子表单还会根据字段路径推断记录类型。 */
export type FormSchema<T extends Recordable = Recordable> = {
  [C in Exclude<ComponentType, "GSubForm">]: Schema<ObjectPaths<T>, C, T>
}[Exclude<ComponentType, "GSubForm">] | SubFormSchema<T>

/** 锅巴配置项数组。传入配置类型后，field 提示可用路径，component 决定参数类型。 */
export type Schemas<T extends Recordable = Recordable> = (FormSchema<T> | UnspecifiedSchema<T>)[]

/** 单项沿用字段名泛型，可通过第二个泛型指定组件。Schemas<T> 会按 component 自动选择参数。 */
export interface Schema<T extends string = string, C extends ComponentType = ComponentType, Model extends Recordable = Recordable> extends SchemaBase<T, Model> {
  /** 渲染组件 */
  component: C
  /** 静态参数，或按当前表单状态生成参数 */
  componentProps?: ComponentType extends C
    ? (ComponentProps<C> | PropsFactory<T, C, Model>) & Recordable
    : SchemaProps<T, C, Model> | PropsFactory<T, C, Model>
}

// 使用方法签名，允许复用未指定配置模型的回调。
/** 根据表单上下文生成当前组件的参数。 */
type PropsFactory<Field extends string, C extends ComponentType, T extends Recordable> = {
  /** 读取表单状态并返回组件参数。 */
  create(options: ComponentPropsContext<string extends keyof T ? string : Field, C, T>): SchemaProps<Field, C, T>
}["create"]

/** 在表单渲染时读取字段、配置值和当前表单项。 */
type RenderCallback<T extends Recordable, R> = {
  /** 计算当前表单项的显示内容或状态。 */
  render(params: RenderCallbackParams<T>): R
}["render"]

/** 各组件共用的字段、布局、校验和渲染参数。 */
interface SchemaBase<T extends string, Model extends Recordable> {
  /** 配置字段的点分路径，例如 server.port，分组或分隔线可省略。 */
  field?: T;
  /** 标签名称 */
  label: string;
  /** 组件值变化时触发的事件名，默认 change */
  changeEvent?: string
  /** 双向绑定属性名，Switch 和 Checkbox 默认为 checked，其他组件默认为 value */
  valueField?: string
  /** 辅助文本 */
  subLabel?: string;
  /** 文本右侧的帮助文本 */
  helpMessage?: string | string[] | RenderCallback<Model, string | string[]>;
  /** 底部帮助文本 */
  bottomHelpMessage?: string;
  /** BaseHelp 组件属性 */
  helpComponentProps?: Partial<HelpComponentProps>;
  /** 标签宽度，如果传入，由 itemProps 配置的 labelCol 和 wrapperCol 将无效 */
  labelWidth?: string | number;
  /** 禁用使用全局 formModel 设置调整 labelWidth，手动设置 labelCol 和 wrapperCol */
  disabledLabelWidth?: boolean;
  /** 是否必填 */
  required?: boolean | RenderCallback<Model, boolean>
  /** 后缀 */
  suffix?: string | number | RenderCallback<Model, string | number>
  /** 验证规则 */
  rules?: Rule[]
  /** 兼容已有的单数写法 */
  rule?: Rule[]
  /** 传给表单项容器的标签、布局和校验选项 */
  itemProps?: FormItemProps
  /** 当前项所占栅格及不同屏幕宽度下的布局 */
  colProps?: ColProps
  /** 表单项内容使用的插槽名 */
  slot?: string
  /** 整列内容使用的插槽名 */
  colSlot?: string
  /** 是否在校验提示中包含字段标签 */
  rulesMessageJoinLabel?: boolean;
  /** 默认值 */
  defaultValue?: any;
  /** 是否作为可折叠的高级配置项 */
  isAdvanced?: boolean;
  /** 详情展示时占用的列数 */
  span?: number;
  /** 是否渲染该项，返回 false 时不创建控件 */
  ifShow?: boolean | RenderCallback<Model, boolean>;
  /** 是否显示该项，隐藏时仍保留控件 */
  show?: boolean | RenderCallback<Model, boolean>;
  /** 在 form-item 标签内渲染内容 */
  render?: RenderCallback<Model, VNodeLike | VNodeLike[] | string>;
  /** 渲染 col 内容，需要外部 form-item 包装器 */
  renderColContent?: RenderCallback<Model, VNodeLike | VNodeLike[] | string>;
  /** 渲染组件内容 */
  renderComponentContent?: RenderCallback<Model, any> | VNodeLike | VNodeLike[] | string;
  /** 动态禁用 */
  dynamicDisabled?: boolean | RenderCallback<Model, boolean>;
  /** 动态规则 */
  dynamicRules?: RenderCallback<Model, Rule[]>;
  [k: string]: any
}


/** componentProps 函数接收的上下文 */
export interface ComponentPropsContext<Field extends string = string, C extends ComponentType = ComponentType, T extends Recordable = Recordable> {
  /** 当前表单项的定义 */
  schema: Schema<Field, C, T>
  /** 当前表单数据。嵌套字段使用点分路径读取。 */
  formModel: FormValues<T>
  /** 读取、更新、校验和提交表单的方法 */
  formActionType: FormActionType<T>
  /** 所在表格提供的操作，独立表单可能没有表格上下文 */
  tableAction: TableActionType
}

/** 在表格内使用锅巴表单时，由宿主表格提供的操作。 */
export interface TableActionType {
  /** 按页码、查询条件、排序及筛选设置重新加载表格 */
  reload(options?: {
    /** 查询条件 */
    searchInfo?: Recordable
    /** 请求的页码 */
    page?: number
    /** 排序条件 */
    sortInfo?: Recordable
    /** 筛选条件 */
    filterInfo?: Recordable
  }): Promise<void>
  /** 获取已选记录，可用泛型指定行数据类型 */
  getSelectRows<Row = Recordable>(): Row[]
  /** 获取已选记录的标识列表 */
  getSelectRowKeys(): string[]
  /** 按标识批量选中记录 */
  setSelectedRowKeys(keys: string[] | number[]): void
  /** 取消选中指定记录 */
  deleteSelectRowByKey(key: string): void
  /** 清空全部选中项 */
  clearSelectedRowKeys(): void
  /** 展开所有行 */
  expandAll(): void
  /** 仅展开指定标识的行 */
  expandRows(keys: string[]): void
  /** 收起所有行 */
  collapseAll(): void
  /** 滚动到行标识，或通过 top 和 bottom 定位到首尾 */
  scrollTo(position: string): void
  /** 修改分页配置 */
  setPagination(options: Recordable): void
  /** 获取当前分页设置，关闭分页时可返回布尔值 */
  getPaginationRef(): Recordable | boolean
  /** 设置分页栏是否可见 */
  setShowPagination(visible: boolean): Promise<void>
  /** 查询分页栏是否可见 */
  getShowPagination(): boolean
  /** 获取处理后的表格数据 */
  getDataSource<Row = Recordable>(): Row[]
  /** 获取原始数据源 */
  getRawDataSource<Data = Recordable>(): Data
  /** 替换整张表的数据 */
  setTableData<Row = Recordable>(rows: Row[]): void
  /** 按行号和字段名更新单元格 */
  updateTableData(index: number, key: string, value: unknown): Recordable
  /** 按行标识更新记录 */
  updateTableDataRecord(key: string | number, row: Recordable): Recordable | void
  /** 按行标识查找记录 */
  findTableDataRecord(key: string | number): Recordable | void
  /** 删除一条或多条记录 */
  deleteTableDataRecord(key: string | number | string[] | number[]): void
  /** 在指定位置插入一行 */
  insertTableDataRecord(row: Recordable, index?: number): Recordable | void
  /** 读取列定义，可忽略序号列或操作列 */
  getColumns(options?: {
    /** 是否排除序号列 */
    ignoreIndex?: boolean
    /** 是否排除操作列 */
    ignoreAction?: boolean
    /** 是否按当前列顺序返回 */
    sort?: boolean
  }): Recordable[]
  /** 更新列定义或指定显示的列名 */
  setColumns(columns: Recordable[] | string[]): void
  /** 读取缓存的列定义 */
  getCacheColumns(): Recordable[]
  /** 更新指定字段对应的缓存列 */
  setCacheColumnsByField?(field: string | undefined, column: Recordable): void
  /** 设置表格加载状态 */
  setLoading(loading: boolean): void
  /** 修改表格配置 */
  setProps(props: Recordable): void
  /** 重新计算表格高度 */
  redoHeight(): void
  /** 获取当前表格尺寸 */
  getSize(): "default" | "middle" | "small" | "large"
  /** 获取行选择配置 */
  getRowSelection(): Recordable
  /** 触发表格事件 */
  emit?(event: string, ...args: unknown[]): void
}

/** 在组件参数回调中操作当前表单的方法。 */
export interface FormActionType<T extends Recordable = Recordable> {
  /** 提交当前表单。 */
  submit(): Promise<void>
  /** 按字段路径批量更新表单值。 */
  setFieldsValue(values: Partial<FormValues<T>>): Promise<void>
  /** 将表单字段恢复到初始值。 */
  resetFields(): Promise<void>
  /** 读取当前表单的全部字段值。 */
  getFieldsValue(): FormValues<T>
  /** 清除指定字段的校验提示，省略时清除全部提示。 */
  clearValidate(name?: string | string[]): Promise<void>
  /** 更新一个或多个表单项的定义。 */
  updateSchema(data: Partial<Schema> | Partial<Schema>[]): Promise<void>
  /** 重设表单项定义。 */
  resetSchema(data: Partial<Schema> | Partial<Schema>[]): Promise<void>
  /** 修改当前表单的整体配置。 */
  setProps(props: Recordable): Promise<void>
  /** 按字段名移除表单项。方法名沿用上游拼写。 */
  removeSchemaByFiled(field: string | string[]): Promise<void>
  /** 在指定字段前后添加表单项。 */
  appendSchemaByField(schema: Schema, prefixField?: string, first?: boolean): Promise<void>
  /** 校验指定字段，返回校验后的表单值。 */
  validateFields(names?: (string | number | (string | number)[])[]): Promise<FormValues<T>>
  /** 执行表单校验，失败时返回被拒绝的 Promise。 */
  validate(names?: (string | number | (string | number)[])[]): Promise<FormValues<T>>
  /** 滚动到指定字段。 */
  scrollToField(name: string | number | (string | number)[], options?: Recordable): Promise<void>
}

/** 栅格数或布局表达式 */
type ColSize = number | string
/** 一列的宽度、顺序和偏移量 */
interface ColLayout {
  /** 占用的栅格数。设为 0 时隐藏此列。 */
  span?: ColSize
  /** 此列左侧留出的栅格数 */
  offset?: ColSize
  /** 弹性布局中的排列顺序 */
  order?: ColSize
  /** 弹性布局中的伸缩比例或宽度 */
  flex?: ColSize
  /** 向右移动的栅格数 */
  push?: ColSize
  /** 向左移动的栅格数 */
  pull?: ColSize
}

/** 表单列的布局。不同屏幕宽度可分别指定栅格数或布局对象。 */
export interface ColProps extends ColLayout {
  /** 屏幕宽度小于 576 像素时的布局 */
  xs?: ColSize | ColLayout
  /** 屏幕宽度至少为 576 像素时的布局 */
  sm?: ColSize | ColLayout
  /** 屏幕宽度至少为 768 像素时的布局 */
  md?: ColSize | ColLayout
  /** 屏幕宽度至少为 992 像素时的布局 */
  lg?: ColSize | ColLayout
  /** 屏幕宽度至少为 1200 像素时的布局 */
  xl?: ColSize | ColLayout
  /** 屏幕宽度至少为 1600 像素时的布局 */
  xxl?: ColSize | ColLayout
  /** 当前列的内联样式 */
  style?: string | object
  [key: string]: unknown
}

/** 表单项容器的选项，由 schema.itemProps 传入。 */
export interface FormItemProps extends Recordable {
  /** 是否在标签后显示冒号 */
  colon?: boolean
  /** 当前项的标签内容 */
  label?: string | VNodeLike
  /** 校验或读取表单项时使用的字段名或路径 */
  name?: string | number | (string | number)[]
  /** 标签列的栅格布局 */
  labelCol?: ColProps
  /** 输入控件所在列的栅格布局 */
  wrapperCol?: ColProps
  /** 标签的水平对齐方式 */
  labelAlign?: "left" | "right"
  /** 额外提示，可与校验信息同时显示 */
  extra?: string | VNodeLike
  /** 字段下方的帮助或校验提示 */
  help?: string | VNodeLike
  /** 是否显示校验状态图标 */
  hasFeedback?: boolean
  /** 是否必填 */
  required?: boolean
  /** 手动指定校验状态 */
  validateStatus?: "" | "success" | "warning" | "error" | "validating"
  /** 是否在第一条校验失败时停止 */
  validateFirst?: boolean
  /** 触发校验的事件名。设为 false 可关闭自动校验。 */
  validateTrigger?: string | string[] | false
  /** 当前字段的校验规则 */
  rules?: Rule | Rule[]
  /** 标签所关联的控件 ID */
  htmlFor?: string
  /** 是否自动关联内部控件与表单字段 */
  autoLink?: boolean
}

/** 表单标签旁的帮助图标及提示内容设置。 */
export interface HelpComponentProps {
  /** 最大宽度 */
  maxWidth: string;
  /** 是否显示序列号 */
  showIndex: boolean;
  /** 文本列表 */
  text: any;
  /** 颜色 */
  color: string;
  /** 字体大小 */
  fontSize: string;
  /** 图标 */
  icon: string;
  /** 绝对定位 */
  absolute: boolean;
  /** 定位 */
  position: any;
}

/**
 * 返回结果
 */
export class Result<T = any> {
  /** 锅巴返回的业务状态码 */
  code: number;
  /** 返回的数据，没有数据时为 null */
  result: T | null;
  /** 操作结果提示 */
  message: string;
  /** HTTP 响应状态码 */
  httpStatus: number;

  /** 无返回值 */
  static VOID: symbol;

  /** 尚未实现错误码 */
  static ERR_CODE_501: symbol;

  constructor(code: number, result: T | null, message: string, httpStatus?: number);

  /**
   * 成功
   * @static
   * @param result 返回结果
   * @param message 返回消息
   * @returns {Result}
   */
  static ok<T = any>(result: T, message?: string): Result<T>;

  /**
   * 错误
   * @static
   * @returns {Result}
   */
  static error<T = any>(...args: [number | string, (T | null)?, string?, number?]): Result<T>;

  /**
   * 尚未登录
   * @static
   * @returns {Result}
   */
  static noLogin(): Result<null>;

  /**
   * 尚未授权
   * @static
   * @returns {Result}
   */
  static noAuth(): Result<null>;

  /**
   * 404未找到
   * @static
   * @returns {Result}
   */
  static notFound(): Result<null>;

  /**
   * 功能尚未实现
   * @static
   * @returns {Result}
   */
  static unrealized(): Result<null>;

  /** 是否成功 */
  get isOk(): boolean;

  /** 转换为 JSON 对象 */
  toJSON(): {
    /** 操作是否成功 */
    ok: boolean;
    /** 锅巴返回的业务状态码 */
    code: number;
    /** 返回的数据，没有数据时为 null */
    result: T | null;
    /** 操作结果提示 */
    message: string
  };
}

/** 表单显示条件、校验和自定义渲染回调共享的参数。 */
export interface RenderCallbackParams<T extends Recordable = Recordable> {
  /** 当前表单项的定义 */
  schema: Schema<ObjectPaths<T, true>>;
  /** 合并了默认值、动态数据和当前输入值的字段集合 */
  values: FormValues<T>;
  /** 当前表单数据，嵌套字段使用点分路径作为键 */
  model: FormValues<T>;
  /** 当前表单项的字段路径 */
  field: ObjectPaths<T, true>;
}

/** 锅巴表单校验规则，可指定失焦或值变化时执行。 */
export type Rule = RuleObject & {
  /** 触发校验的时机，支持失焦和内容变化 */
  trigger?: 'blur' | 'change' | ['change', 'blur'];
};
