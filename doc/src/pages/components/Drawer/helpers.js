import {Button, Drawer} from "@xso/ui";

export function openDrawerButton(target, label, props = {}) {
    return { [Button]: {
        mode: 'solid',
        theme: 'primary',
        toggle: 'drawer',
        target,
        _: label,
        ...props,
    } };
}

export function drawerExample({ id, title, body, footer = 'default', ...props }) {
    const titleId = `${id}Label`;
    let footerContent = footer;
    if (footer === 'default') {
        footerContent = [
            { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'drawer', _: 'Close' } },
            { [Button]: { mode: 'solid', theme: 'primary', _: 'Save changes' } },
        ];
    }
    const children = [
        { [Drawer.Header]: { _: [
            { [Drawer.Title]: { id: titleId, _: title } },
            { [Button.Close]: { dismiss: 'drawer' } },
        ] } },
        { [Drawer.Body]: { _: body } },
    ];
    if (footerContent !== null && footerContent !== undefined) {
        children.push({ [Drawer.Footer]: { _: footerContent } });
    }
    return { [Drawer]: {
        ...props,
        id,
        ariaLabelledBy: titleId,
        _: children,
    } };
}
