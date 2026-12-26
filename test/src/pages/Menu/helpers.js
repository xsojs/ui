import {Menu} from "@xso/ui";

export function anchorItems(labels = ['Action', 'Another action', 'Something else here'], props = {}) {
    return labels.map((label) => ({
        [Menu.Item]: {
            href: '#',
            ...props,
            _: label,
        },
    }));
}

export function buttonItems(labels = ['Action', 'Another action', 'Something else here'], props = {}) {
    return labels.map((label) => ({
        [Menu.Button]: {
            ...props,
            _: label,
        },
    }));
}

export function checkIcon() {
    return { svg: {
        class: 'menu-item-check',
        width: 16,
        height: 16,
        fill: 'none',
        stroke: 'currentColor',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'stroke-width': '2',
        viewBox: '0 0 16 16',
        _: { path: { d: 'm2 7 4 5 8-8' } },
    } };
}
