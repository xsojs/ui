import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Menu} from "@xso/ui";

function menuButton(label, placement = null) {
    return { [Button.Group]: { role: 'group', _: [
        { [Button]: {
            mode: 'solid',
            theme: 'primary',
            toggle: 'menu',
            ...(placement ? { placement } : {}),
            ariaExpanded: false,
            _: label,
        } },
        { [Menu]: { _: [
            { [Menu.Item]: { href: '#', _: 'Menu link' } },
            { [Menu.Item]: { href: '#', _: 'Menu link' } },
        ] } },
    ] } };
}

function verticalRadio(name, label, checked = false) {
    return { label: {
        class: 'btn-check btn-outline theme-danger',
        _: [
            { input: {
                type: 'radio',
                name,
                autocomplete: 'off',
                ...(checked ? { checked: true } : {}),
            } },
            label,
        ],
    } };
}

function VerticalVariation() {
    this.view(() => [
        { h3: { _: 'Vertical variation' } },
        { p: { _: 'Set vertical to true to render .btn-group-vertical. Split button menus are not supported in vertical groups.' } },
        { [ExampleBlock]: {
            example: [
                { [Button.Group]: { vertical: true, ariaLabel: 'Vertical button group', _: [
                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function VerticalGroupExample() {
                    this.view(() => [
                        { [Button.Group]: { vertical: true, ariaLabel: 'Vertical button group', _: [
                            { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                            { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                        ] } },
                    ]);
                }

                export default com(VerticalGroupExample);
            `
        } },
        { p: { _: 'Use Button.Group with toggle menu inside a vertical group, setting placement for each menu.' } },
        { [ExampleBlock]: {
            example: [
                { [Button.Group]: { vertical: true, ariaLabel: 'Vertical button group', _: [
                    menuButton('Menu'),
                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                    menuButton('Menu', 'left-start'),
                    menuButton('Menu', 'right-start'),
                    menuButton('Menu', 'top-start'),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Menu} from "@xso/ui";

                function VerticalMenuGroupExample() {
                    this.view(() => [
                        { [Button.Group]: { vertical: true, ariaLabel: 'Vertical button group', _: [
                            { [Button.Group]: { role: 'group', _: [
                                { [Button]: {
                                    mode: 'solid',
                                    theme: 'primary',
                                    toggle: 'menu',
                                    ariaExpanded: false,
                                    _: 'Menu',
                                } },
                                { [Menu]: { _: [
                                    { [Menu.Item]: { href: '#', _: 'Menu link' } },
                                ] } },
                            ] } },
                            { [Button]: { mode: 'solid', theme: 'primary', _: 'Button' } },
                        ] } },
                    ]);
                }

                export default com(VerticalMenuGroupExample);
            `
        } },
        { p: { _: 'Vertical groups also support radio toggle buttons.' } },
        { [ExampleBlock]: {
            example: [
                { [Button.Group]: { vertical: true, ariaLabel: 'Vertical radio toggle button group', _: [
                    verticalRadio('vbtn-radio', 'Radio 1', true),
                    verticalRadio('vbtn-radio', 'Radio 2'),
                    verticalRadio('vbtn-radio', 'Radio 3'),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function VerticalRadioGroupExample() {
                    this.view(() => [
                        { [Button.Group]: { vertical: true, ariaLabel: 'Vertical radio toggle button group', _: [
                            { label: { class: 'btn-check btn-outline theme-danger', _: [
                                { input: { type: 'radio', name: 'vbtn-radio', autocomplete: 'off', checked: true } },
                                'Radio 1',
                            ] } },
                            { label: { class: 'btn-check btn-outline theme-danger', _: [
                                { input: { type: 'radio', name: 'vbtn-radio', autocomplete: 'off' } },
                                'Radio 2',
                            ] } },
                        ] } },
                    ]);
                }

                export default com(VerticalRadioGroupExample);
            `
        } },
    ]);
}

export default com(VerticalVariation);
