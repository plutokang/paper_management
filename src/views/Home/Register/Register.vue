<script setup lang="ts">
import { Sex } from '@/utils/enum';
import { SexMap } from '@/utils/mapping';
import { ElMessage } from 'element-plus';
import { useI18n } from '@/hooks/useI18n';
import { validator } from '@/utils/validator';
// import { systemService } from '@/service/system';
import { ref, reactive, computed, onMounted } from 'vue';
import type { FormInstance, CarouselInstance } from 'element-plus';

const { t } = useI18n();

const formRef = ref<FormInstance>();
const form = reactive({
	username: '',
	nickname: '',
	sex: Sex.MALE,
	telephone: '',
	email: '',
	captchaId: '',
	captchaValue: '',
	password: '',
	confirmPassword: '',
	agree: false,
});

const rules = computed(() => {
	return {
		username: [
			validator.textRequired(),
			validator.lengthRange(3, 32),
			validator.onlyLettersAndNumbers(),
		],
		nickname: [
			validator.textRequired(),
			validator.lengthRange(1, 32),
			validator.onlyLettersNumbersAndChinese()
		],
		sex: [validator.textRequired()],
		telephone: [validator.textRequired(), validator.telephone()],
		email: [validator.textRequired(), validator.email()],
		captchaId: [validator.textRequired()],
		captchaValue: [validator.textRequired(), validator.lengthRange(4, 4)],
		password: [validator.textRequired(), validator.lengthRange(5, 32)],
		confirmPassword: [
			validator.textRequired(),
			validator.lengthRange(5, 32),
			{
				validator: validator.textEqual,
				trigger: 'blur',
				transform: (value: any) => {
					return {
						text1: form.password,
						text2: form.confirmPassword,
					};
				},
			},
		],
		agree: [
			{
				validator: (rule: any, value: any, callback: any) => {
					if (!value) {
						callback(new Error());
					} else {
						callback();
					}
				},
			},
		],
	};
});

const register = () => {
	formRef.value?.validate((valid: boolean, fields: any) => {
		if (valid) {
			// 用假接口模拟注册
			setTimeout(() => {
				console.log('mock register:', {
					username: form.username,
					nickname: form.nickname,
					sex: form.sex,
					password: form.password,
					email: form.email,
					telephone: form.telephone,
				});
				ElMessage.success(t('pages.register.registerSuccess'));
				emits('to_login');
			}, 500);
		} else {
			if ('agree' in fields) {
				ElMessage.error(t('pages.register.readAgreementFirst'));
			}
		}
	});
};

const carouselRef = ref<CarouselInstance>();
const previousPage = () => {
	carouselRef.value?.prev();
};

const nextPage = () => {
	switch (carouselRef.value?.activeIndex) {
		case 0:
			formRef.value?.validateField(['username', 'nickname', 'sex'], (valid, fields) => {
				if (valid) {
					carouselRef.value?.next();
				}
			});
			break;
		case 1:
			formRef.value?.validateField(['telephone', 'email', 'captchaValue'], (valid, fields) => {
				if (valid) {
					carouselRef.value?.next();
				}
			});
		default:
			break;
	}
};

onMounted(() => {
	loadImageCaptcha();
});

const imageCaptcha = ref<string>('');
const loadImageCaptcha = () => {
	// 用假数据模拟验证码
	form.captchaId = 'mock-captcha-id';
	imageCaptcha.value = 'iVBORw0KGgoAAAANSUhEUgAAAAUA' // 这里可以放一段base64图片字符串
		+ '...'; // 省略，实际可用一段有效base64图片
};

// const sendVerficiation = () => {
// 	ElMessage.success({ message: t('common.captchaSent') });
// };

const emits = defineEmits(['to_login']);
</script>

<template>
	<el-card class="w-[60%] max-w-500px">
		<div class="text-center m-20px">
			<span class="text-2xl">{{ $t('pages.register.title') }}</span>
		</div>

		<el-form label-position="top" :model="form" :rules="rules" ref="formRef">
			<el-carousel ref="carouselRef" :autoplay="false" :loop="false" arrow="never" indicator-position="none">
				<el-carousel-item class="w-full h-full flex flex-col justify-center items-center">
					<el-form-item :label="$t('user.username')" prop="username">
						<el-input :placeholder="$t('user.usernamePlaceholder')" v-model="form.username" clearable>
							<template #prefix>
								<el-icon>
									<User />
								</el-icon>
							</template>
						</el-input>
					</el-form-item>

					<el-form-item :label="$t('user.nickname')" prop="nickname">
						<el-input :placeholder="$t('user.nicknamePlaceholder')" v-model="form.nickname" clearable>
							<template #prefix>
								<el-icon>
									<User />
								</el-icon>
							</template>
						</el-input>
					</el-form-item>

					<el-form-item :label="$t('user.sex')" prop="sex">
						<el-select v-model="form.sex" :placeholder="$t('user.sexPlaceholder')">
							<template #label="{ label, value }">
								<div class="flex justify-start items-center gap-10px">
									<span>{{ label }}</span>
									<el-icon>
										<Icon :icon="SexMap[value as keyof typeof SexMap].icon" />
									</el-icon>
								</div>
							</template>
							<el-option v-for="[key, value] in Object.entries(SexMap)" :label="value.label" :value="key">
								<div class="flex justify-start items-center gap-10px">
									<span>{{ value.label }}</span>
									<el-icon>
										<Icon :icon="value.icon" />
									</el-icon>
								</div>
							</el-option>
						</el-select>
					</el-form-item>
				</el-carousel-item>

				<el-carousel-item>
					<el-form-item :label="$t('user.telephone')" prop="telephone">
						<el-input :placeholder="$t('user.telephonePlaceholder')" v-model="form.telephone" clearable>
							<template #prefix>
								<el-icon>
									<Phone />
								</el-icon>
							</template>
						</el-input>
					</el-form-item>

					<el-form-item :label="$t('user.email')" prop="email">
						<el-input :placeholder="$t('user.emailPlaceholder')" v-model="form.email" clearable>
							<template #prefix>
								<el-icon>
									<Phone />
								</el-icon>
							</template>
						</el-input>
					</el-form-item>

					<el-form-item :label="$t('common.captcha')" prop="captchaValue">
						<div class="w-full flex justify-between items-center gap-20px">
							<el-input :placeholder="$t('common.captchaPlaceholder')" v-model="form.captchaValue"
								clearable>
								<template #prefix>
									<el-icon>
										<Icon icon="mingcute:safety-certificate-fill" />
									</el-icon>
								</template>
							</el-input>
							<el-tooltip :content="$t('common.clickToRefresh')">
								<el-image class="cursor-pointer" :src="`data:image/png;base64,${imageCaptcha}`"
									@click="loadImageCaptcha" />
							</el-tooltip>
						</div>
					</el-form-item>
				</el-carousel-item>

				<el-carousel-item>
					<el-form-item class="w-full" :label="$t('user.password')" prop="password">
						<PasswordInput :showStrength="true" :placeholder="$t('user.passwordPlaceholder')"
							v-model="form.password" />
					</el-form-item>
					<el-form-item class="w-full" :label="$t('user.confirmPassword')" prop="confirmPassword">
						<PasswordInput :showStrength="true" :placeholder="$t('user.confirmPasswordPlaceholder')"
							v-model="form.confirmPassword" />
					</el-form-item>

					<el-form-item class="w-full" prop="agree">
						<el-checkbox v-model="form.agree" />
						<span>{{ $t('pages.register.readAndAgree') }}</span>
						&nbsp
						<el-link type="primary" href="https://baidu.com" target="_blank" :underline="false">
							{{ $t('pages.register.termAndCondition') }}
						</el-link>
					</el-form-item>
				</el-carousel-item>
			</el-carousel>
		</el-form>

		<div class="w-full flex justify-between items-center">
			<el-button class="w-full" type="primary" @click="previousPage" :disabled="carouselRef?.activeIndex === 0">
				{{ $t('common.previous') }}
			</el-button>

			<el-button class="w-full" type="primary" @click="nextPage" :disabled="carouselRef?.activeIndex === 2">
				{{ $t('common.next') }}
			</el-button>

			<el-button class="w-full" type="success" @click="register" :disabled="carouselRef?.activeIndex !== 2">
				{{ $t('pages.register.title') }}
			</el-button>
		</div>

		<div class="w-full mt-20px">
			<el-button class="w-full" @click="emits('to_login')">
				{{ $t('pages.register.hasAccount') }}
			</el-button>
		</div>
	</el-card>
</template>

<style scoped lang="less">
.el-checkbox {
	margin-right: 10px;
}
</style>
