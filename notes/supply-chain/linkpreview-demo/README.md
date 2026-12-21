# linkpreview — supply-chain demo app

A deliberately tiny service used in the write-up
[**Open-Source Dependencies: From SBOM to What to Fix**](https://mohdarif.com/notes/supply-chain/part-1-software-supply-chain.html).

It fetches a URL and returns its page `<title>`. Two declared dependencies pull in
six packages, three of which carry known vulnerabilities — one of them a dev-only
dependency that never ships. That gap is the whole point.

> ⚠️ The dependencies here are **pinned to old, vulnerable versions on purpose**.
> Do not copy them into a real project.

## Reproduce the walkthrough

You need [Node.js](https://nodejs.org/) (18+), and optionally
[Syft](https://github.com/anchore/syft) and [Grype](https://github.com/anchore/grype).

```bash
npm install --no-audit --no-fund

# 1. direct vs transitive dependencies
npm ls --all

# 2. generate the inventory (SBOM)
npm sbom --sbom-format cyclonedx > sbom.json
# or, any ecosystem, from a build:
syft dir:. -o cyclonedx-json > sbom.json

# 3. scan — package manager, then a scanner that shows EPSS/risk
npm audit --omit=dev
grype sbom:./sbom.json
```

Your exact numbers will differ from the article: vulnerability databases and EPSS
scores change daily, so a scan today reports more (or fewer) findings than the
snapshot captured when the post was written.

## Files

- `package.json` — the two pinned dependencies
- `index.js` — the ~15 lines of application code
