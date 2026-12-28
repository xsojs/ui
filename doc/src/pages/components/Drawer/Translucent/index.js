import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {openDrawerButton, drawerExample} from "../helpers";

function Translucent() {
    this.view(() => [
        { h3: { _: 'Translucent drawer' } },
        { p: { _: 'Set translucent to true to make the drawer panel semi-transparent with a blurred, saturated background so content behind it shows through.' } },
        { [ExampleBlock]: {
            example: [
                openDrawerButton('#drawerTranslucent', 'Toggle translucent drawer'),
                drawerExample({
                    id: 'drawerTranslucent',
                    title: 'Translucent drawer',
                    translucent: true,
                    footer: null,
                    body: { p: { _: 'The background blurs and saturates whatever is behind this drawer.' } },
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Drawer} from "@xso/ui";

                function DrawerTranslucentExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'drawer',
                            target: '#drawerTranslucent',
                            _: 'Toggle translucent drawer',
                        } },
                        { [Drawer]: {
                            id: 'drawerTranslucent',
                            translucent: true,
                            ariaLabelledBy: 'drawerTranslucentLabel',
                            _: [
                                { [Drawer.Header]: { _: [
                                    { [Drawer.Title]: { id: 'drawerTranslucentLabel', _: 'Translucent drawer' } },
                                    { [Button.Close]: { dismiss: 'drawer' } },
                                ] } },
                                { [Drawer.Body]: { _: {
                                    p: { _: 'The background blurs and saturates whatever is behind this drawer.' },
                                } } },
                            ],
                        } },
                    ]);
                }

                export default com(DrawerTranslucentExample);
            `
        } },
    ]);
}

export default com(Translucent);
