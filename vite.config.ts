import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import dts from "vite-plugin-dts";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    //生成ts声明文件
    dts({
      //这里必须引入vite-plugin-dts插件，否则不会生成d.ts文件
      include: ["./src/package/**/*.{vue,ts}"],
    })
  ],
  // 打包配置
  build: {
    lib: {
      //指定组件编译入口文件
      entry: "./src/package/index.ts",
      // 组件库名称
      name: "KrisLoremMdEditor",
      // 文件名称
      fileName: "krislorem-md-editor",
    },
    rollupOptions: {
      // 确保外部化处理那些你不想打包进库的依赖
      external: ["vue"],
      output: {
        exports: "named",
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith('.css')) {
            return 'style.css';
          }
          return assetInfo.name || '';
        },
        // 在 UMD 构建模式下为这些外部化的依赖提供一个全局变量
        globals: {
          vue: "Vue",
        },
      },
    },
  },
});
