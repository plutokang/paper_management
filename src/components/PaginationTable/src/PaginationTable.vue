<script setup lang="ts">
import { watch, reactive, ref } from 'vue';

const emits = defineEmits(['filter_change', 'sort_change', 'update_data', 'selection_change']);

const props = defineProps({
	data: {
		type: Object,
		required: false,
		default: () => {
			return {
				total: 0,
				records: [],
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

// 更新数据
const updateData = () => {
	isLoading.value = true;
	emits('update_data', page.pageNumber, page.pageSize, filter, sort, callback);
};

const callback = () => {
	setTimeout(() => {
		isLoading.value = false;
	}, 500);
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

const indexMethod = (index: number) => {
	return (page.pageNumber - 1) * page.pageSize + index + 1;
};

// 过滤处理
const filterChange = (column: string[]) => {
	for (let key in column) {
		if (column[key].length !== 0) {
			filter[key] = column[key];
		} else {
			delete filter[key];
		}
	}
	updateData();
};

const clearFilter = () => {
	filter = {};
};

// 排序处理
const sortChange = (data: { column: any; prop: string; order: 'ascending' | 'descending'; }) => {
	sort = {};
	sort[data.prop] = data.order;
	updateData();
};

const clearSort = () => {
	sort = {};
};

const selectionChange = (rows: any[]) => {
	emits('selection_change', rows);
};

defineExpose({
	updateData,
	clearFilter,
	clearSort,
});
</script>
<template>
	<div class="w-full flex flex-col justify-center items-center gap-20px">
		<el-table v-bind="$attrs" :data="data.records" highlight-current-row @filter-change="filterChange"
			:empty-text="$t('common.empty')" @sort-change="sortChange" @selection-change="selectionChange"
			:selectable="true" v-loading="isLoading" border>
			<el-table-column type="selection" width="45" />
			<el-table-column :label="$t('common.number')" type="index" :index="indexMethod" width="80" />
			<slot></slot>
		</el-table>
		<el-pagination :total="parseInt(data.total) ?? 0" v-model:page-size="page.pageSize"
			:page-sizes="[10, 20, 30, 40, 50]" v-model:current-page="page.pageNumber"
			layout="jumper, prev, pager, next, total, sizes" />
	</div>
</template>
<style lang="less" scoped></style>
