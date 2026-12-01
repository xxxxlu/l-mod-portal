// L-MOD Vault —— Tailwind CLI 配置（2026-12 批 1 起取代页面里的 Play CDN + 内联 tailwind.config）。
// 生成 public/css/tailwind.css：python3 scripts/build_css.py（版本钉死在那个脚本里）。
// index.html 的 brand 色和 radar.html 的 radar 色以前各写在自己的页面里，现在合在这一份；
// 两页共用一份 CSS，从首页点进雷达页不用再下一次。
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: {
    relative: true,
    files: [
      '../../public/index.html',
      '../../public/radar.html',
      '../../public/js/*.js'
    ]
  },
  theme: {
    extend: {
      fontFamily: {
        // 系统字体：不再加载 Google Fonts
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', '"Segoe UI"', '"PingFang SC"', '"PingFang TC"',
          '"Hiragino Sans GB"', '"Microsoft YaHei"', '"Microsoft JhengHei"', '"Noto Sans CJK SC"', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', '"SF Mono"', 'Menlo', 'Consolas', '"Liberation Mono"', 'monospace']
      },
      colors: {
        brand: {
          blue: '#A855F7',
          purple: '#8b5cf6',
          pink: '#ec4899',
          green: '#10b981',
          amber: '#f59e0b',
          red: '#ef4444'
        },
        radar: {
          bg: '#0a0b0e',
          card: '#12141a',
          cardHover: '#181b24',
          border: 'rgba(255, 255, 255, 0.08)',
          green: '#10b981',
          amber: '#f59e0b',
          red: '#ef4444',
          cyan: '#06b6d4',
          blue: '#3b82f6'
        }
      }
    }
  }
};
