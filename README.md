# ArturTrifonov.com

Eleventy-based personal site with Nunjucks templates, YAML content, and token-driven CSS blocks.

## Rules

Implementation and styling rules are split out to:

- [`AGENTS.md`](/home/arturtrifonov/srv/frontend-design/AGENTS.md)

`AGENTS.md` is the source of truth for agent-facing and engineering constraints (BEM, CSS variable layer, layout boundaries, etc.).

Macro contracts are documented in:

- [`docs/components.md`](/home/arturtrifonov/srv/frontend-design/docs/components.md)

## Stack

- `Eleventy (11ty)`
- `Nunjucks`
- `YAML`
- `PostCSS`
- `esbuild`

## Scripts

- `npm run start` — local dev server
- `npm run build` — production build
- `npm run lint:css` — stylelint check
- `npm run lint:data` — YAML content contracts validation (portfolio cases are checked against `schemas/portfolio-case.schema.json`)
- `npm run lint:all:strict` — mandatory full lint suite (`js` + `css` + `data` + strict contracts + build and HTML validation); CI runs it on every push and pull request
- `npm run fix:css` — stylelint autofix

## Project Structure

- `src/pages` — pages
- `src/_includes` — reusable template macros/components
- `src/_layouts` — base layouts
- `src/_data` — shared data
- `src/_data/i18n.yml` — locale list + URL strategy
- `src/css` — tokens, utilities, and block styles
- `docs/components.md` — macro API contracts
- `schemas` — JSON Schemas for content files

## Editing Content in VS Code

Install the recommended `YAML` extension (`redhat.vscode-yaml`). Portfolio cases (`src/portfolio/*/index.yml`) then get field autocomplete, hover descriptions, block snippets (`Ctrl+Space` in a `content` list) and inline errors from `schemas/portfolio-case.schema.json`.
