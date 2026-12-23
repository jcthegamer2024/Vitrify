#!/usr/bin/env bash
set -euo pipefail

source_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
config_dir="$(spicetify path userdata)"

if [[ "$config_dir" != /* || ! -d "$config_dir" ]]; then
    printf 'Spicetify did not return an existing configuration directory. Run spicetify first.\n' >&2
    exit 1
fi

theme_dir="$config_dir/Themes/Vitrify"
if [[ -d "$theme_dir" && "$(cd -- "$theme_dir" && pwd -P)" == "$source_dir" ]]; then
    printf 'Vitrify is already in the active theme directory.\n'
    exit 0
fi

mkdir -p -- "$theme_dir/assets"
for file in user.css color.ini theme.js; do
    cp -p -- "$source_dir/$file" "$theme_dir/$file"
done
cp -Rp -- "$source_dir/assets/." "$theme_dir/assets/"

printf 'Deployed Vitrify to %s\n' "$theme_dir"
