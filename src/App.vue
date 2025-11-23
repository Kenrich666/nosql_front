<template>
  <MainLayout />
</template>

<script setup>
// 引入布局组件
import MainLayout from '@/components/Layout/MainLayout.vue';
</script>

<style>
/* 此处无需写太多样式，全局样式已在 main.css 中定义
  如果需要对 html, body 做特殊设置，也可以写在这里
*/
#app {
  height: 100vh; /* 确保应用占满全屏 */
}
</style>