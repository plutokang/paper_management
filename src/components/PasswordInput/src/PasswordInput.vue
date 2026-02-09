<script setup lang="ts">
import { computed } from 'vue';
import { zxcvbn } from '@zxcvbn-ts/core';

const props = defineProps<{
	showStrength: boolean;
	placeholder: string;
}>();

const input = defineModel() as any;

const strength = computed(() => {
	const zxcvbnRes = zxcvbn(input.value.toString());
	return (zxcvbnRes.score + 1) * 20;
});

const strengthColor = [
	{ color: '#F56C6C', percentage: 20 },
	{ color: '#F56C6C', percentage: 40 },
	{ color: '#E7A23C', percentage: 60 },
	{ color: '#68C23A', percentage: 80 },
	{ color: '#68C23A', percentage: 100 },
];

const format = (percentage: number) => '';
</script>

<template>
	<div class="w-full flex flex-col">
		<el-input
			v-model="input"
			type="password"
			:placeholder="placeholder"
			show-password
			clearable
		>
			<template #prefix
				><el-icon>
					<Lock /> </el-icon
			></template>
		</el-input>
		<div v-if="showStrength" class="w-full h-20px relative mt-10px">
			<div class="z-10 absolute w-10px h-10px top-0 left-[calc(20%-8px)] bg-white" />
			<div class="z-10 absolute w-10px h-10px top-0 left-[calc(40%-6px)] bg-white" />
			<div class="z-10 absolute w-10px h-10px top-0 left-[calc(60%-4px)] bg-white" />
			<div class="z-10 absolute w-10px h-10px top-0 left-[calc(80%-2px)] bg-white" />

			<el-progress
				class="w-full"
				:text-inside="true"
				:stroke-width="10"
				:percentage="strength"
				:color="strengthColor"
				:format="format"
			/>
		</div>
	</div>
</template>
<style lang="less" scoped></style>
