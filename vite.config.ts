import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import vercel from './vercel.json' with { type: 'json' };

// O `npm run preview` usa os mesmos cabeçalhos da Vercel.
// Assim, um bloqueio da CSP aparece no computador antes da publicação.
const cabecalhos = Object.fromEntries(
  vercel.headers.flatMap((regra) => regra.headers.map(({ key, value }) => [key, value])),
);

export default defineConfig({
  plugins: [react()],
  preview: { headers: cabecalhos },
  test: { include: ['testes/**/*.test.{ts,tsx}'] },
});
