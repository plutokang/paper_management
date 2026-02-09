<script setup lang="ts">
import { validator } from '@/utils/validator';
import type { FormInstance } from 'element-plus';
import { ref, reactive, computed, onMounted } from 'vue';
import ImageCaptcha from '@/components/ImageCaptcha/index.vue';
import { login as loginApi } from './api/api';
import { ElMessage } from 'element-plus';
import Cookies from 'js-cookie';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();

// 删除 cookie 中的 sessionid
function removeSessionIdCookie() {
  Cookies.remove('sessionid');
}

const formRef = ref<FormInstance>();
const imageCaptchaRef = ref();
const form = reactive({
	username: '',
	password: '',
	captchaId: '',
	captchaValue: '',
	remember: false,
});

const rules = computed(() => {
	return {
		username: [
			validator.textRequired(),
			validator.lengthRange(3, 32),
			validator.onlyLettersAndNumbers()
		],
		password: [
			validator.textRequired(),
			validator.lengthRange(5, 32)
		],
		captchaId: [validator.textRequired()],
		captchaValue: [validator.textRequired(), validator.lengthRange(4, 4)],
	};
});

const correctCaptchaCode = ref(''); // 存储正确的验证码

onMounted(() => {
	imageCaptchaRef.value?.loadImageCaptcha();
});

const login = async () => {
	const valid = await formRef.value?.validate();
	if (!valid) return null;
	if (form.captchaValue.toUpperCase() !== correctCaptchaCode.value) {
		imageCaptchaRef.value?.loadImageCaptcha(); // 刷新验证码
		form.captchaValue = ''; // 清空验证码输入
		const errorMessage = t('errors.captchaError');
		throw errorMessage;
	}
	try {
		const response = await loginApi({
			username: form.username,
			password: form.password
		});
		emits('login-success', response);
		return response;
	} catch (error: any) {
		const errorMessage = error.response?.data?.message || error.message || '登录失败';
		emits('login-error', errorMessage);
		imageCaptchaRef.value?.loadImageCaptcha(); // 登录失败时刷新验证码
		form.captchaValue = ''; // 清空验证码输入
		throw errorMessage;
	}
};

// 添加验证码生成成功的处理函数
const handleCaptchaGenerated = (code: string) => {
	correctCaptchaCode.value = code.toUpperCase();
};

const emits = defineEmits(['to_forget_password', 'login-success', 'login-error']);
defineExpose({ 
    login,
    validate: () => formRef.value?.validate()
});
</script>
<template>
	<el-form label-position="top" :model="form" :rules="rules" ref="formRef">
		<el-form-item :label="$t('user.username')" prop="username">
			<el-input :placeholder="$t('user.usernamePlaceholder')" v-model="form.username" clearable>
				<template #prefix>
					<el-icon>
						<User />
					</el-icon>
				</template>
			</el-input>
		</el-form-item>

		<el-form-item :label="$t('user.password')" class="my-10px" prop="password">
			<el-input :placeholder="$t('user.passwordPlaceholder')" v-model="form.password" clearable show-password>
				<template #prefix>
					<el-icon>
						<Lock />
					</el-icon>
				</template>
			</el-input>
		</el-form-item>

		<el-form-item :label="$t('common.captcha')" class="my-10px" prop="captchaValue">
			<ImageCaptcha 
				ref="imageCaptchaRef" 
				v-model="form.captchaValue" 
				v-model:captchaId="form.captchaId"
				@code-generated="handleCaptchaGenerated"
			/>
		</el-form-item>


		<!-- <div class="flex justify-between">
			<el-checkbox v-model="form.remember" :label="$t('pages.login.remember')" />
			<el-link type="primary" :underline="false" @click="emits('to_forget_password')">
				{{ $t('pages.forgetPassword.title') }}
			</el-link>
		</div> -->
	</el-form>
</template>
<style lang="less" scoped></style>
