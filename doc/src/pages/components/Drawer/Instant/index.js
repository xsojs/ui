import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {openDrawerButton, drawerExample} from "../helpers";

function Instant() {
    this.view(() => [
        { h3: { _: 'Instant drawer' } },
        { p: { _: 'Drawers slide in and out by default. Set instant to true to skip animations and show or hide the drawer immediately.' } },
        { [ExampleBlock]: {
            example: [
                openDrawerButton('#drawerInstant', 'Toggle instant drawer'),
                drawerExample({
                    id: 'drawerInstant',
                    title: 'Instant drawer',
                    instant: true,
                    body: { p: { _: 'This drawer does not animate and appears instantly on open and close.' } },
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Drawer} from "@xso/ui";

                function DrawerInstantExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'drawer',
                            target: '#drawerInstant',
                            _: 'Toggle instant drawer',
                        } },
                        { [Drawer]: {
                            id: 'drawerInstant',
                            instant: true,
                            ariaLabelledBy: 'drawerInstantLabel',
                            _: [
                                { [Drawer.Header]: { _: [
                                    { [Drawer.Title]: { id: 'drawerInstantLabel', _: 'Instant drawer' } },
                                    { [Button.Close]: { dismiss: 'drawer' } },
                                ] } },
                                { [Drawer.Body]: { _: {
                                    p: { _: 'This drawer does not animate and appears instantly on open and close.' },
                                } } },
                                { [Drawer.Footer]: { _: [
                                    { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'drawer', _: 'Close' } },
                                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Save changes' } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(DrawerInstantExample);
            `
        } },
    ]);
}

export default com(Instant);
