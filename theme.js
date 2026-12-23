(() => {
    "use strict";

    const cleanupKey = Symbol.for("vitrify.ambient.cleanup");
    const property = "--vitrify-artwork";
    const lyricsCoverProperty = "--vitrify-lyrics-cover";
    const root = document.documentElement;
    const style = root.style;
    const lyricsCoverClass = "vitrify-has-lyrics-cover";
    const cache = new Map();
    const swatches = ["VIBRANT_NON_ALARMING", "VIBRANT", "PROMINENT", "DESATURATED"];
    const albumUri = /^spotify:album:[a-zA-Z0-9]+$/;
    const playableUri = /^spotify:(?:track|episode):[a-zA-Z0-9]+$/;
    const spotifyImage = /^(?:spotify:image:|https:\/\/i\.scdn\.co\/image\/)([a-f0-9]+)(?:[?#].*)?$/i;
    const startupDeadline = performance.now() + 5000;

    window[cleanupKey]?.();

    let startupTimer;
    let player;
    let currentKey;
    let generation = 0;

    function readImageId(image) {
        return typeof image === "string" ? spotifyImage.exec(image)?.[1]?.toLowerCase() : undefined;
    }

    function readSwatch(api, uri) {
        if (!uri || typeof api?.colorExtractor !== "function") return Promise.resolve(undefined);
        return Promise.resolve()
            .then(() => api.colorExtractor(uri))
            .then(colors => swatches.map(name => colors?.[name])
                .find(color => typeof color === "string" && /^#[0-9a-f]{6}$/i.test(color)))
            .catch(() => undefined);
    }

    async function sampleArtwork(imageId) {
        if (!imageId) return undefined;

        try {
            const image = new Image();
            image.crossOrigin = "anonymous";
            image.src = `https://i.scdn.co/image/${imageId}`;
            await image.decode();

            const size = 16;
            const canvas = document.createElement("canvas");
            canvas.width = canvas.height = size;
            const context = canvas.getContext("2d");
            if (!context) return undefined;

            context.drawImage(image, 0, 0, size, size);
            const { data } = context.getImageData(0, 0, size, size);
            const channels = [0, 0, 0];
            let total = 0;

            for (let pixel = 0; pixel < data.length; pixel += 4) {
                const red = data[pixel];
                const green = data[pixel + 1];
                const blue = data[pixel + 2];
                const chroma = Math.max(red, green, blue) - Math.min(red, green, blue);
                const light = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
                const weight = (chroma / 255) * light * (1 - light) * (data[pixel + 3] / 255);
                channels[0] += red * weight;
                channels[1] += green * weight;
                channels[2] += blue * weight;
                total += weight;
            }

            if (total < 0.1) return undefined;
            return `#${channels.map(value => Math.round(value / total).toString(16).padStart(2, "0")).join("")}`;
        } catch {
            return undefined;
        }
    }

    function extract(api, key, album, track, imageId) {
        const cached = cache.get(key);
        if (cached) {
            cache.delete(key);
            cache.set(key, cached);
            return cached;
        }

        const request = (album
            ? readSwatch(api, album).then(color => color ?? readSwatch(api, track))
            : readSwatch(api, track))
            .then(color => color ?? sampleArtwork(imageId));

        cache.set(key, request);
        if (cache.size > 32) cache.delete(cache.keys().next().value);
        request.then(color => {
            if (!color && cache.get(key) === request) cache.delete(key);
        });
        return request;
    }

    async function update() {
        const item = player.data?.item;
        const track = typeof item?.uri === "string" && playableUri.test(item.uri) ? item.uri : undefined;
        const album = track && [item?.album?.uri, item?.metadata?.album_uri]
            .find(uri => typeof uri === "string" && albumUri.test(uri));
        const smallCover = readImageId(item?.metadata?.image_small_url);
        const cover = readImageId(item?.metadata?.image_url);
        const largeCover = readImageId(item?.metadata?.image_large_url);
        const listedCover = readImageId(item?.images?.[0]?.url);
        const imageId = smallCover ?? cover ?? largeCover ?? listedCover;
        const coverId = largeCover ?? cover ?? listedCover ?? smallCover;
        root.classList.toggle(lyricsCoverClass, Boolean(coverId));
        if (coverId) {
            style.setProperty(lyricsCoverProperty, `url("https://i.scdn.co/image/${coverId}")`);
        } else {
            style.removeProperty(lyricsCoverProperty);
        }

        const key = album ?? (imageId ? `artwork:${imageId}` : track);
        if (key === currentKey) return;

        currentKey = key;
        const revision = ++generation;
        const color = key && await extract(window.Spicetify, key, album, track, imageId);

        if (revision !== generation) return;
        if (color) {
            style.setProperty(property, color);
        } else {
            currentKey = undefined;
            style.removeProperty(property);
        }
    }

    window[cleanupKey] = () => {
        clearTimeout(startupTimer);
        player?.removeEventListener("songchange", update);
        generation += 1;
        style.removeProperty(property);
        style.removeProperty(lyricsCoverProperty);
        root.classList.remove(lyricsCoverClass);
    };

    function start() {
        const api = window.Spicetify;
        const ready = api?.Player?.addEventListener;
        const item = api?.Player?.data?.item;
        const hasRestoredArtwork = item?.metadata?.image_url || item?.metadata?.image_small_url
            || item?.metadata?.image_large_url || item?.images?.[0]?.url;
        // Spicetify can restore the paused track without dispatching songchange.
        if ((!ready || !hasRestoredArtwork) && performance.now() < startupDeadline) {
            startupTimer = setTimeout(start, 200);
            return;
        }
        if (!ready) return;

        player = api.Player;
        player.addEventListener("songchange", update);
        update();
    }

    start();
})();
