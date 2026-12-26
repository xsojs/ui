import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, ButtonGroup, Menu} from "@xso/ui";
import {anchorItems} from "../helpers.js";

const autoCloseValues = [
    { value: true, label: 'Default menu' },
    { value: 'inside', label: 'Clickable inside' },
    { value: 'outside', label: 'Clickable outside' },
    { value: false, label: 'Manual close' },
];

function autoCloseMenu() {
    return { [Menu]: { _: [
        { [Menu.Item]: { href: '#', _: 'Menu item' } },
        { [Menu.Item]: { href: '#', _: 'Menu item' } },
        { [Menu.Item]: { href: '#', _: 'Menu item' } },
    ] } };
}

function MenuOptions() {
    this.view(() => [
        { h3: { _: 'Menu options' } },
        { p: { _: 'Use offset to set data-bs-offset in pixels, or reference with parent to position the menu relative to the parent element.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex', _: [
                    { div: { class: 'me-1', _: [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'secondary',
                            toggle: 'menu',
                            offset: '10,20',
                            ariaExpanded: false,
                            _: 'Offset',
                        } },
                        { [Menu]: { _: anchorItems() } },
                    ] } },
                    { [ButtonGroup]: { _: [
                        { [Button]: { mode: 'solid', theme: 'secondary', _: 'Reference' } },
                        { [Button]: {
                            mode: 'solid',
                            theme: 'secondary',
                            menuToggleSplit: true,
                            toggle: 'menu',
                            reference: 'parent',
                            ariaExpanded: false,
                            _: [
                                { svg: {
                                    class: 'bi',
                                    width: 16,
                                    height: 16,
                                    'aria-hidden': 'true',
                                    _: { use: { href: '#chevron-expand' } },
                                } },
                                { span: { class: 'visually-hidden', _: 'Toggle menu' } },
                            ],
                        } },
                        { [Menu]: { _: [
                            ...anchorItems(),
                            { [Menu.Divider]: {} },
                            { [Menu.Item]: { href: '#', _: 'Separated link' } },
                        ] } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Menu} from "@xso/ui";

                function MenuOptionsExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'secondary',
                            toggle: 'menu',
                            offset: [10, 20],
                            ariaExpanded: false,
                            _: 'Offset',
                        } },
                        { [Menu]: { _: [
                            { [Menu.Item]: { href: '#', _: 'Action' } },
                        ] } },
                    ]);
                }

                export default com(MenuOptionsExample);
            `
        } },
        { h4: { _: 'Auto close behavior' } },
        { p: { _: 'Set autoClose to true, false, inside, or outside on Button to control which clicks close the menu. Pressing Escape while focus is within the menu closes it and returns focus to the toggle.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2', _: autoCloseValues.map(({ value, label }) => (
                    { [ButtonGroup]: { _: [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'secondary',
                            toggle: 'menu',
                            autoClose: value,
                            ariaExpanded: false,
                            _: label,
                        } },
                        autoCloseMenu(),
                    ] } }
                )) } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Menu} from "@xso/ui";

                function AutoCloseMenuExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'secondary',
                            toggle: 'menu',
                            autoClose: 'inside',
                            ariaExpanded: false,
                            _: 'Clickable inside',
                        } },
                        { [Menu]: { _: [
                            { [Menu.Item]: { href: '#', _: 'Menu item' } },
                            { [Menu.Item]: { href: '#', _: 'Menu item' } },
                        ] } },
                    ]);
                }

                export default com(AutoCloseMenuExample);
            `
        } },
    ]);
}

export default com(MenuOptions);
