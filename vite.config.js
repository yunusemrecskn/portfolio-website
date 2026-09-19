import { defineConfig } from 'vite';
import { resolve } from 'path';

const pages = ['index', 'hakkimda', 'deneyim', 'projeler', 'proje', 'yetenekler', 'basarilar', 'iletisim'];

export default defineConfig({
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, resolve(__dirname, p + '.html')])),
    },
  },
});
