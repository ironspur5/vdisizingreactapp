import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode, command }) => {
  const { HOST, PORT, PUBLIC_URL } = loadEnv(mode, process.cwd(), ['HOST', 'PORT', 'PUBLIC_URL']);
  const publicPath = new URL(PUBLIC_URL || '/vdicalculator/', 'http://localhost').pathname;
  return {
    base: command === 'build' ? publicPath.replace(/\/?$/, '/') : '/',
    // Semantic UI ships minified CSS with legacy selectors that Lightning CSS rejects.
    build: { cssMinify: false },
    server: { host: HOST || 'localhost', port: Number(PORT || 3000) },
  };
});
