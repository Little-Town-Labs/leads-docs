# Lead Agent Documentation

Official documentation for the **Lead Agent** platform - an AI-powered lead qualification and research system.

🔗 **Live Documentation:** [https://leads-docs.vercel.app](https://leads-docs.vercel.app) _(or your custom domain)_  
📦 **Main Repository:** [Little-Town-Labs/leads](https://github.com/Little-Town-Labs/leads)

---

## About This Project

This is the documentation site for Lead Agent, built with [Nextra](https://nextra.site) - a Next.js-based documentation framework that makes it easy to create beautiful, searchable documentation.

### Tech Stack

- **Nextra** 2.13.4 - Documentation framework
- **Next.js** 14.2.x (Pages Router) - React framework
- **React** 18.3.x - UI library
- **TypeScript** 5.x - Type safety
- **MDX** - Markdown with JSX support

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 20+ ([Download](https://nodejs.org/))
- **pnpm** 10+ (Install: `npm install -g pnpm`)

### Local Development

```bash
# Clone the repository
git clone https://github.com/Little-Town-Labs/leads-docs.git
cd leads-docs

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Visit **http://localhost:3000** to see the documentation site with hot reload.

### Available Scripts

```bash
pnpm dev      # Start development server with hot reload
pnpm build    # Build for production
pnpm start    # Serve production build locally (run after build)
```

---

## 📁 Project Structure

```
leads-docs/
├── pages/                  # Documentation pages (MDX format)
│   ├── _meta.json         # Navigation configuration
│   ├── index.mdx          # Homepage
│   ├── getting-started.mdx
│   ├── ai-settings.mdx
│   ├── analytics.mdx
│   ├── branding.mdx
│   ├── email-sequences.mdx
│   ├── leads.mdx
│   └── quiz-builder.mdx
├── components/             # Reusable React components
├── public/                # Static assets (images, icons, etc.)
├── theme.config.tsx       # Nextra theme configuration
├── next.config.js         # Next.js configuration
├── package.json           # Dependencies
└── README.md             # This file
```

---

## ✍️ Writing Documentation

### Adding a New Page

1. **Create a new `.mdx` file** in the `pages/` directory:

   ```bash
   # Example: Create a new troubleshooting page
   touch pages/troubleshooting.mdx
   ```

2. **Add content** using Markdown/MDX:

   ```mdx
   # Troubleshooting

   Common issues and solutions...

   ## Database Connection Issues

   If you're experiencing database connection problems...
   ```

3. **Register in navigation** by editing `pages/_meta.json`:
   ```json
   {
     "index": "Introduction",
     "getting-started": "Getting Started",
     "troubleshooting": "Troubleshooting"
   }
   ```

### Organizing Documentation

- **Use folders** for sections: `pages/guides/email-setup.mdx`
- **Each folder** needs its own `_meta.json` file
- **File names** are automatically converted to URLs (kebab-case)
- **Order matters** in `_meta.json` - that's your navigation order

### Markdown Features

Nextra supports rich Markdown features:

- ✅ Standard Markdown syntax
- ✅ Syntax-highlighted code blocks
- ✅ React components (JSX)
- ✅ Callouts and admonitions
- ✅ Tables, lists, links
- ✅ Images and media
- ✅ Mermaid diagrams
- ✅ Math equations (KaTeX)

**Example:**

```mdx
import { Callout } from "nextra/components";

<Callout type="warning">
  Make sure to configure your environment variables before deployment!
</Callout>

## Code Example

\`\`\`typescript
const config = {
apiKey: process.env.OPENROUTER_API_KEY
}
\`\`\`
```

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Little-Town-Labs/leads-docs)

**Manual Deployment:**

1. **Push to GitHub** (this repository)
2. **Import in Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Select this repository
   - Framework Preset: **Next.js**
   - Root Directory: `./` (leave default)
   - Build Command: `pnpm build`
   - Output Directory: `.next`
3. **Deploy** - No environment variables needed!

### Custom Domain

After deployment, configure your custom domain in Vercel:

- **Option 1:** Path-based - `littletownlabs.com/docs`
- **Option 2:** Subdomain - `docs.littletownlabs.com` ✅ Recommended

Update `basePath` in `next.config.js` if using path-based routing.

### Deploy to Other Platforms

<details>
<summary>Netlify</summary>

```toml
# netlify.toml
[build]
  command = "pnpm build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

</details>

<details>
<summary>GitHub Pages</summary>

Requires static export. Update `next.config.js`:

```js
module.exports = {
  output: "export",
  images: { unoptimized: true },
};
```

</details>

---

## 🎨 Customization

### Theme Configuration

Edit `theme.config.tsx` to customize:

- **Logo and branding**
- **Navigation links**
- **Footer content**
- **Color scheme** (primaryHue)
- **SEO meta tags**
- **Social links**

### Styling

Nextra uses Tailwind CSS. You can:

- Add custom CSS in `styles/globals.css`
- Use Tailwind classes in MDX files
- Create custom components in `components/`

---

## 🤝 Contributing

### For Developers

1. **Fork** this repository
2. **Create a branch** for your changes
3. **Make changes** to `.mdx` files
4. **Test locally** with `pnpm dev`
5. **Submit a pull request**

### Content Guidelines

- ✅ **Clear and concise** - Avoid jargon
- ✅ **Code examples** - Show practical usage
- ✅ **Step-by-step** - Number instructions
- ✅ **Cross-references** - Link related pages
- ✅ **Screenshots** - Visual aids help understanding
- ✅ **Keep it updated** - Remove outdated information

### For AI Assistants

See [CLAUDE.md](./CLAUDE.md) for detailed AI maintenance instructions and project context.

---

## 🐛 Troubleshooting

### Development Server Won't Start

```bash
# Clear cache and reinstall
rm -rf .next node_modules pnpm-lock.yaml
pnpm install
pnpm dev
```

### Links Not Working

- Internal links should be **relative**: `/getting-started`
- **Don't include** `.mdx` extension
- **Don't include** basePath in links (automatic)

### Build Failures

Check:

- ✅ All `.mdx` files have valid Markdown syntax
- ✅ All pages are registered in `_meta.json`
- ✅ No broken internal links
- ✅ No missing images in `public/`

### Port Already in Use

```bash
# Kill process on port 3000
npx kill-port 3000

# Or use a different port
pnpm dev -- -p 3001
```

---

## 📚 Resources

- [Nextra Documentation](https://nextra.site)
- [Next.js Documentation](https://nextjs.org/docs)
- [MDX Documentation](https://mdxjs.com)
- [Lead Agent Main Repository](https://github.com/Little-Town-Labs/leads)

---

## 📄 License

MIT License - See [LICENSE](./LICENSE) file for details.

---

## 💬 Support

- **Issues:** [GitHub Issues](https://github.com/Little-Town-Labs/leads-docs/issues)
- **Main App Issues:** [Lead Agent Issues](https://github.com/Little-Town-Labs/leads/issues)
- **Email:** support@littletownlabs.com

---

Built with ❤️ by **Little Town Labs**
