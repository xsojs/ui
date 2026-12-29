import {Button, Popover} from "@xso/ui";

export function popoverButton(label, { button = {}, ...popoverProps } = {}) {
    return { [Popover]: {
        ...popoverProps,
        _: { [Button]: {
            mode: 'solid',
            theme: 'primary',
            ...button,
            _: label,
        } },
    } };
}
