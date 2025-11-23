<template>
  <div class="layout-wrapper">
    <Header class="layout-header" />

    <div class="layout-body">
      <Sidebar class="layout-sidebar" />

      <main class="layout-content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<script setup>
import Header from './Header.vue';
import Sidebar from './Sidebar.vue';
</script>

<style scoped>
.layout-wrapper {
  display: flex;
  flex-direction: column;
  height: 100vh; /* 全屏高度 */
  overflow: hidden; /* 防止整个页面出现滚动条，只让内容区滚动 */
}

.layout-header {
  flex-shrink: 0; /* 防止头部被压缩 */
  z-index: 10;
}

.layout-body {
  display: flex;
  flex: 1; /* 占据剩余高度 */
  overflow: hidden;
}

.layout-sidebar {
  flex-shrink: 0;
  z-index: 5;
}

.layout-content {
  flex: 1;
  background-color: #f0f2f5; /* 页面背景灰 */
  padding: 20px;
  overflow-y: auto; /* 内容溢出时出现纵向滚动条 */
}

/* 简单的淡入淡出动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>