import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; // 引入路由配置

// 引入全局 CSS 样式 (包含 Reset CSS 和通用工具类)
// 请确保该文件已存在于 src/assets/css/main.css
import './assets/css/main.css';

// 创建 Vue 实例
const app = createApp(App);

// 注册插件 (路由)
app.use(router);

// 挂载应用到 index.html 的 #app 节点
app.mount('#app');