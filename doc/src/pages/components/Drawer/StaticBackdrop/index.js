import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";
import {openDrawerButton, drawerExample} from "../helpers";

function StaticBackdrop() {
    this.view(() => [
        { h3: { _: 'Static backdrop' } },
        { p: { _: 'Set backdrop to "static" to keep the drawer open when clicking outside it. Set backdrop to false to hide the backdrop entirely, and keyboard to false to prevent Escape from closing the drawer.' } },
        { [ExampleBlock]: {
            example: [
                openDrawerButton('#drawerStatic', 'Toggle static drawer'),
                drawerExample({
                    id: 'drawerStatic',
                    title: 'Drawer',
                    backdrop: 'static',
                    footer: [
                        { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'drawer', _: 'Close' } },
                    ],
                    body: { p: { _: 'I will not close if you click outside of me. Use the close button or press Escape.' } },
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Drawer} from "@xso/ui";

                function DrawerStaticBackdropExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'drawer',
                            target: '#staticBackdropDrawer',
                            _: 'Toggle static drawer',
                        } },
                        { [Drawer]: {
                            id: 'staticBackdropDrawer',
                            backdrop: 'static',
                            ariaLabelledBy: 'staticBackdropDrawerLabel',
                            _: [
                                { [Drawer.Header]: { _: [
                                    { [Drawer.Title]: { id: 'staticBackdropDrawerLabel', _: 'Drawer' } },
                                    { [Button.Close]: { dismiss: 'drawer' } },
                                ] } },
                                { [Drawer.Body]: { _: {
                                    p: { _: 'I will not close if you click outside of me. Use the close button or press Escape.' },
                                } } },
                                { [Drawer.Footer]: { _: [
                                    { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'drawer', _: 'Close' } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(DrawerStaticBackdropExample);
            `
        } },
    ]);
}

export default com(StaticBackdrop);
