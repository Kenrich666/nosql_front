<template>
    <!-- 上方选择框 -->
    <div class="select-container">
        <el-select v-model="selectedOption" @change="loadHeatmapData" placeholder="选择城市">
            <el-option v-for="(city, index) in cities" :key="index" :label="city" :value="city"></el-option>
        </el-select>
    </div>

    <!-- 下方图表展示 -->
    <div class="container" id="mapContainer"></div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { ElSelect, ElOption } from 'element-plus';
import { inject } from 'vue';
import * as echarts from 'echarts';
import 'echarts/extension/bmap/bmap';

const axios = inject("axios");

// 城市选项
const cities = ["北京", "天津"];

// 选择的城市
const selectedOption = ref("北京");

// 中心坐标点
const centerPoint = ref({ lat: 39.924091367210636, lng: 116.4034138534206 }); // 默认北京坐标

// 热力图数据点
const heatPoints = ref([]);

// 根据选择的城市加载热力图数据
const loadHeatmapData = async () => {
    try {
        const city = selectedOption.value;
        // 根据选择的城市更新地图中心点
        centerPoint.value = city === "北京"
            ? { lat: 39.924091367210636, lng: 116.4034138534206 }  // 北京坐标
            : { lat: 39.091091397203265, lng: 117.2080874529742 }; // 天津坐标

        // 从后台请求热力图数据
        const response = await axios.get(`http://localhost:8088/hotel/coordinate/${city}`);
        heatPoints.value = response.data.map(point => [point.lng, point.lat, 1]);

        // console.log(heatPoints.value);
        // map(centerPoint.value, p);
        map(centerPoint.value, heatPoints.value);

    } catch (error) {
        console.error("获取热力图数据失败:", error);
    }
};

// 监听选择的城市变化并加载数据
watch(selectedOption, loadHeatmapData);

// 页面加载时默认展示第一个城市的热力图
// onMounted(loadHeatmapData);

function map(centerPoint, points) {

    let myChart = echarts.init(document.getElementById('mapContainer'));

    let option;
    myChart.setOption(
        (option = {
            animation: false,
            bmap: {
                center: [centerPoint.lng, centerPoint.lat],
                zoom: 14,
                roam: true
            },
            visualMap: {
                show: false,
                top: 'top',
                min: 0,
                max: 3,
                seriesIndex: 0,
                calculable: true,
                inRange: {
                    color: ['blue', 'green','yellow', 'red']
                }
            },
            series: [
                {
                    type: 'heatmap',
                    coordinateSystem: 'bmap',
                    data: points,
                    pointSize: 5,
                    blurSize: 6
                }
            ]
        })
    );
    // 添加百度地图插件
    var bmap = myChart.getModel().getComponent('bmap').getBMap();
    bmap.addControl(new BMap.MapTypeControl());
    option && myChart.setOption(option);
}



onMounted(() => {
    loadBaiduMap().then(() => {
        loadHeatmapData(); // 加载热力图数据并初始化地图
    }).catch(error => {
        console.error("百度地图 API 加载失败:", error);
    });
});

function loadBaiduMap() {
    return new Promise((resolve, reject) => {
        if (typeof BMap !== "undefined") {
            resolve();
            return;
        }
        const script = document.createElement("script");
        script.src = `https://api.map.baidu.com/api?v=3.0&ak=66OPmvJifjJDALqDdWhjZtgy3yPX3iCN`;
        script.async = true;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

</script>

<style scoped>
.select-container {
    width: 20vw;
    /* 设置宽度为视口的 30% */
    margin: 0 auto 10px;
    /* 水平居中 */
    text-align: center;
}

.container {
    width: 100vw;
    height: 80vh;
}

.container,
#allmap {
    width: 98vw;
    height: 82vh;
    overflow: hidden;
    margin: auto;
    position: absolute;
}
</style>