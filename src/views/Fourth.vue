<template>
    <div class="select-container">
        <el-select v-model="selectedOption" placeholder="全部" @change="chart">
            <el-option v-for="(item, index) in grades " :key="index" :label="item" :value="item"></el-option>
        </el-select>
    </div>

    <el-row>
        <el-col :span="12">
            <div class="container" id="container1"></div>

        </el-col>
        <el-col :span="12">
            <div class="container" id="container2"></div>
        </el-col>
    </el-row>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue';
import * as echarts from 'echarts';
import { ElSelect, ElOption } from 'element-plus';
import { inject } from 'vue';

const axios = inject("axios");

let grades = ref(["全部"]);

axios.get("http://localhost:8088/hotel/grade").then((res) => {
    grades.value.push(...res.data);
});

const selectedOption = ref('全部');
chart();

axios.get("http://localhost:8088/hotel/countRooms").then((res) => {
    let data = res.data;
    let xLabel = [];
    let yData = [];
    for (let index = 0; index < data.length; index++) {
        xLabel.push(data[index].hotelCityName);
        yData.push(data[index].roomCount);
    }
    chart2(xLabel, yData);
})



function chart() {
    let grade = selectedOption.value === "全部" ? "" : selectedOption.value;
    axios.get(`http://localhost:8088/hotel/countHotels/${grade}`).then((res) => {
        let data = res.data;
        // console.log(data)
        // console.log(data[0].hotelCount)

        let xLabel = [];
        let yData = [];
        for (let index = 0; index < data.length; index++) {
            xLabel.push(data[index].hotelCityName);
            yData.push(data[index].hotelCount);
        }
        chart1(xLabel, yData);
    })
}



function chart1(xLabel, yData) {
    let chartDom = document.getElementById('container1');
    let myChart = echarts.init(chartDom);
    let option;

    option = {
        title: {
            text: '不同城市各等级酒店数量',
            left: 'center',
            textStyle: {
                color: '#333',
                fontSize: 20,
                fontWeight: 'bold'
            }
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
            },
            formatter: '{b}: {c}' // 显示数值提示
        },
        yAxis: { // Y轴改为分类轴
            type: 'category',
            data: xLabel,
            axisLine: {
                lineStyle: {
                    color: '#555'
                }
            },
            axisLabel: {
                color: '#555',
                fontSize: 12
            }
        },
        xAxis: { // X轴改为数值轴，位置调整到顶部
            name: '数量/家',
            type: 'value',
            position: 'top', // 将水平轴放置于顶部
            axisLabel: {
                fontSize: 12,
                color: '#333'
            },
            axisLabel: {
                color: '#555',
                fontSize: 12
            },
            splitLine: {
                lineStyle: {
                    type: 'dashed',
                    color: '#eaeaea'
                }
            }
        },
        series: [
            {
                name: '评分',
                data: yData,
                type: 'bar',
                barWidth: '40%',
                itemStyle: {
                    color: '#73C0DE', // 修改柱子的颜色
                    borderRadius: [0, 5, 5, 0] // 修改为水平方向的圆角效果
                },
                label: {
                    show: true,
                    position: 'right', // 数值标签改为右侧
                    color: '#333',
                    fontSize: 12,
                    formatter: '{c}' // 显示数值标签
                }
            }
        ],
        grid: { // 调整内边距适应横向布局，预留顶部空间
            left: '15%',
            right: '10%',
            bottom: '10%',
            top: '25%' // 为顶部水平轴和标题留出空间
        }
    };

    option && myChart.setOption(option);
}



function chart2(xLabel, yData) {
    let chartDom = document.getElementById('container2');
    let myChart = echarts.init(chartDom);
    let option;

    option = {
        title: {
            text: '各城市酒店房间总数',
            left: 'center',
            textStyle: {
                color: '#333',
                fontSize: 20,
                fontWeight: 'bold'
            }
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: { // 坐标轴指示器
                type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
            },
            formatter: '{b}: {c}' // 显示数值提示
        },
        xAxis: {
            type: 'category',
            data: xLabel,
            axisLine: {
                lineStyle: {
                    color: '#ccc'
                }
            },
            axisLabel: {
                color: '#555',
                fontSize: 12
            }
        },
        yAxis: {
            name: '数量/间',
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: '#555'
                }
            },
            axisLabel: {
                color: '#555',
                fontSize: 12
            },
            splitLine: { // 背景分割线
                lineStyle: {
                    type: 'dashed',
                    color: '#eaeaea'
                }
            }
        },
        series: [
            {
                name: '评分',
                data: yData,
                type: 'bar',
                barWidth: '40%', // 控制柱子的宽度
                itemStyle: {
                    color: '#73C0DE', // 修改柱子的颜色
                    borderRadius: [5, 5, 0, 0] // 圆角柱子效果
                },
                label: {
                    show: true,
                    position: 'top',
                    color: '#333',
                    fontSize: 12,
                    formatter: '{c}' // 显示数值标签
                }
            }
        ],
        // backgroundColor: '#f8f8f8', // 图表背景颜色
        grid: { // 图表的内边距
            left: '10%',
            right: '10%',
            bottom: '15%',
            top: '20%'
        }
    };

    option && myChart.setOption(option);
}
</script>

<style scoped lang="scss">
.select-container {
    width: 20vw;
    /* 设置宽度为视口的 30% */
    margin: 0 0 10px 60px;
}

.container {
    width: 50vw;
    height: 80vh;
}
</style>