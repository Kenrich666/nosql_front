<template>
  <div class="app-container">
    <div class="page-title">关联分析 (GDP vs 5A景区数量)</div>

    <div class="card">
      <div class="card-header">城市经济(GDP)与5A景区数量散点图</div>
      <div ref="scatterChartRef" class="chart-box" style="height: 500px;"></div>
      <div style="margin-top: 10px; font-size: 12px; color: #999; text-align: center;">
        *注：横轴为城市GDP(亿元)，纵轴为该城市拥有5A级景区的数量
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import * as echarts from 'echarts';
import scenicApi from '@/api/scenicApi';
import { CITY_GDP } from '@/utils/gdpData'; // 导入本地 GDP 数据

const scatterChartRef = ref(null);

onMounted(async () => {
  await initScatterChart();
});

const initScatterChart = async () => {
  try {
    // 1. 从后端获取景区数量数据
    // 返回格式: [{ city: "北京", count: 12 }, ...]
    const spotData = await scenicApi.get5ASpotCounts();

    // 2. 结合本地 GDP 数据进行数据清洗
    // ECharts 散点图数据格式: [ [x值, y值, '额外信息'], ... ]
    const chartData = [];

    spotData.forEach(item => {
      const cityName = item.city;
      const spotCount = item.count;
      const gdp = CITY_GDP[cityName]; // 查找 GDP

      // 只有当 GDP 数据存在时才加入图表
      if (gdp) {
        chartData.push([gdp, spotCount, cityName]);
      }
    });

    // 3. 渲染图表
    const chart = echarts.init(scatterChartRef.value);
    chart.setOption({
      tooltip: {
        trigger: 'item',
        formatter: function (params) {
          // 自定义提示框: 城市名 <br/> GDP: ... <br/> 景区数: ...
          const city = params.data[2];
          const gdp = params.data[0];
          const count = params.data[1];
          return `<div style="font-weight:bold">${city}</div>GDP: ${gdp}亿元<br/>5A景区: ${count}个`;
        }
      },
      xAxis: {
        type: 'value',
        name: '城市GDP (亿元)',
        nameLocation: 'middle',
        nameGap: 30,
        scale: true // 不从0开始，自动缩放
      },
      yAxis: {
        type: 'value',
        name: '5A景区数量 (个)',
        nameLocation: 'middle',
        nameGap: 30
      },
      series: [{
        symbolSize: 20, // 散点大小
        data: chartData,
        type: 'scatter',
        itemStyle: {
          color: '#e6a23c',
          shadowBlur: 10,
          shadowColor: 'rgba(230, 162, 60, 0.5)'
        },
        // 显示城市标签
        label: {
          show: true,
          formatter: function (param) {
            return param.data[2]; // 显示城市名
          },
          position: 'top',
          fontSize: 10
        }
      }]
    });

  } catch (e) {
    console.error("加载散点图失败", e);
  }
};
</script>