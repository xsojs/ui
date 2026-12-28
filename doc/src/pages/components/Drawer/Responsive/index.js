import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Alert, Button, Drawer} from "@xso/ui";

function Responsive() {
    this.view(() => [
        { h3: { _: 'Responsive' } },
        { p: { _: 'Set responsive to a breakpoint such as "md", "lg", or "2xl" to keep Drawer as a drawer below that breakpoint and render its content inline above it. Set responsive to true to use lg. Use this pattern for responsive navigation drawers and navbars.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: {
                    mode: 'solid',
                    theme: 'primary',
                    toggle: 'drawer',
                    target: '#drawerResponsive',
                    class: 'lg:d-none',
                    _: 'Toggle drawer',
                } },
                { [Alert]: {
                    theme: 'info',
                    class: 'd-none lg:d-block mb-3',
                    _: { p: { class: 'mb-0', _: 'Resize the browser below lg to show the toggle button and open the responsive drawer. Above lg, the drawer content is rendered inline.' } },
                } },
                { [Drawer]: {
                    id: 'drawerResponsive',
                    responsive: 'lg',
                    placement: 'end',
                    ariaLabelledBy: 'drawerResponsiveLabel',
                    _: [
                        { [Drawer.Header]: { _: [
                            { [Drawer.Title]: { id: 'drawerResponsiveLabel', _: 'Responsive drawer' } },
                            { [Button.Close]: { dismiss: 'drawer' } },
                        ] } },
                        { [Drawer.Body]: { _: {
                            p: { _: 'This is content within a responsive Drawer using responsive: "lg".' },
                        } } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Alert, Button, Drawer} from "@xso/ui";

                function DrawerResponsiveExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'drawer',
                            target: '#drawerResponsive',
                            class: 'lg:d-none',
                            _: 'Toggle drawer',
                        } },
                        { [Alert]: {
                            theme: 'info',
                            class: 'd-none lg:d-block mb-3',
                            _: { p: { class: 'mb-0', _: 'Resize the browser below lg to show the toggle button and open the drawer.' } },
                        } },
                        { [Drawer]: {
                            id: 'drawerResponsive',
                            responsive: 'lg',
                            placement: 'end',
                            ariaLabelledBy: 'drawerResponsiveLabel',
                            _: [
                                { [Drawer.Header]: { _: [
                                    { [Drawer.Title]: { id: 'drawerResponsiveLabel', _: 'Responsive drawer' } },
                                    { [Button.Close]: { dismiss: 'drawer' } },
                                ] } },
                                { [Drawer.Body]: { _: {
                                    p: { _: 'This is content within a responsive Drawer.' },
                                } } },
                            ],
                        } },
                    ]);
                }

                export default com(DrawerResponsiveExample);
            `
        } },
    ]);
}

export default com(Responsive);
