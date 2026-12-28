import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {openDrawerButton, drawerExample} from "../helpers";

function BodyScrolling() {
    this.view(() => [
        { h3: { _: 'Body scrolling' } },
        { p: { _: 'Scrolling the page body is disabled when a drawer opens modally. Use scroll: true with backdrop: false to keep body scrolling enabled and open the drawer non-modally. Focus moves into the drawer but is not trapped, so the page stays interactive.' } },
        { [ExampleBlock]: {
            example: [
                openDrawerButton('#drawerScrolling', 'Enable body scrolling'),
                drawerExample({
                    id: 'drawerScrolling',
                    title: 'Drawer with body scrolling',
                    scroll: true,
                    backdrop: false,
                    footer: null,
                    body: { p: { _: 'Try scrolling the rest of the page to see this option in action.' } },
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Drawer} from "@xso/ui";

                function DrawerScrollingExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'drawer',
                            target: '#drawerScrolling',
                            _: 'Enable body scrolling',
                        } },
                        { [Drawer]: {
                            id: 'drawerScrolling',
                            scroll: true,
                            backdrop: false,
                            ariaLabelledBy: 'drawerScrollingLabel',
                            _: [
                                { [Drawer.Header]: { _: [
                                    { [Drawer.Title]: { id: 'drawerScrollingLabel', _: 'Drawer with body scrolling' } },
                                    { [Button.Close]: { dismiss: 'drawer' } },
                                ] } },
                                { [Drawer.Body]: { _: {
                                    p: { _: 'Try scrolling the rest of the page to see this option in action.' },
                                } } },
                            ],
                        } },
                    ]);
                }

                export default com(DrawerScrollingExample);
            `
        } },
        { h4: { _: 'Body scrolling and backdrop' } },
        { p: { _: 'Set scroll: true while keeping the default backdrop to keep body scrolling enabled and the drawer modal, with focus trapping and outside-click dismissal.' } },
        { [ExampleBlock]: {
            example: [
                openDrawerButton('#drawerScrollingBackdrop', 'Enable both scrolling and backdrop'),
                drawerExample({
                    id: 'drawerScrollingBackdrop',
                    title: 'Backdrop with scrolling',
                    scroll: true,
                    footer: null,
                    body: { p: { _: 'Try scrolling the rest of the page to see this option in action. The backdrop remains and the drawer stays modal.' } },
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Drawer} from "@xso/ui";

                function DrawerScrollingBackdropExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'drawer',
                            target: '#drawerScrollingBackdrop',
                            _: 'Enable both scrolling and backdrop',
                        } },
                        { [Drawer]: {
                            id: 'drawerScrollingBackdrop',
                            scroll: true,
                            ariaLabelledBy: 'drawerScrollingBackdropLabel',
                            _: [
                                { [Drawer.Header]: { _: [
                                    { [Drawer.Title]: { id: 'drawerScrollingBackdropLabel', _: 'Backdrop with scrolling' } },
                                    { [Button.Close]: { dismiss: 'drawer' } },
                                ] } },
                                { [Drawer.Body]: { _: {
                                    p: { _: 'The backdrop remains and the drawer stays modal while body scrolling is allowed.' },
                                } } },
                            ],
                        } },
                    ]);
                }

                export default com(DrawerScrollingBackdropExample);
            `
        } },
    ]);
}

export default com(BodyScrolling);
