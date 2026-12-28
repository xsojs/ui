import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";
import {openDrawerButton, drawerExample} from "../helpers";

function Footer() {
    this.view(() => [
        { h3: { _: 'Footer' } },
        { p: { _: 'Use Drawer.Footer for action buttons or other content at the bottom of the drawer. The footer stays fixed while Drawer.Body scrolls.' } },
        { [ExampleBlock]: {
            example: [
                openDrawerButton('#drawerFooter', 'Toggle drawer with footer'),
                drawerExample({
                    id: 'drawerFooter',
                    title: 'Drawer with footer',
                    footer: [
                        { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'drawer', _: 'Close' } },
                        { [Button]: { mode: 'solid', theme: 'primary', _: 'Save changes' } },
                    ],
                    body: { p: { _: 'Content for the drawer goes here. The footer sticks to the bottom.' } },
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Drawer} from "@xso/ui";

                function DrawerFooterExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'drawer',
                            target: '#drawerFooter',
                            _: 'Toggle drawer with footer',
                        } },
                        { [Drawer]: {
                            id: 'drawerFooter',
                            ariaLabelledBy: 'drawerFooterLabel',
                            _: [
                                { [Drawer.Header]: { _: [
                                    { [Drawer.Title]: { id: 'drawerFooterLabel', _: 'Drawer with footer' } },
                                    { [Button.Close]: { dismiss: 'drawer' } },
                                ] } },
                                { [Drawer.Body]: { _: {
                                    p: { _: 'Content for the drawer goes here. The footer sticks to the bottom.' },
                                } } },
                                { [Drawer.Footer]: { _: [
                                    { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'drawer', _: 'Close' } },
                                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Save changes' } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(DrawerFooterExample);
            `
        } },
    ]);
}

export default com(Footer);
