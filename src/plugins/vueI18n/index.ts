import type { App } from 'vue';
import en from '@/locales/en.json';
import { createI18n } from 'vue-i18n';
import zhCN from '@/locales/zh-CN.json';
import { useAppStore } from '@/stores/app';

export let i18n: ReturnType<typeof createI18n>;

export const setupI18n = async (app: App<Element>) => {
	const appStore = useAppStore();
	i18n = createI18n({
		locale: appStore.getLocale || 'zh-CN',
		legacy: false,
		globalInjection: true,
		messages: {
			'zh-CN': zhCN,
			en: en,
		},
	});
	app.use(i18n);
};
