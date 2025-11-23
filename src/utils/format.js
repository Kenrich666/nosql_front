/**
 * 格式化数字，保留指定小数位
 * @param {number|string} num - 要格式化的数字
 * @param {number} decimals - 保留的小数位数，默认为 2
 * @returns {string} 格式化后的字符串
 */
export const formatNumber = (num, decimals = 2) => {
    if (num === null || num === undefined || isNaN(num)) {
        return '0';
    }
    return Number(num).toFixed(decimals);
};

/**
 * 格式化日期 (如果需要)
 * @param {string} dateStr - 日期字符串
 * @returns {string} 简单格式化后的日期
 */
export const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString();
};