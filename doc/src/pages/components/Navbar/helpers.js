import {Button, Drawer, Icon, Input, Menu, Nav} from "@xso/ui";

export function navLink(label, { active = false, disabled = false, href = '#', ...props } = {}) {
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

export function navItem(label, props = {}) {
    return { [Nav.Item]: {
        _: navLink(label, props),
    } };
}

export function navItems(labels, props = {}) {
    return labels.map((label, index) => {
        const linkProps = typeof props === 'function' ? props(label, index) : props;
        return navItem(label, linkProps);
    });
}

export function menuItem(label, labels = ['Action', 'Another action', 'Something else here']) {
    return { [Nav.Item]: { _: [
        { [Nav.Button]: { menuToggle: true, ariaExpanded: false, _: label } },
        { [Menu]: { _: labels.map((item) => ({
            [Menu.Item]: { href: '#', _: item },
        })) } },
    ] } };
}

export function searchForm({
    class: formClass = 'd-flex',
    inputClass = 'me-2',
    icon = false,
    buttonLabel = 'Search',
    buttonMode = 'outline',
    buttonTheme = 'success',
} = {}) {
    const inputProps = {
        type: 'search',
        placeholder: 'Search',
        ariaLabel: 'Search',
    };
    if (inputClass) {
        inputProps.class = inputClass;
    }
    return { form: {
        class: formClass,
        role: 'search',
        _: [
            { [Input]: inputProps },
            { [Button]: {
                mode: buttonMode,
                theme: buttonTheme,
                type: 'submit',
                icon,
                ariaLabel: icon ? buttonLabel : null,
                _: icon ? { [Icon]: { key: 'search' } } : buttonLabel,
            } },
        ],
    } };
}

export function drawerNav({
    id,
    title = 'Menu',
    body,
    placement = 'end',
    ...props
}) {
    return { [Drawer]: {
        id,
        placement,
        ariaLabelledBy: `${id}Label`,
        ...props,
        _: [
            { [Drawer.Header]: { _: [
                { [Drawer.Title]: { id: `${id}Label`, _: title } },
                { [Button.Close]: { dismiss: 'drawer' } },
            ] } },
            { [Drawer.Body]: { _: body } },
        ],
    } };
}

export function logoSvg(width = 30, height = 24, label = 'Logo') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" rx="4" fill="#0d6efd"/><circle cx="${width / 2}" cy="${height / 2}" r="${Math.min(width, height) / 3}" fill="#fff"/><text x="50%" y="50%" fill="#0d6efd" font-family="sans-serif" font-size="10" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}
