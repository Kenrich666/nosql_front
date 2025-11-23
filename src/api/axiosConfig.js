import axios from 'axios';

// 创建 axios 实例
const service = axios.create({
    // 后端接口的基础地址
    // 如果你的 Spring Boot 端口是 8088，请保持一致
    // 如果开发环境有跨域代理(Vite proxy)，这里可以改为 '/api'
    baseURL: 'http://localhost:8088',

    // 请求超时时间 (毫秒)
    timeout: 10000,

    // 允许携带 cookie (如果后端需要 session/cookie)
    withCredentials: true
});

// 请求拦截器
service.interceptors.request.use(
    config => {
        // 在发送请求之前做些什么
        // 例如：如果需要 token 鉴权，可以在这里统一添加 header
        // config.headers['Authorization'] = 'Bearer ' + token;
        return config;
    },
    error => {
        // 对请求错误做些什么
        console.error('Request Error:', error);
        return Promise.reject(error);
    }
);

// 响应拦截器
service.interceptors.response.use(
    response => {
        // 2xx 范围内的状态码都会触发该函数
        // 直接返回数据部分，简化组件内的调用
        return response.data;
    },
    error => {
        // 超出 2xx 范围的状态码都会触发该函数
        console.error('Response Error:', error);

        // 可以根据 error.response.status 做不同的错误处理
        // 如 401 跳转登录页等

        return Promise.reject(error);
    }
);

export default service;