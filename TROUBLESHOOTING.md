# XMTP Chat App - 故障排除指南

## 🔧 Worker 文件错误修复

如果遇到以下错误：

```
The file does not exist at "...workers/client?worker_file&type=module"
```

### 解决方案 1: 清理缓存

```bash
# 删除 Vite 缓存
rm -rf node_modules/.vite

# 重新启动开发服务器
npm run dev
```

### 解决方案 2: 使用简化版本

如果问题持续存在，可以使用简化版本的 XMTP Context：

1. 备份当前的 XMTPContext.tsx：

```bash
mv src/contexts/XMTPContext.tsx src/contexts/XMTPContext.backup.tsx
```

2. 使用简化版本：

```bash
mv src/contexts/XMTPContext.simple.tsx src/contexts/XMTPContext.tsx
```

### 解决方案 3: 更新 Vite 配置

确保 `vite.config.ts` 包含正确的配置：

```typescript
export default defineConfig({
  // ... 其他配置
  optimizeDeps: {
    exclude: [
      "@xmtp/wasm-bindings",
      "@xmtp/browser-sdk",
      "@xmtp/browser-sdk/workers/client",
    ],
  },
  worker: {
    format: "es",
  },
  define: {
    global: "globalThis",
  },
});
```

## 🐛 常见问题

### 1. "Address not registered on XMTP" 错误

**问题**: 创建对话时出现 "Address not registered on XMTP" 错误

**原因**: 目标地址尚未在当前 XMTP 网络环境中注册

**解决方案**:

- 确保使用正确的网络环境（dev/production）
- 在欢迎页面选择 "Development" 网络进行测试
- 确保目标地址已经在 XMTP 网络中注册过（至少连接过一次 XMTP）
- 可以先让对方也连接到相同的 XMTP 网络环境

### 2. 钱包连接失败

- 确保钱包已解锁
- 检查网络连接
- 尝试刷新页面

### 3. XMTP 初始化失败

- 检查控制台错误信息
- 尝试使用 'dev' 环境而不是 'production'
- 确保钱包已正确连接
- 检查网络环境设置是否正确

### 4. 类型错误

- 运行 `npm run typecheck` 查看具体错误
- 根据最新的 XMTP SDK 文档调整类型定义

### 5. 依赖问题

```bash
# 清理并重新安装依赖
rm -rf node_modules package-lock.json
npm install
```

## 📝 调试步骤

1. **检查控制台**：打开浏览器开发者工具查看错误
2. **检查网络**：确保网络连接正常
3. **检查版本**：确认使用的是最新版本的依赖
4. **简化测试**：先测试基本的钱包连接功能

## 🔄 重置项目

如果问题无法解决，可以重置项目：

```bash
# 清理所有缓存和依赖
rm -rf node_modules .vite dist package-lock.json

# 重新安装
npm install

# 启动开发服务器
npm run dev
```

## 📞 获取帮助

- 查看 [XMTP 官方文档](https://docs.xmtp.org/sdks/browser)
- 检查 [XMTP GitHub Issues](https://github.com/xmtp/xmtp-js/issues)
- 查看浏览器控制台的详细错误信息
