<script setup lang="ts">
import { onMounted, ref } from 'vue';
import LoginView from './Login/Login.vue';
import Logo from '@/assets/images/logo.png';
import RegisterView from './Register/Register.vue';
import { ThemeSwitch } from '@/components/ThemeSwitch';
import { LocaleDropDown } from '@/components/LocaleDropDown';
import HomeBackground from '@/assets/images/bg-home.svg';
import ForgetPasswordView from './ForgetPassword/ForgetPassword.vue';

const page = ref('login');

const toLogin = () => {
	page.value = 'login';
};

const toRegister = () => {
	page.value = 'register';
};

const toForgetPassword = () => {
	page.value = 'forgetPassword';
};

onMounted(() => {
});
</script>
<template>
	<div class="flex w-full h-full">
		<div class="flex flex-col w-[55%] h-full bg-[#353E54]">
			<div class="flex w-full h-100px items-center">
				<el-image class="h-50px ml-30px" :src="Logo" />
				<span class="text-2xl ml-20px text-white font-bold">
					<span>{{ $t('common.systemName') }}</span>
				</span>
			</div>
			<div class="flex flex-col w-full h-[calc(100%-200px)] justify-center items-center">
				<img class="h-400px" :src="HomeBackground" />
				<span class="text-xl text-white">{{ $t('pages.home.welcome') }}</span>
			</div>
			<div class="w-full h-100px"></div>
		</div>
		<div class="flex flex-col w-[45%] h-full justify-center items-center">
			<div class="flex w-full h-[10%] justify-end items-center">
				<ThemeSwitch class="mr-10px" />
				<LocaleDropDown class="mr-50px" />
			</div>
			<div class="flex flex-col w-full h-[85%] justify-center items-center">
				<LoginView v-if="page === 'login'" @to_register="toRegister" @to_forget_password="toForgetPassword" />
				<!-- <RegisterView v-else-if="page === 'register'" @to_login="toLogin" /> -->
				<ForgetPasswordView v-else-if="page === 'forgetPassword'" @to_login="toLogin" />
			</div>
			<div class="w-full h-[5%] flex justify-center items-center font-light">
				<span>{{ $t('common.copyright') }}</span>
			</div>
		</div>
	</div>
</template>
<style lang="less" scoped></style>
