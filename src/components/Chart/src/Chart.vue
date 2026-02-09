<script lang="ts" setup>
import VChart from 'vue-echarts';
import { useDark } from '@vueuse/core';

const isDark = useDark();
</script>
<template>
    <v-chart :theme="isDark ? 'dark' : 'light'" />
</template>
<style lang="less" scoped></style>
