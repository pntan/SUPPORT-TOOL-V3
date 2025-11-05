import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // Cấu hình Build cho Tampermonkey
  build: {
    // Đảm bảo tạo file đầu ra duy nhất (TOOL.js)
    rollupOptions: {
      input: 'src/main.jsx', // Hoặc .tsx nếu bạn dùng TypeScript
      output: {
        // Tên file cuối cùng của bạn
        entryFileNames: 'TOOL.js', 
        // Đặt định dạng thành IIFE (tốt nhất cho eval)
        format: 'iife', 
        // Tên biến global (không quan trọng lắm khi dùng eval)
        name: 'TampermonkeyToolBundle', 
        // Vô hiệu hóa phân chia code
        manualChunks: undefined,
      },
    },
    // Vô hiệu hóa tính năng "module" của Vite
    target: 'es2015', 
    // Vị trí file đầu ra
    outDir: 'dist', 
    // Không nén HTML
    emptyOutDir: true
  },
})
