# circulating-magazines

## 1.1.0

### Minor Changes

- ce6eb89: Add PostHog analytics for magazine selection, chart metric changes, state and issue selection, and cleared filters.

  - Capture visualization logs and unhandled browser errors when PostHog is configured.
  - Generate the static browser configuration from repository variables during deployment, with local configuration support.

### Patch Changes

- 55bbf1d: Update project tooling to Node.js 24 LTS.

  - Switch GitHub Actions CI to Node 24.
  - Add `.nvmrc` for local Node version alignment.
  - Declare supported runtime in `package.json` with `engines.node`.

- fbd8357: Fix line chart issue-marker interactions so circles behave correctly during hover and click.

  - Keep the selected issue circle visible after click.
  - Restore normal circle visibility and radius for non-selected points.
  - Make hover temporarily enlarge a point while keeping clicked points at default size.
  - Resolves https://github.com/ayyrickay/circulating-magazines/issues/49.
