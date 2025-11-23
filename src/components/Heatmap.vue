<script setup>
import { ref, onMounted, watch } from 'vue';

// 父组件传入的热力图点和地图中心位置
const props = defineProps({
  points: Array,
  center: Object
});

const map = ref(null);

onMounted(() => {
  // 检查 BMap 是否已加载
  if (typeof BMap !== 'undefined') {
    // 初始化百度地图
    map.value = new BMap.Map('map');
    const centerPoint = new BMap.Point(props.center.lng, props.center.lat);
    map.value.centerAndZoom(centerPoint, 12);

    // 添加热力图
    const heatmapOverlay = new BMapLib.HeatmapOverlay({ radius: 20 });
    map.value.addOverlay(heatmapOverlay);
    heatmapOverlay.setDataSet({ data: props.points, max: 100 });
  } else {
    console.error("BMap 未定义，请检查百度地图 SDK 是否已正确加载。");
  }
});

// 当中心坐标变化时更新地图中心
watch(
  () => props.center,
  (newCenter) => {
    if (map.value) {
      const newPoint = new BMap.Point(newCenter.lng, newCenter.lat);
      map.value.setCenter(newPoint);
    }
  }
);
</script>

<template>
  <div class="container" id="map" style="width: 100%; height: 100%"></div>
</template>


<style scoped lang="scss">
.container {
  width: 100vw;
  height: 80vh;
}
</style>