<script setup lang="ts">
import { ref, unref } from 'vue';

const countdown = ref(0);

const props = defineProps({
	content: {
		type: String,
	},
	icon: {
		type: Object,
		default: 'Promotion',
	},
	type: {
		type: String,
		default: 'default',
	},
	max_time: {
		type: Number,
		default: 30,
	},
});

const emits = defineEmits(['click']);

const onClick = () => {
	emits('click');

	countdown.value = props.max_time;

	const timer = setInterval(() => {
		if (unref(countdown) === 0) {
			clearInterval(timer);
		} else {
			countdown.value--;
		}
	}, 1000);
};
</script>
<template>
	<el-button :disabled="countdown > 0" @click="onClick" :type="type" :icon="icon">
		<span v-if="countdown > 0">{{ countdown }} {{ $t('common.time.second') }}</span>
		<span v-else>{{ content }}</span>
	</el-button>
</template>

<style lang="less" scoped></style>
