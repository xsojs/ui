import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {openDrawerButton, drawerExample} from "../helpers";

const placements = [
    { id: 'drawerPlacementStart', placement: 'start', button: 'Toggle start drawer', title: 'Drawer start', text: 'This drawer opens from the start edge of the viewport.' },
    { id: 'drawerPlacementEnd', placement: 'end', button: 'Toggle end drawer', title: 'Drawer end', text: 'This drawer opens from the end edge of the viewport.' },
    { id: 'drawerPlacementTop', placement: 'top', button: 'Toggle top drawer', title: 'Drawer top', text: 'This drawer opens from the top edge of the viewport.' },
    { id: 'drawerPlacementBottom', placement: 'bottom', button: 'Toggle bottom drawer', title: 'Drawer bottom', text: 'This drawer opens from the bottom edge of the viewport.' },
    { id: 'drawerPlacementFullscreen', fullscreen: true, button: 'Toggle fullscreen drawer', title: 'Fullscreen drawer', text: 'This drawer covers the entire viewport.' },
];

function Placement() {
    this.view(() => [
        { h3: { _: 'Placement' } },
        { p: { _: 'Set placement to start, end, top, or bottom. start and end follow the document direction, with left and right accepted as aliases in left-to-right layouts. Set fullscreen to true to cover the entire viewport. Drawer defaults to start when placement is omitted.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2', _: placements.map(({ id, button }) => openDrawerButton(`#${id}`, button)) } },
                ...placements.map(({ id, title, text, placement, fullscreen }) => drawerExample({
                    id,
                    title,
                    placement,
                    fullscreen,
                    footer: null,
                    body: { p: { _: text } },
                })),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Drawer} from "@xso/ui";

                function DrawerPlacementExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'drawer',
                            target: '#drawerStart',
                            _: 'Toggle start drawer',
                        } },
                        { [Drawer]: {
                            id: 'drawerStart',
                            placement: 'start',
                            ariaLabelledBy: 'drawerStartLabel',
                            _: [
                                { [Drawer.Header]: { _: [
                                    { [Drawer.Title]: { id: 'drawerStartLabel', _: 'Drawer start' } },
                                    { [Button.Close]: { dismiss: 'drawer' } },
                                ] } },
                                { [Drawer.Body]: { _: {
                                    p: { _: 'This drawer opens from the start edge of the viewport.' },
                                } } },
                            ],
                        } },
                        // Use placement: 'end', 'top', or 'bottom' for other edges.
                        // Set fullscreen: true to cover the entire viewport.
                    ]);
                }

                export default com(DrawerPlacementExample);
            `
        } },
    ]);
}

export default com(Placement);
