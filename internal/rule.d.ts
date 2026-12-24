/**
 * 表示可供前端渲染的虚拟节点，无需单独安装 Vue。
 * @see https://pkg-size.dev/ant-design-vue@3.2.20
 */
export interface VNodeLike {
  [key: string]: any;
}

/** 内置校验器支持的数据类型 */
export declare type RuleType = 'string' | 'number' | 'boolean' | 'method' | 'regexp' | 'integer' | 'float' | 'object' | 'enum' | 'date' | 'url' | 'hex' | 'email';

/** 可作为单个子节点的内容 */
type VNodeChildAtom = VNodeLike | string | number | boolean | null | undefined | void
/** 可渲染内容或多个子节点 */
type VueNode = VNodeChildAtom | VNodeChildAtom[]
/** 所有字段共用的校验条件 */
interface BaseRule {
    /** 是否仅显示警告，允许继续提交 */
    warningOnly?: boolean;
    /** 允许的值列表，配合 enum 类型使用 */
    enum?: any[]; // StoreValue[] 类型
    /** 要求的固定长度或数值 */
    len?: number;
    /** 允许的最大长度或数值 */
    max?: number;
    /** 校验失败时显示的提示 */
    message?: string | VueNode;
    /** 允许的最小长度或数值 */
    min?: number;
    /** 用于匹配字段内容的正则表达式 */
    pattern?: RegExp;
    /** 是否必填 */
    required?: boolean;
    /** 校验前转换字段值的函数 */
    transform?: (value: any) => any; // StoreValue 类型
    /** 要检查的数据类型 */
    type?: RuleType;
    /** 是否拒绝只包含空白字符的字符串 */
    whitespace?: boolean;
    /** 触发校验的一个或多个事件名 */
    validateTrigger?: string | string[];
    /** 触发校验的时机，支持失焦和内容变化 */
    trigger?: 'blur' | 'change' | Array<'change' | 'blur'>;
}

/** 普通字段的内置规则和可选的自定义校验器 */
declare type AggregationRule = BaseRule & Partial<ValidatorRule>;

/** 数组字段的校验规则 */
interface ArrayRule extends Omit<AggregationRule, 'type'> {
    /** 标记当前字段为数组 */
    type: 'array';
    /** 应用于每个数组元素的校验规则 */
    defaultField?: RuleObject;
}
/** 自定义校验函数。可以调用回调报告错误，或通过 Promise 表示校验结果。 */
declare type Validator = (rule: RuleObject, value: any, callback: (error?: string) => void) => Promise<void> | void;
/** 自定义校验器及其提示设置 */
export interface ValidatorRule {
    /** 是否仅显示警告，允许继续提交 */
    warningOnly?: boolean;
    /** 自定义校验失败时显示的提示 */
    message?: string | VueNode;
    /** 校验当前值。使用回调时，成功也要调用一次不带错误的回调。 */
    validator: Validator;
}

/** 普通字段或数组字段的校验定义 */
export declare type RuleObject = AggregationRule | ArrayRule;
