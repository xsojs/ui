import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav} from "@xso/ui";
import {navItems, navLinks, navButton} from "../helpers";

function BaseNav() {
    this.view(() => [
        { h3: { _: 'Base nav' } },
        { p: { _: 'Use Nav with Nav.Item and Nav.Link children for a standard list navigation. Active and disabled states work across all nav styles.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { _: navItems() } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function BaseNavExample() {
                    this.view(() => [
                        { [Nav]: { _: [
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                        ] } },
                    ]);
                }

                export default com(BaseNavExample);
            `
        } },
        { h4: { _: 'Without list items' } },
        { p: { _: 'Set tag to "nav" and place Nav.Link elements directly inside Nav. This uses a nav element instead of a list and is useful for page navigation.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { tag: 'nav', _: navLinks() } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavElementExample() {
                    this.view(() => [
                        { [Nav]: { tag: 'nav', _: [
                            { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } },
                            { [Nav.Link]: { href: '#', _: 'Link' } },
                            { [Nav.Link]: { href: '#', _: 'Link' } },
                            { [Nav.Link]: { disabled: true, _: 'Disabled' } },
                        ] } },
                    ]);
                }

                export default com(NavElementExample);
            `
        } },
        { h4: { _: 'Buttons' } },
        { p: { _: 'Use Nav.Button to render button elements instead of anchors. Buttons can be mixed with links and are useful for menu triggers and actions.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { tag: 'nav', _: [
                    navButton('Active', { active: true, ariaCurrent: 'page' }),
                    navButton('Button'),
                    navButton('Button'),
                    navButton('Disabled', { disabled: true }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavButtonsExample() {
                    this.view(() => [
                        { [Nav]: { tag: 'nav', _: [
                            { [Nav.Button]: { active: true, ariaCurrent: 'page', _: 'Active' } },
                            { [Nav.Button]: { _: 'Button' } },
                            { [Nav.Button]: { _: 'Button' } },
                            { [Nav.Button]: { disabled: true, _: 'Disabled' } },
                        ] } },
                    ]);
                }

                export default com(NavButtonsExample);
            `
        } },
    ]);
}

export default com(BaseNav);
