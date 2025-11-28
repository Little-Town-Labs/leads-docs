# CLAUDE.md - Documentation Maintenance Guide

AI assistant guide for maintaining the Lead Agent documentation site.

## Overview

This is a **Nextra 2.x** documentation site for the Lead Agent application. It uses:

- **Next.js 14** with Pages Router (required by Nextra 2.x)
- **Markdown (MDX)** for all content pages
- **Simple file-based routing** - file structure = URL structure

## Project Structure

```
docs/
├── pages/               # All documentation pages
│   ├── _meta.json      # Navigation configuration
│   ├── index.mdx       # Homepage (Introduction)
│   ├── getting-started.mdx
│   ├── architecture.mdx
│   ├── customization.mdx
│   ├── api.mdx
│   ├── deployment.mdx
│   └── [future folders]
├── components/          # Reusable React components (optional)
├── public/             # Static assets (images, etc.)
├── theme.config.tsx    # Nextra theme configuration
├── next.config.js      # Next.js + basePath config
└── package.json        # Dependencies
```

## Key Configuration

### basePath Configuration

This site is configured to run at `/leads-agent/docs`:

```js
// next.config.js
module.exports = withNextra({
  basePath: "/leads-agent/docs",
  images: { unoptimized: true },
});
```

**Important:** All internal links in MDX files use relative paths (e.g., `/getting-started`) which automatically get the basePath prepended.

### Navigation Configuration

Navigation is controlled by `pages/_meta.json`:

```json
{
  "index": {
    "title": "Introduction",
    "type": "page"
  },
  "getting-started": {
    "title": "Getting Started",
    "type": "page"
  }
}
```

**File naming rules:**

- File: `getting-started.mdx` → URL: `/leads-agent/docs/getting-started`
- File: `api/overview.mdx` → URL: `/leads-agent/docs/api/overview`

## How to Maintain Documentation

### Adding a New Page

1. **Create the MDX file** in `pages/`:

   ```bash
   # Example: Add a troubleshooting page
   touch pages/troubleshooting.mdx
   ```

2. **Write content** using standard Markdown:

   ```mdx
   # Troubleshooting

   Common issues and solutions.

   ## Database Connection Issues

   ...
   ```

3. **Add to navigation** in `pages/_meta.json`:
   ```json
   {
     "troubleshooting": {
       "title": "Troubleshooting",
       "type": "page"
     }
   }
   ```

### Adding a New Section (Folder)

1. **Create folder** in `pages/`:

   ```bash
   mkdir pages/guides
   ```

2. **Create pages** inside:

   ```bash
   touch pages/guides/email-setup.mdx
   touch pages/guides/ai-configuration.mdx
   ```

3. **Create section meta** at `pages/guides/_meta.json`:

   ```json
   {
     "email-setup": "Email Setup",
     "ai-configuration": "AI Configuration"
   }
   ```

4. **Add to root navigation** in `pages/_meta.json`:
   ```json
   {
     "guides": {
       "title": "Guides",
       "type": "page"
     }
   }
   ```

### Editing Existing Pages

Simply edit the `.mdx` files directly. Changes will hot-reload in dev mode.

### Linking Between Pages

Use relative links (Nextra handles basePath automatically):

```mdx
See the [Getting Started](/getting-started) guide.
Check out the [API Reference](/api) for details.
Link to specific section: [Deployment → Database](/deployment#database-migrations)
```

### Adding Images

1. **Place images** in `public/images/`:

   ```bash
   public/images/screenshot.png
   ```

2. **Reference in MDX**:
   ```mdx
   ![Screenshot](/leads-agent/docs/images/screenshot.png)
   ```
   Note: Images need the full basePath prefix.

### Adding Code Blocks

Use standard Markdown fenced code blocks:

```mdx
\`\`\`typescript
const example = 'with syntax highlighting';
\`\`\`

\`\`\`bash
pnpm install
\`\`\`
```

## Content Guidelines

### Page Structure

Every page should follow this structure:

```mdx
# Page Title

Brief introduction paragraph.

## Section 1

Content...

### Subsection

More specific content...

## Section 2

More content...
```

### Writing Style

- **Clear and concise** - Developers are busy
- **Code examples** - Show, don't just tell
- **Step-by-step** - Number steps when order matters
- **Link to related pages** - Help navigation

### Variables and Placeholders

Use clear placeholder formatting:

```mdx
Replace `yourusername` with your GitHub username.
Set `DATABASE_URL` to your connection string.
```

## Development Workflow

### Local Development

```bash
cd /mnt/f/leads/docs
pnpm dev
```

Visit: `http://localhost:3000/leads-agent/docs`

### Build for Production

```bash
pnpm build
```

### Test Production Build

```bash
pnpm build && pnpm start
```

## Common Maintenance Tasks

### Update Documentation Content

1. Edit `.mdx` files directly
2. Save (hot reload in dev)
3. Commit changes to git

### Reorganize Navigation

1. Edit `pages/_meta.json`
2. Reorder keys (order in JSON = order in sidebar)
3. Update section titles

### Add External Link

In `_meta.json`:

```json
{
  "github": {
    "title": "GitHub ↗",
    "type": "page",
    "href": "https://github.com/yourusername/lead-agent",
    "newWindow": true
  }
}
```

### Update Branding

Edit `theme.config.tsx`:

```typescript
{
  logo: <span>Your New Logo</span>,
  primaryHue: 210, // Change color
  footer: { text: 'Updated footer' }
}
```

## Troubleshooting

### Page Not Showing in Sidebar

1. Check file is in `pages/` directory
2. Check `_meta.json` includes the file (without `.mdx` extension)
3. Restart dev server

### Links Not Working

1. Verify relative paths (no `.mdx` extension)
2. Check basePath is NOT included in MDX links
3. For images, DO include basePath

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Rebuild
pnpm build
```

## AI Assistant Tips

When maintaining this documentation:

1. **Always use MDX format** - Not plain MD
2. **Never include basePath in internal links** - Nextra handles it
3. **Keep \_meta.json in sync** - Every page needs an entry
4. **Use code blocks liberally** - Developers love examples
5. **Cross-reference pages** - Help users navigate
6. **Update existing pages** - Don't create duplicates
7. **Follow existing patterns** - Consistency matters

## Version Information

- **Nextra:** 2.13.4 (stable)
  "guides": {
  "title": "Guides",
  "type": "page"
  }
  }
  ```

  ```

### Editing Existing Pages

Simply edit the `.mdx` files directly. Changes will hot-reload in dev mode.

### Linking Between Pages

Use relative links (Nextra handles basePath automatically):

```mdx
See the [Getting Started](/getting-started) guide.
Check out the [API Reference](/api) for details.
Link to specific section: [Deployment → Database](/deployment#database-migrations)
```

### Adding Images

1. **Place images** in `public/images/`:

   ```bash
   public/images/screenshot.png
   ```

2. **Reference in MDX**:
   ```mdx
   ![Screenshot](/leads-agent/docs/images/screenshot.png)
   ```
   Note: Images need the full basePath prefix.

### Adding Code Blocks

Use standard Markdown fenced code blocks:

```mdx
\`\`\`typescript
const example = 'with syntax highlighting';
\`\`\`

\`\`\`bash
pnpm install
\`\`\`
```

## Content Guidelines

### Page Structure

Every page should follow this structure:

```mdx
# Page Title

Brief introduction paragraph.

## Section 1

Content...

### Subsection

More specific content...

## Section 2

More content...
```

### Writing Style

- **Clear and concise** - Developers are busy
- **Code examples** - Show, don't just tell
- **Step-by-step** - Number steps when order matters
- **Link to related pages** - Help navigation

### Variables and Placeholders

Use clear placeholder formatting:

```mdx
Replace `yourusername` with your GitHub username.
Set `DATABASE_URL` to your connection string.
```

## Development Workflow

### Local Development

```bash
cd /mnt/f/leads/docs
pnpm dev
```

Visit: `http://localhost:3000/leads-agent/docs`

### Build for Production

```bash
pnpm build
```

### Test Production Build

```bash
pnpm build && pnpm start
```

## Common Maintenance Tasks

### Update Documentation Content

1. Edit `.mdx` files directly
2. Save (hot reload in dev)
3. Commit changes to git

### Reorganize Navigation

1. Edit `pages/_meta.json`
2. Reorder keys (order in JSON = order in sidebar)
3. Update section titles

### Add External Link

In `_meta.json`:

```json
{
  "github": {
    "title": "GitHub ↗",
    "type": "page",
    "href": "https://github.com/yourusername/lead-agent",
    "newWindow": true
  }
}
```

### Update Branding

Edit `theme.config.tsx`:

```typescript
{
  logo: <span>Your New Logo</span>,
  primaryHue: 210, // Change color
  footer: { text: 'Updated footer' }
}
```

## Troubleshooting

### Page Not Showing in Sidebar

1. Check file is in `pages/` directory
2. Check `_meta.json` includes the file (without `.mdx` extension)
3. Restart dev server

### Links Not Working

1. Verify relative paths (no `.mdx` extension)
2. Check basePath is NOT included in MDX links
3. For images, DO include basePath

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Rebuild
pnpm build
```

## AI Assistant Tips

When maintaining this documentation:

1. **Always use MDX format** - Not plain MD
2. **Never include basePath in internal links** - Nextra handles it
3. **Keep \_meta.json in sync** - Every page needs an entry
4. **Use code blocks liberally** - Developers love examples
5. **Cross-reference pages** - Help users navigate
6. **Update existing pages** - Don't create duplicates
7. **Follow existing patterns** - Consistency matters

## Version Information

- **Nextra:** 2.13.4 (stable)
- **Next.js:** 14.2.x (Pages Router)
- **React:** 18.3.x

**Do not upgrade to Nextra 4.x** without major refactoring - API changed significantly.

## Repository Information

- **Documentation Repo:** `https://github.com/Little-Town-Labs/leads-docs`
- **Main App Repo:** `https://github.com/Little-Town-Labs/leads`
- **Organization:** Little Town Labs

## Deployment

This documentation site deploys separately from the main Lead Agent app:

- **Repository:** `https://github.com/Little-Town-Labs/leads-docs`
- **Deployment:** Vercel (automatic on push to main)
- **Vercel Project:** Separate project from main app
- **Build Output:** Static site (can be served from CDN)

See `pages/deployment.mdx` for full deployment instructions.
