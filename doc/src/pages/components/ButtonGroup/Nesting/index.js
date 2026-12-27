import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Menu} from "@xso/ui";

function Nesting() {
    this.view(() => [
        { h3: { _: 'Nesting' } },
        { p: { _: 'Place a Button.Group inside another Button.Group to mix menu toggles with a series of buttons.' } },
        { [ExampleBlock]: {
            example: [
                { [Button.Group]: { ariaLabel: 'Button group with nested menu', _: [
                    { [Button]: { mode: 'solid', theme: 'primary', _: '1' } },
                    { [Button]: { mode: 'solid', theme: 'primary', _: '2' } },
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
                            { [Menu.Item]: { href: '#', _: 'Menu link' } },
                        ] } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Menu} from "@xso/ui";

                function NestedGroupExample() {
                    this.view(() => [
                        { [Button.Group]: { ariaLabel: 'Button group with nested menu', _: [
                            { [Button]: { mode: 'solid', theme: 'primary', _: '1' } },
                            { [Button]: { mode: 'solid', theme: 'primary', _: '2' } },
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
                                    { [Menu.Item]: { href: '#', _: 'Menu link' } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NestedGroupExample);
            `
        } },
    ]);
}

export default com(Nesting);
