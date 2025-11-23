<template>
  <div class="sidebar">
    <div class="menu">
      <router-link to="/" class="menu-item" active-class="active-menu" exact>
        <span class="icon">📊</span>
        <span>数据概览</span>
      </router-link>

      <router-link to="/analysis" class="menu-item" active-class="active-menu">
        <span class="icon">📈</span>
        <span>综合分析</span>
      </router-link>

      <router-link to="/correlation" class="menu-item" active-class="active-menu">
        <span class="icon">🔗</span>
        <span>关联分析</span>
      </router-link>
    </div>
  </div>
</template>

<script setup>
// 侧边栏逻辑
</script>

<style scoped>
.sidebar {
  width: 220px;
  background-color: #ffffff;
  border-right: 1px solid #e6ebf5;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.menu {
  padding-top: 20px;
}

.menu-item {
  display: flex;
  align-items: center;
  height: 50px;
  padding: 0 20px;
  color: #303133;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.3s;
  margin-bottom: 5px;
  border-right: 3px solid transparent; /* 右侧高亮条占位 */
}

.menu-item:hover {
  background-color: #f5f7fa;
  color: #409eff;
}

.icon {
  margin-right: 12px;
  font-size: 18px;
}

/* 路由激活状态样式 */
.active-menu {
  background-color: #ecf5ff;
  color: #409eff;
  font-weight: 600;
  border-right-color: #409eff; /* 显示右侧高亮条 */
}
</style>