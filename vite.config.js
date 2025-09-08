import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  // 开发服务器配置
  server: {
    port: 3000,
    open: true, // 自动打开浏览器
    host: true, // 允许外部访问
  },

  // 多页面配置 - 支持多个 HTML 文件
  build: {
    rollupOptions: {
      input: {
        // 主入口点
        main: resolve(__dirname, "index.html"),
        // 可以添加更多页面...
      },
    },
  },

  // 静态资源处理
  publicDir: "public",

  // CSS 处理
  css: {
    devSourcemap: true, // 开启 CSS source map
  },
});
