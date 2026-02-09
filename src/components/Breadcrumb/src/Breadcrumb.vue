<script setup lang="ts">
import { useRouter } from 'vue-router';
import { computed, onBeforeMount } from 'vue';

const router = useRouter();

const breadcrumbList = computed(() => {
	let current = '';
	const paths: any[] = [];

	router.currentRoute.value.path
		.split('/')
		.filter(Boolean)
		.forEach(item => {
			current += `/${item}`;
			paths.push({
				path: current,
				title: routeMaps[current]?.meta.title,
			});
		});

	return paths;
});

const routeMaps: any = {};
onBeforeMount(() => {
	for (const item of router.getRoutes()) {
		routeMaps[item.path] = item;
	}
});
</script>
<template>
	<el-breadcrumb class="mx-10px my-auto" separator="/">
		<el-breadcrumb-item v-for="item in breadcrumbList" :to="item.path">
			<span class="text-base">
				{{ $t(item.title) }}
			</span>
		</el-breadcrumb-item>
	</el-breadcrumb>
</template>
<style lang="less" scoped></style>
