import { AppCode } from '@/utils/enum';
import { useRouter } from 'vue-router';
import { HttpStatusCode } from 'axios';
import { useI18n } from '@/hooks/useI18n';
import { useAppStore } from '@/stores/app';
import { useUserStore } from '@/stores/user';
import { ElNotification } from 'element-plus';
import type { InternalAxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

// 这里设置得大一些否则传文件容易超时报错
export const BASE_TIMEOUT = 30000000000;

export const globalRequestFulfilled = (config: InternalAxiosRequestConfig) => {
	const userStore = useUserStore();
	let token = userStore.getToken;
	if (token != null) {
		config.headers['sa-token'] = token;
	}

	return config;
};

export const globalResponseFulFilled = (res: AxiosResponse<any>) => {
	const { t } = useI18n();

	switch (res.data.code) {
		case AppCode.SUCCESS:
			return res.data;
		case AppCode.PARAM_ERROR:
			ElNotification.error({
				title: t('errors.paramError'),
				message: res.data.msg,
			});
			return Promise.reject(res.data);
		case AppCode.USER_LOCKED_ERROR:
			ElNotification.error({
				title: t('errors.userLocked'),
			});
			return Promise.reject(res.data);
		case AppCode.CAPTCHA_ERROR:
			ElNotification.error({
				title: t('errors.captchaError'),
			});
			return Promise.reject(res.data);
		case AppCode.CAPTCHA_EXPIRED:
			ElNotification.error({
				title: t('errors.captchaExpired'),
			});
			return Promise.reject(res.data);
		case AppCode.USERNAME_OR_PASSWORD_ERROR:
			ElNotification.error({
				title: t('errors.loginFailed'),
				message: t('errors.usernameOrPasswordError'),
			});
			return Promise.reject(res.data);
		default:
			return Promise.reject(res.data);
	}
};

export const globalResponseOnReject = (err: AxiosError) => {
	const appStore = useAppStore();
	const router = useRouter();
	const { t } = useI18n();

	switch (err.response?.status) {
		case HttpStatusCode.Unauthorized: // 401:未登录
			ElNotification.error({
				title: '401 UnAthorized',
				message: t('errors.unauthorized'),
			});
			useUserStore().setToken(undefined);
			router.push('/home');
			break;
		case HttpStatusCode.Forbidden: // 403:没有权限
			ElNotification.error({
				title: '403 Forbidden',
				message: String(err.response?.data),
			});
			break;
		case HttpStatusCode.NotFound: // 404:不存在
			ElNotification.error({
				title: '404 NotFound',
				message: t('errors.notFound'),
			});
			break;
		case HttpStatusCode.InternalServerError: // 500: 服务器内部错误
			ElNotification.error({
				title: '500 InternalServerError',
				message: String(err.response?.data),
			});
			break;
		default:
		// ElNotification.error({
		// 	title: 'Unknown Error',
		// 	message: String(err.response?.data),
		// });
	}
};
