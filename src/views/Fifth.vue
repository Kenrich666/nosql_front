<template>
    <el-row>
        <el-col :span="24">
            <div class="select-container">
                <el-select v-model="selectedOption" @change="chart1">
                    <el-option v-for="(item, index) in grades " :key="index" :label="item" :value="index"></el-option>
                </el-select>
            </div>
        </el-col>
    </el-row>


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
import { ref } from 'vue';
import * as echarts from 'echarts';
import { ElSelect, ElOption } from 'element-plus';
import { inject } from 'vue';
import { prepareBoxplotData } from 'echarts/extension/dataTool';

const axios = inject("axios");


let grades = ref(["4.0-4.3分", "4.4-4.8分", "4.9-5.0分"]);
let myChart1;
let chartDom1;
const selectedOption = ref(0);



let cachedPieData = ref([]); // 缓存数据

chart1();
chart2();
function chart1() {
    // 使用缓存数据
    if (cachedPieData.value.length > 0) {
        updatePieChart(cachedPieData.value[selectedOption.value]);
    } else {
        axios.get("http://localhost:8088/hotel/commentFrequency").then((res) => {
            cachedPieData.value = res.data; // 缓存数据
            updatePieChart(cachedPieData.value[selectedOption.value]);
        });
    }
}

function chart2() {

    axios.get("http://localhost:8088/hotel/areaPrice").then((res) => {
        let data = res.data;
        console.log(data)
        let area = ["10㎡以下", "10-20㎡", "20-40㎡", "40-100㎡", "100-150㎡", "150-200㎡", "200㎡以上"];

        for (let i=0;i<data.length;i++){
            data[i].interval=area[i];
        }

        boxChart(data);
    });

}

function updatePieChart(item) {
    let labels = item.comments.map(comment => comment.comment);
    let data = item.comments.map(comment => ({
        value: comment.count,
        name: comment.comment
    }));

    pieChart(labels, data);
}



function pieChart(labels, data) {
    chartDom1 = document.getElementById('container1');
    myChart1 = echarts.init(chartDom1);
    let option;

    option = {
        title: {
            text: '评论描述分布',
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
                // radius: ['40%', '65%'], // 设置内外半径，生成环形图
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
    };

    option && myChart1.setOption(option);
}

function boxChart(data) {
    // 处理后端响应的数据
    const boxplotData = data.map(item => item.prices); // 每个区间的价格数组
    const medians = data.map(item => {
        // 获取每个区间的中位数（盒须图数据的第 3 个元素）
        const boxData = prepareBoxplotData([item.prices]).boxData;
        // console.log(boxData)
        return boxData[0][2]; // 中位数是数组的第 3 个元素
    });

    // 初始化 ECharts 图表
    let myChart = echarts.init(document.getElementById('container2'));

    // 使用 prepareBoxplotData 计算四分位数值
    const boxplotStats = prepareBoxplotData(boxplotData);

    // ECharts 配置
    const option = {
        title: {
            text: '房间面积区间与价格分布图',
            left: 'center',
            top: 10,
            textStyle: {
                color: '#333',
                fontSize: 18,
                fontWeight: 'bold'
            }
        },
        tooltip: {
            trigger: 'item',
            axisPointer: {
                type: 'shadow'
            },
            formatter: (params) => {
                const { value } = params;  // 使用 value 来获取数据
                return `最小值: ${value[1]}<br>下四分位数: ${value[2]}<br>中位数: ${value[3]}<br>上四分位数: ${value[4]}<br>最大值: ${value[5]}`;
            }
        },
        xAxis: {
            name: '面积区间',
            type: 'category',
            data: data.map(item => `${item.interval}`), // 使用面积区间作为 x 轴
        },
        yAxis: {
            type: 'value',
            name: '价格/元',
        },
        series: [
            {
                name: '价格分布',
                type: 'boxplot',
                data: boxplotStats.boxData, // 使用 prepareBoxplotData 计算的盒须图数据
                itemStyle: {
                    color: '#4E89AE'
                }
            },
            {
                name: '中位数',
                type: 'line',
                data: medians,  // 中位数数据
                symbol: 'circle',  // 中位数折线点为圆形
                symbolSize: 8,  // 圆形大小
                lineStyle: {
                    color: '#DC143C',  // 折线颜色
                    width: 2,  // 折线宽度
                    type: 'solid'  // 折线类型
                },
                itemStyle: {
                    color: '#DC143C'  // 中位数点的颜色
                },
                tooltip: {
                    trigger: 'item', // 仅当鼠标悬停在折线点时触发 tooltip
                    formatter: function (params) {
                        // 格式化中位数 tooltip
                        return `中位数: ${params.value}`;
                    }
                },
            }
        ]
    };

    // 绘制图表
    myChart.setOption(option);
}



</script>

<style scoped>
.container {
    width: 50vw;
    height: 80vh;
    margin: 0 auto;
}

.select-container {
    width: 20vw;
    /* 设置宽度为视口的 30% */
    margin: 0 0 10px 60px;
}
</style>