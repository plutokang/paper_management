import { defineStore } from 'pinia';

export const useAppStore = defineStore({
	id: 'app',
	state: () => ({
		locale: 'zh-CN' as string,
		collapse: false as boolean,
	}),
	getters: {
		getLocale(): string {
			return this.locale;
		},
		getCollapse(): boolean {
			return this.collapse;
		},
	},
	actions: {
		setLocale(locale: string) {
			this.locale = locale;
		},
		setCollapse(collapse: boolean) {
			this.collapse = collapse;
		},
	},
	persist: {
		storage: localStorage,
		pick: ['locale', 'collapse'],
	},
});
