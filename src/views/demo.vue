<template>
    <!-- 下方图表展示 -->
    <div class="container" id="mapContainer"></div>
</template>

<script setup>
import * as echarts from 'echarts';
// 请确保在引入百度地图扩展之前已经引入百度地图 JS API 脚本并成功加载
// https://api.map.baidu.com/api?v=3.0&ak=你申请的AK
import 'echarts/extension/bmap/bmap';
import { inject } from 'vue';
import 'echarts/extension/bmap/bmap';

const axios = inject("axios");
var ROOT_PATH = 'https://echarts.apache.org/examples';
var app = {};

axios.get("http://localhost:8088/examples").then((res) => {

    var points = [].concat.apply(
        [],
        res.data.map(function (track) {
            return track.map(function (seg) {
                return seg.coord.concat([1]);
            });
        })
    );
    console.log(points)
    var chartDom = document.getElementById('mapContainer');
    var myChart = echarts.init(chartDom);
    var option;

    myChart.setOption(
        (option = {
            animation: false,
            bmap: {
                // center: [116.4034138534206, 39.924091367210636],
                center: [120.13066322374, 30.240018034923],
                zoom: 14,
                roam: true
            },
            visualMap: {
                show: false,
                top: 'top',
                min: 0,
                max: 5,
                seriesIndex: 0,
                calculable: true,
                inRange: {
                    color: ['blue', 'blue', 'green', 'yellow', 'red']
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

});


</script>

<style scoped>
.select-container {
    width: 20vw;
    /* 设置宽度为视口的 30% */
    margin: 0 auto;
    /* 水平居中 */
    text-align: center;
}

.container {
    width: 100vw;
    height: 80vh;
}
</style>