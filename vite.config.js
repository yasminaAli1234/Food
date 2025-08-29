const { defineConfig } = require('vite');
const reactRefresh = require('@vitejs/plugin-react-refresh');
const path = require('path');

module.exports = defineConfig({
  resolve: {
    alias: [{ find: '@', replacement: path.resolve(__dirname, 'src') }],
  },
  plugins: [reactRefresh()],
});
