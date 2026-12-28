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

export const userIconPath = 'M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6';

export function placeholder(label = 'M', background = '#495057') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><rect width="128" height="128" fill="${background}"/><text x="50%" y="50%" fill="#f8f9fa" font-family="sans-serif" font-size="56" font-weight="600" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}
