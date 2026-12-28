import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav} from "@xso/ui";
import {navItems} from "../helpers";

function Pills() {
    this.view(() => [
        { h3: { _: 'Pills' } },
        { p: { _: 'Set pills to true to add nav-pills for a themed navigation style.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { pills: true, _: navItems() } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavPillsExample() {
                    this.view(() => [
                        { [Nav]: { pills: true, _: [
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                        ] } },
                    ]);
                }

                export default com(NavPillsExample);
            `
        } },
        { h4: { _: 'Vertical pills' } },
        { p: { _: 'Set vertical to true with pills to add nav-pills-vertical and flex-column for stacked pills that fill the available width.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { pills: true, vertical: true, _: navItems() } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavVerticalPillsExample() {
                    this.view(() => [
                        { [Nav]: { pills: true, vertical: true, _: [
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                        ] } },
                    ]);
                }

                export default com(NavVerticalPillsExample);
            `
        } },
    ]);
}

export default com(Pills);
