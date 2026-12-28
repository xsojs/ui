import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav} from "@xso/ui";
import {navItems, navLinks} from "../helpers";

function Alignment() {
    this.view(() => [
        { h3: { _: 'Alignment' } },
        { p: { _: 'Navs are horizontal and left-aligned by default. Use flex utilities through the class prop to center, right-align, or stack navigation.' } },
        { h4: { _: 'Horizontal' } },
        { p: { _: 'Use class="justify-content-center" to center navigation and class="justify-content-end" to align it to the right.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { class: 'justify-content-center', _: navItems() } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavCenteredExample() {
                    this.view(() => [
                        { [Nav]: { class: 'justify-content-center', _: [
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                        ] } },
                    ]);
                }

                export default com(NavCenteredExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { class: 'justify-content-end', _: navItems() } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavRightAlignedExample() {
                    this.view(() => [
                        { [Nav]: { class: 'justify-content-end', _: [
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                        ] } },
                    ]);
                }

                export default com(NavRightAlignedExample);
            `
        } },
        { h4: { _: 'Vertical' } },
        { p: { _: 'Set vertical to true to stack navigation with flex-column. Use responsive utilities such as class="sm:flex-column" to stack only at some container widths.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { vertical: true, _: navItems() } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavVerticalExample() {
                    this.view(() => [
                        { [Nav]: { vertical: true, _: [
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                        ] } },
                    ]);
                }

                export default com(NavVerticalExample);
            `
        } },
        { p: { _: 'Vertical navigation also works without a list by using tag: "nav" and placing Nav.Link elements directly inside Nav.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { tag: 'nav', vertical: true, _: navLinks() } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavVerticalElementExample() {
                    this.view(() => [
                        { [Nav]: { tag: 'nav', vertical: true, _: [
                            { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } },
                            { [Nav.Link]: { href: '#', _: 'Link' } },
                            { [Nav.Link]: { disabled: true, _: 'Disabled' } },
                        ] } },
                    ]);
                }

                export default com(NavVerticalElementExample);
            `
        } },
    ]);
}

export default com(Alignment);
