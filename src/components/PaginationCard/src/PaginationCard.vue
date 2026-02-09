<script setup lang="ts">
import { watch, reactive, ref } from 'vue';

const emits = defineEmits(['update_data']);

const props = defineProps({
	data: {
		type: Object,
		required: false,
		default: () => {
			return {
				records: [],
				totalRow: 0,
			};
		},
	},
});

const isLoading = ref(false);

const page = reactive({
	pageNumber: 1,
	pageSize: 10,
});

// 存储过滤条件
let filter = {} as any;
let sort = {} as any;

const updateData = () => {
	isLoading.value = true;
	emits('update_data', page.pageNumber, page.pageSize, filter, sort, callback);
};

const callback = () => {
	setTimeout(() => {
		isLoading.value = false;
	}, 500);
};

const clearFilter = () => {
	filter = {};
};

const clearSort = () => {
	sort = {};
};

// 页面变化监听
watch(
	page,
	newPage => {
		updateData();
	},
	{
		deep: true,
	},
);

defineExpose({
	updateData,
	clearFilter,
	clearSort,
});
</script>
<template>
	<div class="w-full flex flex-col justify-center items-center">
		<div class="w-full flex flex-wrap gap-20px" v-loading="isLoading" v-if="data.records?.length !== 0">
			<el-card v-for="item in data.records" class="w-[calc(20%-16px)]">
				<slot :item="item"></slot>
			</el-card>
		</div>
		<el-empty :description="$t('common.empty')" v-else class="!py-20px" />
		<el-pagination
			class="mt-20px"
			:total="parseInt(data.total) ?? 0"
			v-model:page-size="page.pageSize"
			:page-sizes="[10, 20, 30, 40, 50]"
			v-model:current-page="page.pageNumber"
			layout="jumper, prev, pager, next, total, sizes"
		/>
	</div>
</template>
<style lang="less" scoped></style>
