<script setup lang="ts">
import { useDark } from '@vueuse/core';

const isDark = useDark();
</script>

<template>
	<el-switch v-model="isDark" inline-prompt>
		<template #active-action>
			<Icon icon="emojione:crescent-moon" />
		</template>
		<template #inactive-action>
			<Icon icon="emojione:sun" />
		</template>
	</el-switch>
</template>
<style lang="less" scoped></style>
