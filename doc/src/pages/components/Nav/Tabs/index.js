import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav} from "@xso/ui";
import {navItems} from "../helpers";

function Tabs() {
    this.view(() => [
        { h3: { _: 'Tabs' } },
        { p: { _: 'Set tabs to true to add nav-tabs and generate a tabbed interface.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { tabs: true, _: navItems() } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavTabsExample() {
                    this.view(() => [
                        { [Nav]: { tabs: true, _: [
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                        ] } },
                    ]);
                }

                export default com(NavTabsExample);
            `
        } },
    ]);
}

export default com(Tabs);
