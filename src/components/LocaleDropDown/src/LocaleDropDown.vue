<script setup lang="ts">
import { i18n } from '@/plugins/vueI18n';
import { useAppStore } from '@/stores/app';

const appStore = useAppStore();

const handleLocaleSwitch = (command: string) => {
	if (i18n.mode === 'legacy') {
		i18n.global.locale = command;
	} else {
		(i18n.global.locale as any).value = command;
	}

	appStore.setLocale(command);
};
</script>

<template>
	<el-dropdown trigger="click" @command="handleLocaleSwitch">
		<div class="flex items-center cursor-pointer">
			<el-icon size="20">
				<Icon icon="ion:language-sharp" />
			</el-icon>
		</div>
		<template #dropdown>
			<el-dropdown-menu>
				<el-dropdown-item command="zh-CN">简体中文</el-dropdown-item>
				<el-dropdown-item command="en">English</el-dropdown-item>
			</el-dropdown-menu>
		</template>
	</el-dropdown>
</template>
<style lang="less" scoped></style>
