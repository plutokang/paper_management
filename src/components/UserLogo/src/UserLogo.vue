<script setup lang="ts">
import { ref, computed } from 'vue';
import DefaultUserLogo from '@/assets/images/default-user-logo.svg';

const props = defineProps<{
	src?: string | null,
	size?: number | string | null;
}>();

const showAvatar = computed(() => {
	return props.src ?? DefaultUserLogo;
})

const previewVisible = ref(false);

const showPreview = () => {
	previewVisible.value = true;
};

const closePreview = () => {
	previewVisible.value = false;
}

</script>
<template>
	<div class="flex h-full items-center">
		<el-avatar class="cursor-pointer border-1 border-[var(--el-border-color)]" :size="size"
			:src="showAvatar" @click="showPreview" />
		<el-image-viewer v-if="previewVisible" :url-list="[showAvatar]" @close="closePreview" />
	</div>
</template>

<style lang="less" scoped>
.el-avatar {
	background-color: white;
}
</style>
