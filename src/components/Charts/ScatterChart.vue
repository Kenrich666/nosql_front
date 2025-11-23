<template>
  <div ref="chartRef" :style="{ width: width, height: height }"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import * as echarts from 'echarts';

const props = defineProps({
  // 数据格式: [[gdpValue, countValue, 'cityName'], ...]
  data: {
    type: Array,
    required: true,
    default: () => []
  },
  xName: {
    type: String,
    default: 'X轴'
  },
  yName: {
    type: String,
    default: 'Y轴'
  },
  width: {
    type: String,
    default: '100%'
  },
  height: {
    type: String,
    default: '400px'
  }
});

const chartRef = ref(null);
let myChart = null;

const initChart = () => {
  if (!chartRef.value) return;
  if (myChart) myChart.dispose();

  myChart = echarts.init(chartRef.value);
  setOptions();
  window.addEventListener('resize', resizeChart);
};

const setOptions = () => {
  if (!myChart) return;

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: function (params) {
        // 自定义 tooltip 显示详细信息
        // params.data 对应 [x, y, name]
        const name = params.data[2] || '-';
        const xVal = params.data[0];
        const yVal = params.data[1];
        return `<div style="margin-bottom:5px;font-weight:bold;color:#333">${name}</div>
                ${props.xName}: ${xVal}<br/>
                ${props.yName}: ${yVal}`;
      },
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      borderColor: '#ccc',
      borderWidth: 1,
      textStyle: {
        color: '#333'
      }
    },
    grid: {
      left: '5%',
      right: '10%',
      bottom: '10%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'value',
      name: props.xName,
      nameLocation: 'middle',
      nameGap: 30,
      scale: true, // 不强制包含0刻度
      splitLine: {
        lineStyle: {
          type: 'dashed'
        }
      }
    },
    yAxis: {
      type: 'value',
      name: props.yName,
      nameLocation: 'middle',
      nameGap: 40,
      splitLine: {
        lineStyle: {
          type: 'dashed'
        }
      }
    },
    series: [
      {
        symbolSize: 20,
        data: props.data,
        type: 'scatter',
        itemStyle: {
          color: 'rgba(230, 162, 60, 0.8)', // 橙色半透明
          shadowBlur: 10,
          shadowColor: 'rgba(230, 162, 60, 0.5)'
        },
        // 在点旁边显示名字
        label: {
          show: true,
          formatter: function (param) {
            return param.data[2];
          },
          position: 'top',
          fontSize: 11,
          color: '#666'
        }
      }
    ]
  };

  myChart.setOption(option);
};

const resizeChart = () => {
  myChart && myChart.resize();
};

watch(() => props.data, () => {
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