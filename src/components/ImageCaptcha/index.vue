<script setup lang="ts">
import { ref, onMounted } from 'vue';

interface Props {
  modelValue: string;
  captchaId?: string;
}

interface Emits {
  (e: 'update:modelValue', value: string): void;
  (e: 'update:captchaId', value: string): void;
  (e: 'code-generated', code: string): void;  // 添加新的emit类型
}

const props = defineProps<Props>();
const emits = defineEmits<Emits>();

const imageCaptcha = ref('');

const generateRandomCode = () => {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = '';
  for (let i = 0; i < 4; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const generateCaptchaImage = (code: string): string => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  
  // 设置画布大小
  canvas.width = 100;
  canvas.height = 40;
  
  // 填充白色背景
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // 绘制干扰线
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `rgb(${Math.random() * 255},${Math.random() * 255},${Math.random() * 255})`;
    ctx.beginPath();
    ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
    ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
    ctx.stroke();
  }
  
  // 绘制验证码文字
  ctx.font = 'bold 24px Arial';
  ctx.textBaseline = 'middle';
  
  // 随机颜色和位置绘制每个字符
  for (let i = 0; i < code.length; i++) {
    ctx.fillStyle = `rgb(${Math.random() * 150},${Math.random() * 150},${Math.random() * 150})`;
    ctx.fillText(
      code[i],
      20 + i * 20,
      20 + Math.random() * 8 - 4
    );
  }
  
  // 添加一些随机点
  for (let i = 0; i < 50; i++) {
    ctx.fillStyle = `rgb(${Math.random() * 255},${Math.random() * 255},${Math.random() * 255})`;
    ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 1, 1);
  }
  
  return canvas.toDataURL('image/png').split(',')[1];
};

const loadImageCaptcha = () => {
  const code = generateRandomCode();
  const captchaId = 'test-captcha-id';
  imageCaptcha.value = generateCaptchaImage(code);
  emits('update:captchaId', captchaId);
  emits('code-generated', code);  // 发送生成的验证码
};

onMounted(() => {
  loadImageCaptcha();
});

defineExpose({ loadImageCaptcha });
</script>

<template>
  <div class="w-full flex justify-between items-center gap-20px">
    <el-input :placeholder="$t('common.captchaPlaceholder')" :model-value="modelValue"
      @update:modelValue="(val: string) => emits('update:modelValue', val)" clearable>
      <template #prefix>
        <el-icon>
          <Icon icon="mingcute:safety-certificate-fill" />
        </el-icon>
      </template>
    </el-input>
    <el-tooltip :content="$t('common.clickToRefresh')" placement="top">
      <el-image class="cursor-pointer" :src="`data:image/png;base64,${imageCaptcha}`" @click="loadImageCaptcha" />
    </el-tooltip>
  </div>
</template>