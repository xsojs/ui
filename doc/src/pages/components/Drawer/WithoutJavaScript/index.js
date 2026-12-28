import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Drawer} from "@xso/ui";

function WithoutJavaScript() {
    this.view(() => [
        { h3: { _: 'Without JavaScript' } },
        { p: { _: 'Supported browsers can open and close drawers with the Invoker Commands API. Set commandfor to the drawer id and command to "show-modal" on the trigger, then use command="close" on dismiss controls. Drawer still initializes its Bootstrap instance for other behavior, but opening and closing work without JavaScript.' } },
        { p: { _: 'The native close command dismisses the drawer immediately. Use toggle: "drawer" and dismiss: "drawer" when you need plugin options, events, swipe to dismiss, or animated close.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: {
                    mode: 'solid',
                    theme: 'primary',
                    commandfor: 'drawerInvoker',
                    command: 'show-modal',
                    _: 'Open drawer',
                } },
                { [Drawer]: {
                    id: 'drawerInvoker',
                    ariaLabelledBy: 'drawerInvokerLabel',
                    _: [
                        { [Drawer.Header]: { _: [
                            { [Drawer.Title]: { id: 'drawerInvokerLabel', _: 'Invoker Commands' } },
                            { [Button.Close]: { commandfor: 'drawerInvoker', command: 'close' } },
                        ] } },
                        { [Drawer.Body]: { _: {
                            p: { _: [
                                'This drawer opens with ',
                                { code: { _: 'command="show-modal"' } },
                                ' and closes with ',
                                { code: { _: 'command="close"' } },
                                '. No Bootstrap JavaScript is involved in the toggle.',
                            ] },
                        } } },
                        { [Drawer.Footer]: { _: [
                            { [Button]: {
                                mode: 'solid',
                                theme: 'secondary',
                                commandfor: 'drawerInvoker',
                                command: 'close',
                                _: 'Close',
                            } },
                        ] } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Drawer} from "@xso/ui";

                function DrawerInvokerExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            commandfor: 'invokerDrawer',
                            command: 'show-modal',
                            _: 'Open drawer',
                        } },
                        { [Drawer]: {
                            id: 'invokerDrawer',
                            ariaLabelledBy: 'invokerDrawerLabel',
                            _: [
                                { [Drawer.Header]: { _: [
                                    { [Drawer.Title]: { id: 'invokerDrawerLabel', _: 'Invoker Commands' } },
                                    { [Button.Close]: { commandfor: 'invokerDrawer', command: 'close' } },
                                ] } },
                                { [Drawer.Body]: { _: {
                                    p: { _: 'This drawer opens with command="show-modal" and closes with command="close".' },
                                } } },
                                { [Drawer.Footer]: { _: [
                                    { [Button]: { mode: 'solid', theme: 'secondary', commandfor: 'invokerDrawer', command: 'close', _: 'Close' } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(DrawerInvokerExample);
            `
        } },
    ]);
}

export default com(WithoutJavaScript);
