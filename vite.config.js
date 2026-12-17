import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// WhatsApp butuh alamat gambar yang lengkap dengan domain. Vercel mengisi domainnya saat build.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL
const alamatSitus = domain ? `https://${domain}` : 'http://localhost:5173'

const isiAlamatSitus = {
  name: 'isi-alamat-situs',
  transformIndexHtml: (html) => html.replaceAll('__ALAMAT_SITUS__', alamatSitus),
}

export default defineConfig({
  plugins: [react(), tailwindcss(), isiAlamatSitus],
})
