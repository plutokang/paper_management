<script setup lang="ts">
import { useAppStore } from '@/stores/app';

const appStore = useAppStore();
</script>
<template>
	<el-dropdown trigger="click" class="cursor-pointer">
		<span class="flex items-center">
			<el-icon size="20">
				<Icon icon="fa-solid:volume-up" />
			</el-icon>
			&nbsp;
			<el-badge :value="3" type="danger" :offset="[5, 0]">
				{{ $t('pages.dashboard.topMenu.message') }}
			</el-badge>
		</span>
		<template #dropdown>
			<el-dropdown-menu :class="[`${appStore.getLocale === 'en' ? 'w-180px' : 'w-140px'}`]">
				<el-dropdown-item>
					<div class="w-full flex justify-between items-center">
						<div class="flex justify-center items-center">
							<el-icon size="20">
								<Message />
							</el-icon>
							<span>{{ $t('pages.dashboard.topMenu.unread') }}</span>
						</div>
						<el-badge :value="1" type="danger" :offset="[0, 5]"></el-badge>
					</div>
				</el-dropdown-item>
				<el-dropdown-item>
					<div class="w-full flex justify-between items-center">
						<div class="flex justify-center items-center">
							<el-icon size="20">
								<Icon icon="ri:todo-line" />
							</el-icon>
							<span>{{ $t('pages.dashboard.topMenu.todo') }}</span>
						</div>
						<el-badge :value="1" type="danger" :offset="[0, 5]"></el-badge>
					</div>
				</el-dropdown-item>
				<el-dropdown-item>
					<div class="w-full flex justify-between items-center">
						<div class="flex justify-center items-center">
							<el-icon size="20">
								<Icon icon="iconamoon:notification-fill" />
							</el-icon>
							<span>{{ $t('pages.dashboard.topMenu.notification') }}</span>
						</div>
						<el-badge :value="1" type="danger" :offset="[0, 5]"></el-badge>
					</div>
				</el-dropdown-item>
			</el-dropdown-menu>
		</template>
	</el-dropdown>
</template>
<style lang="less" scoped></style>
