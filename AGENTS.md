# Vitrify

Vitrify is a CSS-first Spicetify theme for Spotify desktop. Keep changes targeted. Start with the relevant rules, tokens, or native selectors and expand the search only when needed. Reuse the existing architecture and keep exploration, token use, and output proportionate to the task.

## Architecture and materials

- `user.css` owns styling and state treatments. `color.ini` supplies the Dark and Light palettes through Spicetify’s `--spice-*` variables. `theme.js` supplies artwork data. `manifest.json` contains Marketplace metadata and references `assets/preview.png`. Keep the public preview illustrative and use fictional content and original artwork. Keep user-facing setup in `README.md`.
- Use the shared `--vitrify-radius-*`, `--vitrify-panel`, `--vitrify-sidebar`, `--vitrify-dock`, `--vitrify-control`, and `--vitrify-overlay` tokens. Material depth comes from directional `--vitrify-specular` and `--vitrify-edge-wash` gradients, `--vitrify-rim`, and layered shadows. Use `--vitrify-panel-rim` on structural surfaces and `--vitrify-control-glint` on smaller controls. Reserve backdrop effects for specific surfaces, such as the sticky title header and the dock’s masked rim.
- Preserve native layout, scroll containers, drag regions, window controls, and hit targets. Keep sticky playlist titles and pinned columns readable over scrolling content through `--vitrify-sticky` and `--vitrify-sticky-columns`.
- Windows draws a native shade over the web title bar beneath its caption buttons. Blend into it using Spotify’s zoom-adjusted caption spacer. Keep the override on the title bar’s paint so the native window controls and drag regions remain usable.
- The native Home backdrop is a fixed-height sibling of `[data-testid="home-page"]` in the current desktop client. Clear its paint within `#main-view` so the panel’s glass and reflective rim show through the whole feed. Preserve the separate sticky chip backdrop and its scroll-driven opacity.
- Queue and Connect share `#Desktop_PanelContainer_Id`. Theme the shell when those views are mounted and clear its native opaque underlay. Preserve native device interaction and scroll hosts.
- Keep the Connect remote-playback status in the dock’s right column when Spotify renders it alone. Truncate long device names visually and preserve the full live text, device icon, and device-picker button. Keep mixed Jam and Connect controls in flow.
- Style the playback and volume rails together through Spotify’s `--progress-bar-height` and the shared fill treatment. Preserve native range inputs, hit areas, and focus behaviour.

## Adaptive colour and lyrics

- `theme.js` uses one `songchange` listener and reads the restored track at startup. It reuses a bounded palette cache, tries Spicetify’s album and playable-item swatches when available, and falls back to sampling an eligible Spotify cover from metadata or the image list. Missing or monochrome artwork uses the scheme fallback. Leave failed lookups eligible for a later song change. Keep the revision guard and remove the previous listener on reload.
- The script sets `--vitrify-artwork` on the document root. CSS derives the ambient `--vitrify-pigment`, `--vitrify-tint`, and washes from it. The shared `--vitrify-accent` retains the artwork hue and constrains chroma and lightness. Neutral artwork resolves to a scheme-adjusted silver. Reuse `--vitrify-accent-ink`, `--vitrify-focus`, and `--vitrify-selected` for foregrounds, focus rings, and selection. The registered artwork colour transitions through `--vitrify-ambient-duration`.
- Reuse `--vitrify-tinted-control` for the resting surfaces of Home shortcuts and Library filters. Use `--vitrify-hover` for translucent highlights and `--vitrify-control-hover` for opaque hover surfaces. Map Encore’s default highlight variables within `#main` and its base colour sets so native controls track the accent. Preserve semantic colour sets and accessibility fallbacks.
- Preserve the dedicated lyrics styles for the Now Playing preview, expanded page, and cinema/fullscreen. Share typography, line emphasis, and glass materials across Spotify DOM variants. In cinema, scope the frame, artwork underlay, lyric fill, and header scrim to the mounted lyrics view. The same listener supplies `--vitrify-lyrics-cover` for wide layouts. Keep native sync, scrolling, click-to-seek, playback controls, and unsynchronised lyrics working, including with Spotify Connect.

## Compatibility and checks

- Support macOS and Windows from one codebase. Prefer stable test IDs and semantic selectors. Scope Spotify CSS-module selectors to the feature that needs them. Preserve Tagify’s track columns, Marketplace, and extension-added controls.
- When client markup differs, confirm the live selector, computed paint, and relevant feature flags before adding a fallback. Check the lyrics preview, expanded view, and fullscreen independently.
- Check contrast, focus, narrow layouts, reduced motion, reduced transparency, increased contrast, and forced colours. Use CSS first and keep feature-query fallbacks. Avoid new dependencies, continuous polling, duplicate observers, and expensive compositing. Verify the affected views in both schemes and report which platforms were actually tested. For hover changes, inspect the rendered highlight layer with contrasting artwork accents.

## Deployment

Run `./deploy.sh` on macOS or `.\deploy.ps1` in Windows PowerShell. Both use `spicetify path userdata` and copy the theme into `Themes/Vitrify`.

```sh
spicetify config current_theme Vitrify color_scheme Dark inject_css 1 replace_colors 1 inject_theme_js 1
spicetify apply
```

Use `spicetify backup apply` for the first apply and choose `Light` when needed. For updates, rerun the copy script and apply. Use `spicetify path -s` to verify the active theme directory.
