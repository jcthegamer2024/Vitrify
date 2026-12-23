# Vitrify

Vitrify gives Spotify desktop a layered glass interface with a floating playback bar, quieter navigation, and an ambient tint drawn from the playing artwork. It comes in **Dark** and **Light**. The effect is rendered inside Spotify’s web view.

![Illustrative Vitrify preview in Dark](assets/preview.png)

## Install or update

Install [Spicetify](https://spicetify.app/docs/getting-started) and open Spotify at least once. Use a Spotify build listed in the [latest Spicetify release notes](https://github.com/spicetify/cli/releases/latest).

From the repository root, copy the theme files with the script for your platform.

| macOS | Windows PowerShell |
| --- | --- |
| `./deploy.sh` | `.\deploy.ps1` |

Both scripts use `spicetify path userdata` and copy into `Themes/Vitrify`. Run the same script to refresh a deployed copy.

Select and apply on either platform.

```sh
spicetify config current_theme Vitrify color_scheme Dark inject_css 1 replace_colors 1 inject_theme_js 1
spicetify apply
```

For a first Spicetify apply, use `spicetify backup apply` in place of `spicetify apply`. To switch schemes, run `spicetify config color_scheme Light` and then `spicetify apply`. Selecting a scheme is manual. If using Marketplace, disable its active theme before activating Vitrify from the CLI.

## Configure and develop

- Edit the **Dark** and **Light** sections in `color.ini` to change the palettes. The opening block of `user.css` holds the radii, blur, motion and ambient intensity. Set `--vitrify-ambient-strength` to `0%` to use neutral glass. The dock’s inset reflection uses CSS backdrop effects where supported. Playback and selection accents borrow their hue from the artwork and their brightness from the active scheme.
- Spicetify’s color extractor provides the artwork swatch on track changes. If the extractor has no swatch, Vitrify samples the Spotify cover once and caches the result. The CSS uses a neutral accent when neither source is available. Vitrify respects system reduced-motion and increased-contrast preferences.
- Activate Vitrify and run `spicetify watch -s` in a second terminal. Edit this checkout and rerun the deployment script to sync into the watched directory. Run `spicetify apply` to refresh the client if a script change requires a restart.
- Run `spicetify enable-devtools`, then open DevTools with **Cmd+Option+I** on macOS or **Ctrl+Shift+I** on Windows. Inspect live elements and check computed `--spice-*` variables and `--vitrify-artwork` on the document root.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Spotify looks unchanged | Run `spicetify path -s` and check that it points at Vitrify. Confirm `inject_css` and `replace_colors` are enabled, then apply again. |
| The background stays the same between albums | Confirm `inject_theme_js` is enabled. Try two different streamed albums. Local files, ads and artwork that cannot be sampled use the default accent. |
| The client changed after an update | Check the [Spicetify release notes](https://github.com/spicetify/cli/releases/latest) for your Spotify version. For a supported update, run `spicetify backup apply`. Disable other themes or snippets while isolating styling conflicts. |

Selectors were checked against the installed macOS Spotify **1.3.6.1921** bundles with Spicetify **2.46.4**. Spicetify **2.46.7** lists macOS and Windows support through Spotify **1.3.9**. Spotify **1.3.14** is newer than that documented range. Live Spotify checks on both platforms are pending, including window controls, playback, keyboard navigation, narrow windows and Windows display scaling. [Spicetify compatibility](https://github.com/spicetify/cli/releases/tag/v2.46.7) · [Spotify desktop version history](https://community.chocolatey.org/packages/spotify)

## Marketplace

The root `manifest.json` describes the theme and references an illustrative preview in `assets/`. To publish, add the `spicetify-themes` topic to the public GitHub repository and add an `include` array pointing at the published GitHub Pages URL for `theme.js`. The Marketplace theme can load both palettes and the static tint from the existing manifest. [Marketplace publishing guide](https://github.com/spicetify/marketplace/wiki/Publishing-to-Marketplace)
