import { defineStore } from 'pinia';
import type { RouteLocationNormalizedLoaded } from 'vue-router';

export const useCacheStore = defineStore({
	id: 'cache',
	state: () => ({
		cachedViews: new Set() as Set<string>,
		visitedViews: [] as RouteLocationNormalizedLoaded[],
		selectedTab: undefined as RouteLocationNormalizedLoaded | undefined,
	}),
	getters: {
		getVisitedViews(): any[] {
			return this.visitedViews;
		},
		getSelectedTab(): RouteLocationNormalizedLoaded | undefined {
			return this.selectedTab;
		},
		getCachedViews(): string[] {
			return Array.from(this.cachedViews);
		},
	},
	actions: {
		setSelectedTab(view: RouteLocationNormalizedLoaded) {
			this.selectedTab = view;
		},
		addVisitedView(view: RouteLocationNormalizedLoaded) {
			if (this.visitedViews.some(v => view.path === v.path)) {
				return;
			}
			this.visitedViews.push(Object.assign({}, view));
		},
		closeSelectedView(view: RouteLocationNormalizedLoaded) {
			if (view?.meta?.affix) {
				return;
			}
			for (const [i, v] of this.visitedViews.entries()) {
				if (v.path === view.path) {
					this.visitedViews.splice(i, 1);
					break;
				}
			}
		},
		closeAllViews() {
			this.visitedViews = this.visitedViews.filter(item => item.meta.affix);
		},
		closeOtherViews(view: RouteLocationNormalizedLoaded) {
			this.visitedViews = this.visitedViews.filter(v => {
				return v?.meta?.affix || v.path === view.path;
			});
		},
		closeLeftViews(view: RouteLocationNormalizedLoaded) {
			const idx = this.visitedViews.findIndex(v => v.path === view.path);
			if (idx > -1) {
				this.visitedViews = this.visitedViews.filter((v, i) => {
					return v?.meta?.affix || v.path == view.path || i > idx;
				});
			}
		},
		closeRightViews(view: RouteLocationNormalizedLoaded) {
			const idx = this.visitedViews.findIndex(v => v.path === view.path);
			if (idx > -1) {
				this.visitedViews = this.visitedViews.filter((v, i) => {
					return v?.meta?.affix || v.path == view.path || i < idx;
				});
			}
		},
		addCachedView() {
			const cacheMap: Set<string> = new Set();
			for (const v of this.visitedViews) {
				if (v.meta.cache) {
					cacheMap.add(v.name as string);
				}
			}
			if (Array.from(this.cachedViews).sort().toString() === Array.from(cacheMap).sort().toString()) return;
			this.cachedViews = cacheMap;
		},
		delCachedView() {
			this.cachedViews.delete(this.selectedTab?.name as string);
		},
		clearCachedViews() {
			this.cachedViews = new Set();
			this.visitedViews = [];
			this.selectedTab = undefined;
		},
	},
	persist: true,
});
