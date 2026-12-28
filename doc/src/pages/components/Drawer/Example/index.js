import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {openDrawerButton, drawerExample} from "../helpers";

function Example() {
    this.view(() => [
        { h3: { _: 'Example' } },
        { p: { _: 'Open a modal drawer from the start edge with a trigger Button. Compose Drawer.Header, Drawer.Title, Drawer.Body, and Drawer.Footer, and include a Button.Close for a visible dismiss control.' } },
        { [ExampleBlock]: {
            example: [
                openDrawerButton('#drawerExample', 'Toggle drawer'),
                drawerExample({
                    id: 'drawerExample',
                    title: 'Drawer',
                    body: { p: { _: 'Content for the drawer goes here. You can place just about any XSO component or custom element inside Drawer.Body.' } },
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Drawer} from "@xso/ui";

                function DrawerExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'drawer',
                            target: '#exampleDrawer',
                            _: 'Toggle drawer',
                        } },
                        { [Drawer]: {
                            id: 'exampleDrawer',
                            ariaLabelledBy: 'exampleDrawerLabel',
                            _: [
                                { [Drawer.Header]: { _: [
                                    { [Drawer.Title]: { id: 'exampleDrawerLabel', _: 'Drawer' } },
                                    { [Button.Close]: { dismiss: 'drawer' } },
                                ] } },
                                { [Drawer.Body]: { _: {
                                    p: { _: 'Content for the drawer goes here. You can place just about any XSO component or custom element inside Drawer.Body.' },
                                } } },
                                { [Drawer.Footer]: { _: [
                                    { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'drawer', _: 'Close' } },
                                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Save changes' } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(DrawerExample);
            `
        } },
    ]);
}

export default com(Example);
