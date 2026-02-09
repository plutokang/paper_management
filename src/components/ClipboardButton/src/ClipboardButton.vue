<!-- 解决了无法复制的问题 -->
<script setup lang="ts">
import { ElMessage } from 'element-plus';
import { useI18n } from '@/hooks/useI18n';

const { t } = useI18n();

const props = defineProps<{
	source: any; 
}>();

const copyContent = async () => {
	if (!props.source) {
		ElMessage.warning({ message: t('common.nothingToCopy') });
		return;
	}

	try {
		const content = String(props.source);

		// 检查是否支持 navigator.clipboard
		if (navigator.clipboard) {
			// 使用现代 API 进行复制
			await navigator.clipboard.writeText(content);
			ElMessage.success({ message: t('common.copied') });
		} else {
			// 使用兼容性方法（适用于旧版浏览器或 HTTP 协议）
			const input = document.createElement('input');
			input.setAttribute('value', content);
			document.body.appendChild(input);
			input.select();
			document.execCommand('copy');
			document.body.removeChild(input);
			ElMessage.success({ message: t('common.copied') });
		}
	} catch (error) {
		console.error('Failed to copy:', error);
		ElMessage.error({ message: t('common.copyFailed') });
	}
};
</script>

<template>
	<el-button @click="copyContent" link icon="CopyDocument" />
</template>

<style lang="less" scoped></style>