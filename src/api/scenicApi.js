import request from './axiosConfig';

// 基础路径前缀 (对应 Controller 上的 @RequestMapping("/scenic"))
const BASE_URL = '/scenic';

export default {
    /**
     * 1. 获取统计概览 (最大、最小、平均、众数、中位数)
     * 对应后端: /scenic/nums
     */
    getNums() {
        return request({
            url: `${BASE_URL}/nums`,
            method: 'get'
        });
    },

    /**
     * 2. 获取不同星级的平均评分
     * 对应后端: /scenic/starLevelScore
     */
    getScoreByStarLevel() {
        return request({
            url: `${BASE_URL}/starLevelScore`,
            method: 'get'
        });
    },

    /**
     * 3. 获取城市 5A 景区数量排名
     * 对应后端: /scenic/city5ACount
     */
    get5ASpotCounts() {
        return request({
            url: `${BASE_URL}/city5ACount`,
            method: 'get'
        });
    },

    /**
     * 4. (自选) 获取评论评分分布
     * 对应后端: /scenic/reviewDistribution
     */
    getReviewDistribution() {
        return request({
            url: `${BASE_URL}/reviewDistribution`,
            method: 'get'
        });
    },

    /**
     * 4. (自选) 获取热度 Top10 榜单
     * 对应后端: /scenic/topHeat
     */
    getTopHeatSpots() {
        return request({
            url: `${BASE_URL}/topHeat`,
            method: 'get'
        });
    },

    /**
     * 辅助: 获取所有城市列表
     * 对应后端: /scenic/cities
     */
    getCities() {
        return request({
            url: `${BASE_URL}/cities`,
            method: 'get'
        });
    }
};