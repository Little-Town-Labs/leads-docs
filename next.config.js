const withNextra = require('nextra')({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.tsx',
})

module.exports = withNextra({
  // basePath: '/leads-agent/docs', // Commented out for local dev - enable for production
  images: {
    unoptimized: true, // For static export compatibility
  },
})
