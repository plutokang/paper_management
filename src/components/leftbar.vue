<template>
  <el-menu
    default-active="1"
    class="el-menu-vertical-demo"
    background-color="#FFFFFF"
    text-color="#303133"
    active-text-color="#409EFF"
    :collapse="isCollapse"
    @open="handleOpen"
    @close="handleClose"
    router
  >
    <!-- 普通用户菜单项 -->
    <template v-if="userType === 'normal'">
      <el-menu-item index="/account-overview">
        <el-icon><Wallet /></el-icon>
        <span>{{ $t('leftbar.accountOverview') }}</span>
      </el-menu-item>
      <el-menu-item index="/home">
        <el-icon><House /></el-icon>
        <span>{{ $t('leftbar.home') }}</span>
      </el-menu-item>
      <el-menu-item index="/transaction-order">
        <el-icon><Document /></el-icon>
        <span>{{ $t('leftbar.transactionOrder') }}</span>
      </el-menu-item>
      <el-menu-item index="/coupon-user-console">
        <el-icon><Discount /></el-icon>
        <span>{{ $t('leftbar.couponDetails') }}</span>
      </el-menu-item>
      <el-menu-item index="/user-links">
        <el-icon><Link /></el-icon>
        <span>资源链接</span>
      </el-menu-item>
    </template>

    <!-- 模型提供方菜单项 -->
    <template v-if="userType === 'model'">
      <el-menu-item index="/home">
        <el-icon><House /></el-icon>
        <span>{{ $t('leftbar.home') }}</span>
      </el-menu-item>
      <el-menu-item index="/addmodel">
        <el-icon><Plus /></el-icon>
        <span>{{ $t('leftbar.addmodel') }}</span>
      </el-menu-item>
      <el-menu-item index="/managemodel">
        <el-icon><Setting /></el-icon>
        <span>{{ $t('leftbar.managemodel') }}</span>
      </el-menu-item>
      <el-menu-item index="/userconsole">
        <el-icon><Monitor /></el-icon>
        <span>{{ $t('leftbar.userconsole') }}</span>
      </el-menu-item>
      <el-menu-item index="/order">
        <el-icon><List /></el-icon>
        <span>{{ $t('leftbar.order') }}</span>
      </el-menu-item>
    </template>

    <!-- 算力提供方菜单项 -->
    <template v-if="userType === 'compute'">
      <el-menu-item index="/home">
        <el-icon><House /></el-icon>
        <span>{{ $t('leftbar.home') }}</span>
      </el-menu-item>
      <el-menu-item index="/addcompute">
        <el-icon><Plus /></el-icon>
        <span>{{ $t('leftbar.addcompute') }}</span>
      </el-menu-item>
      <el-menu-item index="/managecompute">
        <el-icon><Setting /></el-icon>
        <span>{{ $t('leftbar.managecompute') }}</span>
      </el-menu-item>
      <el-menu-item index="/computeuserconsole">
        <el-icon><Monitor /></el-icon>
        <span>{{ $t('leftbar.computeuserconsole') }}</span>
      </el-menu-item>
      <el-menu-item index="/computeorder">
        <el-icon><List /></el-icon>
        <span>{{ $t('leftbar.computeorder') }}</span>
      </el-menu-item>
    </template>

    <!-- 管理员菜单项 -->
    <template v-if="userType === 'admin'">
      <el-menu-item index="/appeal-management">
        <el-icon><Message /></el-icon>
        <span>申诉管理</span>
      </el-menu-item>
    </template>
  </el-menu>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import {
  House,
  Document,
  Setting,
  Plus,
  Monitor,
  List,
  Wallet,
  Discount,
  Link,
  Message
} from '@element-plus/icons-vue';

const isCollapse = ref(false);
const userType = ref('normal'); // 默认为普通用户

onMounted(() => {
  // 从本地存储获取用户类型
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    try {
      const parsedUserInfo = JSON.parse(userInfo);
      userType.value = parsedUserInfo.userType || 'normal';
    } catch (error) {
      console.error('解析用户信息失败:', error);
    }
  }
});

const handleOpen = (key: string, keyPath: string[]) => {
  console.log(key, keyPath);
};

const handleClose = (key: string, keyPath: string[]) => {
  console.log(key, keyPath);
};
</script>

<style scoped>
.el-menu-vertical-demo {
  width: 15%;
  height: 100vh;
}
</style>
