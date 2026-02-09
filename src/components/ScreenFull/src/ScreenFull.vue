<script setup lang="ts">
import { useFullscreen } from '@vueuse/core';

const { toggle, isFullscreen } = useFullscreen();
</script>
<template>
	<div class="h-full flex items-center cursor-pointer hover:bg-[var(--el-menu-hover-bg-color)]" @click="toggle">
		<el-icon size="20" color="#999">
			<Icon :icon="isFullscreen ? 'zmdi:fullscreen' : 'zmdi:fullscreen-exit'" />
		</el-icon>
	</div>
</template>
<style lang="less" scoped></style>
