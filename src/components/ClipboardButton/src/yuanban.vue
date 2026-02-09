<script setup lang="ts">
import { ElMessage } from 'element-plus';
import { useI18n } from '@/hooks/useI18n';
import { useClipboard } from '@vueuse/core';

const { t } = useI18n();

const { copy, isSupported } = useClipboard();

const props = defineProps<{
	source: any;
}>();

const copyContent = () => {
	if (isSupported) {
		copy(props.source);
		console.log(props.source);
		console.log("success");
		ElMessage.success({message: t('common.copied')});
	} else {
		console.error('Clipboard not support');
	}
};
</script>
<template>
	<el-button @click="copyContent" link icon="CopyDocument" />
</template>
<style lang="less" scoped></style>
