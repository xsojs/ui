import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Navbar} from "@xso/ui";

function Placement() {
    this.view(() => [
        { h3: { _: 'Placement' } },
        { p: { _: 'Use position utilities through the class prop to place navbars in non-static positions. Fixed navbars use position: fixed and may require padding on the page body to prevent overlap.' } },
        { ul: { _: [
            { li: { _: 'Use class="fixed-top" to fix the navbar to the top of the viewport.' } },
            { li: { _: 'Use class="fixed-bottom" to fix the navbar to the bottom of the viewport.' } },
            { li: { _: 'Use class="sticky-top" to stick the navbar to the top once it reaches the top while scrolling.' } },
            { li: { _: 'Use class="sticky-bottom" to stick the navbar to the bottom once it reaches the bottom while scrolling.' } },
        ] } },
        { h4: { _: 'Sticky top' } },
        { p: { _: 'Scroll inside the container below to see a sticky-top navbar stay at the top of its scroll container.' } },
        { [ExampleBlock]: {
            example: [
                { div: { style: { height: '180px', overflow: 'auto' }, _: [
                    { [Navbar]: { class: 'sticky-top bg-1 fg-2', _: [
                        { [Container]: { fluid: true, _: [
                            { [Navbar.Brand]: { href: '#', _: 'Sticky navbar' } },
                        ] } },
                    ] } },
                    { div: { class: 'p-3', _: [
                        { p: { _: 'Scroll this content to see the sticky navbar remain at the top.' } },
                        { div: { style: { height: '220px' } } },
                        { p: { _: 'The sticky navbar stays visible while this container scrolls.' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Navbar} from "@xso/ui";

                function NavbarStickyPlacementExample() {
                    this.view(() => [
                        { [Navbar]: { class: 'sticky-top bg-1 fg-2', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Brand]: { href: '#', _: 'Sticky navbar' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavbarStickyPlacementExample);
            `
        } },
    ]);
}

export default com(Placement);
