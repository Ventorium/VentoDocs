import { defineConfig } from 'unocss'

// 构建期配置不 import src 运行时模块（jiti 加载会拖入 React 相关依赖）；
// 原值取自已移除的 theme.ts darkTheme.accent.primary，src 中暂无 primary 工具类使用。
export default defineConfig({
  content: {
    filesystem: ['./src/**/*.{ts,tsx}']
  },
  theme: {
    colors: {
      primary: '#0A84FF',
    }
  }
})
