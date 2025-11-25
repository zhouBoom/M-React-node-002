// 生成测试错误日志到localStorage
const generateTestLogs = (count: number = 10000): void => {
  const logs = [];
  for (let i = 0; i < count; i++) {
    logs.push({
      timestamp: new Date().toISOString(),
      message: `错误信息 ${i} - 这是一个测试错误日志，用于测试错误日志面板的性能。`,
      stack: `错误堆栈 ${i}\n    at function${i} (file${i}.js:1:1)\n    at function${i-1} (file${i-1}.js:1:1)\n    at function${i-2} (file${i-2}.js:1:1)\n    at function${i-3} (file${i-3}.js:1:1)`,
      componentName: `Component${i}`
    });
  }
  
  try {
    localStorage.setItem('error_logs', JSON.stringify(logs));
    console.log(`已生成${count}条错误日志到localStorage中`);
  } catch (error) {
    console.error('保存测试日志到localStorage失败:', error);
  }
};

// 清空测试错误日志
const clearTestLogs = (): void => {
  try {
    localStorage.removeItem('error_logs');
    console.log('已清空localStorage中的错误日志');
  } catch (error) {
    console.error('清空测试日志失败:', error);
  }
};

export { generateTestLogs, clearTestLogs };