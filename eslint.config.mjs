import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';

const config = [
  ...nextCoreWebVitals,
  { ignores: ['out/', '.next/', '.wrangler/'] },
  { rules: { 'no-unused-vars': 'warn' } },
];

export default config;
