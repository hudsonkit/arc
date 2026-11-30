# Arc 0.15.2 release

Prepared on 2026-11-30. The version is set in source.

## Release scope

Publish `@hudsonkit/arc`, `@hudsonkit/arc-viewer`, `@hudsonkit/arc-iso`, and `@hudsonkit/arc-mcp` at **0.15.2**. The editor workspace keeps its existing version.

This is a patch on `v0.15.1` with one code change. Work merged to `main` after 0.15.1 (host styles, child diagrams and figure panels) is not included.

- **Render loop (#58).** A non-interactive `ArcDiagram` with `defaultZoom="fit"` re-rendered without end and held the main thread at 100%. The document data now keeps its identity between renders. 0.15.0 and 0.15.1 are affected.

## Known issues

These are documented in the `arc-iso` README and are not fixed in 0.15.2.

- `arc-iso` lists React as an optional peer, but every entry point imports it. Install `react` and `react-dom`.
- `parseYamlConfig` does not resolve `*alias` color references in node lines. Write the key without `*`.
- `renderToString` and `renderToElement` ignore `style` and do not draw `pillars`.

## Verification

The local checks ran on this release content: typecheck, lint, the full Bun test suite (404 pass), the library, CLI, viewer, isometric and MCP builds, and the package checks from the publish workflow. A production build of the Arc site from this branch stays idle at rest. The visual snapshot suite was not run.

## Ship procedure

Publish through GitHub Actions to keep npm provenance.

1. Run the npm publish workflow on `release/0.15.2` with version `0.15.2`, scope `all`, and dry run on. Expected result: all four packages pack.
2. Push the tag `v0.15.2` on the head commit of `release/0.15.2`, not on `main`. The tag starts the npm publish workflow. A tag on `main` would publish unreleased features.
3. Merge the release pull request with a merge commit, so `main` carries the version.
4. Verify the registry versions, the entrypoints, and the MCP runtime version.
5. Redeploy hudsonkit.com/arc (the `hudsonkit-arc` worker) from `main` so it reports 0.15.2. The site already runs the fix. Do not redeploy it from the tag, because that would remove newer `main` work. Merging to `main` redeploys arc.jdi.sh. If that build ran before npm had 0.15.2, run it again.
