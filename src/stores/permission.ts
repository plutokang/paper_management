import { defineStore } from 'pinia';
import { cloneDeep } from 'lodash-es';
import { useUserStore } from '@/stores/user';
import type { RouteRecordRaw } from 'vue-router';
// 删除了 systemService 的导入
import { nestedToFlatten } from '@/router/helper';
import { constantRouters, dynamicRouters } from '@/router';
import { getPermissionList } from '@/utils/permission';

export const usePermissionStore = defineStore({
	id: 'permission',
	state: () => ({
		routers: [] as RouteRecordRaw[], // 全部的路由
		addRouters: [] as RouteRecordRaw[], // 新增的路由
		isAddRouters: false as boolean, // 是否新增了路由
	}),
	getters: {
		getRouters(): RouteRecordRaw[] {
			return this.routers;
		},
		getAddRouters(): RouteRecordRaw[] {
			return this.addRouters;
		},
		getIsAddRouters(): boolean {
			return this.isAddRouters;
		},
	},
	actions: {
		generateRouters(): Promise<unknown> {
			// 这里删除了 systemService 相关逻辑，保留一个空的 Promise
			return new Promise<void>(resolve => {
				// 你可以在这里补充新的路由生成逻辑
				this.addRouters = [];
				this.routers = cloneDeep(constantRouters);
				resolve();
			});
		},
		setIsAddRouters(state: boolean) {
			this.isAddRouters = state;
		},
	},
	persist: {
		storage: localStorage,
		pick: ['routers', 'addRouters'],
	},
});
