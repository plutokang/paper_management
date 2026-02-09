import vue from '@vitejs/plugin-vue';
import WindiCSS from 'vite-plugin-windicss';
import { defineConfig, loadEnv } from 'vite';
import { fileURLToPath, URL } from 'node:url';
import { viteMockServe } from 'vite-plugin-mock';

//
export default defineConfig(({ command, mode }) => {
	let env = {} as any;
	const root = process.cwd();

	if (command === 'build') {
		env = loadEnv(mode, root);
	} else {
		env = loadEnv(process.argv[3] === '--mode' ? process.argv[4] : process.argv[3], root);
	}

	return {
		base: env.VITE_BASE_PATH,
		plugins: [
			vue(),
			WindiCSS(),
			viteMockServe({
				ignore: /^\_/,
				mockPath: 'mock',
				enable: command === 'serve',
			}),
		],
		resolve: {
			alias: {
				'@': fileURLToPath(new URL('./src', import.meta.url)),
			},
		},
		build: {
			outDir: env.VITE_OUT_DIR || 'dist',
			sourcemap: false,
		},
		server: {
			// 运行整个前端代码后，就是根据这个host得出的本地和服务器网址超链接。
			// 设置为 '0.0.0.0' 允许来自局域网内其他设备的访问，并且会自动显示你的机器在局域网中的IP地址
			// 如果将 host 设置为 'localhost' 或者 '127.0.0.1'，则开发服务器只会监听本地回环地址，不会生成局域网IP对应的URL
			// 端口号 5173，这是 Vite 的默认端口。如果想要指定一个不同的端口，可以在 server 配置对象中添加 port 属性，例如 port: 8080
			host: '0.0.0.0',
			// 添加CORS配置
			cors: true,
			proxy: {
				'/api': {
					target: 'http://10.70.251.43:9176',
					changeOrigin: true,
					rewrite: (path) => path.replace(/^\/api/, ''),
					headers: {
						'Access-Control-Allow-Origin': '*',
						'Access-Control-Allow-Methods': 'GET,PUT,POST,DELETE,PATCH,OPTIONS',
						'Access-Control-Allow-Headers': 'Content-Type, Authorization, csrftoken'
					}
				}
			},
		},
		css: {
			preprocessorOptions: {
				less: {
					javascriptEnable: true,
				},
			},
		},
	};
});
