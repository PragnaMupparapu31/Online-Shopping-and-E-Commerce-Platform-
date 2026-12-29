import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';
export default defineConfig({plugins:[react()],server:{proxy:{
 '/api':{target:process.env.STUDENT_API_URL||'http://localhost:8081',rewrite:p=>p.replace(/^\/api/,'')},
 '/service-api':{target:process.env.GATEWAY_URL||'http://localhost:8080',rewrite:p=>p.replace(/^\/service-api/,'/api')}
}}});
