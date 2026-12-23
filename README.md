# Vitrify

A glass theme for Spotify desktop, built for Spicetify. Vitrify pairs a floating playback dock and redesigned lyrics views with an accent that follows the current track’s artwork.

![Vitrify in Dark with a fictional library and original cover art](assets/preview.png)

*Illustrative Dark preview with fictional music. Light is included.*

## Install

Install [Spicetify](https://spicetify.app/docs/getting-started), open Spotify once, and clone or download this repository. From the repository folder, run the script for your platform.

| Platform | Command |
| --- | --- |
| macOS | `./deploy.sh` |
| Windows PowerShell | `.\deploy.ps1` |

Then enable Vitrify and apply it.

```sh
spicetify config current_theme Vitrify color_scheme Dark inject_css 1 replace_colors 1 inject_theme_js 1
spicetify apply
```

For your first Spicetify apply, use `spicetify backup apply` in place of `spicetify apply`.

## Switch or update

- **Switch to Light.** Run `spicetify config color_scheme Light`, then `spicetify apply`. Use `Dark` to switch back.
- **Update Vitrify.** Download or pull the latest files, rerun your platform’s deployment script, and run `spicetify apply`.
- **Check the installation.** Run `spicetify path -s` to confirm Vitrify is active. Confirm `inject_theme_js` is enabled if the accent stays the same across tracks with different artwork.

## Compatibility

Vitrify is in pre-beta. Dark and Light have been checked in Spotify desktop on macOS. The Windows deployment script is included, and live Windows testing is pending. Vitrify respects reduced motion, reduced transparency, and high-contrast preferences. Check your Spotify version against the [Spicetify releases](https://github.com/spicetify/cli/releases) before updating.
