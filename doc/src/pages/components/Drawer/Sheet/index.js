import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {openDrawerButton, drawerExample} from "../helpers";

function Sheet() {
    this.view(() => [
        { h3: { _: 'Sheet' } },
        { p: { _: 'Set sheet to true with placement bottom for a bottom sheet designed for mobile. On smaller screens it spans the viewport width and sits flush against the bottom edge. At lg and above it centers horizontally at the bottom with a default maximum width of 760px.' } },
        { [ExampleBlock]: {
            example: [
                openDrawerButton('#drawerSheet', 'Toggle sheet drawer'),
                drawerExample({
                    id: 'drawerSheet',
                    title: 'Sheet drawer',
                    placement: 'bottom',
                    sheet: true,
                    footer: null,
                    body: { p: { _: 'Resize the browser to see this mobile bottom sheet become a centered bottom sheet on larger screens. Use the --bs-drawer-sheet-width CSS variable to change its maximum width.' } },
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Drawer} from "@xso/ui";

                function DrawerSheetExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'drawer',
                            target: '#drawerSheet',
                            _: 'Toggle sheet drawer',
                        } },
                        { [Drawer]: {
                            id: 'drawerSheet',
                            placement: 'bottom',
                            sheet: true,
                            ariaLabelledBy: 'drawerSheetLabel',
                            _: [
                                { [Drawer.Header]: { _: [
                                    { [Drawer.Title]: { id: 'drawerSheetLabel', _: 'Sheet drawer' } },
                                    { [Button.Close]: { dismiss: 'drawer' } },
                                ] } },
                                { [Drawer.Body]: { _: {
                                    p: { _: 'This bottom sheet becomes a centered sheet on larger screens.' },
                                } } },
                            ],
                        } },
                    ]);
                }

                export default com(DrawerSheetExample);
            `
        } },
    ]);
}

export default com(Sheet);
