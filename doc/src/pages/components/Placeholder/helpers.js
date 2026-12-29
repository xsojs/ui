export const themeColors = [
    { theme: 'primary', label: 'Primary' },
    { theme: 'accent', label: 'Accent' },
    { theme: 'success', label: 'Success' },
    { theme: 'danger', label: 'Danger' },
    { theme: 'warning', label: 'Warning' },
    { theme: 'info', label: 'Info' },
    { theme: 'inverse', label: 'Inverse' },
    { theme: 'secondary', label: 'Secondary' },
];

export function imagePlaceholder(width = 640, height = 360, label = 'Image cap') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#6c757d"/><text x="50%" y="50%" fill="#fff" font-family="sans-serif" font-size="28" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}
