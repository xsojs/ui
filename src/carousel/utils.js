export function targetSelector(target) {
    if (target === null || target === undefined || target === '') {
        return target;
    }
    const value = String(target);
    if (value.startsWith('#') || value.startsWith('.')) {
        return value;
    }
    return '#' + value;
}
