# Tracy-Phyron Jinor: portfolio

A static React site built with Vite. There is no backend and there are no external services.

```
npm install
npm run dev      # work on it locally
npm run build    # writes the finished site to dist/
```

## Changing the content

All text, projects, skills and links are in `src/data/site.js`.

- **Fill in a placeholder:** replace `todo('Link to be added')` with `{ label: 'View on GitHub', href: 'https://…' }`, or with plain text for a role or a list for technologies. The dashed style goes away.
- **Finish a project:** change its `status` to `Completed`, `Prototype` or `In Progress`.
- **Add a project:** copy an entry in `projects`, then pick a `layout` (`lead`, `number`, `panel`, `half`) and an `art`. New drawings go in `src/art/` and are listed in `src/art/index.js`.
- **Change a colour:** edit the variables at the top of `src/styles/base.css`.

## Deploying on Vercel

Import the GitHub repository in Vercel. It detects Vite, so the default settings work (`npm run build`, output `dist`). Link previews and the canonical address use the project's Vercel address automatically. For a custom domain, add an environment variable `SITE_URL`, such as `https://example.com`.
