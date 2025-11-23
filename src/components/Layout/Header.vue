<template>
  <div class="header">
    <div class="logo-area">
      <span class="logo-icon">🏔️</span>
      <span class="system-name">NoSQL 景区数据分析系统</span>
    </div>
    <div class="header-right">
      <span class="user-role">管理员</span>
      <span class="logout">退出</span>
    </div>
  </div>
</template>

<script setup>
// 简单的头部，暂无复杂逻辑
</script>

<style scoped>
.header {
  height: 60px;
  background-color: #001529; /* 深色背景 */
  color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
}

.logo-area {
  display: flex;
  align-items: center;
  font-size: 20px;
  font-weight: bold;
}

.logo-icon {
  margin-right: 10px;
  font-size: 24px;
}

.header-right {
  font-size: 14px;
}

.user-role {
  margin-right: 20px;
  opacity: 0.8;
}

.logout {
  cursor: pointer;
  color: #ff4d4f;
}
.logout:hover {
  text-decoration: underline;
}
</style>