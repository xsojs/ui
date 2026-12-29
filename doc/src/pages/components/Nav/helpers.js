import {Nav} from "@xso/ui";

export const defaultLabels = ['Active', 'Link', 'Link', 'Disabled'];

export function navLink(label, { active = false, disabled = false, href = null, ...props } = {}) {
    const linkProps = { ...props };
    if (active) {
        linkProps.active = true;
        if (linkProps.ariaCurrent === undefined) {
            linkProps.ariaCurrent = 'page';
        }
    }
    if (disabled) {
        linkProps.disabled = true;
    } else if (href !== null && href !== undefined) {
        linkProps.href = href;
    }
    return { [Nav.Link]: {
        ...linkProps,
        _: label,
    } };
}

export function navButton(label, props = {}) {
    return { [Nav.Button]: {
        ...props,
        _: label,
    } };
}

export function navItem(content, props = {}) {
    return { [Nav.Item]: {
        ...props,
        _: content,
    } };
}

export function navItems(labels = defaultLabels, props = {}) {
    return labels.map((label, index) => {
        const linkProps = typeof props === 'function' ? props(label, index) : props;
        return navItem(navLink(label, {
            active: index === 0,
            disabled: index === labels.length - 1,
            ...linkProps,
        }));
    });
}

export function navLinks(labels = defaultLabels, props = {}) {
    return labels.map((label, index) => {
        const linkProps = typeof props === 'function' ? props(label, index) : props;
        return navLink(label, {
            active: index === 0,
            disabled: index === labels.length - 1,
            ...linkProps,
        });
    });
}
