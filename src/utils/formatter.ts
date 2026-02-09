import { computed } from 'vue';

export const formatCurrency = computed(() => (value: number) => {
	const result = Intl.NumberFormat('zh-CN', {
		style: 'currency',
		currency: 'CNY',
	}).format(typeof value === 'string' ? parseFloat(value) : value);
	return result[0] + ' ' + result.substring(1);
});

export const formatNumber = computed(() => (value: number, precision: number = 2) => {
	return Intl.NumberFormat('en-US', {
		minimumFractionDigits: precision,
		maximumFractionDigits: precision,
	}).format(typeof value === 'string' ? parseFloat(value) : value);
});
