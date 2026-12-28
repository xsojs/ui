import {ListGroup} from "@xso/ui";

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

export const defaultLabels = ['An item', 'A second item', 'A third item', 'A fourth item', 'And a fifth one'];

export function items(labels = defaultLabels, props = {}) {
    return labels.map((label, index) => {
        const itemProps = typeof props === 'function' ? props(label, index) : props;
        return { [ListGroup.Item]: {
            ...itemProps,
            _: label,
        } };
    });
}

export function linkItems(labels = defaultLabels, props = {}) {
    return labels.map((label, index) => {
        const itemProps = typeof props === 'function' ? props(label, index) : props;
        return { [ListGroup.Link]: {
            href: '#',
            ...itemProps,
            _: label,
        } };
    });
}

export function buttonItems(labels = defaultLabels, props = {}) {
    return labels.map((label, index) => {
        const itemProps = typeof props === 'function' ? props(label, index) : props;
        return { [ListGroup.Button]: {
            ...itemProps,
            _: label,
        } };
    });
}
