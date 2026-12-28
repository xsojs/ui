import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Navbar} from "@xso/ui";
import {drawerNav, navItems} from "../helpers";

function placementNavbar({ id, title, placement }) {
    return { [Navbar]: { class: 'bg-1 fg-2', _: [
        { [Container]: { fluid: true, _: [
            { [Navbar.Brand]: { href: '#', _: title } },
            { [Navbar.Toggler]: { target: `#${id}` } },
            drawerNav({
                id,
                placement,
                body: { [Navbar.Nav]: { _: navItems(['Home', 'Link', 'Disabled'], (label, index) => {
                    if (index === 0) {
                        return { active: true };
                    }
                    if (index === 2) {
                        return { disabled: true };
                    }
                    return {};
                }) } },
            }),
        ] } },
    ] } };
}

function DrawerPlacement() {
    this.view(() => [
        { h3: { _: 'Drawer placement' } },
        { p: { _: 'Set placement on Drawer to choose which edge the responsive menu slides in from: start, end, top, or bottom. Drawer placement follows the document direction, and start and end are the default side drawer positions.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'vstack gap-2', _: [
                    placementNavbar({ id: 'navbarLeftDrawer', title: 'Left Drawer', placement: 'start' }),
                    placementNavbar({ id: 'navbarRightDrawer', title: 'Right Drawer', placement: 'end' }),
                    placementNavbar({ id: 'navbarTopDrawer', title: 'Top Drawer', placement: 'top' }),
                    placementNavbar({ id: 'navbarBottomDrawer', title: 'Bottom Drawer', placement: 'bottom' }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Container, Drawer, Nav, Navbar} from "@xso/ui";

                function NavbarDrawerPlacementExample() {
                    this.view(() => [
                        { [Navbar]: { class: 'bg-1 fg-2', _: [
                            { [Container]: { fluid: true, _: [
                                { [Navbar.Brand]: { href: '#', _: 'Left Drawer' } },
                                { [Navbar.Toggler]: { target: '#navbarLeftDrawer' } },
                                { [Drawer]: {
                                    id: 'navbarLeftDrawer',
                                    placement: 'start',
                                    ariaLabelledBy: 'navbarLeftDrawerLabel',
                                    _: [
                                        { [Drawer.Header]: { _: [
                                            { [Drawer.Title]: { id: 'navbarLeftDrawerLabel', _: 'Menu' } },
                                            { [Button.Close]: { dismiss: 'drawer' } },
                                        ] } },
                                        { [Drawer.Body]: { _: {
                                            [Navbar.Nav]: { _: [
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                                                { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                                            ] },
                                        } } },
                                    ],
                                } },
                            ] } },
                        ] } },
                        // Use placement: 'end', 'top', or 'bottom' for other sides.
                    ]);
                }

                export default com(NavbarDrawerPlacementExample);
            `
        } },
    ]);
}

export default com(DrawerPlacement);
