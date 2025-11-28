import React from 'react'
import { DocsThemeConfig } from 'nextra-theme-docs'

const config: DocsThemeConfig = {
  logo: <span style={{ fontWeight: 'bold' }}>Lead Agent Documentation</span>,
  project: {
    link: 'https://github.com/Little-Town-Labs/leads',
  },
  docsRepositoryBase: 'https://github.com/Little-Town-Labs/leads-docs/tree/main',
  footer: {
    text: (
      <span>
        {new Date().getFullYear()} ©{' '}
        <a href="https://littletownlabs.site" target="_blank" rel="noopener noreferrer">
          Little Town Labs
        </a>
      </span>
    ),
  },
  useNextSeoProps() {
    return {
      titleTemplate: '%s – Lead Agent',
    }
  },
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta property="og:title" content="Lead Agent Documentation" />
      <meta property="og:description" content="AI-powered lead qualification platform documentation" />
    </>
  ),
  primaryHue: 210, // Blue color matching your app
  sidebar: {
    defaultMenuCollapseLevel: 1,
  },
}

export default config
