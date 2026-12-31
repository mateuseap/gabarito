import { defineConfig } from 'vite';
import prerender from './prerender.js';

export default defineConfig({ plugins: [prerender()], build: { target: 'es2022' } });
