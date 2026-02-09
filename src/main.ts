import 'virtual:windi.css';
import '@/assets/styles/main.css';
import 'element-plus/dist/index.css';
import 'element-plus/theme-chalk/dark/css-vars.css';

import App from '@/App.vue';
import router from '@/router';
import { createApp } from 'vue';
import { Icon } from '@iconify/vue';
import ElementPlus from 'element-plus';
// 用细致的导入解决global is not defined问题
// import SockJS from "sockjs-client/dist/sockjs";
// import Stomp from "stompjs";
import { setupStore } from '@/stores';
import { setupI18n } from '@/plugins/vueI18n';
import * as ElementPlusIconsVue from '@element-plus/icons-vue';
import { install as VueMonacoEditorPlugin } from '@guolao/vue-monaco-editor';
import { addAPIProvider } from '@iconify/vue';

const initialize = async () => {
	const app = createApp(App);

	app.use(router);
	app.use(ElementPlus, {
		size: 'large',
	});

	setupStore(app);
	await setupI18n(app);

	addAPIProvider('', {
		resources: ['http://10.61.248.12:3000'],
	});

	app.use(VueMonacoEditorPlugin);

	app.component('Icon', Icon);

	for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
		app.component(key, component);
	}

	app.mount('#app');
};

initialize().catch(err => {
	console.error('Failed to');
});
