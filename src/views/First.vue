<template>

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
import { inject } from "vue";
import * as echarts from 'echarts';


const axios = inject("axios");

axios.get("http://localhost:8088/hotel/nums").then((res) => {
    // console.log(res.data.avg)
    let data = res.data;
    // 获取mode对象
    let mode = data.mode;

    // console.log(data)
    // console.log(mode)

    let xLabel = ["平均值", "最大值", "最小值", "中位数"];

    let yData = [data.avg.toFixed(2), data.max, data.min, data.median];
    chart1(xLabel, yData);

    let labels = [];
    let chartData = [];


    for (let index = 0; index < mode.length; index++) {
        labels.push(mode[index].score + "");
        chartData.push({ value: mode[index].count, name: mode[index].score + "" });
    }
    // console.log(labels)
    // console.log(chartData)

    chart2(labels, chartData);

});

function chart1(xLabel, yData) {
    let chartDom = document.getElementById('container1');
    let myChart = echarts.init(chartDom);
    let option;

    option = {
        title: {
            text: '酒店评分统计',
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
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: '#ccc'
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
                    barBorderRadius: [5, 5, 0, 0] // 圆角柱子效果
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


function chart2(labels, data) {
    let chartDom = document.getElementById('container2');
    let myChart = echarts.init(chartDom);
    let option;

    option = {
        title: {
            text: '评分分布',
            left: 'center',
            textStyle: {
                color: '#333',
                fontSize: 20,
                fontWeight: 'bold'
            }
        },
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b} : {c} ({d}%)' // 显示提示信息
        },
        legend: {
            orient: 'horizontal',
            bottom: '10%',
            left: 'center',
            textStyle: {
                color: '#555',
                fontSize: 12
            },
            data: labels // 图例数据
        },
        series: [
            {
                name: '评分分布',
                type: 'pie',
                radius: ['40%', '65%'], // 设置内外半径，生成环形图
                center: ['50%', '45%'], // 图表位置
                // roseType: 'radius', // 玫瑰图效果，根据半径显示大小
                label: {
                    show: true,
                    fontSize: 12,
                    formatter: '{b}' // 数据标签格式
                },
                labelLine: {
                    length: 20,
                    length2: 15,
                    lineStyle: {
                        color: '#ccc'
                    }
                },
                itemStyle: {
                    borderRadius: 8, // 边缘圆角效果
                    borderColor: '#fff',
                    borderWidth: 2 // 白色边框
                },
                emphasis: {
                    itemStyle: {
                        shadowBlur: 15,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                },
                color: ['#73C0DE', '#91CC75', '#FAC858', '#EE6666', '#5470C6', '#3BA272', '#FC8452', '#9A60B4', '#EA7CCC'], // 自定义配色
                data: data
            }
        ],
        // backgroundColor: '#f8f8f8' // 图表背景颜色
    };

    option && myChart.setOption(option);
}


</script>

<style scoped>
.container {
    width: 50vw;
    height: 80vh;
}
</style>