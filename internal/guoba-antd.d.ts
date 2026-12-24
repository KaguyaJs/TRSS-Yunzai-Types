import type { Recordable, VNodeLike } from "./index.d.ts"

// guoba-plugin-web 使用 ant-design-vue 3.2.20。这里不依赖 Vue 和浏览器全局类型。
/** 可显示在组件中的文字、数字或虚拟节点 */
export type Content = string | number | boolean | VNodeLike | null
/** 控件尺寸。部分旧版组件使用 default 表示默认尺寸。 */
export type Size = "small" | "middle" | "default" | "large"
/** 选项、节点或记录使用的字符串或数字标识 */
export type Key = string | number
/** 单选、多选和开关支持的基本值 */
export type Choice = Key | boolean
/** 提示层相对于触发控件的方向和对齐位置 */
export type Placement = "top" | "bottom" | "left" | "right" | "topLeft" | "topRight" | "bottomLeft" | "bottomRight" | "leftTop" | "leftBottom" | "rightTop" | "rightBottom"

/** 可双向绑定的控件值和初始值，V 表示控件值类型。 */
export interface ValueProps<V> {
  /** 当前控件值，表单会按字段路径自动绑定 */
  value?: V
  /** 控件没有绑定值时使用的初始值 */
  defaultValue?: V
  /** 双向绑定的值发生变化时触发 */
  "onUpdate:value"?: (value: V) => void
}

/** 由前端传入的原生事件，避免要求机器人项目加载浏览器类型。 */
type EventHandler = (event: Recordable) => void

/** 控件获得和失去焦点时的事件 */
interface FocusEvents {
  /** 控件获得焦点时触发 */
  onFocus?: EventHandler
  /** 控件失去焦点时触发 */
  onBlur?: EventHandler
}

/** 键盘和鼠标的常用交互事件 */
interface ControlEvents extends FocusEvents {
  /** 按下按键时触发 */
  onKeydown?: EventHandler
  /** 松开按键时触发 */
  onKeyup?: EventHandler
  /** 单击控件时触发 */
  onClick?: EventHandler
  /** 按下鼠标按键时触发 */
  onMousedown?: EventHandler
  /** 松开鼠标按键时触发 */
  onMouseup?: EventHandler
  /** 鼠标进入控件时触发 */
  onMouseenter?: EventHandler
  /** 鼠标离开控件时触发 */
  onMouseleave?: EventHandler
}

/** 文本输入框和数字输入框的公共参数 */
interface InputBase extends FocusEvents {
  /** 没有输入或选择内容时显示的提示文字 */
  placeholder?: string | number
  /** 输入框的原生类型，例如 text、email 或 password */
  type?: string
  /** 控件在原生表单中的名称 */
  name?: string
  /** 控件尺寸 */
  size?: Size
  /** 是否显示边框 */
  bordered?: boolean
  /** 是否只读，仍可选中和复制内容 */
  readonly?: boolean
  /** 组件挂载后是否自动获得焦点 */
  autofocus?: boolean
  /** 输入框外左侧的附加内容 */
  addonBefore?: Content
  /** 输入框外右侧的附加内容 */
  addonAfter?: Content
  /** 输入框内的前缀，例如货币符号 */
  prefix?: Content
  /** 在输入框中按回车时触发 */
  onPressEnter?: (event: Recordable) => void
  /** 绑定输入值时使用的修饰符 */
  valueModifiers?: Record<string, boolean>
}

/** 单行文本输入及其派生组件共用的参数 */
interface InputProps extends InputBase, ValueProps<Key>, Pick<ControlEvents, "onKeydown" | "onKeyup"> {
  /** 输入框样式类名的前缀 */
  inputPrefixCls?: string
  /** 是否隐藏输入框 */
  hidden?: boolean
  /** 输入框内的后缀，例如计量单位 */
  suffix?: Content
  /** 浏览器自动填充提示，例如 off 或 username */
  autocomplete?: string
  /** 是否显示清空按钮 */
  allowClear?: boolean
  /** 是否延迟更新绑定值 */
  lazy?: boolean
  /** 是否显示加载状态 */
  loading?: boolean
  /** 限制输入的最大字符数 */
  maxlength?: number
  /** 输入长度上限，对应原生 maxlength */
  maxLength?: number
  /** 原生输入框的可见字符宽度 */
  htmlSize?: number
  /** 是否显示字数统计，也可以指定统计文字的格式化函数 */
  showCount?: boolean | {
    /** 根据当前字数和长度上限生成统计文字 */
    formatter: (info: {
      /** 当前已输入的字符数 */
      count: number;
      /** 限制输入的最大字符数 */
      maxlength?: number
    }) => Content
  }
  /** 每次输入时触发，可从事件目标读取文本 */
  onInput?: (event: {
    /** 触发事件的控件 */
    target: {
      /** 触发事件时的控件值 */
      value: string
    }
  }) => void
  /** 输入内容变化时触发，可从事件目标读取文本 */
  onChange?: (event: {
    /** 触发事件的控件 */
    target: {
      /** 触发事件时的控件值 */
      value: string
    }
  }) => void
}

/** 数字输入框的数值范围、精度和格式化设置 */
interface InputNumberProps extends InputBase, ValueProps<Key> {
  /** 高精度模式，使用字符串传递数值 */
  stringMode?: boolean
  /** 允许输入的最小值 */
  min?: number | string
  /** 允许输入的最大值 */
  max?: number | string
  /** 每次递增或递减的步长 */
  step?: number | string
  /** 保留的小数位数，例如 2 表示保留两位小数 */
  precision?: number
  /** 小数分隔符 */
  decimalSeparator?: string
  /** 是否显示递增和递减按钮 */
  controls?: boolean
  /** 是否允许使用方向键增减数值 */
  keyboard?: boolean
  /** 使用 Tab 键移动焦点时的顺序 */
  tabindex?: number
  /** 把格式化后的显示文字解析为数值或数字字符串 */
  parser?: (displayValue: string) => string | number
  /** 将输入值格式化为显示文字，可与 parser 搭配使用 */
  formatter?: (value: string | number, info: {
    /** 用户是否正在输入，输入过程中可保留原始文本 */
    userTyping: boolean;
    /** 格式化前的输入文字 */
    input: string
  }) => string
  /** 输入时接收尚未解析的文字 */
  onInput?: (text: string) => void
  /** 数值改变时触发，清空时可能收到 null */
  onChange?: (value: number | string | null) => void
  /** 使用增减按钮或方向键调整数值时触发 */
  onStep?: (value: number | string, info: {
    /** 本次调整的步长 */
    offset: number | string;
    /** 调整方向，up 表示增加，down 表示减少 */
    type: "up" | "down"
  }) => void
}

/** 是否随输入内容调整高度，也可指定可见行数范围 */
type AutoSize = boolean | {
  /** 自动调整高度时最少显示的行数 */
  minRows?: number;
  /** 自动调整高度时最多显示的行数 */
  maxRows?: number
}
/** 密码输入框的可见性控制 */
interface PasswordProps extends InputProps {
  /** 是否显示切换密码可见性的按钮 */
  visibilityToggle?: boolean
  /** 触发密码显示的操作，支持点击或悬停 */
  action?: "click" | "hover"
  /** 根据密码是否可见返回切换图标 */
  iconRender?: (visible: boolean) => Content
}

/** 带有下拉面板的控件共用的弹层参数 */
interface PopupProps extends ControlEvents {
  /** 弹出和收起面板时的过渡动画名 */
  transitionName?: string
  /** 文本与布局方向，ltr 从左到右，rtl 从右到左 */
  direction?: "ltr" | "rtl"
  /** 使用 Tab 键移动焦点时的顺序 */
  tabindex?: number
  /** 控件尺寸 */
  size?: Size
  /** 是否显示边框 */
  bordered?: boolean
  /** 组件挂载后是否自动获得焦点 */
  autofocus?: boolean
  /** 是否显示清空按钮 */
  allowClear?: boolean
  /** 直接控制面板是否展开 */
  open?: boolean
  /** 初次显示时是否展开面板 */
  defaultOpen?: boolean
  /** 附加到下拉面板的样式类名 */
  dropdownClassName?: string
  /** 下拉面板与触发控件的对齐和偏移配置 */
  dropdownAlign?: object
  /** 根据触发元素选择弹层挂载的父元素 */
  getPopupContainer?: (trigger: Recordable) => object
}

/** 下拉框、树形选择和级联选择的公共选项 */
interface SelectBase extends PopupProps {
  /** 选中项显示或移除时使用的过渡动画名 */
  choiceTransitionName?: string
  /** 下拉框展开和关闭的动画名 */
  animation?: string
  /** 触发展开下拉框的操作 */
  showAction?: readonly ("click" | "focus")[]
  /** 插入下拉框的子节点 */
  children?: readonly Content[]
  /** 搜索输入值，推荐使用 searchValue */
  inputValue?: string
  /** 自定义下拉菜单内容 */
  dropdownRender?: (options: Recordable) => Content
  /** 自定义多选标签的内容 */
  tagRender?: (props: {
    /** 已选项的显示文字 */
    label: Content
    /** 已选项的值 */
    value: Key
    /** 当前选项是否禁用 */
    disabled: boolean
    /** 是否可以移除标签 */
    closable: boolean
    /** 移除当前标签 */
    onClose: (event?: Recordable) => void
    /** 当前选项的完整数据 */
    option: SelectOption
  }) => Content
  /** 自定义已选内容的显示方式 */
  optionLabelRender?: (option: Recordable) => Content
  /** 在搜索输入框里按下按键时触发 */
  onInputKeyDown?: EventHandler
  /** 滚动下拉列表时触发 */
  onPopupScroll?: EventHandler
  /** 没有输入或选择内容时显示的提示文字 */
  placeholder?: string
  /** 是否显示加载状态 */
  loading?: boolean
  /** 是否显示下拉箭头 */
  showArrow?: boolean
  /** 是否允许在选择器中搜索 */
  showSearch?: boolean
  /** 搜索框中的当前文字 */
  searchValue?: string
  /** 多选后是否自动清空搜索文字 */
  autoClearSearchValue?: boolean
  /** 最多显示的标签数，responsive 会根据可用宽度折叠 */
  maxTagCount?: number | "responsive"
  /** 单个已选标签最多展示的字符数 */
  maxTagTextLength?: number
  /** 折叠多余标签后显示的内容，函数可读取被折叠的选项 */
  maxTagPlaceholder?: Content | ((omittedValues: unknown[]) => Content)
  /** 找不到匹配选项时显示的内容 */
  notFoundContent?: Content
  /** 控件末尾的图标 */
  suffixIcon?: Content
  /** 清空按钮的图标 */
  clearIcon?: Content
  /** 移除已选标签的图标 */
  removeIcon?: Content
  /** 是否使用虚拟滚动渲染长列表 */
  virtual?: boolean
  /** 下拉列表的可见高度，单位为像素 */
  listHeight?: number
  /** 虚拟滚动时单行选项的高度 */
  listItemHeight?: number
  /** 是否让下拉面板与控件同宽，也可指定宽度 */
  dropdownMatchSelectWidth?: boolean | number
  /** 下拉面板的内联样式 */
  dropdownStyle?: object
  /** 下拉面板的弹出方向和对齐位置 */
  placement?: "topLeft" | "topRight" | "bottomLeft" | "bottomRight"
  /** 搜索文字变化时触发 */
  onSearch?: (value: string) => void
  /** 点击清空按钮时触发 */
  onClear?: () => void
  /** 下拉面板展开或收起时触发 */
  onDropdownVisibleChange?: (open: boolean) => void
}

/** 使用 fieldNames 时选项可带有自定义字段。 */
export interface SelectOption extends Recordable {
  /** 分组包含的候选项 */
  children?: readonly SelectOption[]
  /** 用户看到的选项文字或可渲染内容 */
  label?: Content
  /** 选中此项时使用的值 */
  value?: Key | null
  /** 是否禁用此项 */
  disabled?: boolean
  /** 悬停时显示的标题 */
  title?: string
  /** 分组下的子选项列表 */
  options?: readonly SelectOption[]
}

/** 同时携带选项值和显示文字的选中项 */
type LabeledValue = {
  /** 唯一标识 */
  key?: Key;
  /** 选项实际保存的值 */
  value: Key;
  /** 用户看到的选项文字或可渲染内容 */
  label?: Content
}
/** 下拉框单选或多选的值，开启 labelInValue 后包含选项文字 */
type SelectValue = Key | LabeledValue | readonly Key[] | readonly LabeledValue[]

/** 下拉选择器的选项、搜索和多选设置 */
interface SelectProps extends SelectBase, ValueProps<SelectValue> {
  /** 选项旁边显示的图标 */
  itemIcon?: Content
  /** 标记已选中选项的图标 */
  menuItemSelectedIcon?: Content
  /** multiple 可选择多项，tags 还允许输入新标签，省略时为单选 */
  mode?: "multiple" | "tags"
  /** 可供用户选择的选项列表 */
  options?: readonly SelectOption[]
  /** 将自定义数据字段映射为组件识别的字段名 */
  fieldNames?: {
    /** 显示文字对应的字段名 */
    label?: string;
    /** 选项值对应的字段名 */
    value?: string;
    /** 分组选项数组对应的字段名 */
    options?: string
  }
  /** 是否在选中值中同时返回选项文字 */
  labelInValue?: boolean
  /** 指定搜索匹配的选项属性，例如 label */
  optionFilterProp?: string
  /** 指定回显在选择框中的选项属性 */
  optionLabelProp?: string
  /** 是否默认高亮第一条匹配的选项 */
  defaultActiveFirstOption?: boolean
  /** 多选或标签模式下用于拆分输入的分隔符列表 */
  tokenSeparators?: readonly string[]
  /** 是否在本地筛选选项，也可传入自定义匹配函数 */
  filterOption?: boolean | ((input: string, option: SelectOption) => boolean)
  /** 对筛选后的选项排序，返回值含义与数组的 sort 方法相同 */
  filterSort?: (a: SelectOption, b: SelectOption) => number
  /** 选择变化时接收新值和对应的选项 */
  onChange?: (value: SelectValue, option: SelectOption | SelectOption[]) => void
  /** 选中一项时接收该值和选项 */
  onSelect?: (value: Key | LabeledValue, option: SelectOption) => void
  /** 取消选择某一项时触发 */
  onDeselect?: (value: Key | LabeledValue, option: SelectOption) => void
}

/** 树控件和树形选择器中的节点 */
export interface TreeNode extends Recordable {
  /** 树节点的唯一标识，供展开、选中和勾选状态使用 */
  key?: Key
  /** 树形选择器中选中此节点时的值 */
  value?: Key
  /** 用户看到的选项文字或可渲染内容 */
  label?: Content
  /** 节点上显示的标题 */
  title?: Content
  /** 下一级的子节点列表 */
  children?: readonly TreeNode[]
  /** 是否为叶节点。异步加载时用于判断是否还有下级。 */
  isLeaf?: boolean
  /** 是否为节点显示复选框 */
  checkable?: boolean
  /** 是否禁用此项 */
  disabled?: boolean
  /** 是否只禁用节点的复选框 */
  disableCheckbox?: boolean
  /** 是否允许选中节点 */
  selectable?: boolean
}

/** 树形数据中的字段名映射 */
type TreeFields = {
  /** 节点标题所在的字段名 */
  title?: string;
  /** 回显文字所在的字段名 */
  label?: string;
  /** 节点唯一标识所在的字段名 */
  key?: string;
  /** 节点值所在的字段名 */
  value?: string;
  /** 子节点数组所在的字段名 */
  children?: string
}
/** 多选时显示所有已选节点、仅父节点或仅子节点 */
type CheckedStrategy = "SHOW_ALL" | "SHOW_PARENT" | "SHOW_CHILD"
/** 树控件和树形选择器的节点数据及加载设置 */
interface TreeBase {
  /** 树形节点列表，子节点放在 children 中 */
  treeData?: readonly TreeNode[]
  /** 将自定义数据字段映射为组件识别的字段名 */
  fieldNames?: TreeFields
  /** 旧版树字段映射配置，可使用 fieldNames */
  replaceFields?: TreeFields
  /** 是否允许同时选择多个值 */
  multiple?: boolean
  /** 展开未加载的节点时异步读取子节点 */
  loadData?: (node: TreeNode) => Promise<unknown>
  /** 展开和收起节点的切换图标 */
  switcherIcon?: Content
}

/** 在下拉面板中按树形层级选择节点的参数 */
interface TreeSelectProps extends SelectBase, TreeBase, ValueProps<SelectValue> {
  /** 多选时用于拆分输入的分隔符 */
  tokenSeparators?: readonly string[]
  /** 下拉面板对齐参数 */
  dropdownPopupAlign?: object
  /** 提供原始输入控件 */
  getRawInputElement?: () => VNodeLike
  /** 选中节点时接收节点的值及属性 */
  onSelect?: (value: Key | LabeledValue, node: TreeNode) => void
  /** 取消节点选择时触发 */
  onDeselect?: (value: Key | LabeledValue, node: TreeNode) => void
  /** 异步加载完成时接收已加载的节点标识 */
  onTreeLoad?: (keys: Key[]) => void
  /** 展开节点的双向绑定发生变化时触发 */
  "onUpdate:treeExpandedKeys"?: (keys: Key[]) => void
  /** 搜索文字的双向绑定发生变化时触发 */
  "onUpdate:searchValue"?: (value: string) => void
  /** 是否使用复选框选择树节点 */
  treeCheckable?: boolean
  /** 是否让父子节点独立勾选 */
  treeCheckStrictly?: boolean
  /** 初次显示时是否展开全部节点 */
  treeDefaultExpandAll?: boolean
  /** 初次展开的节点标识列表 */
  treeDefaultExpandedKeys?: readonly Key[]
  /** 当前展开的节点标识列表 */
  treeExpandedKeys?: readonly Key[]
  /** 已完成异步加载的节点标识列表 */
  treeLoadedKeys?: readonly Key[]
  /** 是否将扁平列表按父子标识组装成树，也可自定义标识字段 */
  treeDataSimpleMode?: boolean | {
    /** 存放节点标识的字段名 */
    id?: string;
    /** 存放父节点标识的字段名 */
    pId?: string;
    /** 根节点使用的父级标识值 */
    rootPId?: Key | null
  }
  /** 是否显示树节点图标 */
  treeIcon?: boolean
  /** 是否显示层级连接线，也可单独控制叶节点图标 */
  treeLine?: boolean | {
    /** 是否显示叶节点图标 */
    showLeafIcon?: boolean
  }
  /** 搜索树节点时匹配的属性名 */
  treeNodeFilterProp?: string
  /** 选中节点后用于回显的属性名 */
  treeNodeLabelProp?: string
  /** 父子节点同时选中时的显示策略 */
  showCheckedStrategy?: CheckedStrategy
  /** 是否在本地过滤树节点，也可指定节点匹配函数 */
  filterTreeNode?: boolean | ((input: string, node: TreeNode) => boolean)
  /** 是否在选中值中同时返回选项文字 */
  labelInValue?: boolean
  /** 展开或收起节点时接收最新的展开标识列表 */
  onTreeExpand?: (keys: Key[]) => void
  /** 选择变化时接收值、显示文字及附加信息 */
  onChange?: (value: SelectValue, labels: Content[], extra: Recordable) => void
}

/** 勾选标识列表，也可分别提供全选和半选标识 */
type CheckedKeys = readonly Key[] | {
  /** 完全勾选的节点标识 */
  checked: readonly Key[];
  /** 部分子节点被勾选的父节点标识 */
  halfChecked: readonly Key[]
}
/** 树控件的展开、勾选、选中和异步加载参数 */
export interface TreeProps extends TreeBase, FocusEvents {
  /** 自定义节点图标 */
  icon?: Content | ((node: TreeNode) => Content)
  /** 是否允许整棵树获得焦点 */
  focusable?: boolean
  /** 当前键盘焦点所在的节点标识 */
  activeKey?: Key
  /** 使用 Tab 键移动焦点时的顺序 */
  tabindex?: number
  /** 节点的布局方向 */
  direction?: "ltr" | "rtl"
  /** 虚拟滚动时的单行高度 */
  itemHeight?: number
  /** 树节点的动画设置 */
  motion?: object
  /** 展开节点时使用的动画设置 */
  openAnimation?: object
  /** 根据拖动节点和目标位置判断是否允许放置 */
  allowDrop?: (info: Recordable) => boolean
  /** 自定义拖动时的目标位置指示器 */
  dropIndicatorRender?: (info: Recordable) => Content
  /** 键盘焦点切换到其他节点时触发 */
  onActiveChange?: (key: Key | null) => void
  /** 按下按键时触发 */
  onKeydown?: EventHandler
  /** 打开上下文菜单时触发 */
  onContextmenu?: EventHandler
  /** 单击树节点时触发 */
  onClick?: (event: Recordable, node: TreeNode) => void
  /** 双击树节点时触发 */
  onDblclick?: (event: Recordable, node: TreeNode) => void
  /** 双击树节点的回调 */
  onDoubleclick?: (event: Recordable, node: TreeNode) => void
  /** 鼠标进入节点时触发 */
  onMouseenter?: EventHandler
  /** 鼠标离开节点时触发 */
  onMouseleave?: EventHandler
  /** 右键点击节点时触发 */
  onRightClick?: EventHandler
  /** 滚动节点列表时触发 */
  onScroll?: EventHandler
  /** 完成异步加载后接收已加载节点及事件信息 */
  onLoad?: (keys: Key[], info: Recordable) => void
  /** 开始拖动节点时触发 */
  onDragstart?: EventHandler
  /** 拖入目标节点时触发 */
  onDragenter?: EventHandler
  /** 在目标节点上拖动时触发 */
  onDragover?: EventHandler
  /** 拖离目标节点时触发 */
  onDragleave?: EventHandler
  /** 结束拖动节点时触发 */
  onDragend?: EventHandler
  /** 放置被拖动的节点时触发 */
  onDrop?: EventHandler
  /** 同步已选中的节点标识 */
  "onUpdate:selectedKeys"?: (keys: Key[]) => void
  /** 同步已勾选的节点标识 */
  "onUpdate:checkedKeys"?: (keys: CheckedKeys) => void
  /** 同步已展开的节点标识 */
  "onUpdate:expandedKeys"?: (keys: Key[]) => void
  /** 是否为节点显示复选框 */
  checkable?: boolean
  /** 是否解除父子节点之间的勾选联动 */
  checkStrictly?: boolean
  /** 当前勾选的节点标识 */
  checkedKeys?: CheckedKeys
  /** 初始勾选的节点标识 */
  defaultCheckedKeys?: CheckedKeys
  /** 当前选中的节点标识列表 */
  selectedKeys?: readonly Key[]
  /** 初始选中的节点标识列表 */
  defaultSelectedKeys?: readonly Key[]
  /** 当前展开的节点标识列表 */
  expandedKeys?: readonly Key[]
  /** 初始展开的节点标识列表 */
  defaultExpandedKeys?: readonly Key[]
  /** 已加载子节点的标识列表 */
  loadedKeys?: readonly Key[]
  /** 展开节点时是否同时展开其父节点 */
  autoExpandParent?: boolean
  /** 初次加载时是否展开所有节点 */
  defaultExpandAll?: boolean
  /** 初次加载时是否自动展开父节点 */
  defaultExpandParent?: boolean
  /** 是否显示节点图标 */
  showIcon?: boolean
  /** 是否显示层级连接线，可单独控制叶节点图标 */
  showLine?: boolean | {
    /** 是否显示叶节点图标 */
    showLeafIcon?: boolean
  }
  /** 是否让节点占满当前行 */
  blockNode?: boolean
  /** 是否允许选中节点 */
  selectable?: boolean
  /** 是否允许拖动节点，也可按节点判断 */
  draggable?: boolean | ((node: TreeNode) => boolean)
  /** 虚拟滚动区域的高度，单位为像素 */
  height?: number
  /** 是否使用虚拟滚动渲染长列表 */
  virtual?: boolean
  /** 返回 true 时高亮当前树节点 */
  filterTreeNode?: (node: TreeNode) => boolean
  /** 节点勾选状态变化时触发 */
  onCheck?: (keys: CheckedKeys, info: Recordable) => void
  /** 选中节点时接收已选标识和事件信息 */
  onSelect?: (keys: Key[], info: Recordable) => void
  /** 展开或收起节点时触发 */
  onExpand?: (keys: Key[], info: Recordable) => void
}

/** 级联选择器中单个层级的选项 */
export interface CascaderOption extends Recordable {
  /** 选中该层时加入路径的值 */
  value?: Key
  /** 用户看到的选项文字或可渲染内容 */
  label?: Content
  /** 下一级的子节点列表 */
  children?: readonly CascaderOption[]
  /** 是否为叶节点。异步加载时用于判断是否还有下级。 */
  isLeaf?: boolean
  /** 是否显示加载状态 */
  loading?: boolean
  /** 是否禁用此项 */
  disabled?: boolean
}
/** 从根节点到所选节点的值列表 */
type Path = readonly Key[]
/** 级联选择器的路径、搜索和加载设置 */
interface CascaderProps extends Omit<SelectBase, "showSearch">, ValueProps<Path | readonly Path[]> {
  /** 弹层的样式类名 */
  popupClassName?: string
  /** 弹层的内联样式 */
  popupStyle?: object
  /** 手动控制弹层是否可见 */
  popupVisible?: boolean
  /** 弹层相对于输入框的位置 */
  popupPlacement?: SelectBase["placement"]
  /** 弹层可见性发生变化时触发 */
  onPopupVisibleChange?: (visible: boolean) => void
  /** 提供自定义输入控件 */
  getInputElement?: () => VNodeLike
  /** 提供原始输入控件 */
  getRawInputElement?: () => VNodeLike
  /** 输入框图标 */
  inputIcon?: Content
  /** 可展开下一级时显示的图标 */
  expandIcon?: Content
  /** 异步加载下一级时显示的图标 */
  loadingIcon?: Content
  /** 下拉菜单样式类名的前缀 */
  dropdownPrefixCls?: string
  /** 每一级菜单列的内联样式 */
  dropdownMenuColumnStyle?: object
  /** 可供用户选择的选项列表 */
  options?: readonly CascaderOption[]
  /** 将自定义数据字段映射为组件识别的字段名 */
  fieldNames?: {
    /** 显示文字对应的字段名 */
    label?: string;
    /** 选项值对应的字段名 */
    value?: string;
    /** 子选项数组对应的字段名 */
    children?: string
  }
  /** 是否允许同时选择多个值 */
  multiple?: boolean
  /** 是否允许选择中间层级，无需选到叶节点 */
  changeOnSelect?: boolean
  /** 展开下一级的方式，可用点击或悬停 */
  expandTrigger?: "click" | "hover"
  /** 父子节点同时选中时的显示策略 */
  showCheckedStrategy?: CheckedStrategy
  /** 是否启用搜索，也可配置路径匹配和排序规则 */
  showSearch?: boolean | {
    /** 根据输入文字和完整选项路径判断是否匹配 */
    filter?: (input: string, path: CascaderOption[]) => boolean
    /** 限制搜索结果数量，false 表示不限制 */
    limit?: number | false
    /** 搜索结果是否与输入框同宽 */
    matchInputWidth?: boolean
    /** 根据输入文字对两条候选路径排序 */
    sort?: (a: CascaderOption[], b: CascaderOption[], input: string) => number
  }
  /** 根据各级显示文字和已选项生成回显内容 */
  displayRender?: (info: {
    /** 从根到当前选项的显示文字 */
    labels: string[];
    /** 从根到当前选项的完整记录 */
    selectedOptions: CascaderOption[]
  }) => Content
  /** 展开选项时根据已选路径加载下一级 */
  loadData?: (options: CascaderOption[]) => void
  /** 选择变化后接收选中的值路径及其对应选项 */
  onChange?: (value: Path | readonly Path[], options: CascaderOption[] | CascaderOption[][]) => void
}

/** 单选框和复选框状态变化时的事件 */
interface CheckEvent {
  /** 触发事件的控件 */
  target: {
    /** 是否已勾选 */
    checked: boolean;
    /** 触发事件时的控件值 */
    value: Choice
  }
  /** 阻止事件继续冒泡 */
  stopPropagation(): void
  /** 阻止事件的默认行为 */
  preventDefault(): void
}
/** 单选或多选的选项，可用简单值或包含显示文字的对象 */
type ChoiceOption = Key | {
  /** 用户看到的选项文字或可渲染内容 */
  label?: Content;
  /** 选中此项时提交的值 */
  value: Choice;
  /** 是否禁用此项 */
  disabled?: boolean;
  /** 是否显示半选状态 */
  indeterminate?: boolean
}
/** 单选组的备选项和按钮样式 */
interface RadioGroupProps extends ValueProps<Choice> {
  /** 控件在原生表单中的名称 */
  name?: string
  /** 控件尺寸 */
  size?: Size
  /** 可供用户选择的选项列表 */
  options?: readonly ChoiceOption[]
  /** 单选按钮采用描边样式或实色样式 */
  buttonStyle?: "outline" | "solid"
  /** 使用普通单选框或按钮展示选项 */
  optionType?: "default" | "button"
  /** 选中项变化时触发，可从事件目标读取选项值 */
  onChange?: (event: CheckEvent) => void
}

/** 开关状态、开关两侧的文字及对应的字段值 */
interface SwitchProps extends FocusEvents {
  /** 使用 Tab 键移动焦点时的顺序 */
  tabindex?: number | string
  /** 点击开关时接收当前值和点击事件 */
  onClick?: (checked: Choice, event: Recordable) => void
  /** 在开关上按下按键时触发 */
  onKeydown?: EventHandler
  /** 在开关上松开鼠标按键时触发 */
  onMouseup?: EventHandler
  /** 控件尺寸 */
  size?: "small" | "default"
  /** 是否显示加载状态 */
  loading?: boolean
  /** 组件挂载后是否自动获得焦点 */
  autofocus?: boolean
  /** 开关当前绑定的值 */
  checked?: Choice
  /** 开启时使用的值，默认为 true */
  checkedValue?: Choice
  /** 关闭时使用的值，默认为 false */
  unCheckedValue?: Choice
  /** 开启时显示的内容 */
  checkedChildren?: Content
  /** 关闭时显示的内容 */
  unCheckedChildren?: Content
  /** 切换时接收新值和触发事件 */
  onChange?: (checked: Choice, event: Recordable) => void
  /** 双向绑定的勾选状态变化时触发 */
  "onUpdate:checked"?: (checked: Choice) => void
}

/** 日期或时间面板当前展示的粒度 */
type PickerMode = "time" | "date" | "week" | "month" | "quarter" | "year" | "decade"
/** 日期库对象或按 valueFormat 格式化的字符串 */
type DateValue = string | Recordable
/** 按开始时间和结束时间排列的值，空端点为 null */
type DateRange = readonly [DateValue | null, DateValue | null]
/** 指定不可选的时、分、秒 */
interface DisabledTimes {
  /** 返回禁止选择的小时列表 */
  disabledHours?: () => number[]
  /** 根据已选小时返回禁止选择的分钟列表 */
  disabledMinutes?: (hour: number) => number[]
  /** 根据已选时、分返回禁止选择的秒数列表 */
  disabledSeconds?: (hour: number, minute: number) => number[]
}
/** 时间面板的显示格式和各列步长 */
interface TimeOptions extends DisabledTimes {
  /** 控件显示的日期或时间格式 */
  format?: string
  /** 是否使用十二小时制 */
  use12Hours?: boolean
  /** 是否显示此刻快捷操作 */
  showNow?: boolean
  /** 是否显示小时列 */
  showHour?: boolean
  /** 是否显示分钟列 */
  showMinute?: boolean
  /** 是否显示秒列 */
  showSecond?: boolean
  /** 小时选项的间隔 */
  hourStep?: number
  /** 分钟选项的间隔 */
  minuteStep?: number
  /** 秒选项的间隔 */
  secondStep?: number
  /** 是否隐藏不可选的时间项 */
  hideDisabledOptions?: boolean
  /** 控件没有绑定值时使用的初始值 */
  defaultValue?: DateValue | DateRange
}
/** 日期、范围和时间选择器共用的格式与弹层设置 */
interface PickerBase extends PopupProps, DisabledTimes {
  /** 控件的无障碍角色 */
  role?: string
  /** 日期输入框在表单中的名称 */
  name?: string
  /** 浏览器的自动填充设置 */
  autocomplete?: string
  /** 自定义面板的外层内容 */
  panelRender?: (panel: VNodeLike) => Content
  /** 同步面板的展开状态 */
  "onUpdate:open"?: (open: boolean) => void
  /** 在选择框上打开上下文菜单时触发 */
  onContextmenu?: EventHandler
  /** 清空日期的图标 */
  clearIcon?: Content
  /** 切换到上一页的图标 */
  prevIcon?: Content
  /** 切换到下一页的图标 */
  nextIcon?: Content
  /** 向前跨年或跨多页的图标 */
  superPrevIcon?: Content
  /** 向后跨年或跨多页的图标 */
  superNextIcon?: Content
  /** 选择日期、周、月、季度、年或时间 */
  picker?: Exclude<PickerMode, "decade">
  /** 控件显示的日期或时间格式 */
  format?: string | readonly string[] | ((date: Recordable) => string)
  /** 绑定值的字符串格式。format 仅控制界面显示。 */
  valueFormat?: string
  /** 是否同时选择时间，也可单独配置时间面板 */
  showTime?: boolean | TimeOptions
  /** 是否显示今天快捷操作 */
  showToday?: boolean
  /** 是否显示此刻快捷操作 */
  showNow?: boolean
  /** 是否禁止手动输入，保留面板选择 */
  inputReadOnly?: boolean
  /** 日期面板使用的本地化文字和格式 */
  locale?: object
  /** 日期或时间弹层的内联样式 */
  popupStyle?: object
  /** 控件末尾的图标 */
  suffixIcon?: Content
  /** 判断某一天是否不可选，返回 true 时禁用 */
  disabledDate?: (date: Recordable) => boolean
  /** 面板展开或关闭时触发 */
  onOpenChange?: (open: boolean) => void
}
/** 日期单元格中可读取的当前日期和今天的日期 */
interface DateCell {
  /** 当前渲染的日期 */
  current: Recordable
  /** 今天的日期 */
  today: Recordable
}
/** 在日历面板上更改的范围端点 */
interface RangeInfo {
  /** start 为开始日期，end 为结束日期 */
  range: "start" | "end"
}
/** 自定义月份单元格的内容 */
type MonthRender = (cell: {
  /** 当前单元格对应的月份 */
  current: Recordable
  /** 日期面板的本地化配置 */
  locale: object
}) => Content

/** 单个日期的选择、禁用和确认设置 */
interface DatePickerProps extends PickerBase, ValueProps<DateValue | null> {
  /** 根据日期渲染日历单元格 */
  dateRender?: (cell: DateCell) => Content
  /** 自定义面板底部的附加内容 */
  renderExtraFooter?: (mode: PickerMode) => Content
  /** 自定义整个月份单元格 */
  monthCellRender?: MonthRender
  /** 自定义月份单元格中的内容 */
  monthCellContentRender?: MonthRender
  /** 日期面板模式改变时触发 */
  onPanelChange?: (value: DateValue | null, mode: PickerMode) => void
  /** 当前面板模式，例如月份或年份面板 */
  mode?: PickerMode
  /** 没有输入或选择内容时显示的提示文字 */
  placeholder?: string
  /** 没有选中值时面板初次定位的日期 */
  defaultPickerValue?: DateValue
  /** 根据日期返回不可选的时、分、秒 */
  disabledTime?: (date: Recordable) => DisabledTimes
  /** 日期改变时接收当前值和格式化文字 */
  onChange?: (date: DateValue | null, text: string) => void
  /** 点击确定时接收选中的日期 */
  onOk?: (date: DateValue) => void
}
/** 开始和结束时间的选择及快捷范围设置 */
interface RangePickerProps extends PickerBase, ValueProps<DateRange | null> {
  /** 根据日期及当前编辑的起止位置渲染日历单元格 */
  dateRender?: (cell: DateCell & {
    /** 当前正在编辑的范围端点 */
    info: RangeInfo
  }) => Content
  /** 自定义范围面板底部的附加内容 */
  renderExtraFooter?: () => Content
  /** 用户正在选择起止日期时触发，即使尚未选完两端也会调用 */
  onCalendarChange?: (values: DateRange | null, text: [string, string], info: RangeInfo) => void
  /** 起止日期的面板模式改变时触发 */
  onPanelChange?: (values: DateRange | null, modes: [PickerMode, PickerMode]) => void
  /** 分别设置开始端和结束端的面板模式 */
  mode?: readonly [PickerMode, PickerMode]
  /** 开始和结束输入框各自的占位文字 */
  placeholder?: readonly [string, string]
  /** 没有选中值时面板初次定位的日期 */
  defaultPickerValue?: DateRange
  /** 分别指定是否允许开始端和结束端为空 */
  allowEmpty?: readonly [boolean, boolean]
  /** 两个输入框之间的分隔文字 */
  separator?: string
  /** 快捷范围名称与日期对的映射，也可用函数实时计算范围 */
  ranges?: Record<string, DateRange | (() => DateRange)>
  /** 根据日期和起止位置返回不可选的时间 */
  disabledTime?: (date: Recordable, type: "start" | "end") => DisabledTimes
  /** 范围变化后接收起止值和对应的格式化文字 */
  onChange?: (dates: DateRange | null, text: [string, string]) => void
  /** 确认选择后接收开始和结束日期 */
  onOk?: (dates: DateRange) => void
}

/** 单滑块的数值或双滑块的起止值 */
type SliderValue = number | readonly [number, number]
/** 滑块的数值范围、刻度和提示设置 */
interface SliderProps extends ValueProps<SliderValue>, FocusEvents {
  /** 数值提示框的样式类名前缀 */
  tooltipPrefixCls?: string
  /** 指定数值提示框挂载的父元素 */
  getTooltipPopupContainer?: (trigger: Recordable) => object
  /** 允许输入的最小值 */
  min?: number
  /** 允许输入的最大值 */
  max?: number
  /** 每次拖动的最小步长。设为 null 时仅允许选择标记值。 */
  step?: number | null
  /** 是否启用双滑块选择区间，也可配置整段拖动 */
  range?: boolean | {
    /** 是否允许拖动已选区间整体移动 */
    draggableTrack?: boolean
  }
  /** 数值刻度与显示标签的映射 */
  marks?: Record<number, Content | {
    /** 当前刻度标签的样式 */
    style?: object;
    /** 当前刻度的提示文字 */
    label: Content
  }>
  /** 是否只能拖到刻度点 */
  dots?: boolean
  /** 是否高亮已选择的区间 */
  included?: boolean
  /** 是否反转数值增长方向 */
  reverse?: boolean
  /** 是否纵向显示滑块 */
  vertical?: boolean
  /** 组件挂载后是否自动获得焦点 */
  autofocus?: boolean
  /** 格式化滑块的数值提示，设为 null 可隐藏提示 */
  tipFormatter?: ((value: number) => Content) | null
  /** 手动控制数值提示的显示状态 */
  tooltipVisible?: boolean
  /** 数值提示相对于滑块的位置 */
  tooltipPlacement?: Placement
  /** 滑块手柄的样式 */
  handleStyle?: object
  /** 已选轨道的样式 */
  trackStyle?: object
  /** 拖动时接收当前数值或数值区间 */
  onChange?: (value: SliderValue) => void
  /** 拖动结束时接收最终数值或区间 */
  onAfterChange?: (value: SliderValue) => void
}

/** 锅巴表单直接注册的 Ant Design Vue 组件及其参数 */
export interface AntComponentProps {
  /** 单行文本输入框 */
  Input: InputProps
  /** 将多个输入控件组合在同一行 */
  InputGroup: FocusEvents & Pick<ControlEvents, "onMouseenter" | "onMouseleave"> & {
    /** 控件尺寸 */
    size?: Size;
    /** 是否紧凑排列组内控件 */
    compact?: boolean
  }
  /** 可切换明文显示的密码输入框 */
  InputPassword: PasswordProps
  /** 带搜索操作的输入框 */
  InputSearch: InputProps & {
    /** 是否显示搜索按钮，也可指定按钮内容 */
    enterButton?: Content
    /** 点击搜索或按回车时接收输入文字 */
    onSearch?: (value: string, event?: Recordable) => void
  }
  /** 支持自动调整高度的多行文本框 */
  InputTextArea: InputProps & {
    /** 输入法开始组合文字时触发 */
    onCompositionstart?: EventHandler
    /** 输入法完成文字输入时触发 */
    onCompositionend?: EventHandler
    /** 默认可见行数 */
    rows?: number
    /** 是否自动适应内容高度，也可配置最少和最多行数 */
    autoSize?: AutoSize
    /** 兼容旧写法，新配置可使用 autoSize */
    autosize?: AutoSize
    /** 文本框大小改变时接收当前宽度和高度 */
    onResize?: (size: {
      /** 调整后的宽度，单位为像素 */
      width: number;
      /** 调整后的高度，单位为像素 */
      height: number
    }) => void
  }
  /** 支持步长、范围和精度控制的数字输入框 */
  InputNumber: InputNumberProps
  /** 从下拉列表中选择一项或多项 */
  Select: SelectProps
  /** 根据用户输入显示候选项的输入框 */
  AutoComplete: Omit<SelectProps, "mode"> & {
    /** 候选列表的菜单样式 */
    dropdownMenuStyle?: object
    /** 自动补全的候选数据，也可通过 options 配置 */
    dataSource?: readonly (string | {
      /** 选中后写入输入框的值 */
      value: string;
      /** 候选项的显示文字 */
      text: string
    })[]
    /** 使用键盘选择时是否将高亮项填入输入框 */
    backfill?: boolean
  }
  /** 在下拉框内按树形层级选择节点 */
  TreeSelect: TreeSelectProps
  /** 逐级展开并选择一条或多条路径 */
  Cascader: CascaderProps
  /** 一组相互排斥的单选项 */
  RadioGroup: RadioGroupProps
  /** 可独立勾选的复选框 */
  Checkbox: {
    /** 控件在原生表单中的名称 */
    name?: string
    /** 当前控件值，表单会按字段路径自动绑定 */
    value?: Choice
    /** 是否已勾选 */
    checked?: boolean
    /** 初次显示时是否勾选 */
    defaultChecked?: boolean
    /** 是否显示半选状态 */
    indeterminate?: boolean
    /** 组件挂载后是否自动获得焦点 */
    autofocus?: boolean
    /** 是否忽略外层复选框组，单独管理选中状态 */
    skipGroup?: boolean
    /** 勾选变化后触发，可从事件目标读取 checked */
    onChange?: (event: CheckEvent) => void
    /** 双向绑定的勾选状态变化时触发 */
    "onUpdate:checked"?: (checked: boolean) => void
  }
  /** 允许选择多项的复选框组 */
  CheckboxGroup: ValueProps<readonly Choice[]> & {
    /** 控件在原生表单中的名称 */
    name?: string
    /** 可供用户选择的选项列表 */
    options?: readonly ChoiceOption[]
    /** 选择变化时接收所有已选项的值 */
    onChange?: (values: Choice[]) => void
  }
  /** 在两种状态或两个自定义值之间切换 */
  Switch: SwitchProps
  /** 选择日期，也可开启时间面板 */
  DatePicker: DatePickerProps
  /** 按月选择日期 */
  MonthPicker: DatePickerProps
  /** 选择一个起止日期或时间区间 */
  RangePicker: RangePickerProps
  /** 按周选择日期 */
  WeekPicker: DatePickerProps
  /** 选择时、分、秒 */
  TimePicker: DatePickerProps & Omit<TimeOptions, "defaultValue"> & {
    /** 时间选择弹层的样式类名 */
    popupClassName?: string
    /** 时间面板底部的附加内容 */
    addon?: () => Content
  }
  /** 拖动选择数值或数值区间 */
  Slider: SliderProps
  /** 使用星标或自定义图形评分 */
  Rate: ValueProps<number> & FocusEvents & {
    /** 评分图标的排列方向 */
    direction?: "ltr" | "rtl"
    /** 使用 Tab 键移动焦点时的顺序 */
    tabindex?: number | string
    /** 在评分控件上按下按键时触发 */
    onKeydown?: EventHandler
    /** 评分图标总数 */
    count?: number
    /** 是否允许半星评分 */
    allowHalf?: boolean
    /** 是否允许再次点击当前评分来清空 */
    allowClear?: boolean
    /** 各个评分对应的悬停提示文字 */
    tooltips?: readonly string[]
    /** 自定义评分图形 */
    character?: Content
    /** 组件挂载后是否自动获得焦点 */
    autofocus?: boolean
    /** 分数变化时接收最新的评分 */
    onChange?: (value: number) => void
    /** 悬停位置变化时接收对应分数 */
    onHoverChange?: (value: number) => void
  }
  /** 用于区分表单区域的分隔线 */
  Divider: {
    /** 分隔线的方向，可选水平或垂直 */
    type?: "" | "horizontal" | "vertical"
    /** 是否绘制虚线 */
    dashed?: boolean
    /** 分隔线标题的水平位置 */
    orientation?: "left" | "right" | "center"
    /** 标题距离所在一侧边缘的间距 */
    orientationMargin?: string | number
    /** 是否使用普通正文样式显示标题 */
    plain?: boolean
  }
}
