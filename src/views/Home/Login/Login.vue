<script setup lang="ts">
import axios from 'axios';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from '@/hooks/useI18n';
import { useUserStore } from '@/stores/user';
import { usePermissionStore } from '@/stores/permission';
import { ElNotification } from 'element-plus';
import LoginByPassword from './LoginByPassword.vue';
import { logout } from './api/api';  // 导入登出接口
import { ElMessage } from 'element-plus';

const { t } = useI18n();

const router = useRouter();

const userStore = useUserStore();
const permissionStore = usePermissionStore();

const page = ref('password');

const emits = defineEmits(['to_forget_password', 'login-success', 'login-error']);

const loginByPasswordRef = ref<InstanceType<typeof LoginByPassword>>();


const login = async () => {
  const valid = await loginByPasswordRef.value?.validate();
  if (!valid) return null;  // 验证失败返回 null
  try {
    const result = await loginByPasswordRef.value?.login();
    if (!result) {
      return;
    }
    
    ElNotification.success({
      title: t('pages.login.loginSuccess'),
    });
    // 登录成功后跳转
    router.push({ path: '/application/list' });
  } catch (error) {
    console.error('登录失败：', typeof error);
    ElNotification.error({
      title: t('pages.login.loginFailed'),
      message: (typeof error === 'string') ? error : t('pages.login.loginFailedMessage')
    });
  }
};

</script>

<template>
	<el-card class="w-[60%] max-w-500px">
		<div class="text-center m-20px">
			<span class="text-2xl">{{ $t('pages.login.title') }}</span>
		</div>

		<LoginByPassword v-if="page === 'password'" ref="loginByPasswordRef" />

		<div class="mt-20px">
			<el-button class="w-full" type="primary" @click="login">
				{{ $t('pages.login.title') }}
			</el-button>
		</div>
		<!-- <div class="mt-20px">
			<el-button class="w-full" @click="emits('to_register')">
				{{ $t('pages.register.title') }}
			</el-button>
		</div> -->
	</el-card>
</template>

<style lang="less" scoped>
:deep(.el-divider__text) {
	background-color: var(--el-bg-color-overlay);
}
</style>
