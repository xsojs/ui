import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Menu} from "@xso/ui";
import {anchorItems} from "../helpers.js";

function Placement() {
    this.view(() => [
        { h3: { _: 'Placement' } },
        { p: { _: 'Use placement on Button to set data-bs-placement. Physical placements are top, bottom, left, and right; logical placements are start and end. Add -start or -end for alignment modifiers.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: {
                    mode: 'solid',
                    theme: 'primary',
                    toggle: 'menu',
                    placement: 'bottom-start',
                    ariaExpanded: false,
                    _: 'Toggle menu',
                } },
                { [Menu]: { _: [
                    { [Menu.Button]: { _: 'Action' } },
                    { [Menu.Button]: { _: 'Another action' } },
                    { [Menu.Button]: { _: 'Something else here' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Menu} from "@xso/ui";

                function PlacementMenuExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'menu',
                            placement: 'bottom-start',
                            ariaExpanded: false,
                            _: 'Toggle menu',
                        } },
                        { [Menu]: { _: [
                            { [Menu.Button]: { _: 'Action' } },
                            { [Menu.Button]: { _: 'Another action' } },
                            { [Menu.Button]: { _: 'Something else here' } },
                        ] } },
                    ]);
                }

                export default com(PlacementMenuExample);
            `
        } },
        { h4: { _: 'Responsive' } },
        { p: { _: 'Prefix a placement with a breakpoint such as md or lg to change placement at that breakpoint. Combine multiple breakpoints in one string.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-column lg:flex-row gap-2', _: [
                    { [Button]: {
                        mode: 'solid',
                        theme: 'secondary',
                        toggle: 'menu',
                        placement: 'bottom-start md:bottom-end',
                        ariaExpanded: false,
                        _: 'Bottom start → md:bottom-end',
                    } },
                    { [Menu]: { _: anchorItems(['Action', 'Another action']) } },
                    { [Button]: {
                        mode: 'solid',
                        theme: 'secondary',
                        toggle: 'menu',
                        placement: 'bottom lg:right',
                        ariaExpanded: false,
                        _: 'Bottom → lg:right',
                    } },
                    { [Menu]: { _: anchorItems(['Action', 'Another action']) } },
                    { [Button]: {
                        mode: 'solid',
                        theme: 'secondary',
                        toggle: 'menu',
                        placement: 'top-end md:right-start xl:bottom-start',
                        ariaExpanded: false,
                        _: 'Multi-breakpoint',
                    } },
                    { [Menu]: { _: anchorItems(['Action', 'Another action']) } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Menu} from "@xso/ui";

                function ResponsivePlacementExample() {
                    this.view(() => [
                        { div: { class: 'd-flex flex-column lg:flex-row gap-2', _: [
                            { [Button]: {
                                mode: 'solid',
                                theme: 'secondary',
                                toggle: 'menu',
                                placement: 'bottom-start md:bottom-end',
                                ariaExpanded: false,
                                _: 'Bottom start → md:bottom-end',
                            } },
                            { [Menu]: { _: [
                                { [Menu.Item]: { href: '#', _: 'Action' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(ResponsivePlacementExample);
            `
        } },
    ]);
}

export default com(Placement);
