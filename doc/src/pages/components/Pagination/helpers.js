import {Pagination} from "@xso/ui";

const {Item, Link} = Pagination;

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

export function pageItem(label, {
    active = false,
    disabled = false,
    href = null,
    tag = null,
    ...props
} = {}) {
    const linkProps = { ...props };
    if (tag) {
        linkProps.tag = tag;
    }
    if (active) {
        linkProps.active = true;
        if (linkProps.ariaCurrent === undefined && tag !== 'span') {
            linkProps.ariaCurrent = 'page';
        }
    }
    if (disabled) {
        linkProps.disabled = true;
    } else if (href !== null && href !== undefined) {
        linkProps.href = href;
    }
    return { [Item]: {
        active,
        disabled,
        _: { [Link]: {
            ...linkProps,
            _: label,
        } },
    } };
}

export function pageItems(labels, props = {}) {
    return labels.map((label, index) => {
        const itemProps = typeof props === 'function' ? props(label, index) : props;
        return pageItem(label, itemProps);
    });
}
