import {Accordion} from "@xso/ui";

export function item(label, body, { name = null, open = false } = {}) {
    return { [Accordion.Item]: {
        ...(name ? { name } : {}),
        ...(open ? { open: true } : {}),
        _: [
            { [Accordion.Header]: { _: label } },
            { [Accordion.Body]: { _: body } },
        ],
    } };
}

export function exampleItems(name = 'accordionExample', openFirst = true) {
    return [
        item('Accordion Item #1', [
            { strong: { _: 'This is the first item’s accordion body.' } },
            ' It is shown by default when open is set. Native details handles show and hide logic without JavaScript. You can put any content within the Accordion.Body.',
        ], { name, open: openFirst }),
        item('Accordion Item #2', [
            { strong: { _: 'This is the second item’s accordion body.' } },
            ' The name attribute groups this item with other items. Opening it closes the other open item in the same group.',
        ], { name }),
        item('Accordion Item #3', [
            { strong: { _: 'This is the third item’s accordion body.' } },
            ' Exclusive accordion behavior is built into the browser with matching name attributes.',
        ], { name }),
    ];
}
