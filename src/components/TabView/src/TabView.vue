<script setup lang="ts">
import { useRouter } from 'vue-router';
import { ElScrollbar } from 'element-plus';
import { useCacheStore } from '@/stores/cache';
import { useScrollTo } from '@/hooks/useScrollTo';
import type { RouteLocationNormalizedLoaded } from 'vue-router';
import { watch, ref, unref, onMounted, computed, nextTick } from 'vue';

const router = useRouter();

const cacheStore = useCacheStore();

const selectedTab = computed(() => cacheStore.getSelectedTab);
const visitedViews = computed(() => cacheStore.getVisitedViews);

const addTab = () => {
	cacheStore.setSelectedTab(router.currentRoute.value);
	cacheStore.addVisitedView(router.currentRoute.value);
	cacheStore.addCachedView();
};

const closeTab = (view: RouteLocationNormalizedLoaded) => {
	cacheStore.closeSelectedView(view);
	cacheStore.addCachedView();

	router.push(visitedViews.value[visitedViews.value.length - 1].path);
};

const reloadTab = async () => {
	cacheStore.delCachedView();
	await nextTick();
	router.go(0);
};

const closeLeftTabs = (view: RouteLocationNormalizedLoaded) => {
	cacheStore.closeLeftViews(view);
	cacheStore.addCachedView();
};

const closeRightTabs = (view: RouteLocationNormalizedLoaded) => {
	cacheStore.closeRightViews(view);
	cacheStore.addCachedView();
};

const closeAllTabs = () => {
	cacheStore.closeAllViews();
	cacheStore.addCachedView();

	router.push(visitedViews.value[0]);
};

const closeOtherTabs = (view: RouteLocationNormalizedLoaded) => {
	cacheStore.closeOtherViews(view);
	cacheStore.addCachedView();
};

const handleCommand = (key: string) => {
	switch (key) {
		case 'reloadTab':
			reloadTab();
			break;
		case 'closeTab':
			closeTab(selectedTab.value!);
			break;
		case 'closeLeftTabs':
			closeLeftTabs(selectedTab.value!);
			break;
		case 'closeRightTabs':
			closeRightTabs(selectedTab.value!);
			break;
		case 'closeOtherTabs':
			closeOtherTabs(selectedTab.value!);
			break;
		case 'closeAllTabs':
			closeAllTabs();
			break;
	}
};

watch(
	() => router.currentRoute,
	() => {
		addTab();
	},
	{
		deep: true,
	},
);

onMounted(() => {
	addTab();
});

const scrollLeftNumber = ref(0);
const scrollbarRef = ref<InstanceType<typeof ElScrollbar>>();

const move = (to: number) => {
	const { start } = useScrollTo({
		el: unref(scrollbarRef)?.wrapRef!,
		position: 'scrollLeft',
		to: unref(scrollLeftNumber) + to,
		duration: 500,
	});
	start();
};

const scroll = ({ scrollLeft }: { scrollLeft: number; }) => {
	scrollLeftNumber.value = scrollLeft;
};
</script>
<template>
	<div class="h-40px flex items-center justify-center border-b-1 border-[var(--el-border-color)]">
		<div class="w-40px h-39px flex items-center justify-center border-r-1 border-[var(--el-border-color)] cursor-pointer hover:bg-[var(--el-menu-hover-bg-color)]"
			@click="move(-200)">
			<el-icon :size="20" color="#999">
				<Icon icon="ep:d-arrow-left" />
			</el-icon>
		</div>
		<el-scrollbar class="h-40px w-[calc(100%-120px)]" :view-style="{ height: '100%', display: 'flex' }"
			ref="scrollbarRef" @scroll="scroll">
			<div class="flex items-center px-4px gap-4px">
				<div v-for="item in visitedViews" @click="router.push(item.path)" :class="[
					'flex justify-center items-center border-1 px-20px !h-34px relative cursor-pointer tab-button rounded',
					`${selectedTab?.path === item.path ? 'bg-[var(--el-color-primary)] border-[var(--el-color-primary)] text-[var(--el-color-white)]' : 'border-[var(--el-border-color)] text-[var(--el-text-color-regular)]'}`,
				]">
					<span class="whitespace-nowrap">{{ $t(item.meta.title) }}</span>
					<el-icon v-if="!item.meta.affix" class="close-button" @click.stop="closeTab(item)">
						<Close />
					</el-icon>
				</div>
			</div>
		</el-scrollbar>
		<div class="w-40px h-39px flex items-center justify-center border-l-1 border-[var(--el-border-color)] cursor-pointer hover:bg-[var(--el-menu-hover-bg-color)]"
			@click="move(200)">
			<el-icon :size="20" color="#999">
				<Icon icon="ep:d-arrow-right" />
			</el-icon>
		</div>
		<div class="w-40px h-39px flex items-center justify-center border-l-1 border-[var(--el-border-color)] cursor-pointer hover:bg-[var(--el-menu-hover-bg-color)]"
			@click="reloadTab">
			<el-icon :size="20" color="#999">
				<Icon icon="ant-design:reload-outlined" />
			</el-icon>
		</div>

		<el-dropdown trigger="click" class="setting-button" @command="handleCommand">
			<div
				class="w-40px h-39px flex items-center justify-center border-l-1 border-[var(--el-border-color)] cursor-pointer hover:bg-[var(--el-menu-hover-bg-color)]">
				<el-icon :size="20" color="#999">
					<Icon icon="ant-design:setting-outlined" />
				</el-icon>
			</div>

			<template #dropdown>
				<el-dropdown-menu>
					<el-dropdown-item command="reloadTab">
						<el-icon :size="15">
							<Icon icon="ant-design:sync-outlined" />
						</el-icon>
						<span>{{ $t('common.reload') }}</span>
					</el-dropdown-item>

					<el-dropdown-item command="closeTab">
						<el-icon :size="15">
							<Icon icon="ant-design:close-outlined" />
						</el-icon>
						<span>{{ $t('common.closeTab') }}</span>
					</el-dropdown-item>

					<el-dropdown-item divided command="closeLeftTabs"
						:disabled="!!visitedViews?.length && selectedTab?.path === visitedViews[0].path">
						<el-icon :size="15">
							<Icon icon="ant-design:vertical-right-outlined" />
						</el-icon>
						<span>{{ $t('common.closeLeftTabs') }}</span>
					</el-dropdown-item>

					<el-dropdown-item command="closeRightTabs"
						:disabled="!!visitedViews?.length && selectedTab?.path === visitedViews[visitedViews.length - 1].path">
						<el-icon :size="15">
							<Icon icon="ant-design:vertical-left-outlined" />
						</el-icon>
						<span>{{ $t('common.closeRightTabs') }}</span>
					</el-dropdown-item>

					<el-dropdown-item divided command="closeOtherTabs">
						<el-icon :size="15">
							<Icon icon="ant-design:tag-outlined" />
						</el-icon>
						<span>{{ $t('common.closeOtherTabs') }}</span>
					</el-dropdown-item>

					<el-dropdown-item command="closeAllTabs">
						<el-icon :size="15">
							<Icon icon="ant-design:line-outlined" />
						</el-icon>
						<span>{{ $t('common.closeAllTabs') }}</span>
					</el-dropdown-item>
				</el-dropdown-menu>
			</template>
		</el-dropdown>
	</div>
</template>
<style lang="less" scoped>
.close-button {
	display: none;
	position: absolute !important;
	right: 3px;
}

.tab-button:hover .close-button {
	display: block;
}
</style>
