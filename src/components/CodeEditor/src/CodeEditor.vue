<script setup lang="ts">
import { ref, shallowRef } from 'vue';
import { useDark } from '@vueuse/core';
import * as monaco from 'monaco-editor';
import { computedAsync } from '@vueuse/core';
import * as prettier from 'prettier/standalone';
import { loader } from '@guolao/vue-monaco-editor';
import prettierPluginXml from '@prettier/plugin-xml';
import prettierPluginHtml from 'prettier/plugins/html';
import prettierPluginBabel from 'prettier/plugins/babel';
import prettierPluginEstree from 'prettier/plugins/estree';
import prettierPluginTypeScript from 'prettier/plugins/typescript';
import editorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import cssWorker from 'monaco-editor/esm/vs/language/css/css.worker?worker';
import htmlWorker from 'monaco-editor/esm/vs/language/html/html.worker?worker';
import jsonWorker from 'monaco-editor/esm/vs/language/json/json.worker?worker';
import tsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker';

const isDark = useDark();

const props = defineProps({
	language: {
		type: String,
		required: true
	},
	readOnly: {
		type: Boolean,
		default: false,
	},
});

const code = defineModel() as any;

const formatCode = computedAsync(async () => {
	switch (props.language) {
		case 'plaintext':
		case 'shell':
			return code.value;
		case 'javascript':
			return await prettier.format(code.value, {
				parser: 'typescript',
				plugins: [prettierPluginEstree, prettierPluginTypeScript],
				tabWidth: 4,
				useTabs: true,
			});
		case 'html':
			return await prettier.format(code.value, {
				parser: 'html',
				plugins: [prettierPluginBabel, prettierPluginHtml],
				tabWidth: 4,
				useTabs: true,
				singleAttributePerLine: true,
			});
		case 'json':
			return await prettier.format(code.value, {
				parser: 'json',
				plugins: [prettierPluginBabel, prettierPluginEstree],
				tabWidth: 4,
				useTabs: true,
				printWidth: 0
			});
		case 'xml':
			return await prettier.format(code.value, {
				parser: 'xml',
				plugins: [prettierPluginXml],
				tabWidth: 4,
				useTabs: true,
				xmlWhitespaceSensitivity: "ignore",
				singleAttributePerLine: true,
			});
	}
});

const editorRef = shallowRef();
const containerRef = ref();

self.MonacoEnvironment = {
	getWorker(_, label) {
		if (label === 'json') {
			return new jsonWorker();
		}
		if (label === 'css' || label === 'scss' || label === 'less') {
			return new cssWorker();
		}
		if (label === 'html' || label === 'handlebars' || label === 'razor') {
			return new htmlWorker();
		}
		if (label === 'typescript' || label === 'javascript') {
			return new tsWorker();
		}
		return new editorWorker();
	},
};

loader.config({ monaco });

const options = {
	formatOnType: true,
	formatOnPaste: true,
	wordWrap: 'on',
	wrappingStrategy: 'advanced',
	scrollBeyondLastLine: false,
	readOnly: props.readOnly,
	tabSize: 4,
	minimap: {
		enabled: false
	}
};

const handleMount = (editor: any) => {
	editorRef.value = editor;
	editorRef.value.onDidContentSizeChange(() => {
		// const width = Math.max(1000, containerRef.value.clientWidth);
		// const height = Math.min(Math.max(editorRef.value.getContentHeight(), 100), 500);
		// editorRef.value.layout({ width: containerRef.value.clientWidth, height: height });
	});
};


const format = () => {
	editorRef.value?.getAction('editor.action.formatDocument').run();
};

</script>
<template>
	<div class="relative border-1 border-[var(--el-border-color)]" ref="containerRef">
		<ClipboardButton v-if="readOnly" class="!absolute right-20px top-10px z-10" :source="formatCode" />
		<vue-monaco-editor v-if="readOnly" :value="formatCode" :language="language" :options="options"
			:theme="isDark ? 'vs-dark' : 'vs'" @mount="handleMount" />
		<vue-monaco-editor v-else v-model:value="code" :language="language" :options="options"
			:theme="isDark ? 'vs-dark' : 'vs'" @mount="handleMount" />
	</div>
</template>
<style lang="less" scoped></style>
