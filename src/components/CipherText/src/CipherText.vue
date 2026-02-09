<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{ content: string; }>();
const visible = ref(false);

</script>
<template>
	<div class="w-full flex justify-between">
		<span v-if="visible">{{ content }}</span>
		<span v-else>{{ '*'.repeat(16) }}</span>
		<div>
			<el-button @click="visible = !visible" link :icon="visible ? 'View' : 'Hide'" />
			<ClipboardButton :source="content" />
		</div>
	</div>
</template>
<style lang="less" scoped></style>
