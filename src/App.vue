<script setup lang="ts">
import { computed, reactive } from 'vue';
import { useAppStore } from '@/stores/app';
import en from 'element-plus/es/locale/lang/en';
import zhCn from 'element-plus/es/locale/lang/zh-cn';

const appStore = useAppStore();

const localeConfig = computed(() => {
	switch (appStore.getLocale) {
		case 'en':
			return en;
		case 'zh-CN':
			return zhCn;
		default:
			return en;
	}
});

const buttonConfig = reactive({
	autoInsertSpace: true,
});
</script>

<template>
	<el-config-provider :locale="localeConfig" :button="buttonConfig">
		<router-view />
	</el-config-provider>
</template>

<style></style>
