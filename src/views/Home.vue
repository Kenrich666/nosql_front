<template>
  <div class="app-container">
    <div class="page-title">数据概览</div>

    <div class="stat-grid">
      <div class="stat-item">
        <div class="stat-label">最高评分</div>
        <div class="stat-value">{{ stats.max || 0 }}</div>
      </div>
      <div class="stat-item">
        <div class="stat-label">最低评分</div>
        <div class="stat-value">{{ stats.min || 0 }}</div>
      </div>
      <div class="stat-item">
        <div class="stat-label">平均评分</div>
        <div class="stat-value">{{ formatNumber(stats.avg) }}</div>
      </div>
      <div class="stat-item">
        <div class="stat-label">中位数</div>
        <div class="stat-value">{{ formatNumber(stats.median) }}</div>
      </div>
      <div class="stat-item">
        <div class="stat-label">众数 (出现最多)</div>
        <div class="stat-value">{{ getTopMode(stats.mode) }}</div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">实验说明</div>
      <div style="color: #606266; padding: 10px 0;">
        <p>欢迎进入 NoSQL 景区数据分析系统。</p>
        <p>本系统基于 MongoDB 存储 2025 年全国景区数据，提供多维度的统计分析功能。</p>
        <p>请点击上方导航栏切换不同的分析视图。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import scenicApi from '@/api/scenicApi';

const stats = ref({});

// 获取数据
onMounted(async () => {
  try {
    const res = await scenicApi.getNums();
    stats.value = res;
  } catch (error) {
    console.error("获取概览数据失败", error);
  }
});

// 工具：格式化数字，保留1位小数
const formatNumber = (num) => {
  if (!num) return 0;
  return Number(num).toFixed(2);
};

// 工具：获取第一个众数
const getTopMode = (modeList) => {
  if (!modeList || modeList.length === 0) return '无';
  // 假设后端返回的是 [{score: 5.0, count: 100}, ...]
  return modeList[0].score;
};
</script>