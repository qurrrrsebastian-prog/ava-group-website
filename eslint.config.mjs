import next from 'eslint-config-next/core-web-vitals'

const config = [
  { ignores: ['.next/**', 'out/**', 'next-env.d.ts'] },
  ...next,
  { rules: { '@next/next/no-img-element': 'off' } },
]

export default config
