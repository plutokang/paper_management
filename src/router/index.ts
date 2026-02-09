import { useI18n } from '@/hooks/useI18n';
import { useUserStore } from '@/stores/user';
import type { RouteRecordRaw } from 'vue-router';
import { usePermissionStore } from '@/stores/permission';
import { createRouter, createWebHistory } from 'vue-router';

const { t } = useI18n();

export const constantRouters: RouteRecordRaw[] = [
	{
		path: '/',
		name: 'home',
		meta: {
			title: t('pages.home.title'),
			order: '00',
			cache: true,
		},
		component: () => import('@/views/Home/Home.vue'),
	},
	{
		path: '/application',
		name: 'application',
		meta: {
			title: '应用管理',
			order: '01',
			cache: true,
		},
		children: [
			{
				path: 'list',
				name: 'applicationList',
				meta: {
					title: '应用列表',
					order: '01-01',
					cache: true,
				},
				component: () => import('@/views/application/applicationList.vue'),
			}
		]
	},
	{
		path: '/error',
		name: 'error',
		redirect: '/error/404',
		meta: {
			title: t('pages.error.title'),
			order: '03',
			cache: true,
		},
		children: [
			{
				path: '403',
				name: 'noPermission',
				props: {
					type: '403',
					cache: true,
				},
				meta: {
					title: t('pages.error.noPermission'),
					order: '03-01',
				},
				component: () => import('@/views/Error/Error.vue'),
			},
			{
				path: '404',
				name: 'pageNotFound',
				props: {
					type: '404',
					cache: true,
				},
				meta: {
					title: t('pages.error.pageError'),
					order: '03-02',
				},
				component: () => import('@/views/Error/Error.vue'),
			},
			{
				path: '500',
				name: 'networkError',
				props: {
					type: '500',
					cache: true,
				},
				meta: {
					title: t('pages.error.networkError'),
					order: '03-03',
				},
				component: () => import('@/views/Error/Error.vue'),
			},
		],
	},
	{
		path: '/:pathMatch(.*)*',
		redirect: '/error/404',
		meta: {
			hidden: true
		}
	}
];

export const dynamicRouters: RouteRecordRaw[] = [];

const WHITE_LIST = ['/'];
// const WHITE_LIST = ['/', '/about'];

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: constantRouters,
	strict: true,
});

console.log('初始化路由配置:', {
	constantRouters,
	dynamicRouters
});

// router.beforeEach((to, from, next) => {
// 	const userStore = useUserStore();
// 	const permissionStore = usePermissionStore();
// 	// const res = systemService.checkLogin();
// 	// console.log('checkLogin:', res);
// 	if (userStore.getToken) {
// 		//if (res.code = "SUCCESS") {
// 		// 如果用户已经登录
// 		console.log("已经登录")
// 		if (to.path in WHITE_LIST) {
// 			next();
// 		} else {
// 			if (permissionStore.getIsAddRouters) {
// 				// 已经添加过路由
// 				next();
// 			} else {
// 				// 还没有添加过路由
// 				permissionStore.generateRouters().then(() => {
// 					// TODO:
// 					permissionStore.getAddRouters.forEach(route => {
// 						router.addRoute(route);
// 					});
// 					permissionStore.setIsAddRouters(true);

// 					const redirect = decodeURIComponent((from.query.redirect || to.path) as string);
// 					const nextData = to.path === redirect ? { ...to, replace: true } : { path: redirect };
// 					next(nextData);
// 				});
// 			}
// 		}
// 	} else {
// 		console.log('not login');
// 		if (!WHITE_LIST.includes(to.path)) {
// 			next('/');
// 		} else {
// 			next();
// 		}
// 	}
// });

router.afterEach((to, from) => {
	// TODO: 记录路由跳转
});

// 清除路由缓存
if (typeof window !== 'undefined') {
	localStorage.removeItem('permission');
}

export default router;
