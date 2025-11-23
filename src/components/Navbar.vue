<template>
  <el-menu :router="true" mode="horizontal" class="el-menu-demo" background-color="#F0F0F0" text-color="#141414"
    active-text-color="#508CB4" default-active="/">
    <el-menu-item index="/">酒店评分</el-menu-item>
    <el-menu-item index="/second">酒店评分与房间价格</el-menu-item>
    <el-menu-item index="/third">酒店分布热力图</el-menu-item>
    <el-menu-item index="/fourth">酒店数量与房间总数</el-menu-item>
    <el-menu-item index="/fifth">评分与评论以及面积与价格关联分析</el-menu-item>
  </el-menu>
</template>

<script setup>
import { ref } from 'vue';
</script>

<style scoped>
.navbar-container {
  display: flex;
  justify-content: center;
  padding: 10px 0;
}

.el-menu-demo {
  display: flex;
  justify-content: center;
  font-size: 16px;
  width: 100%;
}
.el-menu-item {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  width: 15%;
  font-size: 17px;
}
</style>