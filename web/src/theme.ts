/**
 * VentoDocs 设计 Token 与主题配置（M5：对齐 VentoOS 桌面级设计语言）。
 *
 * 三层材质：
 * - Surface 材质：窗口/面板（半透明、可读）
 * - Overlay 材质：弹层/菜单/对话框（高对比毛玻璃）
 * - 强调色：深/浅两套（苹果风格蓝）
 *
 * 解析后的主题写入 <html data-theme>，CSS 变量 --vd-* 见 assets/styles/app.css。
 * 默认主题：深色（与 VentoOS 一致）。
 */

export const tokens = {
  radius: {
    window: 12,
    panel: 10,
    control: 8,
    button: 6,
    input: 6,
    contextMenu: 8,
    launchpadIcon: 18,
  },
  blur: {
    surface: 32,
    overlay: 48,
    contextMenu: 40,
    dock: 48,
    topBar: 48,
  },
  shadow: {
    window: '0 8px 40px rgba(0,0,0,0.22), 0 2px 8px rgba(0,0,0,0.12)',
    windowFocused: '0 24px 72px rgba(0,0,0,0.35), 0 6px 20px rgba(0,0,0,0.18)',
    panel: '0 4px 20px rgba(0,0,0,0.12), 0 1px 4px rgba(0,0,0,0.08)',
    dock: '0 12px 40px rgba(0,0,0,0.35)',
    overlay: '0 20px 56px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.15)',
    contextMenu: '0 12px 36px rgba(0,0,0,0.25), 0 2px 8px rgba(0,0,0,0.12)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  /** framer-motion 动画参数（与 VentoOS 一致） */
  animation: {
    windowOpen: { duration: 0.22, ease: [0.32, 0.72, 0, 1] as const },
    windowClose: { duration: 0.18, ease: [0.4, 0, 1, 1] as const },
    windowMinimize: { duration: 0.3, ease: [0.32, 0.72, 0, 1] as const },
    panelToggle: { duration: 0.2, ease: [0.32, 0.72, 0, 1] as const },
    launchpad: { duration: 0.3, ease: [0.32, 0.72, 0, 1] as const },
    contextMenu: { duration: 0.12, ease: [0.32, 0.72, 0, 1] as const },
  },
  topBar: { height: 28 },
  dock: { height: 68, iconSize: 40, hoveredIconSize: 64, margin: 8, gap: 14 },
  // M2.29：窗口最小宽高放宽到 64px（用户要求：不固定宽高，允许缩得很小）
  window: { titleBarHeight: 38, minWidth: 64, minHeight: 64 },
  launchpad: { iconSize: 64, columns: 5 },
} as const

// 主题外观常量（light/dark 两套 CSS 变量）已迁至 assets/styles/app.css 的 --vd-* 变量，
// 主题模式类型见 store/useSettings.ts；本文件仅保留布局/动效 Token。
