import {Carousel, Image} from "@xso/ui";

export function placeholder(width, height, label, background = '#777', color = '#fff') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="${background}"/><text x="50%" y="50%" fill="${color}" font-family="sans-serif" font-size="32" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

export function imageSlides(labels, options = {}) {
    const {
        width = 800,
        height = 400,
        active = 0,
        imageClass = 'w-100',
        itemStyle = null,
        interval = null,
    } = options;
    const backgrounds = ['#777', '#666', '#555', '#444', '#333', '#4c4c4c'];
    return labels.map((label, index) => ({
        [Carousel.Item]: {
            active: index === active,
            ...(interval ? { interval: Array.isArray(interval) ? interval[index] : interval } : {}),
            ...(itemStyle ? { style: typeof itemStyle === 'function' ? itemStyle(index) : itemStyle } : {}),
            _: [
                { [Image]: {
                    src: placeholder(width, height, label, backgrounds[index % backgrounds.length]),
                    alt: label,
                    width,
                    height,
                    block: true,
                    class: imageClass,
                } },
            ],
        },
    }));
}

export function standardSlides() {
    return imageSlides(['First slide', 'Second slide', 'Third slide'], {
        imageClass: 'w-100 rounded-5',
    });
}
