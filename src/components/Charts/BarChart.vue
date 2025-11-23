<template>
  <div ref="chartRef" :style="{ width: width, height: height }"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import * as echarts from 'echarts';

const props = defineProps({
  // x轴标签数组，如 ['5A', '4A', '3A']
  xData: {
    type: Array,
    required: true,
    default: () => []
  },
  // y轴数值数组，如 [4.9, 4.5, 4.2]
  yData: {
    type: Array,
    required: true,
    default: () => []
  },
  // 图表标题 (可选)
  title: {
    type: String,
    default: ''
  },
  width: {
    type: String,
    default: '100%'
  },
  height: {
    type: String,
    default: '350px'
  }
});

const chartRef = ref(null);
let myChart = null;

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return;

  // 避免重复初始化
  if (myChart) {
    myChart.dispose();
  }

  myChart = echarts.init(chartRef.value);
  setOptions();

  // 监听窗口大小改变
  window.addEventListener('resize', resizeChart);
};

// 设置配置项
const setOptions = () => {
  if (!myChart) return;

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: props.xData,
      axisTick: { alignWithLabel: true }
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: props.title || '数值',
        type: 'bar',
        barWidth: '40%',
        data: props.yData,
        itemStyle: {
          color: '#409eff', // 统一蓝色主题
          borderRadius: [4, 4, 0, 0] // 顶部圆角
        },
        label: {
          show: true,
          position: 'top'
        }
      }
    ]
  };

  myChart.setOption(option);
};

// 响应式大小
const resizeChart = () => {
  myChart && myChart.resize();
};

// 监听数据变化，动态刷新
watch(() => [props.xData, props.yData], () => {
  setOptions();
}, { deep: true });

onMounted(() => {
  initChart();
});

onUnmounted(() => {
  window.removeEventListener('resize', resizeChart);
  if (myChart) myChart.dispose();
});
</script>