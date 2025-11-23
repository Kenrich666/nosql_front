<template>
  <div class="app-container">
    <div class="page-title">综合统计分析</div>

    <div class="card">
      <div class="card-header">各星级景区平均评分对比</div>
      <div ref="barChartRef" class="chart-box"></div>
    </div>

    <div class="card">
      <div class="card-header">游客评论满意度分布</div>
      <div ref="pieChartRef" class="chart-box"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import * as echarts from 'echarts';
import scenicApi from '@/api/scenicApi';

// DOM 引用
const barChartRef = ref(null);
const pieChartRef = ref(null);

onMounted(async () => {
  initBarChart();
  initPieChart();
});

// 1. 初始化柱状图 (星级 vs 评分)
const initBarChart = async () => {
  try {
    const data = await scenicApi.getScoreByStarLevel();
    // 数据转换: 提取 x轴(星级) 和 y轴(分数)
    const xData = data.map(item => item.starLevel || '未评级');
    const yData = data.map(item => item.avgScore.toFixed(2));

    const chart = echarts.init(barChartRef.value);
    chart.setOption({
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: xData, name: '星级' },
      yAxis: { type: 'value', name: '平均评分', max: 5 },
      series: [{
        data: yData,
        type: 'bar',
        barWidth: '40%',
        itemStyle: { color: '#409eff' },
        label: { show: true, position: 'top' }
      }]
    });
  } catch (e) {
    console.error(e);
  }
};

// 2. 初始化饼图 (评论分布)
const initPieChart = async () => {
  try {
    const data = await scenicApi.getReviewDistribution();
    // 数据转换: ECharts 饼图需要 { name: '...', value: ... }
    const pieData = data.map(item => ({
      name: item.score + '分',
      value: item.count
    }));

    const chart = echarts.init(pieChartRef.value);
    chart.setOption({
      tooltip: { trigger: 'item' },
      legend: { orient: 'vertical', left: 'left' },
      series: [{
        name: '评分分布',
        type: 'pie',
        radius: '60%',
        data: pieData,
        emphasis: {
          itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0, 0, 0, 0.5)' }
        }
      }]
    });
  } catch (e) {
    console.error(e);
  }
};
</script>