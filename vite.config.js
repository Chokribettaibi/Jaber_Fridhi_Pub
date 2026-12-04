import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: process.env.Jaber_Fridhi_Pub || '/Jaber_Fridhi_Pub'
});
