import {Nav, Tab} from "@xso/ui";

export function tabTrigger(label, {
    id,
    target,
    active = false,
    disabled = false,
    ...props
} = {}) {
    const paneId = typeof target === 'string' && target.startsWith('#')
        ? target.substring(1)
        : target;
    return { [Nav.Button]: {
        id,
        toggle: 'tab',
        target: `#${paneId}`,
        role: 'tab',
        ariaControls: paneId,
        ariaSelected: active,
        active,
        disabled,
        ...props,
        _: label,
    } };
}

export function tabItem(label, opts = {}) {
    return { [Nav.Item]: {
        _: tabTrigger(label, opts),
    } };
}

export function tabPane(label, {
    id,
    active = false,
    ...props
} = {}) {
    return { [Tab.Pane]: {
        id,
        active,
        ariaLabelledBy: `${id}-tab`,
        ...props,
        _: { p: { _: [
            'This is some placeholder content the ',
            { strong: { _: `${label} tab’s` } },
            ' associated content.',
        ] } },
    } };
}
