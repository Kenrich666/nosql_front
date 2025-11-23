import { createRouter, createWebHistory } from 'vue-router';

// 1. 引入页面组件
// 首页通常直接引入，保证加载速度
import Home from '@/views/Home.vue';

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home,
        meta: { title: '数据概览' }
    },
    {
        path: '/analysis',
        name: 'Analysis',
        // 2. 路由懒加载: 只有访问该页面时才加载对应代码，优化首屏性能
        component: () => import('@/views/Analysis.vue'),
        meta: { title: '综合分析' }
    },
    {
        path: '/correlation',
        name: 'Correlation',
        component: () => import('@/views/Correlation.vue'),
        meta: { title: '关联分析' }
    },
    // 捕获所有未定义的路由，重定向到首页
    {
        path: '/:pathMatch(.*)*',
        redirect: '/'
    }
];

const router = createRouter({
    // 使用 HTML5 History 模式 (不带 # 号)
    history: createWebHistory(),
    routes
});

// 全局前置守卫 (可选)
// 用于动态设置浏览器标题
router.beforeEach((to, from, next) => {
    if (to.meta.title) {
        document.title = `${to.meta.title} - 景区数据分析系统`;
    }
    next();
});

export default router;