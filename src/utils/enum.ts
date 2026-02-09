export enum AppCode {
	SUCCESS = 'SUCCESS',
	PARAM_ERROR = 'PARAM_ERROR',
	CAPTCHA_ERROR = 'CAPTCHA_ERROR',
	CAPTCHA_EXPIRED = 'CAPTCHA_EXPIRED',
	USER_LOCKED_ERROR = 'USER_LOCKED_ERROR',
	USERNAME_OR_PASSWORD_ERROR = 'USERNAME_OR_PASSWORD_ERROR',
}

export enum Sex {
	MALE = 'MALE',
	FEMALE = 'FEMALE',
}

export enum UserStatus {
	NORMAL = 'NORMAL',
	DISABLE = 'DISABLE',
}

export enum UserType {
	ADMIN = 'ADMIN',
	COMMON = 'COMMON',
}

export enum RoleStatus {
	NORMAL = 'NORMAL',
	DISABLE = 'DISABLE',
}

export enum ImageType {
	PERSON_PRIVATE = 'PERSON_PRIVATE',
	SPACE_PRIVATE = 'SPACE_PRIVATE',
	SPACE_PUBLIC = 'SPACE_PUBLIC',
	MARKET = 'MARKET',
	BASE = 'BASE',
	NONE = 'NONE',
}

export enum ApplicationType {
	PERSON_PRIVATE = 'PERSON_PRIVATE',
	SPACE_PRIVATE = 'SPACE_PRIVATE',
	SPACE_PUBLIC = 'SPACE_PUBLIC',
	MARKET = 'MARKET',
}

export enum ResourceType {
	CPU = 'CPU',
	CPU_GPU = 'CPU_GPU',
	OSS = 'OSS',
}

export enum AnnotationShape {
	RECTANGLE = 'RECTANGLE',
	ELLIPSE = 'ELLIPSE',
	POLYGON = 'POLYGON',
}

export enum BillingPurpose {
	CONSUME = 'CONSUME',
	CHARGING = 'CHARGING',
}

export enum GpuBrand {
	AMD = 'AMD',
	NVIDIA = 'NVIDIA',
	ILUVATAR = 'ILUVATAR',
}
