<template>
  <el-menu default-active="2" class="el-menu-demo" background-color="#FFFFFF" text-color="#000"
    active-text-color="#409EFF" mode="horizontal" :ellipsis="false">
    <div class="logo" @click="goToHome" style="cursor: pointer;">
      <img src="../assets/logo.png" alt="">
      <h1>{{ $t('header.title') }}</h1>
    </div>

    <div class="user-menu" style="margin-left: auto">
      <!-- 只在普通用户模式下显示购物车图标 -->
      <div v-if="currentUserType === 'normal'" @click="viewCart" class="cart-icon-container" style="cursor: pointer; margin-right: 20px;">
        <el-badge :value="cartItemCount" :hidden="cartItemCount === 0">
          <el-icon :size="24"><ShoppingCart /></el-icon>
        </el-badge>
      </div>
      <el-sub-menu index="1">
        <template #title>{{ $t('header.user') }}{{ username }}</template>
        <el-menu-item index="2-2" @click="logout">{{ $t('header.logout') }}</el-menu-item>
      </el-sub-menu>

      <el-sub-menu index="2">
        <template #title>{{ $t('header.greeting') }}{{ getCurrentUserTypeLabel() }}</template>
        <el-menu-item
          v-for="type in availableUserTypes"
          :key="type.value"
          @click="handleUserTypeChange(type.value)"
        >
          {{ $t(`userTypes.${type.value}`) }}
        </el-menu-item>
      </el-sub-menu>
    </div>
  </el-menu>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, onBeforeUnmount } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { selectCartItem } from '@/API/api';
import mitt from 'mitt';
import { ShoppingCart } from '@element-plus/icons-vue';

declare global {
  interface Window {
    emitter: ReturnType<typeof mitt>;
  }
}

const router = useRouter();
const { locale, t } = useI18n();
const username = ref('');
const currentUserType = ref('');
const availableUserTypes = ref<Array<{ value: string; label: string }>>([]);
const selectVisible = ref(false);
const cartItemCount = ref(0);

// 创建事件总线实例，如果全局已存在则使用全局的
const emitter = window.emitter || (window.emitter = mitt());

// 用户类型映射
const userTypeMap = {
  normal: { value: 'normal', label: '普通用户' },
  model: { value: 'model', label: '模型提供方' },
  compute: { value: 'compute', label: '算力提供方' },
  admin: { value: 'admin', label: '管理员' }
} as const;

// 获取当前用户类型的显示标签
const getCurrentUserTypeLabel = () => {
  return t(`userTypes.${currentUserType.value}`);
};

// 新增：跳转到首页
const goToHome = () => {
  router.push('/home');
};

interface CartItem {
  model: any;
  compute: any;
}

// 获取购物车商品数量
const fetchCartItemCount = async () => {
  try {
    // 只有普通用户才需要获取购物车数据
    if (currentUserType.value !== 'normal') {
      cartItemCount.value = 0;
      return;
    }

    const response = await selectCartItem({});

    // 检查响应数据是否有效
    if (!response || !response.array || !Array.isArray(response.array)) {
      console.error('购物车数据格式无效:', response);
      return;
    }

    // 获取模型和算力购物车项目数量总和
    const modelItems = response.array.filter((item: CartItem) => item && item.model !== null);
    const computeItems = response.array.filter((item: CartItem) => item && item.compute !== null);

    // 更新购物车数量
    cartItemCount.value = modelItems.length + computeItems.length;

    console.log('购物车项目数量:', cartItemCount.value);
  } catch (error) {
    console.error('获取购物车数据失败:', error);
  }
};

onMounted(() => {
  // 从本地存储获取用户名
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    try {
      const parsedUserInfo = JSON.parse(userInfo);
      username.value = parsedUserInfo.username || '';
      currentUserType.value = parsedUserInfo.userType || 'normal';

      // 设置可选的用户类型（排除当前类型）
      availableUserTypes.value = Object.values(userTypeMap).filter(
        type => type.value !== currentUserType.value
      );
    } catch (error) {
      console.error('解析用户信息失败:', error);
    }
  }

  // 获取购物车数量
  fetchCartItemCount();

  // 监听购物车更新事件
  emitter.on('cart-updated', () => {
    console.log('监听到购物车更新事件，刷新购物车数量');
    fetchCartItemCount();
  });
});

// 组件卸载前移除事件监听
onBeforeUnmount(() => {
  emitter.off('cart-updated');
});

const logout = () => {
  // 清除本地存储的token和用户信息
  localStorage.removeItem('token');
  localStorage.removeItem('userInfo');
  // 跳转到登录页
  router.push('/login');
};

// 处理下拉框可见性变化
const handleVisibleChange = (visible: boolean) => {
  selectVisible.value = visible;
};

// 处理用户类型变更
const handleUserTypeChange = (newType: string) => {
  // 更新本地存储中的用户类型
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
  userInfo.userType = newType;
  localStorage.setItem('userInfo', JSON.stringify(userInfo));

  // 手动关闭下拉框
  selectVisible.value = false;

  // 使用 window.location 直接跳转到首页并刷新
  window.location.href = '/home';
};

// 新增：查看购物车
const viewCart = () => {
  router.push({ name: 'CartDetails' });
};
</script>

<style scoped>
.el-menu-demo {
  height: 50px;
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000000;
  font-size: large;
  width: 15%;
}

.logo img {
  height: 35px;
  margin-right: 10px;
}

.user-menu {
  display: flex;
  align-items: center;
  gap: 20px;
}

.cart-icon-container {
  position: relative;
  display: inline-flex;
}
</style>
