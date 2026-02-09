<script setup lang="ts">
import { ElMessage } from 'element-plus';
import { useI18n } from '@/hooks/useI18n';
import { ref, reactive, computed } from 'vue';
import { validator } from '@/utils/validator';
import type { FormInstance } from 'element-plus';

const { t } = useI18n();

const formRef = ref<FormInstance>();
const form = reactive({
	telephone: '',
	captcha: '',
	newPassword: '',
	confirmPassword: '',
});

const rules = computed(() => {
	return {
		telephone: [validator.textRequired(), validator.telephone()],
		captcha: [validator.textRequired()],
		newPassword: [validator.textRequired(), validator.lengthRange(5, 32)],
		confirmPassword: [
			validator.textRequired(),
			validator.lengthRange(5, 32),
			{
				validator: validator.textEqual,
				trigger: 'blur',
				transform: (value: any) => {
					return {
						text1: form.newPassword,
						text2: form.confirmPassword,
					};
				},
			},
		],
	};
});

const sendVerficiation = () => {
	ElMessage.success({ message: t('common.captchaSent') });
};

const resetPassword = () => {
	formRef.value?.validate((valid: boolean, fields: any) => {
		if (valid) {
			// TODO:
		} else {
			if ('agree' in fields) {
				ElMessage.error(t('pages.register.readAgreementFirst'));
			}
		}
	});
};

const emits = defineEmits(['to_login']);
</script>

<template>
	<el-card class="w-[60%] max-w-500px">
		<div class="text-center m-20px">
			<span class="text-2xl">{{ $t('pages.forgetPassword.title') }}</span>
		</div>
		<el-form label-position="top" :model="form" :rules="rules" ref="formRef">
			<el-form-item :label="$t('user.telephone')" prop="telephone">
				<el-input :placeholder="$t('user.telephonePlaceholder')" v-model="form.telephone" clearable>
					<template #prefix>
						<el-icon>
							<Phone />
						</el-icon>
					</template>
				</el-input>
			</el-form-item>

			<el-form-item :label="$t('common.captcha')" class="my-10px" prop="captcha">
				<div class="w-full flex justify-between items-center gap-20px">
					<el-input :placeholder="$t('common.captchaPlaceholder')" v-model="form.captcha" clearable>
						<template #prefix>
							<el-icon>
								<Icon icon="mingcute:safety-certificate-fill" />
							</el-icon>
						</template>
					</el-input>
					<Countdown class="w-100px" @click="sendVerficiation" :content="$t('common.clickToSend')" />
				</div>
			</el-form-item>

			<el-form-item class="w-full" :label="$t('user.newPassword')" prop="password">
				<PasswordInput :showStrength="true" :placeholder="$t('user.newPasswordPlaceholder')"
					v-model="form.newPassword" />
			</el-form-item>
			<el-form-item class="w-full" :label="$t('user.confirmPassword')" prop="confirmPassword">
				<PasswordInput :showStrength="true" :placeholder="$t('user.confirmPasswordPlaceholder')"
					v-model="form.confirmPassword" />
			</el-form-item>

			<div class="flex flex-col gap-20px">
				<div>
					<el-button class="w-full" type="primary" @click="resetPassword">
						{{ $t('pages.forgetPassword.resetPassword') }}
					</el-button>
				</div>

				<div>
					<el-button class="w-full" @click="emits('to_login')">
						{{ $t('pages.forgetPassword.toLogin') }}
					</el-button>
				</div>
			</div>
		</el-form>
	</el-card>
</template>

<style scoped lang="less">
.el-checkbox {
	margin-right: 10px;
}
</style>
