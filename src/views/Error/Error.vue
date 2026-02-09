<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useI18n } from '@/hooks/useI18n';
import pageError from '@/assets/images/404.svg';
import networkError from '@/assets/images/500.svg';
import noPermission from '@/assets/images/403.svg';

const { t } = useI18n();

interface ErrorMap {
	url: string;
	message: string;
	buttonText: string;
}

const errorMap: { [key: string]: ErrorMap; } = {
	'403': {
		url: noPermission,
		message: t('pages.error.noPermission'),
		buttonText: t('pages.error.returnToHome'),
	},
	'404': {
		url: pageError,
		message: t('pages.error.pageError'),
		buttonText: t('pages.error.returnToHome'),
	},
	'500': {
		url: networkError,
		message: t('pages.error.networkError'),
		buttonText: t('pages.error.returnToHome'),
	},
};

const props = defineProps<{
	type: string;
}>();

const router = useRouter();
</script>

<template>
	<div class="flex justify-center">
		<div class="text-center">
			<img width="350" :src="errorMap[type].url" alt="" />
			<div class="text-14px text-[var(--el-color-info)]">{{ errorMap[type].message }}</div>
			<div class="mt-20px">
				<el-button type="primary" @click="router.push('/')">{{ errorMap[type].buttonText }}</el-button>
			</div>
		</div>
	</div>
</template>
