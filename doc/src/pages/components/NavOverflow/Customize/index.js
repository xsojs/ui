import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Icon, Nav} from "@xso/ui";
import {navItems} from "../helpers";

const labels = ['Home', 'Dashboard', 'Products', 'Services', 'Analytics', 'Reports', 'Settings', 'Help'];

const chevronPath = 'M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708';
const chevronSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="${chevronPath}"/></svg>`;

function items() {
    return navItems(labels, (label, index) => (
        index === 0 ? { active: true } : {}
    ));
}

function Customize() {
    this.view(() => [
        { h3: { _: 'Customizing the toggle' } },
        { h4: { _: 'Custom text' } },
        { p: { _: 'Set moreText to change the label of the overflow toggle button. Text is inserted as plain text.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav.Overflow]: { moreText: 'See all', style: { maxWidth: '520px' }, _: [
                    { [Nav]: { pills: true, _: items() } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Nav} from "@xso/ui";

                function NavOverflowMoreTextExample() {
                    this.view(() => [
                        { [Nav.Overflow]: { moreText: 'See all', _: [
                            { [Nav]: { pills: true, _: [
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Dashboard' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Products' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Services' } } } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavOverflowMoreTextExample);
            `
        } },
        { h4: { _: 'Custom icon' } },
        { p: { _: 'Set moreIcon to an SVG or HTML string to replace the default icon. The HTML is sanitized before insertion. Set moreText to false for an icon-only toggle; it receives aria-label="More" so it still has a name.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav.Overflow]: { moreText: false, moreIcon: chevronSvg, style: { maxWidth: '520px' }, _: [
                    { [Nav]: { pills: true, _: items() } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Nav} from "@xso/ui";

                const chevronIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/></svg>';

                function NavOverflowMoreIconExample() {
                    this.view(() => [
                        { [Nav.Overflow]: { moreText: false, moreIcon: chevronIcon, _: [
                            { [Nav]: { pills: true, _: [
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Dashboard' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Products' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Services' } } } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavOverflowMoreIconExample);
            `
        } },
        { p: { _: 'Alternatively, place an Icon component with overflow: true inside Nav.Overflow next to Nav. It receives the data-bs-overflow-icon attribute, is used as the toggle icon, is removed from the DOM, and takes priority over moreIcon.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav.Overflow]: { style: { maxWidth: '520px' }, _: [
                    { [Nav]: { pills: true, _: items() } },
                    { [Icon]: {
                        overflow: true,
                        _: { path: { 'fill-rule': 'evenodd', d: chevronPath } },
                    } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Icon, Nav} from "@xso/ui";

                function NavOverflowIconElementExample() {
                    this.view(() => [
                        { [Nav.Overflow]: { _: [
                            { [Nav]: { pills: true, _: [
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Dashboard' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Products' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Services' } } } },
                            ] } },
                            { [Icon]: {
                                overflow: true,
                                _: { path: { 'fill-rule': 'evenodd', d: 'M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708' } },
                            } },
                        ] } },
                    ]);
                }

                export default com(NavOverflowIconElementExample);
            `
        } },
        { h4: { _: 'Icon placement' } },
        { p: { _: 'Set iconPlacement to "end" to place the icon after the toggle text. The default is "start".' } },
        { [ExampleBlock]: {
            example: [
                { [Nav.Overflow]: { moreText: 'Menu', iconPlacement: 'end', style: { maxWidth: '520px' }, _: [
                    { [Nav]: { pills: true, _: items() } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Nav} from "@xso/ui";

                function NavOverflowIconPlacementExample() {
                    this.view(() => [
                        { [Nav.Overflow]: { moreText: 'Menu', iconPlacement: 'end', _: [
                            { [Nav]: { pills: true, _: [
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Dashboard' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Products' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Services' } } } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavOverflowIconPlacementExample);
            `
        } },
        { h4: { _: 'Minimum visible items' } },
        { p: { _: 'Set threshold to keep at least that many items visible before overflow is applied. The remaining items move into the More menu.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav.Overflow]: { threshold: 3, style: { maxWidth: '360px' }, _: [
                    { [Nav]: { pills: true, _: items() } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Nav} from "@xso/ui";

                function NavOverflowThresholdExample() {
                    this.view(() => [
                        { [Nav.Overflow]: { threshold: 3, _: [
                            { [Nav]: { pills: true, _: [
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Dashboard' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Products' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Services' } } } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavOverflowThresholdExample);
            `
        } },
        { h4: { _: 'Collapse all' } },
        { p: { _: 'Set collapseBelow to a breakpoint name or pixel value to move all items into the overflow menu while the wrapper width is below the threshold. A breakpoint name resolves from the matching --bs-breakpoint-{name} CSS variable.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav.Overflow]: { collapseBelow: 'md', style: { maxWidth: '480px' }, _: [
                    { [Nav]: { pills: true, _: items() } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Nav} from "@xso/ui";

                function NavOverflowCollapseBelowExample() {
                    this.view(() => [
                        { [Nav.Overflow]: { collapseBelow: 'md', _: [
                            { [Nav]: { pills: true, _: [
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Dashboard' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Products' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Services' } } } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavOverflowCollapseBelowExample);
            `
        } },
        { h4: { _: 'Custom toggle markup' } },
        { p: { _: 'To fully customize the toggle, set overflow to true on Nav.Item, use Button with navLink and navOverflowToggle for the .nav-overflow-toggle button, and use Nav.Overflow.Icon and Nav.Overflow.Menu for the icon and menu container. The plugin uses these elements and fills the menu with overflowing items.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav.Overflow]: { style: { maxWidth: '220px' }, _: [
                    { [Nav]: { pills: true, _: [
                        { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Link 1' } } } },
                        { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link 2' } } } },
                        { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link 3' } } } },
                        { [Nav.Item]: { overflow: true, _: [
                            { [Button]: {
                                navLink: true,
                                navOverflowToggle: true,
                                ariaExpanded: false,
                                ariaLabel: 'Show more links',
                                _: { [Nav.Overflow.Icon]: { _: '…' } },
                            } },
                            { [Nav.Overflow.Menu]: {} },
                        ] } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Nav} from "@xso/ui";

                function NavOverflowCustomToggleExample() {
                    this.view(() => [
                        { [Nav.Overflow]: { _: [
                            { [Nav]: { pills: true, _: [
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Link 1' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link 2' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link 3' } } } },
                                { [Nav.Item]: { overflow: true, _: [
                                    { [Button]: {
                                        navLink: true,
                                        navOverflowToggle: true,
                                        ariaExpanded: false,
                                        ariaLabel: 'Show more links',
                                        _: { [Nav.Overflow.Icon]: { _: '…' } },
                                    } },
                                    { [Nav.Overflow.Menu]: {} },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavOverflowCustomToggleExample);
            `
        } },
    ]);
}

export default com(Customize);
