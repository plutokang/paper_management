import { useI18n } from '@/hooks/useI18n';
import {
	RoleStatus,
	Sex,
	UserStatus,
	UserType,
	ImageType,
	ApplicationType,
	ResourceType,
	AnnotationShape,
	BillingPurpose,
} from '@/utils/enum';

const { t } = useI18n();

export const SexMap = {
	[Sex.MALE]: {
		label: t('user.male'),
		icon: 'fluent-emoji-flat:male-sign',
	},
	[Sex.FEMALE]: {
		label: t('user.female'),
		icon: 'fluent-emoji-flat:female-sign',
	},
};
export const UserStatusMap = {
	[UserStatus.NORMAL]: {
		label: t('user.normal'),
		type: 'success',
	},
	[UserStatus.DISABLE]: {
		label: t('user.disabled'),
		type: 'danger',
	},
};
export const UserTypeMap = {
	[UserType.ADMIN]: {
		label: t('user.userTypeAdmin'),
		type: 'danger',
	},
	[UserType.COMMON]: {
		label: t('user.userTypeCommon'),
		type: 'success',
	},
};
export const RoleStatusMap = {
	[RoleStatus.NORMAL]: {
		label: t('role.normal'),
		type: 'success',
	},
	[RoleStatus.DISABLE]: {
		label: t('role.disabled'),
		type: 'danger',
	},
};
export const ImageTypeMap = {
	[ImageType.PERSON_PRIVATE]: {
		label: t('image.personPrivate'),
	},
	[ImageType.SPACE_PRIVATE]: {
		label: t('image.spacePrivate'),
	},
	[ImageType.SPACE_PUBLIC]: {
		label: t('image.spacePublic'),
	},
	[ImageType.MARKET]: {
		label: t('image.market'),
	},
	[ImageType.BASE]: {
		label: t('image.base'),
	}
};

export const ApplicationTypeMap = {
	[ApplicationType.PERSON_PRIVATE]: {
		label: t('application.personPrivate'),
	},
	[ApplicationType.SPACE_PRIVATE]: {
		label: t('application.spacePrivate'),
	},
	[ApplicationType.SPACE_PUBLIC]: {
		label: t('application.spacePublic'),
	},
	[ApplicationType.MARKET]: {
		label: t('application.market'),
	},
};

export const ResourceTypeMap = {
	[ResourceType.CPU]: {
		label: 'CPU',
	},
	[ResourceType.CPU_GPU]: {
		label: 'CPU + GPU',
	},
	[ResourceType.OSS]: {
		label: 'OSS',
	},
};

export const AnnotationShapeMap = {
	[AnnotationShape.RECTANGLE]: {
		label: t('pages.dashboard.data.datasetManagement.annotation.rectangle'),
		icon: 'material-symbols:rectangle-outline',
		color: '#5470c6',
	},
	[AnnotationShape.ELLIPSE]: {
		label: t('pages.dashboard.data.datasetManagement.annotation.ellipse'),
		icon: 'fluent-mdl2:ellipse',
		color: '#91cc75',
	},
	[AnnotationShape.POLYGON]: {
		label: t('pages.dashboard.data.datasetManagement.annotation.polygon'),
		icon: 'gis:polygon-o',
		color: '#fac858',
	},
};

export const BillingPurposeMap = {
	[BillingPurpose.CONSUME]: {
		label: '消费',
		type: 'danger',
		icon: 'teenyicons:down-solid',
		color: '#F56C6C',
	},
	[BillingPurpose.CHARGING]: {
		label: '充值',
		type: 'success',
		icon: 'teenyicons:up-solid',
		color: '#67C23A',
	},
};

// ['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272', '#fc8452', '#9a60b4', '#ea7ccc']
