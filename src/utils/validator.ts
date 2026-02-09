import { useI18n } from '@/hooks/useI18n';
import type { FormItemRule } from 'element-plus';
import type { RuleType, SyncValidateResult } from 'async-validator';

const { t } = useI18n();

export const validator = {
	/**
	 * 文本必填
	 * @param message: 提示信息
	 * @returns
	 */
	textRequired: (message?: string): FormItemRule => {
		return {
			type: 'string' as RuleType,
			required: true,
			message: message || t('validator.isRequired'),
			whitespace: true,
			trigger: 'blur',
			options: {
				first: true,
			},
		};
	},
	/**
	 * 数字必填
	 * @param message
	 * @returns
	 */
	numberRequired: (message?: string): FormItemRule => {
		return {
			type: 'number' as RuleType,
			// 此项为必填项
			required: true,
			message: message || t('validator.isRequired'),
			trigger: 'blur',
			options: {
				first: true,
			},
		};
	},

	/**
     * 仅允许输入小写英文字母
     * @param message 自定义错误消息
     * @returns
     */
	lowercaseLettersOnly: (message?: string): FormItemRule => {
		return {
		type: 'string' as RuleType,
		required: false, // 是否必填？根据你的需求设为 true 或 false
		message: message || t('validator.lowercaseOnly'), // 国际化或默认提示
		trigger: 'blur',
		validator: (rule, value, callback) => {
			const reg = /^[a-z]*$/;
			if (value && !reg.test(value)) {
			callback(new Error(message || t('validator.lowercaseOnly')));
			} else {
			callback();
			}
		},
		options: {
			first: true,
		},
		};
	},
	
	expertCPUnumberRequired: (message?: string): FormItemRule => {
		return {
			type: 'number' as RuleType,
			// 此项为必填项
			required: false,
			message: message || t('validator.expertCPUminmax'),
			trigger: 'blur',
			min: 1,
			max: 32,
			options: {
				first: true,
			},
		};
	},
	memorynumberRequired: (message?: string): FormItemRule => {
		return {
			type: 'number' as RuleType,
			// 此项为必填项
			required: false,
			message: message || t('validator.memoryminmax'),
			trigger: 'blur',
			min: 1,
			max: 64,
			options: {
				first: true,
			},
		};
	},
	/**
	 * 文件必填
	 * @param message
	 * @returns
	 */
	fileRequired: (message?: string): FormItemRule => {
		return {
			type: 'array' as RuleType,
			required: true,
			message: message || t('validator.isRequired'),
			trigger: 'blur',
			options: {
				first: true,
			},
		};
	},
	/**
	 * 城市必填
	 * @param message: 提示信息
	 * @returns
	 */
	cityRequired: (message?: string): FormItemRule => {
		return {
			type: 'array' as RuleType,
			required: true,
			message: message || t('validator.isRequired'),
			trigger: 'blur',
			options: {
				first: true,
			},
		};
	},
	/**
	 * 数组必填
	 * @param message: 提示信息
	 * @returns
	 */
	arrayRequired: (message?: string): FormItemRule => {
		return {
			type: 'array' as RuleType,
			required: true,
			message: message || t('validator.isRequired'),
			trigger: 'blur',
			options: {
				first: true,
			},
		};
	},
	/**
	 * 对象必填
	 * @param message
	 * @returns
	 */
	objectRequired: (message?: string): FormItemRule => {
		return {
			type: 'object' as RuleType,
			required: true,
			message: message || t('validator.isRequired'),
			trigger: 'blur',
			options: {
				first: true,
			},
		};
	},
	/**
	 * 日期必填
	 * @param message
	 * @returns
	 */
	dateRequired: (message?: string): FormItemRule => {
		return {
			type: 'date' as RuleType,
			required: true,
			message: message || t('validator.isRequired'),
			trigger: 'blur',
			options: {
				first: true,
			},
		};
	},
	/**
	 * 文本长度是否在规定范围
	 * @param min: 最小值
	 * @param max: 最大值
	 * @param message: 提示信息
	 * @returns
	 */
	lengthRange: (min?: number, max?: number, message?: string): FormItemRule => {
		if (min && max) {
			if (min === max) {
				return {
					type: 'string' as RuleType,
					len: min,
					message: message || t('validator.requiredLength', { min }),
					trigger: 'blur',
				};
			} else {
				return {
					type: 'string' as RuleType,
					min: min,
					max: max,
					message: message || t('validator.lengthRange', { min, max }),
					trigger: 'blur',
				};
			}
		} else if (min && !max) {
			return {
				type: 'string' as RuleType,
				min: min,
				message: message || t('validator.minimumLength', { min }),
				trigger: 'blur',
			};
		} else if (!min && max) {
			return {
				type: 'string' as RuleType,
				max: max,
				message: message || t('validator.maximumLength', { max }),
				trigger: 'blur',
			};
		} else {
			return {};
		}
	},
	/**
	 * 数字范围
	 * @param min
	 * @param max
	 * @param message
	 * @returns
	 */
	numberRange: (min?: number, max?: number, message?: string): FormItemRule => {
		if (min && max) {
			return {
				type: 'number' as RuleType,
				min: min,
				max: max,
				message: message || t('validator.numberRange', { min, max }),
				trigger: 'blur',
			};
		} else if (min && !max) {
			return {
				type: 'number' as RuleType,
				min: min,
				message: message || t('validator.minimumNumber', { min }),
				trigger: 'blur',
			};
		} else if (!min && max) {
			return {
				type: 'number' as RuleType,
				max: max,
				message: message || t('validator.maximumNumber', { max }),
				trigger: 'blur',
			};
		} else {
			return {};
		}
	},
	/**
	 * 是否为URL
	 * @param message
	 * @returns
	 */
	url: (message?: string): FormItemRule => {
		return {
			type: 'string' as RuleType,
			pattern: /^[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
			message: t('validator.invalidURL'),
			trigger: 'blur',
		};
	},
	/**
	 * 是否为JSON格式
	 * @param message
	 * @returns
	 */
	json: (message?: string): FormItemRule => {
		return {
			type: 'string' as RuleType,
			message: t('validator.invalidJSON'),
			trigger: 'blur',
			validator: (rule: any, value: string, callback: any): SyncValidateResult | void => {
				if (value.trim() === '') {
					callback();
				} else {
					try {
						JSON.parse(value);
						callback();
					} catch (e) {
						callback(new Error());
					}
				}
			},
		};
	},
	/**
	 * 判断是否有特殊字符
	 * @param message
	 * @returns
	 */
	onlyLettersNumbersAndChinese: (message?: string): FormItemRule => {
		return {
			type: 'string' as RuleType,
			pattern: /^[a-zA-Z0-9\u4e00-\u9fa5]+$/,
			message: message || t('validator.noSpecialCharacters'),
			trigger: 'blur',
		};
	},
	/**
	 * 仅包含字母和数字
	 * @param min
	 * @param max
	 * @param message
	 * @returns
	 */
	onlyLettersAndNumbers: (message?: string): FormItemRule => {
		return {
			type: 'string' as RuleType,
			pattern: /^[a-zA-Z0-9]*$/,
			message: message || t('validator.onlyLettersAndNumbers'),
			trigger: 'blur',
		};
	},
	/**
	 * 仅包含小写字母和数字
	 * @param min
	 * @param max
	 * @param message
	 * @returns
	 */
	onlyLowercaseLettersAndNumbers: (message?: string): FormItemRule => {
		return {
			type: 'string' as RuleType,
			pattern: /^[a-z0-9]*$/,
			message: message || t('validator.onlyLowercaseLettersAndNumbers'),
			trigger: 'blur',
		};
	},
	/**
	 * 仅包含大写字母和下划线
	 * @param message
	 * @returns
	 */
	onlyUppercaseLettersAndUnderscores: (message?: string): FormItemRule => {
		return {
			type: 'string' as RuleType,
			pattern: /^[A-Z_]+$/,
			message: message || t('validator.onlyUppercaseLettersAndUnderscores'),
			trigger: 'blur',
		};
	},
	/**
	 * 判断是否为邮箱
	 * @param message
	 * @returns
	 */
	email: (message?: string): FormItemRule => {
		return {
			type: 'email' as RuleType,
			required: true,
			message: message || t('validator.invalidEmail'),
			trigger: 'blur',
		};
	},
	/**
	 * 判断是否为手机号码
	 * @param message
	 * @returns
	 */
	telephone: (message?: string): FormItemRule => {
		return {
			type: 'string' as RuleType,
			pattern: /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/,
			message: message || t('validator.invalidTelephone'),
			trigger: 'blur',
		};
	},
	/**
	 * 判断两个字符串是否一致
	 * @param rule
	 * @param value
	 * @param callback
	 */
	textEqual: (rule: any, value: any, callback: any): SyncValidateResult | void => {
		const text1 = value.text1;
		const text2 = value.text2;
		const message = value.message;

		if (text1 === text2) {
			callback();
		} else {
			callback(new Error(message || t('validator.notEqual')));
		}
	},
	/**
	 * 镜像标签校验
	 * @param max: number
	 * @returns
	 */
	imageTag: (max: number = 80): FormItemRule => {
		return {
			trigger: 'blur',
			validator: (rule: any, value: string[], callback: any): SyncValidateResult | void => {
				value.forEach(item => {
					// if (item.length < max && /^[a-z0-9]*$/.test(item)) {
					if (item.length < max) {
						callback();
					} else {
						callback(new Error(t('validator.imageTag', { size: max })));
						return;
					}
				});
			},
		};
	},
	/**
	 * 应用标签校验
	 * @param max: number
	 * @returns
	 */
	appTag: (max: number = 8): FormItemRule => {
		return {
			trigger: 'blur',
			validator: (rule: any, value: string[], callback: any): SyncValidateResult | void => {
				value.forEach(item => {
					// 只有小写字母和数字
					if (item.length < max && /^[a-z0-9]+$/.test(item)) {
					// 英文 数字 和中文
					// if (item.length < max && /^[a-zA-Z0-9\u4e00-\u9fa5]+$/.test(item)) {
						callback();
					} else {
						callback(new Error(t('validator.appTag', { size: max })));
						return;
					}
				});
			},
		};
	},
	spaceName: (message?: string): FormItemRule => {
		return {
			type: 'string' as RuleType,
			pattern: /^[a-z0-9\-_]*$/,
			message: message || t('validator.spaceName'),
			trigger: 'blur',
		};
	},
	appCPUnumberRequired: (message?: string): FormItemRule => {
		return {
			type: 'number' as RuleType,
			// 此项为必填项
			required: false,
			message: message || t('validator.appCPUminmax'),
			trigger: 'blur',
			min: 1,
			max: 16,
			options: {
				first: true,
			},
		};
	},
};
