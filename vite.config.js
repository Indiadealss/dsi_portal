import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss()
  ],

  build: {
    target: "es2015" // 🔥 important fix
  },
  optimizeDeps:{
    include : ["mammoth"]
  },
  server:{
    host: true,              // ✅ allow network & ngrok access
    port: 5173,
    strictPort: true,

    allowedHosts: "all",
     proxy:{
      "/api":{
        target: loadEnv(mode, ".", "BACKEND_").BACKEND_URL || "http://localhost:5001", // set BACKEND_URL in .env
        changeOrigin:true,
        secure:true,
        cookieDomainRewrite: "", // keep the login cookie on localhost
      }
     }
  }

}))
