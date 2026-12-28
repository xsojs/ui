import {Button, Dialog} from "@xso/ui";

export function openDialogButton(target, label, props = {}) {
    return { [Button]: {
        mode: 'solid',
        theme: 'primary',
        toggle: 'dialog',
        target,
        _: label,
        ...props,
    } };
}

export function dialogExample({ id, title, body, footer = 'default', ...props }) {
    const titleId = `${id}Label`;
    let footerContent = footer;
    if (footer === 'default') {
        footerContent = [
            { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'dialog', _: 'Close' } },
            { [Button]: { mode: 'solid', theme: 'primary', _: 'Save changes' } },
        ];
    }
    const children = [
        { [Dialog.Header]: { _: [
            { [Dialog.Title]: { id: titleId, _: title } },
            { [Button.Close]: { dismiss: 'dialog' } },
        ] } },
        { [Dialog.Body]: { _: body } },
    ];
    if (footerContent !== null && footerContent !== undefined) {
        children.push({ [Dialog.Footer]: { _: footerContent } });
    }
    return { [Dialog]: {
        ...props,
        id,
        ariaLabelledBy: titleId,
        _: children,
    } };
}
