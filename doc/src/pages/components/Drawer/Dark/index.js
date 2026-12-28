import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {openDrawerButton, drawerExample} from "../helpers";

function Dark() {
    this.view(() => [
        { h3: { _: 'Dark drawer' } },
        { p: { _: 'Set dark to true to add data-bs-theme="dark" to the drawer. Use theme to set another data-bs-theme value. Dark drawers use inverted theme tokens for their content and controls.' } },
        { [ExampleBlock]: {
            example: [
                openDrawerButton('#drawerDark', 'Toggle dark drawer'),
                drawerExample({
                    id: 'drawerDark',
                    title: 'Drawer',
                    dark: true,
                    footer: null,
                    body: { p: { _: 'Place drawer content here. The dark theme applies to the drawer and all nested elements.' } },
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Drawer} from "@xso/ui";

                function DrawerDarkExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'drawer',
                            target: '#drawerDark',
                            _: 'Toggle dark drawer',
                        } },
                        { [Drawer]: {
                            id: 'drawerDark',
                            dark: true,
                            ariaLabelledBy: 'drawerDarkLabel',
                            _: [
                                { [Drawer.Header]: { _: [
                                    { [Drawer.Title]: { id: 'drawerDarkLabel', _: 'Drawer' } },
                                    { [Button.Close]: { dismiss: 'drawer' } },
                                ] } },
                                { [Drawer.Body]: { _: {
                                    p: { _: 'Place drawer content here. The dark theme applies to the drawer and all nested elements.' },
                                } } },
                            ],
                        } },
                    ]);
                }

                export default com(DrawerDarkExample);
            `
        } },
    ]);
}

export default com(Dark);
