// Estilos de Tailwind generados de antemano: `npm run css` (después de cambiar clases en public/index.html).
module.exports = {
  content: ['./public/index.html'],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      fontFamily: { sans: ['Archivo', 'system-ui', 'sans-serif'] },
      colors: {
        navy: { DEFAULT: '#1B1E25', 600: '#2A2E37', 700: '#121419', 900: '#0A0B0E' },
        silver: { DEFAULT: '#8B95A7', soft: '#F4F5F7', line: '#E4E6EA' },
        graphite: '#1F2329',
        wa: '#25D366'
      },
      letterSpacing: { brand: '0.28em' },
      boxShadow: {
        soft: '0 1px 2px rgba(27,30,37,.04), 0 8px 24px -12px rgba(27,30,37,.12)',
        lift: '0 2px 4px rgba(27,30,37,.04), 0 24px 48px -20px rgba(27,30,37,.25)'
      }
    }
  }
};
