<template>
    <!-- 上方选择框 -->
    <div class="select-container">
        <el-select v-model="selectedOption" @change="chart">
            <el-option v-for="(item, index) in grades " :key="index" :label="item" :value="item"></el-option>
        </el-select>
    </div>

    <!-- 下方图表展示 -->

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

let grades = ref(["全部"]);

axios.get("http://localhost:8088/hotel/grade").then((res) => {
    grades.value.push(...res.data);

});
const selectedOption = ref('全部');  // 默认选中散点图1
chart();


function chart() {
    let grade = selectedOption.value === "全部" ? "" : selectedOption.value;
    axios.get(`http://localhost:8088/hotel/scoreAndPrice/${grade}`).then((res) => {
        let data = res.data;
        // console.log(data)
        // 将数据平铺成 ECharts 可用的格式
        let seriesData = [];
        let minScore = Infinity;
        let maxScore = 0;
        data.forEach(item => {
            minScore = Math.min(minScore, item.score);
            maxScore = Math.max(maxScore, item.score);

            item.hotels.forEach(hotel => {
                seriesData.push({
                    value: [item.score + "", hotel.price],
                    name: hotel.name,
                    city: hotel.city,
                });
            });
        });
        scatterChart(seriesData, maxScore, minScore);
        boxChart(data);
    });
}


function scatterChart(data, max, min) {
    let myChart = echarts.init(document.getElementById('container1'));
    // console.log(data)
    // 2. 配置 ECharts 图表
    let option = {
        tooltip: {
            trigger: 'item',
            formatter: function (params) {
                return `
                    <div style="font-size: 14px; color: #333;">
                        <strong>${params.data.name}</strong><br/>
                        所在城市: ${params.data.city}<br/>
                        价格: ¥${params.data.value[1].toFixed(2)}<br/>
                        分数: ${params.data.value[0]}
                    </div>
                `;
            },
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            borderWidth: 1,
            borderColor: '#ccc',
            padding: [10, 15]
        },
        xAxis: {
            name: '评分',
            type: 'value',
            min: min,
            max: max,
            axisLabel: {
                fontSize: 12,
                color: '#333'
            },
            axisLine: {
                lineStyle: {
                    color: '#ddd'
                }
            },
            axisTick: {
                show: false
            },
            splitLine: {
                lineStyle: {
                    color: '#f0f0f0'
                }
            }
        },
        yAxis: {
            name: '价格/元',
            type: 'value',
            axisLabel: {
                fontSize: 12,
                color: '#333'
            },
            axisLine: {
                lineStyle: {
                    color: '#ddd'
                }
            },
            axisTick: {
                show: false
            },
            splitLine: {
                lineStyle: {
                    color: '#f0f0f0'
                }
            }
        },
        grid: {
            left: '10%',
            right: '10%',
            bottom: '10%',
            top: '10%'
        },
        series: [{
            type: 'scatter',
            data: data,
            itemStyle: {
                borderColor: '#409eff',
                borderWidth: 5

            },
            emphasis: {
                itemStyle: {
                    color: '#ff9e00',
                    borderColor: '#ff8c00',
                    borderWidth: 10
                }
            }
        }],
        title: {
            text: '酒店评分与价格分布图',
            left: 'center',
            top: 10,
            textStyle: {
                color: '#333',
                fontSize: 18,
                fontWeight: 'bold'
            }
        }
    };

    // 3. 初始化图表
    myChart.setOption(option);
}

function boxChart(data) {
    // 处理数据并准备输入格式
    const boxplotData = data.map(item => {
        const prices = item.hotels.map(hotel => hotel.price);
        return prices; // 返回每个评分的价格数组
    });
    let myChart = echarts.init(document.getElementById('container2'));

    // 使用 prepareBoxplotData 计算四分位数值
    const boxplotStats = prepareBoxplotData(boxplotData);

    // ECharts 配置
    const option = {
        title: {
            text: '酒店评分与价格分布图',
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
                // console.log(params)
                const { value } = params;  // 使用 value 来获取数据

                // 显示统计数据
                return `最小值: ${value[1]}<br>下四分位数: ${value[2]}<br>中位数: ${value[3]}<br>上四分位数: ${value[4]}<br>最大值: ${value[5]}`;
            }
        },
        xAxis: {
            name: '价格/元',
            type: 'category',
            data: data.map(item => item.score)
        },
        yAxis: {
            type: 'value',
            name: '价格/元'
        },
        series: [{
            type: 'boxplot',
            data: boxplotStats.boxData, // 使用 prepareBoxplotData 计算的盒须图数据
            itemStyle: {
                color: '#4E89AE'
            }
        }]
    };

    // 绘制图表
    myChart.setOption(option);
}


</script>

<style scoped lang="scss">
.select-container {
    width: 20vw;
    /* 设置宽度为视口的 30% */
    margin: 0 auto;
    /* 水平居中 */
    text-align: center;
}

.container {
    width: 50vw;
    height: 80vh;
}
</style>