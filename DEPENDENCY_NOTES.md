# Dependency audit — 2026-12-14

Publishing the App Store 1.1.6 pages failed the existing dependency gate on two advisories that were not in the 19 November lockfile. `cross-spawn` 7.0.x matched GHSA-ghv9-86vm-4v8m, GHSA-m6qr-m48x-3xhh and GHSA-w3gc-668g-rf8f, all fixed in 7.1.1 or later. A root override pins **7.1.2**, the latest 7.x release, and does not move to 8.0.0. The scoped minimatch override for `@typescript-eslint/typescript-estree` moves from **11.0.1** to **11.0.13**. Version 11.0.1 was inside GHSA-cf2h-pxjq-68xw (`>=11.0.0 <=11.0.6`) and GHSA-c859-jr93-m5j4 (`>=7.4.0 <=11.0.7`). Next, React and eslint-config-next stay on the 19 November pins. No advisory was allowlisted.

## Dependency audit — 2026-11-19

Publishing the App Store 1.1.5 pages failed `npm run audit:dependencies` on the unchanged lockfile. npm reported two active Next.js advisories, [GHSA-mfr8-8qww-v76h](https://github.com/advisories/GHSA-mfr8-8qww-v76h) and [GHSA-vc7v-qv4w-wrv8](https://github.com/advisories/GHSA-vc7v-qv4w-wrv8), affecting 16.4.3 through 16.4.4. Next and eslint-config-next are pinned to the patched **16.4.6** release. That is the same 16.4 line, not a new major. `next@16.4.6` has an empty npm advisory response.

npm also still returned [GHSA-fc5q-39xc-vjpf](https://github.com/advisories/GHSA-fc5q-39xc-vjpf) for picomatch 4.0.7. GitHub withdrew that advisory at `2026-11-18T15:38:56Z`, before the failed Pages run, and records no patched release. The publication gate now asks GitHub whether each reported advisory is still published. A confirmed `withdrawn_at` is not an active advisory. A lookup that fails, or an advisory GitHub has not withdrawn, still fails the gate, including a high-severity finding. No package is allowlisted and the audit step remains mandatory. Registry errors are reported as registry errors and still fail closed.

## Dependency audit — 2026-11-10

The website publication gate found [minimatch GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249), published after the previous release. The vulnerable path is development-only `@typescript-eslint/typescript-estree` → minimatch 10.2.6. A scoped npm override selects the advisory's patched **11.0.1** for that parent only, with its required `@isaacs/nonrecursive-glob-match` dependency. Existing Next, React and typescript-eslint versions remain unchanged. No advisory exception or CI bypass was added.

Ordinary `npm audit fix` updated the typescript-eslint family but still reported the same dependency issue; those broad lockfile changes were reverted before applying the narrow override. The final validation and deployment receipts are recorded in the App handoff and the release record below. Public hosting remains a static GitHub Pages export.

## Historical audit — 2026-10-26

The 1.1.4 website release upgrades Next and eslint-config-next from 16.3.8 to **16.4.3**, and refreshes the transitive Zod dependency to **4.6.7**. The previous lockfile failed the current audit for Next advisories GHSA-2464-fhr4-w9xw, GHSA-p3m5-59mp-jv5r, GHSA-673q-mjm6-r5xr and Zod GHSA-mrhx-c7xc-m3w5. The final lockfile passes the full production/development dependency gate with zero known advisories. No advisory exceptions were added. The public site remains a static Pages export; these reports do not establish that a public Next server was exposed.

Validation after the upgrade: installed-plugin root-directory tests, browser audio and attribution tests, lint, TypeScript/static build, local-link and release/SEO audits. Original failure and final logs are retained with the App's website-1.1.4 release evidence.

## Historical decision — 2026-10-09

Next and eslint-config-next remain pinned to 16.3.8; sharp remains 0.35.5. The site exports static HTML and does not run a public Next server.

The development-only [braces advisory GHSA-vfj7-8cjw-p6xm](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm) has been removed from this dependency tree. A scoped npm override replaces only `@next/eslint-plugin-next`'s `fast-glob` dependency with `tinyglobby@0.2.17`. The Next plugin uses that package only for `globSync(pattern, { onlyDirectories: true })` in `get-root-dirs.js`. [Tinyglobby](https://github.com/SuperchupuDev/tinyglobby) supports this operation without the micromatch/braces chain. This is a replacement, not a patched braces release.

`next-root-dirs.test.mjs` tests the installed Next plugin's actual directory discovery with literal paths, wildcards, brace patterns, arrays, missing paths and file exclusion. It compares resolved filesystem paths because tinyglobby can return relative paths with trailing separators; Next joins these with `pages`/`app` before filesystem access. A second test verifies that the Next navigation rule still reports invalid links after glob-based project discovery. No Next lint rules were disabled. Recheck this narrow API contract when upgrading the Next plugin.

The previous advisory exception and its expiry have been removed. `npm run audit:dependencies` now audits both production and development, fails on **any** reported advisory, and fails closed on malformed reports or registry errors. As of this verification, the complete locked dependency tree has zero known advisories.
